/* Studio assistant: floating chat bubble on every page that loads this file. Off unless CFG.aiEndpoint is set in js/config.js. */
(function(){
"use strict";
if(typeof CFG==="undefined"||!CFG.aiEndpoint)return;
var D=document,MAX=400,CAP=30;
var track=function(n){try{if(window.umami)window.umami.track(n)}catch(e){}};
var logQ=function(q){try{if(!CFG.inquiryEndpoint)return;fetch(CFG.inquiryEndpoint,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({type:"chat",data:{question:q},page:location.pathname.split("/").pop()||"index.html"}),keepalive:true}).catch(function(){})}catch(e){}};
var pv=D.getElementById("pv-ai");if(pv)pv.hidden=false;
var wa=CFG.whatsapp?"https://wa.me/"+String(CFG.whatsapp).replace(/\D/g,""):"";
var MAIL="marcusweddingstudio@gmail.com";
var ok=/^(contact|pricing|terms|privacy|portfolio|tools|guides|how-to-prep-wedding-footage-for-an-editor|how-to-outsource-wedding-video-editing|how-much-does-wedding-video-editing-cost)\.html$/;
var el=function(t,c,x){var n=D.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
var ic='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5l-4 3.5V15H8a3 3 0 0 1-3-3z"/></svg>';
var from=null;
var panel=el("section","ai-panel");panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");panel.setAttribute("aria-label","Marcus, AI assistant");panel.hidden=true;
var head=el("header","ai-head"),ht=el("div","ai-ht");ht.appendChild(el("strong","","Marcus"));ht.appendChild(el("small","","AI · answers from this website"));
var cl=el("button","ai-x","×");cl.type="button";cl.setAttribute("aria-label","Close assistant");var nw=el("button","ai-new","new chat");nw.type="button";nw.hidden=true;
head.appendChild(ht);head.appendChild(nw);head.appendChild(cl);
var log=el("div","ai-log");log.setAttribute("role","log");log.setAttribute("aria-live","polite");
var chips=el("div","ai-chips");
var form=el("form","ai-form");form.setAttribute("autocomplete","off");
var inp=el("input","ai-in");inp.type="text";inp.maxLength=MAX;inp.placeholder="Ask Marcus";inp.setAttribute("aria-label","Your question");
var go=el("button","ai-go","↑");go.type="submit";go.setAttribute("aria-label","Send");
form.appendChild(inp);form.appendChild(go);
var mic=window.MicInput?window.MicInput.attach(inp,{before:go}):null;
var note=el("p","ai-note","Marcus is an AI assistant. Answers come from this website and can be wrong. For an exact price or deadline, send your brief.");
panel.appendChild(head);panel.appendChild(log);panel.appendChild(form);panel.appendChild(note);
var hist=[],busy=false,last=0,asked=0,started=false,view=[],KEY="ai-chat";
/* Chat is kept for this browser tab only, so it survives moving between pages. */
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify({h:hist.slice(-20),v:view.slice(-40),n:asked}))}catch(e){}};
var bubble=function(who,text){var b=el("div","ai-m ai-"+who,text);log.appendChild(b);log.scrollTop=log.scrollHeight;return b};
var addLinks=function(links){if(!links||!links.length)return;var r=el("div","ai-links");
 links.forEach(function(l){var h=null,t=l.label;
  if(l.key==="whatsapp"){if(!wa)return;h=wa}
  else if(l.key==="email"){h="mailto:"+MAIL}
  else if(typeof l.href==="string"&&ok.test(l.href))h=l.href;
  if(!h)return;var a=el("a","ai-a",String(t).slice(0,40));a.href=h;if(/^https?:/.test(h)){a.target="_blank";a.rel="noopener"}r.appendChild(a)});
 if(r.childNodes.length){log.appendChild(r);log.scrollTop=log.scrollHeight}};
var EN=["How much is a highlight film?","How long does it take?","How do revisions work?","Can I try a test edit?"];
var TL=["Magkano po ang highlight?","Gaano po katagal?","Pwede po ba ang rush?","Sino po ang mag-e-edit?"];
var showChips=function(list){chips.textContent="";list.forEach(function(q){var c=el("button","ai-chip",q);c.type="button";c.onclick=function(){send(q)};chips.appendChild(c)});chips.hidden=!list.length;log.appendChild(chips)};
/* Two suggestions not asked yet, in the language of the last question. */
var followUps=function(){var u=hist.filter(function(m){return m.role==="user"}),q=u.length?u[u.length-1].content:"";
 var set=/\b(po|ba|magkano|gaano|paano|sino|pwede|ang|ng)\b/i.test(q)?TL:EN;
 showChips(set.filter(function(c){return !u.some(function(m){return m.content===c})}).slice(0,2));log.scrollTop=log.scrollHeight};
var fresh=function(){panel.classList.add("ai-fresh");log.appendChild(el("h2","ai-prompt","hi, I'm Marcus. what do you want to ask?"));showChips(EN);nw.hidden=true};
var start=function(){if(started)return;started=true;
 var s=null;try{s=JSON.parse(sessionStorage.getItem(KEY))}catch(e){}
 if(!s||!Array.isArray(s.h)||!Array.isArray(s.v)||!s.v.length){fresh();return}
 hist=s.h;view=s.v;asked=s.n||0;nw.hidden=false;
 view.forEach(function(m){if(m.links)addLinks(m.links);else bubble(m.who,m.text)});followUps()};
nw.onclick=function(){if(busy)return;hist=[];view=[];save();log.textContent="";fresh();inp.focus()};
var fallback=function(){bubble("bot","Sorry, I couldn't reach the assistant. You can send your brief or email "+MAIL+".");addLinks([{key:"brief",label:"Send your brief",href:"contact.html"},{key:"email",label:"Email us"}])};
var send=function(q){q=String(q||"").trim().slice(0,MAX);if(!q||busy)return;
 var now=Date.now();if(now-last<700)return;last=now;
 if(asked>=CAP){bubble("bot","That's a lot of questions for one visit. Please send your brief or email "+MAIL+" and we'll reply within one business day.");addLinks([{key:"brief",label:"Send your brief",href:"contact.html"}]);return}
 asked++;chips.hidden=true;nw.hidden=false;panel.classList.remove("ai-fresh");var pr=log.querySelector(".ai-prompt");if(pr)pr.remove();bubble("user",q);hist.push({role:"user",content:q});view.push({who:"user",text:q});save();logQ(q);inp.value="";busy=true;go.disabled=true;
 var wait=bubble("bot","Typing…");wait.classList.add("ai-wait");
 var ac=new AbortController(),to=setTimeout(function(){ac.abort()},25000);
 fetch(CFG.aiEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:hist.slice(-7)}),signal:ac.signal})
 .then(function(r){return r.json().then(function(j){return {s:r.status,j:j}})})
 .then(function(o){wait.remove();var j=o.j||{};if(typeof j.reply!=="string"||!j.reply){fallback();return}
  bubble("bot",j.reply);hist.push({role:"assistant",content:j.reply});addLinks(j.links);view.push({who:"bot",text:j.reply});if(Array.isArray(j.links))view.push({links:j.links});save();followUps();track("AI Chat Answer")})
 .catch(function(){wait.remove();fallback()})
 .then(function(){clearTimeout(to);busy=false;go.disabled=false;inp.focus()})};
var open=function(){if(!panel.hidden&&!closing)return;if(!closing)from=D.activeElement;closing=0;panel.classList.remove("ai-out");panel.hidden=false;start();D.documentElement.classList.add("ai-open");setTimeout(function(){inp.focus()},30);track("AI Chat Open")};
var rm=matchMedia("(prefers-reduced-motion:reduce)"),closing=0;
var close=function(){if(panel.hidden||closing)return;if(mic)mic.abort();
 var done=function(){closing=0;panel.classList.remove("ai-out");panel.hidden=true;D.documentElement.classList.remove("ai-open");if(from&&from.offsetParent&&from.focus)from.focus()};
 if(rm.matches){done();return}
 closing=1;panel.classList.add("ai-out");setTimeout(done,220)};
cl.onclick=close;
form.addEventListener("submit",function(e){e.preventDefault();if(mic)mic.abort();send(inp.value)});
D.addEventListener("keydown",function(e){if(panel.hidden)return;
 if(e.key==="Escape"){close();return}
 if(e.key==="Tab"){var f=panel.querySelectorAll("a[href],button:not([disabled]),input:not([disabled])");if(!f.length)return;var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}else if(!panel.contains(D.activeElement)){e.preventDefault();a.focus()}}});
var mount=function(){D.body.appendChild(panel);
 var fab=el("button","ai-fab");fab.type="button";fab.setAttribute("aria-haspopup","dialog");fab.setAttribute("aria-label","Ask Marcus (AI assistant)");fab.title="Ask Marcus (AI assistant)";
 fab.innerHTML=ic+'<span class="ai-fab-t">Ask Marcus</span>';
 var min=0;try{min=sessionStorage.getItem("ai-min")}catch(e){}
 var collapse=function(){fab.classList.add("is-min");try{sessionStorage.setItem("ai-min","1")}catch(e){}};
 if(min)fab.classList.add("is-min");else setTimeout(collapse,5500);
 fab.onclick=open;
 D.body.appendChild(fab);D.documentElement.classList.add("ai-fab-on")};
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",mount);else mount();
})();
