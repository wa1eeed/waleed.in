/* waleed.in motion system — techniques adapted from FIQTOR (MIT):
   dot portrait physics, spotlight, magnetic, tilt/glow, marquee,
   column curtain, hide-on-scroll nav. Original code, ink+gold identity. */
(function(){
"use strict";
document.documentElement.classList.add('js');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
requestAnimationFrame(function(){document.body.classList.add('ready');});
/* spotlight */
if(fine&&!reduce){
 var spot=document.createElement('div');spot.className='spot';spot.setAttribute('aria-hidden','true');
 document.body.appendChild(spot);
 addEventListener('pointermove',function(e){
  spot.style.setProperty('--sx',e.clientX+'px');spot.style.setProperty('--sy',e.clientY+'px');
 },{passive:true});
}
/* hide nav on scroll down */
var nav=document.querySelector('nav.dock'),lastY=scrollY;
addEventListener('scroll',function(){
 var y=scrollY;
 if(nav&&innerWidth>900)nav.classList.toggle('hide',y>320&&y>lastY);
 lastY=y;
},{passive:true});
/* reveal stagger */
document.querySelectorAll('.pcards,.gateways,.stats').forEach(function(g){
 [].forEach.call(g.children,function(c,i){c.style.setProperty('--d',(i*0.09)+'s');});
});
/* magnetic + tilt */
if(fine&&!reduce){
 document.querySelectorAll('.ctas .btn,.gate,.contact-form button').forEach(function(el){
  el.addEventListener('pointermove',function(e){
   var r=el.getBoundingClientRect();
   el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)';
  });
  el.addEventListener('pointerleave',function(){el.style.transform='';});
 });
 document.querySelectorAll('.pcard,.pj').forEach(function(el){
  el.addEventListener('pointermove',function(e){
   var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   el.style.setProperty('--mx',(x*100)+'%');el.style.setProperty('--my',(y*100)+'%');
   el.style.transform='perspective(900px) rotateX('+((0.5-y)*3)+'deg) rotateY('+((x-0.5)*3)+'deg) translateY(-4px)';
  });
  el.addEventListener('pointerleave',function(){el.style.transform='';});
 });
}
/* marquee: velocity follows scroll, parked off-screen */
var track=document.querySelector('.marquee-track');
if(track&&!reduce){
 track.innerHTML+=track.innerHTML;
 var mx=0,vel=0.6,visible=true,lastScroll=scrollY;
 new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(track);
 (function loop(){
  requestAnimationFrame(loop);
  if(!visible)return;
  var dy=scrollY-lastScroll;lastScroll=scrollY;
  vel+= (0.6+Math.min(Math.abs(dy)*0.12,4)-vel)*0.04;
  mx-=vel;
  var half=track.scrollWidth/2;
  if(-mx>=half)mx+=half;
  track.style.transform='translateX('+mx+'px)';
 })();
}
/* column curtain between pages (shortened, never gates first paint) */
if(!reduce){
 var curtain=document.createElement('div');curtain.className='curtain';curtain.setAttribute('aria-hidden','true');
 curtain.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i><span class="curtain-label"></span>';
 document.body.appendChild(curtain);
 var cols=curtain.querySelectorAll('i'),label=curtain.querySelector('.curtain-label');
 if(sessionStorage.getItem('curtain-arrive')){
  sessionStorage.removeItem('curtain-arrive');
  cols.forEach(function(c,i){c.style.transformOrigin='bottom';c.style.transform='scaleY(1)';
   c.animate([{transform:'scaleY(1)'},{transform:'scaleY(0)'}],{duration:620,delay:i*45,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});});
 }
 document.addEventListener('click',function(e){
  var a=e.target.closest('a');if(!a)return;
  var href=a.getAttribute('href')||'';
  if(e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||a.hasAttribute('download')||
     href.charAt(0)==='#'||href.indexOf('mailto:')===0||href.indexOf('tel:')===0)return;
  var url;try{url=new URL(href,location.href);}catch(_){return;}
  if(url.origin!==location.origin||url.pathname===location.pathname)return;
  e.preventDefault();
  label.textContent=document.documentElement.lang==='ar'?'وليد الحربي':'Waleed Al Harbi';
  label.animate([{opacity:0},{opacity:1}],{duration:300,delay:220,fill:'forwards'});
  cols.forEach(function(c,i){c.style.transformOrigin='top';
   c.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:480,delay:i*45,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});});
  try{sessionStorage.setItem('curtain-arrive','1');}catch(_){}
  setTimeout(function(){location.href=url.href;},760);
  setTimeout(function(){try{sessionStorage.removeItem('curtain-arrive');}catch(_){}},4000);
 },true);
}
/* dot portrait — his face, generated from his photo */
var canvas=document.getElementById('dot-portrait');
if(canvas&&!window.WALEED_PORTRAIT)document.body.classList.add('no-canvas');
if(canvas&&window.WALEED_PORTRAIT){
 var P=window.WALEED_PORTRAIT,ctx=canvas.getContext('2d');
 if(!ctx){document.body.classList.add('no-canvas');return;}
 var n=P.d.length,hx=new Float32Array(n),hy=new Float32Array(n),
     px=new Float32Array(n),py=new Float32Array(n),
     vx=new Float32Array(n),vy=new Float32Array(n),sz=new Float32Array(n);
 var W=0,H=0,pointer={x:-9999,y:-9999},burst=0,t0=performance.now(),running=true;
 function resize(){
  var r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  for(var i=0;i<n;i++){hx[i]=P.d[i][0]/P.w*W;hy[i]=P.d[i][1]/P.h*H;sz[i]=P.d[i][2];}
 }
 resize();addEventListener('resize',resize);
 for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,rad=Math.max(innerWidth,innerHeight)*.6;
  px[i]=W/2+Math.cos(a)*rad;py[i]=H/2+Math.sin(a)*rad;
  if(reduce){px[i]=hx[i];py[i]=hy[i];}}
 canvas.addEventListener('pointermove',function(e){var r=canvas.getBoundingClientRect();
  pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;});
 canvas.addEventListener('pointerleave',function(){pointer.x=-9999;pointer.y=-9999;});
 canvas.addEventListener('click',function(){burst=16;});
 new IntersectionObserver(function(es){running=es[0].isIntersecting;}).observe(canvas);
 (function frame(now){
  requestAnimationFrame(frame);
  if(!running)return;
  var light=document.documentElement.getAttribute('data-theme')==='light';
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--dot')||'#e6c887';
  var R=H*0.17,intro=Math.min((now-t0)/1600,1);
  ctx.beginPath();
  for(var i=0;i<n;i++){
   if(!reduce){
    var dx=px[i]-pointer.x,dy=py[i]-pointer.y,d2=dx*dx+dy*dy;
    if(d2<R*R&&d2>0.01){var d=Math.sqrt(d2),f=(1-d/R)*2.6;vx[i]+=dx/d*f;vy[i]+=dy/d*f;}
    if(burst>0){var bx=px[i]-W/2,by=py[i]-H/2,bd=Math.sqrt(bx*bx+by*by)||1;
     vx[i]+=bx/bd*burst*(0.4+Math.random()*0.6);vy[i]+=by/bd*burst*(0.4+Math.random()*0.6);}
    vx[i]+=(hx[i]-px[i])*0.055*intro;vy[i]+=(hy[i]-py[i])*0.055*intro;
    vx[i]*=0.84;vy[i]*=0.84;px[i]+=vx[i];py[i]+=vy[i];
   }
   var breathe=reduce?0:Math.sin(now/900+hx[i]/40)*0.6;
   var s=light?(10-sz[i])/9:sz[i]/9;
   var r=Math.max(0.5,s*(W/P.w)*0.62);
   ctx.moveTo(px[i]+r,py[i]+breathe);
   ctx.arc(px[i],py[i]+breathe,r,0,6.2832);
  }
  burst=0;
  ctx.fill();
 })(performance.now());
}
})();
