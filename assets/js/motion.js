/* waleed.in — FIQTOR motion system applied itself (MIT, THIRD-PARTY-NOTICES).
   Mirrors FIQTOR v3.3.0 components in vanilla JS (static stack, no build):
   Loader.tsx (glitch wordmark, %, bar, once per session, column curtain),
   Hero.tsx (char/word split intro, cursor-reactive letters, parallax),
   GlobalEffects.tsx (spotlight, custom cursor, tilt, magnetic),
   useReveal.tsx (reveals, interactive titles, typewriter, count-up, clock),
   Navbar.tsx (scrolled bar, hide on scroll, pill, burger circle menu).
   Arabic: word-level splits only, so letter joining is never broken.
   Reduced motion: no loader, no cursor, everything visible statically. */
(function(){
"use strict";
var doc=document,root=doc.documentElement,body=doc.body;
root.classList.add('js');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var isAR=(root.lang||'en').indexOf('ar')===0;
var EASE='cubic-bezier(.76,0,.24,1)';
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);
 if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){return null;}}
function $(s,c){return (c||doc).querySelector(s);}
function $$(s,c){return [].slice.call((c||doc).querySelectorAll(s));}
var tb=doc.getElementById('tb');
if(tb)tb.addEventListener('click',function(){
 root.classList.add('theme-anim');
 setTimeout(function(){root.classList.remove('theme-anim');},400);
});
/* ---------- navbar: CTA, burger + circle menu, pill, hide/scrolled ---------- */
var nav=$('nav.dock'),linksBox=$('.nav-links');
if(nav&&linksBox){
 var navR=$('.nav-r',nav);
 var cta=doc.createElement('a');cta.className='nav-cta';
 cta.href='#contact';
 if(!doc.getElementById('contact'))cta.href=isAR?'../ar/#contact':'../en/#contact';
 if(/\/cv\/|\/projects\//.test(location.pathname))cta.href='../#contact';
 cta.textContent=isAR?'تواصل':'Contact';
 var burger=doc.createElement('button');burger.className='burger';burger.type='button';
 burger.setAttribute('aria-label',isAR?'القائمة':'Menu');burger.setAttribute('aria-expanded','false');
 burger.innerHTML='<i></i><i></i>';
 if(navR){navR.appendChild(cta);navR.appendChild(burger);}
 var pill=doc.createElement('i');pill.className='pill-bg';pill.setAttribute('aria-hidden','true');
 linksBox.insertBefore(pill,linksBox.firstChild);
 var navLinks=$$('a',linksBox);
 function movePill(a){
  if(!a){pill.style.opacity='0';return;}
  pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';pill.style.opacity='1';
 }
 function activeLink(){return $('.nav-links a[aria-current="page"]')||$('.nav-links a.active');}
 navLinks.forEach(function(a){
  a.addEventListener('pointerenter',function(){movePill(a);});
  a.addEventListener('focus',function(){movePill(a);});
 });
 linksBox.addEventListener('pointerleave',function(){movePill(activeLink());});
 requestAnimationFrame(function(){movePill(activeLink());});
 addEventListener('resize',function(){movePill(activeLink());},{passive:true});
 var mmenu=doc.createElement('div');mmenu.className='mmenu';mmenu.id='mmenu';
 mmenu.setAttribute('aria-label',isAR?'قائمة الجوال':'Mobile menu');mmenu.setAttribute('aria-hidden','true');
 navLinks.forEach(function(a,i){
  var m=doc.createElement('a');m.href=a.getAttribute('href');
  m.textContent=(a.querySelector('span')||a).textContent.trim();
  m.style.setProperty('--i',i);m.tabIndex=-1;
  m.addEventListener('click',function(){toggleMenu(false);});
  mmenu.appendChild(m);
 });
 body.appendChild(mmenu);
 function toggleMenu(open){
  burger.classList.toggle('open',open);mmenu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',open?'true':'false');
  mmenu.setAttribute('aria-hidden',open?'false':'true');
  $$('a',mmenu).forEach(function(a){a.tabIndex=open?0:-1;});
  body.style.overflow=open?'hidden':'';
 }
 burger.addEventListener('click',function(){toggleMenu(!mmenu.classList.contains('open'));});
 doc.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&mmenu.classList.contains('open')){toggleMenu(false);burger.focus();}
 });
 matchMedia('(min-width:901px)').addEventListener('change',function(e){if(e.matches)toggleMenu(false);});
 var lastY=scrollY;
 addEventListener('scroll',function(){
  var y=scrollY;
  nav.classList.toggle('sc',y>40);
  if(!mmenu.classList.contains('open'))nav.classList.toggle('hide',y>lastY&&y>320);
  lastY=y;
 },{passive:true});
}
/* ---------- loader + column curtain (FIQTOR Loader.tsx) ---------- */
var pt=doc.createElement('div');pt.className='pt';pt.setAttribute('aria-hidden','true');
pt.innerHTML='<div class="pt-cols"><i></i><i></i><i></i><i></i><i></i><i></i></div>'+
 '<div class="pt-lbl"></div>'+
 '<div class="pt-ld" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">'+
 '<div class="fiqtor-loader__word" aria-label="WALEED">'+
 '<span class="fiqtor-loader__outline" aria-hidden="true">WALEED</span>'+
 '<span class="fiqtor-loader__layer fiqtor-loader__ghost fiqtor-loader__ghost--b" aria-hidden="true">WALEED</span>'+
 '<span class="fiqtor-loader__layer fiqtor-loader__ghost fiqtor-loader__ghost--a" aria-hidden="true">WALEED</span>'+
 '<span class="fiqtor-loader__layer fiqtor-loader__hard" aria-hidden="true">WALEED</span></div>'+
 '<div class="pt-meta"><span>'+(isAR?'الرياض، السعودية':'Riyadh, Saudi Arabia')+'</span>'+
 '<b><span class="pt-pct">0</span><small>%</small></b></div></div>'+
 '<div class="pt-bar"><i></i></div>';
body.appendChild(pt);
var cols=$$('.pt-cols i',pt),lbl=$('.pt-lbl',pt),ld=$('.pt-ld',pt),
    bar=$('.pt-bar i',pt),pct=$('.pt-pct',pt);
var heroStarted=false;
function startHero(){if(heroStarted)return;heroStarted=true;
 root.classList.add('hero-ready');doc.dispatchEvent(new CustomEvent('hero-start'));}
function curtainUp(done){
 cols.forEach(function(c,i){
  c.style.transformOrigin='top';
  c.animate([{transform:'scaleY(1)'},{transform:'scaleY(0)'}],
   {duration:620,delay:i*45,easing:EASE,fill:'forwards'});
 });
 setTimeout(function(){pt.classList.remove('on','ld');root.classList.remove('ld','pt-in');
  if(done)done();},620+5*45+60);
}
var arriving=ss('pt'),seen=ss('seen');
if(reduce){ss('pt',null);startHero();}
else if(arriving){
 ss('pt',null);lbl.textContent=arriving;root.classList.add('pt-in');pt.classList.add('on');
 cols.forEach(function(c){c.style.transform='scaleY(1)';});
 setTimeout(startHero,330);
 setTimeout(function(){
  lbl.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'});
  curtainUp();
 },420);
}
else if(!seen){
 ss('seen','1');root.classList.add('ld');pt.classList.add('on','ld');
 cols.forEach(function(c){c.style.transform='scaleY(1)';});
 var t0=performance.now(),loaded=doc.readyState==='complete',progress=0;
 addEventListener('load',function(){loaded=true;});
 var MIN=2000,HOLD=90;
 (function tick(now){
  var elapsed=now-t0;
  var timeTarget=Math.min(HOLD,(elapsed/MIN)*HOLD);
  var target=(loaded&&elapsed>=MIN)||elapsed>7000?100:timeTarget;
  progress+=(target-progress)*0.12;
  if(target===100&&progress>99.4)progress=100;
  ld.style.setProperty('--e',(progress*1.1).toFixed(2)+'%');
  ld.setAttribute('aria-valuenow',String(Math.round(progress)));
  pct.textContent=String(Math.round(progress));
  bar.style.transform='scaleX('+(progress/100)+')';
  if(progress<100){requestAnimationFrame(tick);return;}
  ld.style.setProperty('--e','110%');bar.style.transform='scaleX(1)';
  setTimeout(function(){
   ld.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-24px)'}],
    {duration:420,easing:EASE,fill:'forwards'});
   setTimeout(function(){startHero();curtainUp();},180);
  },160);
 })(t0);
 setTimeout(function(){if(root.classList.contains('ld')){startHero();curtainUp();}},9000);
}
else startHero();
if(!reduce){
 var busy=false;
 doc.addEventListener('click',function(e){
  var a=e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
  var href=a.getAttribute('href')||'';
  if(e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||
     a.hasAttribute('download')||href.charAt(0)==='#'||
     href.indexOf('mailto:')===0||href.indexOf('tel:')===0||a.hasAttribute('data-no-transition'))return;
  var url;try{url=new URL(href,location.href);}catch(_){return;}
  if(url.origin!==location.origin)return;
  if(url.pathname===location.pathname&&url.search===location.search)return;
  if(busy)return;busy=true;
  e.preventDefault();
  var label=isAR?'وليد الحربي':'Waleed';
  if(/\/cv\//.test(url.pathname))label=isAR?'السيرة':'CV';
  else if(/\/projects\//.test(url.pathname))label=isAR?'المشاريع':'Projects';
  else if(/\/admin\//.test(url.pathname))label=isAR?'اللوحة':'Admin';
  ss('pt',label);
  pt.classList.add('on');lbl.textContent=label;
  cols.forEach(function(c,i){
   c.style.transformOrigin='bottom';
   c.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],
    {duration:560,delay:i*45,easing:EASE,fill:'forwards'});
  });
  lbl.animate([{opacity:0},{opacity:1}],{duration:300,delay:300,fill:'forwards'});
  setTimeout(function(){location.href=url.href;},560+5*45+120);
  setTimeout(function(){busy=false;ss('pt',null);},4500);
 },true);
 addEventListener('pageshow',function(e){
  if(e.persisted){busy=false;pt.classList.remove('on','ld');
   root.classList.remove('ld','pt-in');body.style.overflow='';}
 });
}
/* ---------- hero intro: splits, GSAP-style timeline, cursor letters, parallax ---------- */
function splitLine(line){
 var txt=line.textContent;var chars=[];
 if(isAR){ /* word-level: Arabic joining preserved */
  line.textContent='';
  txt.trim().split(/\s+/).forEach(function(w,i,arr){
   var s=doc.createElement('span');s.className='char';s.textContent=w;
   line.appendChild(s);chars.push(s);
   if(i<arr.length-1)line.appendChild(doc.createTextNode(' '));
  });
  return chars;
 }
 line.textContent='';
 txt.split(' ').forEach(function(w,wi,arr){
  var word=doc.createElement('span');word.className='word';
  Array.from(w).forEach(function(c){
   var s=doc.createElement('span');s.className='char';s.textContent=c;
   word.appendChild(s);chars.push(s);
  });
  line.appendChild(word);
  if(wi<arr.length-1)line.appendChild(doc.createTextNode(' '));
 });
 return chars;
}
function splitWords(el){
 var txt=el.textContent.trim();el.textContent='';
 return txt.split(/\s+/).map(function(w,i,arr){
  var s=doc.createElement('span');s.className='w';
  s.textContent=w+(isAR?'':(i<arr.length-1?' ':''));
  el.appendChild(s);
  if(isAR&&i<arr.length-1)el.appendChild(doc.createTextNode(' '));
  return s;
 });
}
var hero=$('.hero'),titleChars=[];
if(hero&&$('.side',hero)){
 var leftTitle=[],rightTitle=[],leftLead=[],rightLead=[];
 $$('[data-split="lines"]',hero).forEach(function(h,hi){
  var chars=[];
  $$('.line',h).forEach(function(l){chars=chars.concat(splitLine(l));});
  titleChars=titleChars.concat(chars);
  if(hi===0)leftTitle=chars;else rightTitle=chars;
 });
 $$('[data-split="words"]',hero).forEach(function(el,i){
  var w=splitWords(el);if(i===0)leftLead=w;else rightLead=w;
 });
 var eyebrow=$('.eyebrow',hero),rot=$('.hero-rot',hero),stats=$('.hero-stats',hero),
     tags=$$('.tag',hero),ctaRow=$('.ctas',hero),socialBtns=$$('.social .soc',hero),
     hub=$('.hsb-hub',hero),hint=$('.scroll-hint',hero),portrait=$('.portrait-wrap',hero),
     kicker=$('.kicker',hero),saveRow=$('.save-row',hero);
 function setHidden(el,css){if(el)Object.assign(el.style,css);}
 function anim(els,frames,delay,dur,stagger,ease){
  els.filter(Boolean).forEach(function(el,i){
   el.animate(frames,{duration:dur||900,delay:(delay||0)+i*(stagger||0),
    easing:ease||'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
  });
 }
 if(!reduce){
  leftTitle.forEach(function(c){setHidden(c,{transform:'translateY(115%) rotate(7deg)',opacity:'0'});});
  rightTitle.forEach(function(c){setHidden(c,{transform:'translateY(115%) rotate(-7deg)',opacity:'0'});});
  leftLead.concat(rightLead).forEach(function(w){setHidden(w,{opacity:'0',transform:'translateY(16px)',filter:'blur(8px)'});});
  [eyebrow,ctaRow,hint,rot,stats,kicker,saveRow].forEach(function(el){
   setHidden(el,{opacity:'0',transform:'translateY(18px)'});});
  tags.forEach(function(t){setHidden(t,{opacity:'0',transform:'scale(.8) translateY(10px)'});});
  socialBtns.forEach(function(b){setHidden(b,{opacity:'0',transform:'scale(.5) translateY(14px)'});});
  setHidden(hub,{opacity:'0',transform:'translateX(-10px)'});
  setHidden(portrait,{opacity:'0',transform:'scale(1.07)'});
  var played=false;
  function play(){
   if(played)return;played=true;
   var F={opacity:'1',transform:'none',filter:'blur(0px)'};
   anim([portrait],[{opacity:0,transform:'scale(1.07)'},{opacity:1,transform:'scale(1)'}],0,1800,0,'cubic-bezier(.22,1,.36,1)');
   anim([eyebrow],[{opacity:0,transform:'translateY(18px)'},F],250,900);
   anim(leftTitle,[{opacity:0,transform:'translateY(115%) rotate(7deg)'},F],400,1150,28);
   anim(leftLead,[{opacity:0,transform:'translateY(16px)',filter:'blur(8px)'},F],1100,800,45);
   anim([rot],[{opacity:0,transform:'translateY(18px)'},F],1500,800);
   anim([stats,kicker],[{opacity:0,transform:'translateY(18px)'},F],1700,800,120);
   anim(rightTitle,[{opacity:0,transform:'translateY(115%) rotate(-7deg)'},F],700,1150,30);
   anim(rightLead,[{opacity:0,transform:'translateY(16px)',filter:'blur(8px)'},F],1400,800,40);
   anim(tags,[{opacity:0,transform:'scale(.8) translateY(10px)'},F],1800,700,100,'cubic-bezier(.34,1.56,.64,1)');
   anim([ctaRow],[{opacity:0,transform:'translateY(18px)'},F],2000,800);
   anim(socialBtns,[{opacity:0,transform:'scale(.5) translateY(14px)'},F],2150,550,60,'cubic-bezier(.34,1.56,.64,1)');
   anim([hub,saveRow],[{opacity:0,transform:'translateY(18px)'},F],2450,600,120);
   anim([hint],[{opacity:0,transform:'translateX(-50%) translateY(18px)'},
    {opacity:1,transform:'translateX(-50%)'}],2500,800);
   setTimeout(function(){
    $$('.line',hero).forEach(function(l){l.style.overflow='visible';});
    hero.classList.add('intro-done');
    titleChars.forEach(function(c){c.style.transform='';c.style.opacity='';});
   },2400);
   /* safety net: never leave hero transparent */
   setTimeout(function(){
    $$('.char,.lead .w,.tag,.eyebrow,.hero-rot,.hero-stats,.ctas,.social .soc,.hsb-hub,.kicker,.save-row',hero)
     .forEach(function(el){if(getComputedStyle(el).opacity==='0'){el.style.opacity='1';el.style.transform='none';}});
   },6000);
  }
  if(heroStarted)play();else doc.addEventListener('hero-start',play);
  /* cursor-reactive big letters (FIQTOR Hero onMove, R=150) */
  if(fine){
   addEventListener('pointermove',function(e){
    if(!hero.classList.contains('intro-done'))return;
    titleChars.forEach(function(c){
     var b=c.getBoundingClientRect();
     var dx=e.clientX-(b.left+b.width/2),dy=e.clientY-(b.top+b.height/2);
     var f=Math.max(0,1-Math.hypot(dx,dy)/150);
     c.style.transition='transform .45s cubic-bezier(.22,1,.36,1)';
     c.style.transform=f?'translateY('+(-f*14)+'px) skewX('+(f*-10*Math.sign(dx||1))+'deg) scale('+(1+f*.12)+')':'';
    });
   },{passive:true});
   hero.addEventListener('pointerleave',function(){
    titleChars.forEach(function(c){c.style.transform='';});
   });
  }
  /* scroll parallax (desktop fine-pointer only, like FIQTOR touch skip) */
  if(fine){
   var left=$('.side.left',hero),right=$('.side.right',hero),
       canvas=portrait?$('canvas',portrait):null,ticking=false;
   addEventListener('scroll',function(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
     ticking=false;
     var p=Math.min(1,Math.max(0,scrollY/Math.max(1,hero.offsetHeight)));
     if(left){left.style.translate=(-14*p)+'% 0';left.style.opacity=String(1-p);}
     if(right){right.style.translate=(14*p)+'% 0';right.style.opacity=String(1-p);}
     if(canvas)canvas.style.transform='translateY('+(6*p)+'%) scale('+(1+.06*p)+')';
     if(hint&&hero.classList.contains('intro-done'))
      hint.style.opacity=String(Math.max(0,1-scrollY/200));
    });
   },{passive:true});
  }
 }
}
/* ---------- typewriter (FIQTOR useTypewriter timings) ---------- */
$$('[data-typewriter]').forEach(function(el){
 var words=el.getAttribute('data-typewriter').split('|');
 if(reduce){el.textContent=words[0];return;}
 var wi=0,ci=words[0].length,del=true;
 el.textContent=words[0];
 (function tick(){
  var w=words[wi];
  ci+=del?-1:1;
  el.textContent=Array.from(w).slice(0,ci).join('');
  var d=del?35:70;
  if(!del&&ci>=Array.from(w).length){del=true;d=1600;}
  else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=320;}
  setTimeout(tick,d);
 })();
});
/* ---------- interactive section titles (FIQTOR InteractiveTitle) ---------- */
$$('.sec-title,[data-tt]').forEach(function(el){
 if(el.querySelector('.tw'))return;
 var text=el.textContent.trim();if(!text)return;
 el.setAttribute('aria-label',text);
 el.classList.add('tt');el.textContent='';
 var idx=0;
 text.split(/\s+/).forEach(function(w,wi,arr){
  var tw=doc.createElement('span');tw.className='tw';tw.setAttribute('aria-hidden','true');
  var units=isAR?[w]:Array.from(w);
  units.forEach(function(u){
   var tc=doc.createElement('span');tc.className='tc';tc.textContent=u;
   tc.style.setProperty('--i',idx++);tw.appendChild(tc);
  });
  el.appendChild(tw);
  if(wi<arr.length-1)el.appendChild(doc.createTextNode(' '));
 });
 if(reduce){el.classList.add('in','done');return;}
 var io=new IntersectionObserver(function(es){
  es.forEach(function(en){
   if(!en.isIntersecting)return;io.disconnect();
   el.classList.add('in');
   setTimeout(function(){el.classList.add('done');},1000+idx*22);
  });
 },{threshold:.4});
 io.observe(el);
 if(fine){
  el.addEventListener('pointermove',function(e){
   if(!el.classList.contains('done'))return;
   $$('.tc',el).forEach(function(c){
    var r=c.getBoundingClientRect();
    var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    var f=Math.max(0,1-Math.hypot(dx,dy)/150);
    c.style.setProperty('--f',f.toFixed(3));
   });
  },{passive:true});
  el.addEventListener('pointerleave',function(){
   $$('.tc',el).forEach(function(c){c.style.setProperty('--f',0);});
  });
 }
});
/* ---------- reveal stagger groups ---------- */
$$('.pcards,.gateways,.stats,.hero-stats').forEach(function(g){
 [].forEach.call(g.children,function(c,i){c.style.setProperty('--d',(i*0.09)+'s');});
});
/* ---------- global effects: spotlight, cursor, tilt, magnetic ---------- */
if(fine&&!reduce){
 var spot=doc.createElement('div');spot.className='spot';spot.setAttribute('aria-hidden','true');
 var ring=doc.createElement('div');ring.className='cur';ring.setAttribute('aria-hidden','true');
 ring.innerHTML='<span></span>';
 var dot=doc.createElement('div');dot.className='cur-d';dot.setAttribute('aria-hidden','true');
 body.appendChild(spot);body.appendChild(ring);body.appendChild(dot);
 var pos={x:innerWidth/2,y:-400},rp={x:pos.x,y:pos.y};
 addEventListener('pointermove',function(e){
  pos.x=e.clientX;pos.y=e.clientY;
  ring.classList.add('on');dot.classList.add('on');
  dot.style.transform='translate('+pos.x+'px,'+pos.y+'px)';
 },{passive:true});
 doc.addEventListener('pointerleave',function(){
  ring.classList.remove('on');dot.classList.remove('on');pos.y=-400;
 });
 (function loop(){
  requestAnimationFrame(loop);
  rp.x+=(pos.x-rp.x)*.16;rp.y+=(pos.y-rp.y)*.16;
  ring.style.transform='translate('+rp.x+'px,'+rp.y+'px)';
  spot.style.transform='translate('+(pos.x-260)+'px,'+(pos.y-260)+'px)';
 })();
 var INT='a,button,[role="button"],input,textarea,select,summary,label,.marquee span';
 doc.addEventListener('pointerover',function(e){
  var t=e.target;
  var view=t.closest?t.closest('.pcard,[data-cur]'):null;
  var inter=t.closest?t.closest(INT):null;
  ring.classList.toggle('v',!!view);
  ring.classList.toggle('h',!!inter&&!view);
  var span=ring.firstElementChild;
  if(span)span.textContent=view?(isAR?'عرض':'View'):'';
 },{passive:true});
 addEventListener('pointerdown',function(){ring.classList.add('dn');},{passive:true});
 addEventListener('pointerup',function(){ring.classList.remove('dn');},{passive:true});
 /* tilt + magnetic (FIQTOR GlobalEffects selectors/factors) */
 var TILT='.pcard,.pj,.role-box,.gate,.cert,.stat,.keyfacts';
 var MAG='.cta,.btn,.nav-cta,.brand,.contact-form button,.hsb-hub,.social .soc';
 var tcur=null,mcur=null;
 function resetT(el){if(el){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');}}
 doc.addEventListener('pointermove',function(e){
  if(e.pointerType!=='mouse')return;
  var t=e.target.closest?e.target.closest(TILT):null;
  if(t!==tcur){resetT(tcur);tcur=t;}
  if(t){
   var r=t.getBoundingClientRect();
   var x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   t.style.setProperty('--mx',(x*100)+'%');t.style.setProperty('--my',(y*100)+'%');
   t.style.setProperty('--rx',((0.5-y)*6).toFixed(2)+'deg');
   t.style.setProperty('--ry',((x-0.5)*6).toFixed(2)+'deg');
  }
  var m=e.target.closest?e.target.closest(MAG):null;
  if(m!==mcur){if(mcur)mcur.style.transform='';mcur=m;}
  if(m){
   var mr=m.getBoundingClientRect();
   var dx=e.clientX-(mr.left+mr.width/2),dy=e.clientY-(mr.top+mr.height/2);
   m.style.transform='translate('+(dx*0.22)+'px,'+(dy*0.3)+'px)';
  }
 },{passive:true});
 doc.addEventListener('pointerleave',function(){
  resetT(tcur);if(mcur)mcur.style.transform='';tcur=mcur=null;
 });
}
/* ---------- marquee: velocity follows scroll, parked off-screen ---------- */
var track=$('.marquee-track');
if(track&&!reduce){
 track.innerHTML+=track.innerHTML;
 var mx=0,vel=0.6,visible=true,lastScroll=scrollY;
 new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(track);
 (function mloop(){
  requestAnimationFrame(mloop);
  if(!visible)return;
  var dy=scrollY-lastScroll;lastScroll=scrollY;
  vel+=(0.6+Math.min(Math.abs(dy)*0.12,4)-vel)*0.04;
  mx-=vel;
  var half=track.scrollWidth/2;
  if(half>0&&-mx>=half)mx+=half;
  track.style.transform='translateX('+mx+'px)';
 })();
}
/* ---------- career timeline progress + active dot ---------- */
var tl=$('.timeline');
if(tl){
 var roles=$$('.role',tl);
 function updTl(){
  var r=tl.getBoundingClientRect(),vh=innerHeight;
  var p=Math.min(1,Math.max(0,(vh*0.55-r.top)/Math.max(1,r.height)));
  tl.style.setProperty('--p',p.toFixed(4));
  roles.forEach(function(role){
   var rr=role.getBoundingClientRect();
   role.classList.toggle('act',rr.top<vh*0.6&&rr.bottom>vh*0.35);
  });
 }
 addEventListener('scroll',function(){requestAnimationFrame(updTl);},{passive:true});
 updTl();
}
/* ---------- count-up stats (FIQTOR useCountUp, 1500ms ease-out cubic) ---------- */
$$('.hero-stats b,.stat b').forEach(function(el){
 var m=el.textContent.trim().match(/^([\d,]+)(.*)$/);if(!m||reduce)return;
 var target=parseInt(m[1].replace(/,/g,''),10),suffix=m[2]||'';
 var io=new IntersectionObserver(function(es){
  if(!es[0].isIntersecting)return;io.disconnect();
  var t0=performance.now();
  (function tick(now){
   var p=Math.min(1,(now-t0)/1500);
   var n=Math.round(target*(1-Math.pow(1-p,3)));
   el.textContent=n.toLocaleString('en-US')+suffix;
   if(p<1)requestAnimationFrame(tick);
  })(t0);
 },{threshold:.6});
 io.observe(el);
});
/* ---------- footer Riyadh clock (FIQTOR useLocalClock) ---------- */
var foot=$('footer .wrap');
if(foot&&!$('.copy-clk',foot)){
 var clk=doc.createElement('span');clk.className='copy-clk';
 clk.innerHTML='<i aria-hidden="true"></i><span></span>';
 foot.appendChild(clk);
 var fmt=new Intl.DateTimeFormat(isAR?'ar-SA':'en-GB',
  {hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Riyadh'});
 function setClk(){clk.lastElementChild.textContent=
  fmt.format(new Date()).replace('.',':')+(isAR?' الرياض':' Riyadh');}
 setClk();setInterval(setClk,15000);
}
/* ---------- dot portrait physics (FIQTOR DotPortrait behaviour) ---------- */
var canvas=doc.getElementById('dot-portrait');
if(canvas&&!window.WALEED_PORTRAIT)body.classList.add('no-canvas');
if(canvas&&window.WALEED_PORTRAIT){
 var P=window.WALEED_PORTRAIT,ctx=canvas.getContext('2d');
 if(!ctx){body.classList.add('no-canvas');}
 else{
  var n=P.d.length,hx=new Float32Array(n),hy=new Float32Array(n),
      px=new Float32Array(n),py=new Float32Array(n),
      vx=new Float32Array(n),vy=new Float32Array(n),sz=new Float32Array(n);
  var W=0,H=0,pointer={x:-9999,y:-9999},burst=0,t0p=performance.now(),running=true;
  function resize(){
   var r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
   W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;
   ctx.setTransform(dpr,0,0,dpr,0,0);
   for(var i=0;i<n;i++){hx[i]=P.d[i][0]/P.w*W;hy[i]=P.d[i][1]/P.h*H;sz[i]=P.d[i][2];}
  }
  resize();addEventListener('resize',resize);
  for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,
   rad=Math.max(innerWidth,innerHeight)*.6;
   px[i]=W/2+Math.cos(a)*rad;py[i]=H/2+Math.sin(a)*rad;
   if(reduce){px[i]=hx[i];py[i]=hy[i];}}
  canvas.addEventListener('pointermove',function(e){
   var r=canvas.getBoundingClientRect();
   pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;});
  canvas.addEventListener('pointerleave',function(){pointer.x=-9999;pointer.y=-9999;});
  canvas.addEventListener('click',function(){burst=16;});
  new IntersectionObserver(function(es){running=es[0].isIntersecting;}).observe(canvas);
  (function frame(now){
   requestAnimationFrame(frame);
   if(!running||W===0)return;
   var light=root.getAttribute('data-theme')==='light';
   ctx.clearRect(0,0,W,H);
   ctx.fillStyle=light?'#0a0a0a':'#ffffff';
   var R=H*0.17,intro=Math.min((now-t0p)/1600,1);
   ctx.beginPath();
   for(var i=0;i<n;i++){
    if(!reduce){
     var dx=px[i]-pointer.x,dy=py[i]-pointer.y,d2=dx*dx+dy*dy;
     if(d2<R*R&&d2>0.01){var d=Math.sqrt(d2),f=(1-d/R)*2.6;
      vx[i]+=dx/d*f;vy[i]+=dy/d*f;}
     if(burst>0){var bx=px[i]-W/2,by=py[i]-H/2,bd=Math.sqrt(bx*bx+by*by)||1;
      vx[i]+=bx/bd*burst*(0.4+Math.random()*0.6);
      vy[i]+=by/bd*burst*(0.4+Math.random()*0.6);}
     vx[i]+=(hx[i]-px[i])*0.055*intro;vy[i]+=(hy[i]-py[i])*0.055*intro;
     vx[i]*=0.84;vy[i]*=0.84;px[i]+=vx[i];py[i]+=vy[i];
    }
    var breathe=reduce?0:Math.sin(now/900+hx[i]/40)*0.6;
    var s=light?(10-sz[i])/9:sz[i]/9;
    var r=Math.max(0.5,s*(W/P.w)*0.5);
    ctx.moveTo(px[i]+r,py[i]+breathe);
    ctx.arc(px[i],py[i]+breathe,r,0,6.2832);
   }
   burst=0;ctx.fill();
  })(performance.now());
 }
}
})();
