/* waleed.in — single motion/interaction file, clean rebuild 2026-12-25.
   FIQTOR design behaviour re-implemented in vanilla JS (MIT reference). */
'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer: fine)').matches;
/* theme */
$('#themeBtn')?.addEventListener('click',()=>{const h=document.documentElement;
  h.dataset.theme=h.dataset.theme==='light'?'':'light';
  try{localStorage.theme=h.dataset.theme}catch(e){} drawPortrait(true);});
/* loader: glitch wordmark, % counter, once per session */
(()=>{const l=$('#loader');if(!l)return;
  if(reduced||sessionStorage.getItem('loaded')){l.remove();return}
  sessionStorage.setItem('loaded','1');let p=0;const t0=performance.now();
  const tick=()=>{p=Math.min(90,p+Math.random()*14);
    if(performance.now()-t0>2000)p=100;
    $('#loadPct').textContent=Math.floor(p)+'%';$('#loadFill').style.width=p+'%';
    if(p<100)setTimeout(tick,110);else setTimeout(()=>{l.classList.add('done');setTimeout(()=>l.remove(),650)},180)};
  tick();})();
/* curtain page transition */
$$('a[href^="/"]').forEach(a=>a.addEventListener('click',e=>{
  if(reduced||a.target||a.hasAttribute('download'))return;
  const href=a.getAttribute('href');if(href===location.pathname)return;
  e.preventDefault();const c=$('#curtain');$('#curtainLabel').textContent=a.textContent.trim()||'Waleed';
  $$('#curtain i').forEach((el,i)=>el.style.transitionDelay=(i*45)+'ms');c.classList.add('on');
  setTimeout(()=>location.href=href,780);}));
/* nav hide on scroll down, mobile menu, scroll-spy */
let lastY=scrollY;addEventListener('scroll',()=>{const n=$('.nav');if(!n)return;
  n.classList.toggle('hide',scrollY>140&&scrollY>lastY&&!$('#mobileMenu.open'));lastY=scrollY;
  const tl=$('.tl-line');if(tl){const r=tl.parentElement.getBoundingClientRect();
    tl.style.setProperty('--tl',Math.min(1,Math.max(0,(innerHeight*.7-r.top)/r.height)));}
},{passive:true});
$('#burger')?.addEventListener('click',e=>{const m=$('#mobileMenu'),open=m.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded',open);e.currentTarget.textContent=open?'✕':'☰';});
$$('#mobileMenu a').forEach(a=>a.addEventListener('click',()=>$('#mobileMenu').classList.remove('open')));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)
  $$('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
$$('section[id]').forEach(s=>spy.observe(s));
/* split titles: chars for EN, words for AR (letter joining preserved) */
$$('[data-split]').forEach(el=>{if(reduced)return;const ar=document.documentElement.lang==='ar';
  const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){
    const parts=ar?ch.textContent.split(/(\s+)/):[...ch.textContent];
    const frag=document.createDocumentFragment();
    parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){frag.append(p);return}
      const s=document.createElement('span');s.className='char';s.textContent=p;frag.append(s)});
    ch.replaceWith(frag)}else if(ch.nodeType===1&&ch.tagName!=='BR')walk(ch)})};
  walk(el);$$('.char',el).forEach((s,i)=>s.animate(
    [{transform:'translateY(60%) rotate(4deg)',opacity:0},{transform:'none',opacity:1}],
    {duration:900,delay:Math.min(i*28,700),easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));});
/* cursor letters flee */
if(fine&&!reduced)addEventListener('pointermove',e=>{
  $$('.mega .char,.sec-title .char').forEach(s=>{const r=s.getBoundingClientRect();
    const dx=r.left+r.width/2-e.clientX,dy=r.top+r.height/2-e.clientY,d=Math.hypot(dx,dy);
    s.style.transform=d<150?`translate(${dx/d*14||0}px,${dy/d*14||0}px) skewX(${dx/d*8||0}deg) scale(1.12)`:'';
  });},{passive:true});
/* typewriter 70/35ms, 1600ms hold */
(()=>{const el=$('#typewriter');if(!el)return;const roles=JSON.parse(el.dataset.roles);
  if(reduced){el.textContent=roles[0];return}let r=0,i=0,del=false;
  const tick=()=>{const w=roles[r];el.textContent=w.slice(0,i);
    let wait=del?35:70;
    if(!del&&i===w.length){wait=1600;del=true}
    else if(del&&i===0){del=false;r=(r+1)%roles.length;wait=350}
    else i+=del?-1:1;
    setTimeout(tick,wait)};tick();})();
/* reveal + count-up */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  $$('[data-count]',e.target.parentElement||document).forEach(count);
  if(e.target.dataset.count)count(e.target)}),{threshold:.18});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4*70)+'ms';io.observe(el)});
$$('[data-count]').forEach(el=>io.observe(el));
function count(el){if(el.dataset.done)return;el.dataset.done=1;
  const raw=el.dataset.count,num=parseFloat(raw.replace(/[^0-9.]/g,'')),suf=raw.replace(/[0-9,.]/g,'');
  if(reduced||!num){el.textContent=raw;return}const t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/1500),v=num*(1-Math.pow(1-p,3));
    el.textContent=(num>=1000?Math.round(v).toLocaleString('en-US'):Math.round(v))+suf;
    if(p<1)requestAnimationFrame(step);else el.textContent=raw};
  requestAnimationFrame(step)}
/* marquee scroll velocity */
(()=>{const track=$('.marquee-track');if(!track||reduced)return;let x=0,vel=1,last=scrollY;
  addEventListener('scroll',()=>{vel=1+Math.min(6,Math.abs(scrollY-last)/14);last=scrollY},{passive:true});
  const rtl=document.documentElement.dir==='rtl';
  const loop=()=>{x-=vel;vel+=(1-vel)*.04;const half=track.scrollWidth/2;
    if(-x>=half)x+=half;track.style.transform=`translateX(${rtl?-x:x}px)`;requestAnimationFrame(loop)};
  loop();})();
/* magnetic + tilt + cursor + spotlight */
if(fine&&!reduced){
  $$('.magnetic').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
      el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.22}px)`});
    el.addEventListener('pointerleave',()=>el.style.transform='')});
  $$('[data-tilt]').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});
    el.addEventListener('pointerleave',()=>el.style.transform='')});
  const cur=$('#cursor'),spot=$('#spot');
  addEventListener('pointermove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';
    spot.style.left=e.clientX+'px';spot.style.top=e.clientY+'px';
    cur.classList.toggle('big',!!e.target.closest('a,button,.card'))},{passive:true});
}
/* dot portrait: spring physics, pointer repulsion, click burst */
let drawPortrait=()=>{};
(()=>{const cv=$('#portrait');if(!cv||!window.WALEED_PORTRAIT)return;
  const ctx=cv.getContext('2d');if(!ctx){document.body.classList.add('no-canvas');return}
  const{w,h,d}=window.WALEED_PORTRAIT,sx=cv.width/w,sy=cv.height/h;
  const pts=d.map(([x,y,t])=>({x:x*sx,y:y*sy,hx:x*sx,hy:y*sy,vx:0,vy:0,r:1+t*.55}));
  let mx=-999,my=-999;
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();
    mx=(e.clientX-r.left)*cv.width/r.width;my=(e.clientY-r.top)*cv.height/r.height});
  cv.addEventListener('pointerleave',()=>mx=my=-999);
  cv.addEventListener('click',()=>pts.forEach(p=>{const dx=p.x-mx,dy=p.y-my,dist=Math.hypot(dx,dy)||1;
    if(dist<190){p.vx+=dx/dist*7;p.vy+=dy/dist*7}}));
  drawPortrait=()=>{const light=document.documentElement.dataset.theme==='light';
    ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle=light?'#111':'#f4f4f5';
    pts.forEach(p=>{if(!reduced){const dx=p.x-mx,dy=p.y-my,dist=Math.hypot(dx,dy);
      if(dist<90&&dist>0){p.vx+=dx/dist*1.6;p.vy+=dy/dist*1.6}
      p.vx+=(p.hx-p.x)*.045;p.vy+=(p.hy-p.y)*.045;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()});
    if(!reduced)requestAnimationFrame(()=>drawPortrait())};
  drawPortrait();})();
/* gates + classified contact form (mailto delivery, classified intent) */
$$('.gate').forEach(g=>g.addEventListener('click',()=>{
  $$('.gate').forEach(x=>x.classList.toggle('sel',x===g));
  const sel=$('#contactForm select');if(sel)sel.value=g.dataset.intent;
  $('#contactForm')?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});}));
$('#contactForm')?.addEventListener('submit',e=>{e.preventDefault();
  const f=new FormData(e.target);
  const subject=encodeURIComponent(`[${f.get('intent')}] ${f.get('name')} — waleed.in`);
  const body=encodeURIComponent(`${f.get('message')}\n\n${f.get('name')} · ${f.get('org')||''}\n${f.get('email')}`);
  location.href=`mailto:w@waleed.in?subject=${subject}&body=${body}`;});
/* share, clock, year */
$('#shareBtn')?.addEventListener('click',async()=>{const data={title:document.title,url:location.href};
  if(navigator.share)try{await navigator.share(data)}catch(e){}
  else{await navigator.clipboard?.writeText(location.href);$('#shareBtn').textContent='✓'}});
$('#year')&&($('#year').textContent=new Date().getFullYear());
const clock=$('#clock');if(clock){const upd=()=>clock.textContent=
  new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Riyadh'}).format(new Date());
  upd();setInterval(upd,30000)}
/* admin subset: section switch + tabs, honest prototype state */
$$('[data-admin-nav]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-admin-nav]').forEach(x=>x.classList.toggle('sel',x===b));
  $$('[data-admin-panel]').forEach(p=>p.hidden=p.dataset.adminPanel!==b.dataset.adminNav)}));
$$('.tabs').forEach(t=>$$('button',t).forEach(b=>b.addEventListener('click',()=>{
  $$('button',t).forEach(x=>x.classList.toggle('sel',x===b));
  const note=t.parentElement.querySelector('.tab-note');if(note)note.textContent=b.dataset.note||''})));
