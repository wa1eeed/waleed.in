// Gateway selection + classified contact intent (mailto, no backend yet)
document.querySelectorAll('.gate').forEach(function(g){
  g.addEventListener('click',function(){
    document.querySelectorAll('.gate').forEach(x=>x.setAttribute('aria-pressed','false'));
    g.setAttribute('aria-pressed','true');
    var sel=document.getElementById('intent');
    if(sel){sel.value=g.dataset.intent;document.getElementById('contact').scrollIntoView({behavior:'smooth'});}
  });
});
var form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',function(e){
  e.preventDefault();
  var intent=document.getElementById('intent').value;
  var name=document.getElementById('cname').value.trim();
  var org=document.getElementById('corg').value.trim();
  var msg=document.getElementById('cmsg').value.trim();
  var subject='['+intent+'] '+name+(org?' — '+org:'');
  var body=msg+'\n\n— '+name+(org?' | '+org:'')+'\nSource: waleed.in gateway';
  try{var reqs=JSON.parse(localStorage.getItem('waleed-requests')||'[]');reqs.push({intent:intent,name:name,org:org,msg:msg,at:new Date().toISOString()});localStorage.setItem('waleed-requests',JSON.stringify(reqs));}catch(_){}
  location.href='mailto:w@waleed.in?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});}
// Admin prototype tabs
document.querySelectorAll('[data-panel-btn]').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('[data-panel-btn]').forEach(x=>x.setAttribute('aria-selected','false'));
    b.setAttribute('aria-selected','true');
    document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==b.dataset.panelBtn);
  });
});
var reqBox=document.getElementById('local-requests');
if(reqBox){try{var r=JSON.parse(localStorage.getItem('waleed-requests')||'[]');
  reqBox.textContent=r.length?r.map(x=>'['+x.intent+'] '+x.name+' — '+x.msg).join('\n'):'No local prototype requests yet. Live requests need Hub backend connection.';}catch(_){}}
