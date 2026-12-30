'use strict';
/* Provider-agnostic LLM layer for the site agent.
   Key comes from the environment only (AI_API_KEY, or the provider's own
   OPENAI_API_KEY / ANTHROPIC_API_KEY). It is never stored in the database,
   never returned to a browser, and never logged. Without a key the agent
   stays on the labelled deterministic preview. */
function config(settings) {
  const ai = (settings && settings.ai) || {};
  const provider = String(ai.provider || process.env.AI_PROVIDER || 'openai').toLowerCase();
  const model = String(ai.model || process.env.AI_MODEL || '');
  const baseUrl = String(ai.baseUrl || process.env.AI_BASE_URL ||
    (provider === 'anthropic' ? 'https://api.anthropic.com' : 'https://api.openai.com/v1')).replace(/\/$/, '');
  const key = process.env.AI_API_KEY ||
    (provider === 'anthropic' ? process.env.ANTHROPIC_API_KEY : process.env.OPENAI_API_KEY) || '';
  return {
    provider, model, baseUrl, hasKey: !!key, key,
    monthlyTokenCap: Number(ai.monthlyTokenCap) || 200000,
    maxOutputTokens: Math.min(Number(ai.maxOutputTokens) || 600, 1500),
    ratePerHour: Number(ai.ratePerHour) || 30
  };
}
function monthKey() { return new Date().toISOString().slice(0, 7); }
function usage(settings) {
  const u = (settings && settings.aiUsage) || {};
  return u.month === monthKey() ? u : { month: monthKey(), tokens: 0, requests: 0 };
}
async function ask({ settings, system, user }) {
  const c = config(settings);
  if (!c.hasKey || !c.model) return null;
  const u = usage(settings);
  if (u.tokens >= c.monthlyTokenCap) return null; // cap reached: preview fallback
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  try {
    let text = '', tokens = 0;
    if (c.provider === 'anthropic') {
      const r = await fetch(`${c.baseUrl}/v1/messages`, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'content-type': 'application/json', 'user-agent': 'waleed-in/2.0 (+https://waleed.in)', 'x-api-key': c.key, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: c.model, max_tokens: c.maxOutputTokens, system,
          messages: [{ role: 'user', content: user }] })
      });
      if (!r.ok) return null;
      const j = await r.json();
      text = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
      tokens = (j.usage?.input_tokens || 0) + (j.usage?.output_tokens || 0);
    } else { /* OpenAI-compatible: OpenAI, OpenRouter, Groq, Together, local gateways */
      const r = await fetch(`${c.baseUrl}/chat/completions`, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'content-type': 'application/json', 'user-agent': 'waleed-in/2.0 (+https://waleed.in)', authorization: `Bearer ${c.key}` },
        body: JSON.stringify({ model: c.model, max_tokens: c.maxOutputTokens, temperature: 0.3,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
      });
      if (!r.ok) return null;
      const j = await r.json();
      text = String(j.choices?.[0]?.message?.content || '').trim();
      tokens = j.usage?.total_tokens || 0;
    }
    if (!text) return null;
    return { text, tokens, provider: c.provider, model: c.model };
  } catch { return null; } finally { clearTimeout(timer); }
}
module.exports = { config, usage, monthKey, ask };
