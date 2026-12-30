'use strict';
/* Resend mail (Orbit settings/email pattern, adapted to waleed.in data).
   API key + webhook signing secret are encrypted at rest with
   AES-256-GCM. The encryption key is derived (scrypt) from the
   SESSION_SECRET environment variable, which already must be set for
   the server to start and lives only in Coolify env. Documented
   fallback: if SESSION_SECRET is absent (unit tests importing this
   module directly), a fixed development-only derivation string is
   used — the server itself refuses to boot without SESSION_SECRET,
   so production never uses the fallback. Changing SESSION_SECRET
   makes stored secrets undecryptable; re-enter them in settings.
   Only masked status ever leaves the server.
   MAIL_TRANSPORT=stub makes sends succeed locally with a stub
   provider id and no network call (tests / preview). */
const crypto = require('crypto');

const DEFAULT_MAIL = {
  from: '', replyTo: '', customerFrom: '', inboundAddress: '',
  notifyEmail: '', notifyOnNewRequest: true,
  apiKeyEnc: '', webhookSecretEnc: ''
};

function encKey() {
  const secret = process.env.SESSION_SECRET || 'waleed-in-dev-only-fallback';
  return crypto.scryptSync(secret, 'waleed-in-mail-v1', 32);
}
function encryptSecret(plain) {
  if (!plain) return '';
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', encKey(), iv);
  const ct = Buffer.concat([cipher.update(String(plain), 'utf8'), cipher.final()]);
  return ['v1', iv.toString('base64url'), cipher.getAuthTag().toString('base64url'),
    ct.toString('base64url')].join('.');
}
function decryptSecret(enc) {
  if (!enc) return '';
  try {
    const [v, iv, tag, ct] = String(enc).split('.');
    if (v !== 'v1') return '';
    const decipher = crypto.createDecipheriv('aes-256-gcm', encKey(), Buffer.from(iv, 'base64url'));
    decipher.setAuthTag(Buffer.from(tag, 'base64url'));
    return Buffer.concat([decipher.update(Buffer.from(ct, 'base64url')), decipher.final()]).toString('utf8');
  } catch { return ''; }
}
const mask = plain => plain ? '••••••' + String(plain).slice(-4) : '';
function secretStatus(enc) {
  const plain = decryptSecret(enc);
  return { set: !!enc && !!plain, masked: mask(plain) };
}
function mailSettings(d) {
  return { ...DEFAULT_MAIL, ...((d.settings || {}).mail || {}) };
}
function publicMailSettings(d, siteUrl) {
  const m = mailSettings(d);
  const apiKey = secretStatus(m.apiKeyEnc);
  const webhookSecret = secretStatus(m.webhookSecretEnc);
  return {
    from: m.from, replyTo: m.replyTo, customerFrom: m.customerFrom,
    inboundAddress: m.inboundAddress, notifyEmail: m.notifyEmail,
    notifyOnNewRequest: m.notifyOnNewRequest !== false,
    apiKey, webhookSecret,
    configured: apiKey.set && !!(m.from || m.customerFrom),
    inboundConfigured: webhookSecret.set && !!m.inboundAddress,
    webhookUrl: (siteUrl || '') + '/api/webhooks/resend',
    transport: process.env.MAIL_TRANSPORT === 'stub' ? 'stub' : 'resend'
  };
}

/* Arabic error mapping, incl. the domain-not-verified case that bit NX. */
function mapResendError(status, payload) {
  const raw = String((payload && (payload.message || payload.error)) || '');
  if (/not verified|domain.*verif|verify.*domain/i.test(raw))
    return 'نطاق الإرسال غير موثّق في حساب Resend هذا المفتاح. وثّق النطاق وسجلات DNS (SPF وDKIM) في Resend ثم أعد المحاولة.';
  if (status === 401 || status === 403 || /api key|unauthorized|restricted/i.test(raw))
    return 'مفتاح Resend مرفوض. تأكد أن المفتاح صحيح وبصلاحية الإرسال، وأن المرسل من نطاق موثّق في نفس الحساب.';
  if (status === 422 || /invalid.*(from|to|email)|validation/i.test(raw))
    return 'عنوان المرسل أو المستلم غير صالح عند Resend. راجع المرسل (من نطاق موثّق) وبريد المستلم.';
  if (status === 429) return 'تجاوزنا حد الإرسال المؤقت عند Resend. انتظر قليلاً ثم أعد المحاولة.';
  return 'فشل الإرسال عبر Resend' + (raw ? ': ' + raw.slice(0, 300) : '.');
}

/* sendMail(db, {from,to,subject,text,replyTo}) -> {ok, providerId} |
   {ok:false, error}. Never throws. */
async function sendMail(d, { from, to, subject, text, replyTo } = {}) {
  const m = mailSettings(d);
  const sender = from || m.from || m.customerFrom;
  if (!sender) return { ok: false, error: 'المرسل غير مضبوط. أضفه في الإعدادات ← البريد.' };
  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(to).trim()))
    return { ok: false, error: 'بريد المستلم غير صالح.' };
  if (process.env.MAIL_TRANSPORT === 'stub') {
    return { ok: true, providerId: 'stub_' + crypto.randomBytes(8).toString('hex'), stub: true };
  }
  const key = decryptSecret(m.apiKeyEnc);
  if (!key) return { ok: false, error: 'مفتاح Resend غير مضبوط. أضفه في الإعدادات ← البريد.' };
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'User-Agent': 'waleed-in/2.0 (+https://waleed.in)' },
      body: JSON.stringify({ from: sender, to: [String(to).trim()], subject: String(subject || ''),
        text: String(text || ''), ...(replyTo ? { reply_to: replyTo } : {}) })
    });
    const payload = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, error: mapResendError(r.status, payload), status: r.status };
    return { ok: true, providerId: payload.id || '' };
  } catch (e) {
    return { ok: false, error: 'تعذر الاتصال بـ Resend: ' + String(e.message || e).slice(0, 200) };
  }
}

/* Svix webhook signature (Resend uses Svix): secret is whsec_<base64>;
   signed content is "<id>.<timestamp>.<raw body>", HMAC-SHA256 base64;
   header carries space-separated "v1,<sig>" entries. */
function verifySvix(secret, headers, rawBody) {
  if (!secret) return true; // no secret configured: nothing to verify against
  const id = headers['svix-id'], ts = headers['svix-timestamp'], sigHeader = headers['svix-signature'];
  if (!id || !ts || !sigHeader) return false;
  const tsNum = Number(ts);
  if (!Number.isFinite(tsNum) || Math.abs(Date.now() / 1000 - tsNum) > 300) return false;
  const keyBytes = secret.startsWith('whsec_')
    ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret, 'utf8');
  const expected = crypto.createHmac('sha256', keyBytes)
    .update(`${id}.${ts}.${rawBody}`).digest('base64');
  return String(sigHeader).split(' ').some(part => {
    const sig = part.includes(',') ? part.split(',')[1] : part;
    const a = Buffer.from(sig || ''), b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

module.exports = { DEFAULT_MAIL, encryptSecret, decryptSecret, mask, secretStatus,
  mailSettings, publicMailSettings, mapResendError, sendMail, verifySvix };
