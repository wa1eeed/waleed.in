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

/* Admin: panels, inner tabs, auth gate, API client */
var panels=document.querySelectorAll("[data-panel-btn]");
if(!panels.length) return;
function showPanel(key){
  panels.forEach(function(b){b.setAttribute("aria-selected",String(b.dataset.panelBtn===key));});
  document.querySelectorAll("[data-panel]").forEach(function(p){p.hidden=p.dataset.panel!==key;});
  if(location.hash!=="#"+key) history.replaceState(null,"","#"+key);
  loadPanel(key);
}
panels.forEach(function(b){ b.addEventListener("click",function(){showPanel(b.dataset.panelBtn);}); });
document.querySelectorAll(".tabs").forEach(function(tabs){
  var btns=tabs.querySelectorAll("button");
  btns.forEach(function(btn,i){
    btn.setAttribute("aria-selected",String(i===0));
    btn.addEventListener("click",function(){
      btns.forEach(function(x){x.setAttribute("aria-selected","false");});
      btn.setAttribute("aria-selected","true");
      var note=tabs.parentElement.querySelector(".tab-note");
      if(note) note.textContent=btn.dataset.note||"";
    });
  });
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
