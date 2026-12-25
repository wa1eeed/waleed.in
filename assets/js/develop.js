// waleed.in interaction layer: gateways, classified contact delivery,
// privacy-respecting analytics hook, admin API client + auth gate.
// Backend is optional and configured in config.js; without it contact uses
// a classified mailto fallback and admin shows no fake live data.
(function(){
"use strict";
var cfg = window.WALEED_CONFIG || {};
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Analytics hook: only when an endpoint is configured and DNT is not set. */
function track(event, data){
  if(!cfg.analyticsEndpoint || navigator.doNotTrack === "1") return;
  var payload = JSON.stringify({event:event, path:location.pathname,
    referrer:document.referrer || "", utm:Object.fromEntries(new URLSearchParams(location.search)),
    data:data || {}, at:new Date().toISOString()});
  try{
    if(navigator.sendBeacon) navigator.sendBeacon(cfg.analyticsEndpoint, new Blob([payload],{type:"application/json"}));
    else fetch(cfg.analyticsEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:payload,keepalive:true}).catch(function(){});
  }catch(_){}
}
track("pageview");

/* Gateways */
document.querySelectorAll(".gate").forEach(function(g){
  g.addEventListener("click",function(){
    document.querySelectorAll(".gate").forEach(function(x){x.setAttribute("aria-pressed","false");});
    g.setAttribute("aria-pressed","true");
    var sel=document.getElementById("intent");
    if(sel){ sel.value=g.dataset.intent;
      document.getElementById("contact").scrollIntoView({behavior:reduced?"auto":"smooth"});
      var name=document.getElementById("cname"); if(name) name.focus({preventScroll:true});
    }
    track("gateway",{intent:g.dataset.intent});
  });
});

/* Classified contact form */
var form=document.getElementById("contact-form");
if(form){ form.addEventListener("submit",function(e){
  e.preventDefault();
  var intent=document.getElementById("intent").value;
  var name=document.getElementById("cname").value.trim();
  var org=document.getElementById("corg").value.trim();
  var msg=document.getElementById("cmsg").value.trim();
  var email=(document.getElementById("cemail")||{}).value||""; email=email.trim();
  var intentKey={"Partnership":"partnership","Executive role":"executive_role","Cooperation":"cooperation","شراكة":"partnership","دور تنفيذي":"executive_role","تعاون":"cooperation"}[intent]||intent;
  var status=document.getElementById("contact-status");
  var payload={intent:intentKey,intentLabel:intent,name:name,organization:org,email:email,message:msg,locale:document.documentElement.lang,
    source:"waleed.in gateway",page:location.href,at:new Date().toISOString()};
  track("contact_submit",{intent:intent});
  function mailto(){
    var subject="["+intent+"] "+name+(org?" — "+org:"");
    var body=msg+"\n\n— "+name+(email?" <"+email+">":"")+(org?" | "+org:"")+"\nSource: waleed.in gateway";
    location.href="mailto:"+(cfg.contactEmail||"w@waleed.in")+"?subject="+
      encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
  }
  if(cfg.contactEndpoint){
    if(status) status.textContent="…";
    fetch(cfg.contactEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify(payload)})
      .then(function(r){ if(!r.ok) throw new Error(r.status);
        if(status) status.textContent=document.documentElement.lang==="ar"?"وصل طلبك، شكراً.":"Your request was received. Thank you.";
        form.reset(); })
      .catch(function(){ if(status) status.textContent=document.documentElement.lang==="ar"?"تعذر الإرسال المباشر، نفتح بريدك الآن.":"Direct send failed; opening your email instead."; mailto(); });
  } else mailto();
});}


/* Experience journey: APG tabs pattern (roving tabindex, Arrow/Home/End,
   one tabpanel per tab). Init never scrolls the page; tab-rail scrolling
   is confined to the rail itself so the page cannot jump. */
var tl=document.querySelector(".timeline");
/* FIQTOR alternating career timeline replaces the journey tabs on home */
if(tl&&!tl.hasAttribute("data-fiqtor-timeline")){
  var roles=[].slice.call(tl.querySelectorAll(".role"));
  var logos=[["CARVO","logo-carvo.jpg"],["CARZ","logo-carz.jpg"],["Sky","logo-sky.jpg"],["MEDGULF","logo-medgulf.jpg"],["ميدغلف","logo-medgulf.jpg"],["Rajhi","logo-alrajhi.jpg"],["الراجحي","logo-alrajhi.jpg"]];
  var ar=document.documentElement.lang==="ar";
  var chev=function(d){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(d<0?"m15 5-7 7 7 7":"m9 5 7 7-7 7")+'"/></svg>';};
  var wrap=document.createElement("div"); wrap.className="journey";
  var rail=document.createElement("div"); rail.className="j-rail"; rail.setAttribute("role","tablist");
  rail.setAttribute("aria-label",ar?"فصول الخبرات":"Experience chapters");
  var stage=document.createElement("div"); stage.className="j-stage";
  var nav=document.createElement("div"); nav.className="j-nav";
  var prev=document.createElement("button"); prev.className="j-arrow"; prev.type="button";
  prev.innerHTML=chev(-1); prev.setAttribute("aria-label",ar?"الفصل السابق":"Previous chapter");
  var next=document.createElement("button"); next.className="j-arrow"; next.type="button";
  next.innerHTML=chev(1); next.setAttribute("aria-label",ar?"الفصل التالي":"Next chapter");
  var prog=document.createElement("div"); prog.className="j-progress"; prog.setAttribute("aria-hidden","true"); prog.innerHTML="<i></i>";
  var count=document.createElement("span"); count.className="j-count"; count.setAttribute("aria-hidden","true");
  nav.append(prev,prog,count,next);
  var jPanels=roles.map(function(r,i){
    var panel=document.createElement("div");
    panel.className="j-panel"; panel.id="j-panel-"+i;
    panel.setAttribute("role","tabpanel"); panel.setAttribute("aria-labelledby","j-tab-"+i);
    panel.tabIndex=0; panel.appendChild(r); stage.appendChild(panel);
    return panel;
  });
  var tabs=roles.map(function(r,i){
    var h=r.querySelector("h3"), w=r.querySelector(".when");
    var title=h?h.textContent:""; var co=title.split(/[—-]/).pop().trim();
    var logo=(logos.find(function(l){return title.indexOf(l[0])>-1;})||[])[1];
    var b=document.createElement("button"); b.type="button"; b.className="j-chapter";
    b.setAttribute("role","tab"); b.id="j-tab-"+i; b.setAttribute("aria-controls","j-panel-"+i);
    b.innerHTML=(logo?'<img src="/assets/img/'+logo+'" alt=""/>':"")+"<span><b></b><span></span></span>";
    b.querySelector("b").textContent=co; b.querySelectorAll("span")[1].textContent=w?w.textContent:"";
    b.addEventListener("click",function(){show(i,true);});
    b.addEventListener("keydown",function(e){
      var n=null;
      if(e.key==="Home")n=0;
      else if(e.key==="End")n=roles.length-1;
      else if(e.key==="ArrowRight")n=(i+(ar?-1:1)+roles.length)%roles.length;
      else if(e.key==="ArrowLeft")n=(i+(ar?1:-1)+roles.length)%roles.length;
      if(n!==null){e.preventDefault();show(n,true);tabs[n].focus();}
    });
    rail.appendChild(b); return b;
  });
  wrap.append(rail,stage,nav); tl.replaceWith(wrap);
  var cur=0;
  function scrollRailTo(tab){
    var rr=rail.getBoundingClientRect(), tr=tab.getBoundingClientRect();
    var delta=(tr.left+tr.width/2)-(rr.left+rr.width/2);
    rail.scrollBy({left:delta,behavior:reduced?"auto":"smooth"});
  }
  function show(i,user){
    cur=i;
    jPanels.forEach(function(pn,k){pn.hidden=k!==i;});
    tabs.forEach(function(t,k){t.setAttribute("aria-selected",String(k===i));t.tabIndex=k===i?0:-1;});
    prog.firstChild.style.width=((i+1)/roles.length*100)+"%";
    count.textContent=(i+1)+" / "+roles.length;
    if(user)scrollRailTo(tabs[i]);
  }
  prev.addEventListener("click",function(){show((cur-1+roles.length)%roles.length,true);});
  next.addEventListener("click",function(){show((cur+1)%roles.length,true);});
  show(0,false);
}
/* Dock scroll-spy is owned by site.js (single implementation). */

/* Admin: panels, inner tabs, auth gate, API client */
var panels=document.querySelectorAll("[data-panel-btn]");
if(!panels.length) return;
function showPanel(key){
  panels.forEach(function(b){ if(b.dataset.panelBtn===key)b.setAttribute("aria-current","true"); else b.removeAttribute("aria-current"); });
  document.querySelectorAll("[data-panel]").forEach(function(p){p.hidden=p.dataset.panel!==key;});
  if(location.hash!=="#"+key) history.replaceState(null,"","#"+key);
  loadPanel(key);
}
panels.forEach(function(b){ b.addEventListener("click",function(){showPanel(b.dataset.panelBtn);}); });
document.querySelectorAll(".tabs").forEach(function(tabs,ti){
  var btns=[].slice.call(tabs.querySelectorAll("button"));
  var note=tabs.parentElement.querySelector(".tab-note");
  if(note){ note.id="admin-tabpanel-"+ti; note.setAttribute("role","tabpanel"); note.tabIndex=0; }
  function select(i,focus){
    btns.forEach(function(x,k){x.setAttribute("aria-selected",String(k===i));x.tabIndex=k===i?0:-1;});
    if(note){ note.textContent=btns[i].dataset.note||""; note.setAttribute("aria-labelledby",btns[i].id); }
    if(focus)btns[i].focus();
  }
  btns.forEach(function(btn,i){
    btn.type="button"; btn.setAttribute("role","tab"); btn.id="admin-tab-"+ti+"-"+i;
    if(note)btn.setAttribute("aria-controls",note.id);
    btn.addEventListener("click",function(){select(i,false);});
    btn.addEventListener("keydown",function(e){
      var n=null;
      if(e.key==="Home")n=0;
      else if(e.key==="End")n=btns.length-1;
      else if(e.key==="ArrowLeft")n=(i+1)%btns.length; /* admin is RTL */
      else if(e.key==="ArrowRight")n=(i-1+btns.length)%btns.length;
      if(n!==null){e.preventDefault();select(n,true);}
    });
  });
  select(0,false);
});

var tokenKey="waleed-admin-token";
function token(){ try{return sessionStorage.getItem(tokenKey)||"";}catch(_){return "";} }
var gate=document.getElementById("auth-gate");
var state=document.getElementById("connection-state");
function refreshGate(){
  var connected=Boolean(cfg.apiBase && token());
  if(gate) gate.hidden=connected;
  if(state) state.textContent=!cfg.apiBase
    ? "غير مربوط: عيّن apiBase في assets/js/config.js بعد نشر خلفية NX Orbit."
    : connected ? "مربوط بالخلفية، البيانات أدناه حية من API."
    : "الخلفية معرّفة، أدخل رمز الوصول للمتابعة.";
}
var authForm=document.getElementById("auth-form");
if(authForm) authForm.addEventListener("submit",function(e){
  e.preventDefault();
  var v=document.getElementById("auth-token").value.trim();
  if(v){ try{sessionStorage.setItem(tokenKey,v);}catch(_){} }
  refreshGate(); loadPanel((location.hash||"#overview").slice(1));
});
var signOut=document.getElementById("sign-out");
if(signOut) signOut.addEventListener("click",function(){
  try{sessionStorage.removeItem(tokenKey);}catch(_){} refreshGate();
});

var routes={overview:"/overview",commands:"/commands",blog:"/blog/posts",
  social:"/social/posts",calendar:"/calendar",requests:"/requests",messages:"/messages"};
function loadPanel(key){
  var box=document.querySelector('[data-panel="'+key+'"] .live-data');
  if(!box) return;
  if(!cfg.apiBase || !token()){
    box.textContent="لا بيانات حية بعد — هذا القسم جاهز للربط ولا يعرض أرقاماً وهمية.";
    return;
  }
  box.textContent="جارٍ التحميل…";
  fetch(cfg.apiBase.replace(/\/$/,"")+routes[key],{headers:{Authorization:"Bearer "+token()}})
    .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(function(data){
      var items=Array.isArray(data)?data:(data.items||[]);
      box.textContent="";
      if(!items.length){ box.textContent="لا عناصر بعد."; return; }
      var ul=document.createElement("ul");
      items.slice(0,50).forEach(function(it){
        var li=document.createElement("li");
        li.textContent=typeof it==="string"?it:(it.title||it.subject||it.name||JSON.stringify(it));
        ul.appendChild(li);
      });
      box.appendChild(ul);
    })
    .catch(function(err){ box.textContent="تعذر تحميل البيانات ("+err.message+"). تحقق من apiBase ورمز الوصول وCORS."; });
}
refreshGate();
showPanel((location.hash||"#overview").slice(1) in routes ? (location.hash||"#overview").slice(1) : "overview");
})();
