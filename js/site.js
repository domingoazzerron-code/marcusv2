const $=id=>document.getElementById(id);
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ===== Analytics (Umami) + click tracking ===== */
if(CFG.umamiId){const sc=document.createElement("script");sc.defer=true;sc.src="https://cloud.umami.is/script.js";sc.setAttribute("data-website-id",CFG.umamiId);document.head.appendChild(sc)}
const track=(n,p)=>{try{if(window.umami)window.umami.track(n,p)}catch(e){}};
/* Sound cues (made in fx.js): success, error, notify, toggleOn, toggleOff */
const sfx=(n,a)=>{try{if(window.SFX)SFX.play(n,a)}catch(e){}};
document.addEventListener("click",e=>{const a=e.target.closest("[data-ev]");if(a)track(a.dataset.ev,a.dataset.label?{label:a.dataset.label}:undefined)});
/* Free test edit: any [data-test] link notes the request in the brief form */
document.addEventListener("click",e=>{if(!e.target.closest("[data-test]"))return;try{const o=JSON.parse(localStorage.getItem("briefDraft")||"{}")||{};o.brq="Test edit (30-60 sec)";localStorage.setItem("briefDraft",JSON.stringify(o))}catch(x){}track("Test Edit Request")},true);
/* Add https:// only to text that looks like a web address; anything else is sent as typed */
const webLink=x=>/^[^\s\/@]+\.[a-z]{2,}([\/?#:]\S*)?$/i.test(x)?"https://"+x:x;

/* ===== Contact channels, footer socials, privacy dialog ===== */
(()=>{const ch=[];
 if(CFG.whatsapp){const u="https://wa.me/"+CFG.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent("Hi Marcus Wedding Studio, I’d like to ask about an edit.");ch.push(["WhatsApp",u]);document.querySelectorAll(".wa").forEach(a=>{a.href=u;a.hidden=false});document.documentElement.classList.add("has-wa")}
 if(CFG.instagram){ch.push(["Instagram",CFG.instagram]);document.querySelectorAll(".ig").forEach(a=>{a.href=CFG.instagram;a.hidden=false})}
 if(CFG.youtube)ch.push(["YouTube",CFG.youtube]);
 if(CFG.facebook){ch.push(["Facebook",CFG.facebook]);document.querySelectorAll(".fb").forEach(a=>{a.href=CFG.facebook;a.hidden=false})}
 if(CFG.booking)document.querySelectorAll(".bk").forEach(a=>{a.href=CFG.booking;a.hidden=false});
 const all=CFG.booking?[...ch,["Book a call",CFG.booking]]:ch;
 const a=(c,cls)=>`<a ${cls?`class="${cls}" `:""}href="${esc(c[1])}" target="_blank" rel="noopener" data-ev="Channel Click" data-label="${esc(c[0])}">${esc(c[0])}</a>`;
 if(all.length&&$("chan")){$("chan").innerHTML=`<span class="chan-l">Or reach us on</span>`+all.map(c=>a(c,"btn ghost")).join("");$("chan").hidden=false}
 $("soc").innerHTML=ch.map(c=>a(c)).join("");
 $("pv-an").hidden=!CFG.umamiId;
 const pv=$("pv");document.querySelectorAll(".pvopen").forEach(b=>b.addEventListener("click",()=>pv.showModal()));
 $("pvc").onclick=()=>pv.close();pv.addEventListener("click",e=>{if(e.target===pv)pv.close()})})();

(()=>{const p=$("sprog"),d=document.documentElement;let t=0;const u=()=>{t=0;p.style.transform="scaleX("+Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight))+")"};addEventListener("scroll",()=>{t||(t=requestAnimationFrame(u))},{passive:!0});u();})();
(()=>{const r=document.documentElement,b=$("theme"),m=$("tc"),mq=matchMedia("(prefers-color-scheme:dark)");
let saved=null;try{saved=localStorage.getItem("theme")}catch(e){}
const nv=$("nav"),row=document.createElement("button");row.type="button";row.className="theme-row";row.id="themerow";
row.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg><span>Dark mode</span><em class="st"></em>';
if(nv){const last=nv.querySelector("a:last-child"),h=document.createElement("span");h.className="sec";h.setAttribute("aria-hidden","true");h.textContent="Preferences";const box=document.createElement("div");box.className="prefs";box.id="prefs";box.setAttribute("role","group");box.setAttribute("aria-label","Preferences");box.appendChild(row);nv.insertBefore(h,last||null);nv.insertBefore(box,last||null);row.addEventListener("click",()=>b.click())}
const apply=t=>{r.setAttribute("data-theme",t);m.content=t=="dark"?"#0D0D0D":"#F5F5F3";b.setAttribute("aria-label",t=="dark"?"Switch to light mode":"Switch to dark mode");row.setAttribute("aria-pressed",t=="dark");row.querySelector(".st").textContent=t=="dark"?"On":"Off"};
apply(r.getAttribute("data-theme")=="dark"?"dark":"light");
addEventListener("pointerdown",e=>{const el=e.target.closest&&e.target.closest(".theme,.sb-theme,.theme-row");if(el)window.__tOrigin={x:e.clientX,y:e.clientY,t:Date.now()}},true);
b.addEventListener("click",()=>{const t=r.getAttribute("data-theme")=="dark"?"light":"dark";const done=()=>{apply(t);saved=t;try{localStorage.setItem("theme",t)}catch(e){}};if(document.startViewTransition&&!reduce){const o=window.__tOrigin&&Date.now()-window.__tOrigin.t<1500?window.__tOrigin:(()=>{const q=b.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2}})(),s=r.style;s.setProperty("--tx",o.x+"px");s.setProperty("--ty",o.y+"px");s.setProperty("--tr",Math.hypot(Math.max(o.x,innerWidth-o.x),Math.max(o.y,innerHeight-o.y))+"px");r.classList.add("vt-theme");document.startViewTransition(done).finished.catch(()=>{}).finally(()=>r.classList.remove("vt-theme"))}else{r.classList.add("tt");setTimeout(()=>r.classList.remove("tt"),700);done()}});
mq.addEventListener("change",e=>{if(!saved)apply(e.matches?"dark":"light")})})();
(()=>{const b=$("menu"),n=$("nav");
const set=o=>{n.classList.toggle("open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu")};
b.addEventListener("click",()=>set(!n.classList.contains("open")));
n.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
document.addEventListener("click",e=>{if(!e.target.closest(".bar"))set(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&n.classList.contains("open")){set(false);b.focus()}});
matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches)set(false)})})();
(()=>{const q=[...document.querySelectorAll(".faq details")].map(d=>({"@type":"Question",name:d.querySelector("summary").textContent.trim(),acceptedAnswer:{"@type":"Answer",text:d.querySelector("p").textContent.trim()}}));
if(!q.length)return;const sc=document.createElement("script");sc.type="application/ld+json";sc.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:q});document.head.appendChild(sc)})();

/* Header shadow line */
const hd=$("site"),tp=()=>{if(hd)hd.classList.toggle("scrolled",scrollY>8)};
addEventListener("scroll",tp,{passive:true});tp();
(()=>{window.__rv=1;const els=[...document.querySelectorAll(".rv")];
if(!("IntersectionObserver" in window)||!document.documentElement.classList.contains("anim")){els.forEach(el=>el.classList.add("in"));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("in");io.unobserve(el);setTimeout(()=>el.style.removeProperty("--d"),1600)}),{threshold:.08,rootMargin:"0px 0px -4% 0px"});
els.forEach(el=>io.observe(el))})();


/* ===== Sounds button (tap sound and other cues are in fx.js) ===== */
(()=>{
/* the sounds themselves are made in fx.js; this block is the Sounds on/off button */
let on=true;try{on=localStorage.getItem("sound")!=="off"}catch(e){}
/* Sound on/off button, placed beside the dark-mode toggle on every page */
const th=document.getElementById("theme"),nv=document.getElementById("nav");
if(th){const ic='<svg class="on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4 4 0 0 1 0 6M18.8 6.7a7.3 7.3 0 0 1 0 10.6"/></svg><svg class="off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M17 9.5l4.5 5M21.5 9.5l-4.5 5"/></svg>';
 const mk=(cls,html)=>{const x=document.createElement("button");x.type="button";x.className=cls;x.innerHTML=html;return x};
 /* Wide screens: round button beside the dark-mode toggle. Phones and tablets: a row inside the menu. */
 const b=mk("theme snd",ic);b.id="snd";
 const r=nv?mk("snd-row",ic+'<span>Sounds</span><em class="st"></em>'):null;if(r)r.id="sndrow";
 const set=v=>{on=v;b.setAttribute("aria-pressed",v);b.setAttribute("aria-label",v?"Turn sounds off":"Turn sounds on");if(r){r.setAttribute("aria-pressed",v);r.querySelector(".st").textContent=v?"On":"Off"}try{localStorage.setItem("sound",v?"on":"off")}catch(e){}};
 set(on);th.parentNode.insertBefore(b,th);
 if(r){const pf=$("prefs");if(pf)pf.appendChild(r);else nv.insertBefore(r,nv.querySelector("a:last-child")||null)}
 [b,r].forEach(x=>x&&x.addEventListener("click",()=>{set(!on);if(on&&window.SFX)SFX.play("toggleOn")}))}
})();

/* ===== Pricing page: peek cards ===== */
(()=>{
  const cards=[...document.querySelectorAll(".peek")];
  if(!cards.length)return;
  let open=null;
  const close=c=>{if(!c)return;c.classList.remove("open");c.setAttribute("aria-expanded","false")};
  const openFn=c=>{
    if(open&&open!==c)close(open);
    c.classList.add("open");
    c.setAttribute("aria-expanded","true");
    open=c;
  };
  cards.forEach(c=>{
    const toggle=()=>{
      if(c.classList.contains("open")){close(c);open=null}
      else openFn(c);
    };
    c.addEventListener("click",e=>{
      if(e.target.closest("a"))return;
      toggle();
    });
    c.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle()}
    });
  });
})();

/* ===== Shared by both forms ===== */
/* An address needs a full domain: "name@studio" is not enough */
const goodEmail=el=>el.checkValidity()&&/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(el.value.trim());
/* Send to the form service; gives up after 20 seconds instead of showing "Sending…" for ever */
const postForm=async data=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
 try{const r=await fetch(CFG.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data),signal:c.signal});if(!r.ok)throw new Error(r.status)}finally{clearTimeout(t)}};
/* Keep a private copy of each inquiry for admin.html. Never blocks or breaks the visitor's form. */
const logInquiry=(type,data)=>{try{if(!CFG.inquiryEndpoint)return;const d={};Object.keys(data).forEach(k=>{if(k!=="access_key"&&k!=="subject")d[k]=data[k]});
 fetch(CFG.inquiryEndpoint,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({type,data:d,page:location.pathname.split("/").pop()||"index.html"}),keepalive:true}).catch(()=>{})}catch(e){}};
/* If sending fails, nothing is lost: the visitor can try again or choose to email instead */
const sendFailed=(box,href,to)=>{sfx("error");const a=document.createElement("a");a.href=href;a.className="linkbtn mailalt";a.textContent="email it to us instead";
 box.textContent="That didn’t send. Your answers are still here: check your connection and try again, or ";box.append(a," ("+to+").");box.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"})};
/* Enter or the phone keyboard's "next" key moves to the next field instead of sending a half-finished form */
const enterMovesOn=f=>f.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.isComposing||!e.target.matches("input[type=text],input[type=email],input[type=url]"))return;
 e.preventDefault();const all=[...f.querySelectorAll("input:not([name=_gotcha]),select,textarea")].filter(x=>x.getClientRects().length),n=all[all.indexOf(e.target)+1];if(n)n.focus();else e.target.blur()});

/* ===== Contact page: branching brief / inquiry / rush form ===== */
(()=>{
const f=$("qb");if(!f)return;
const msg=$("bmsg"),btn=$("bsend"),TO="marcusweddingstudio@gmail.com";
const LABELS={new:"Send my brief",rush:"Check rush availability",pricing:"Ask for a private quote",quick:"Send my question",other:"Send message"};
const MAIL_LABELS={new:"Email my brief",rush:"Email rush request",pricing:"Email quote request",quick:"Email my question",other:"Email message"};
const sendLabel=m=>CFG.formEndpoint?(LABELS[m]||LABELS.new):(MAIL_LABELS[m]||MAIL_LABELS.new);
document.documentElement.classList.add("pg-c");
/* Remember a half-finished form in this browser until it is sent */
const KEY="briefDraft",ids=["bn","bln","bco","bw","be","bs","bm","bh","bwhen","bdead","bready"];
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&typeof o==="object")ids.forEach(i=>{if(typeof o[i]!=="string")return;const el=$(i);if(!el)return;if(el.tagName==="SELECT"&&![...el.options].some(x=>x.value===o[i]))return;el.value=o[i]})}catch(e){}
let att={};
const ATT=["pick","brq","br"];
const save=()=>{try{const o={...att};ids.forEach(i=>{const el=$(i);if(el)o[i]=el.value});localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
f.addEventListener("input",save);f.addEventListener("change",save);
/* Picks from other pages ("Try a test edit", "Use as reference", "Get my exact price") show as removable tags
   above the questions, and are added to the message when the brief is sent. */
const PICK=/Films I am interested in: [^.\n]*\. (?:(?:Essentials|Full day) package \(from \$[\d,]+\)|Estimated from \$[\d,]+)\./;
const tags=document.createElement("div");tags.className="batt";tags.hidden=true;f.prepend(tags);
const tagText=k=>{if(k==="brq")return"Test edit";if(k==="br")return"Reference film";
 const p=att.pick,a=p.match(/(Essentials|Full day) package \(from (\$[\d,]+)\)/);if(a)return a[1]+" package · from "+a[2];
 const b=p.match(/interested in: ([^.]*)\. Estimated from (\$[\d,]+)/);return b?b[1]+" · from "+b[2]:p};
const paint=()=>{tags.textContent="";const keys=ATT.filter(k=>att[k]);tags.hidden=!keys.length;if(!keys.length)return;
 const h=document.createElement("p");h.textContent="Attached to your brief";const ul=document.createElement("ul");
 keys.forEach(k=>{const li=document.createElement("li"),x=document.createElement("button");let t;
  if(k==="br"&&/^https:\/\/www\.youtube\.com\//.test(att.br)){t=document.createElement("a");t.href=att.br;t.target="_blank";t.rel="noopener"}else t=document.createElement("span");
  t.textContent=tagText(k);x.type="button";x.textContent="×";x.setAttribute("aria-label","Remove "+tagText(k));
  x.onclick=()=>{delete att[k];save();paint()};li.append(t,x);ul.append(li)});
 tags.append(h,ul)};
const notes=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||"null")||{};att={};ATT.forEach(k=>{if(typeof o[k]==="string"&&o[k])att[k]=o[k]});
 const m=$("bm"),t=$("bs");if(att.pick){m.value=m.value.replace(PICK,"").trim();if(!t.value)t.value="Pricing Inquiry";save()}
 else if(att.brq&&!t.value){t.value="New Project Inquiry";save()}
 paint()}catch(e){}};
const full=()=>[$("bm").value.trim(),att.pick,att.brq&&att.brq+".",att.br&&"Reference film: "+att.br].filter(Boolean).join("\n");
/* A page loaded ahead of the click (prerender) must wait until it is shown, or the note isn't saved yet */
if(document.prerendering)document.addEventListener("prerenderingchange",()=>{notes();syncMode();show(initialStep())},{once:true});else notes();
addEventListener("pageshow",e=>{if(e.persisted){notes();syncMode();sync()}});

/* Determine which path the visitor chose */
const bs=$("bs"),bwhen=$("bwhen");
const pickMode=()=>{const v=bs.value;
 if(v==="Rush Edit Request")return"rush";
 if(v==="Quick Inquiry")return"quick";
 if(v==="Pricing Inquiry")return"pricing";
 if(v==="Other")return"other";
 if(/^Rush/.test(bwhen.value))return"rush";
 return"new"};
/* New wedding edits (or unselected) show the timeline step; rush, pricing, quick, and other go straight to details */
const hasTimeline=()=>!bs.value||bs.value==="New Project Inquiry";
const stepPlan=()=>hasTimeline()?[0,1,2]:[0,2];

/* Build option cards from the selects (which stay the source of truth) */
f.classList.add("qz-js");
const steps=[...f.querySelectorAll(".qstep")],bar=$("qbar"),lab=$("qlab"),back=$("bback"),nxt=$("bnext"),srow=$("srow"),picks=[bs,bwhen],last=steps.length-1;
const cards=picks.map((sel,i)=>{const box=document.createElement("div"),opts=[...sel.options].filter(o=>o.value&&!o.dataset.hide);
 box.className="qopts"+(opts.length>4&&i>0?" two":"");box.setAttribute("role","group");box.setAttribute("aria-labelledby","qh"+i);
 opts.forEach(o=>{const b=document.createElement("button"),t=document.createElement("span"),nm=document.createElement("span"),dot=document.createElement("i");
  b.type="button";b.className="qopt";b.dataset.v=o.value;b.setAttribute("aria-pressed","false");
  t.className="qtxt";nm.className="qopt-t";nm.textContent=o.dataset.l||o.textContent;t.appendChild(nm);
  if(o.dataset.d){const d=document.createElement("small");d.className="qopt-d";d.textContent=o.dataset.d;t.appendChild(d)}
  dot.setAttribute("aria-hidden","true");b.append(t,dot);box.appendChild(b)});
 sel.classList.add("qsrc");sel.after(box);return box});
const sync=()=>cards.forEach((box,i)=>box.querySelectorAll(".qopt").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===picks[i].value))));

/* Prefill WhatsApp links based on the current mode and details */
const waHref=m=>{if(!CFG.whatsapp)return"contact.html";
 let text="Hi Marcus Wedding Studio, I’d like to ask about an edit.";
 if(m==="rush"){const dl=$("bdead").value.trim();text="Hi Marcus Wedding Studio, I need a rush edit (+$50 rush fee)"+(dl?" by "+dl:"")+". Are you available?"}
 else if(m==="pricing"){text="Hi Marcus Wedding Studio, I’d like to discuss pricing / a custom quote privately."+(att.pick?" ("+tagText("pick")+")":"")}
 else if(m==="quick"){text="Hi Marcus Wedding Studio, I have a quick question about wedding video editing."}
 else if(m==="other"){text="Hi Marcus Wedding Studio, I wanted to reach out about something."}
 return"https://wa.me/"+CFG.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(text)};
const syncWa=m=>{if(!CFG.whatsapp)return;const u=waHref(m);
 [$("qwa"),$("bdwa"),document.querySelector(".balt .wa")].forEach(el=>{if(el){el.href=u;el.hidden=false}})};

/* Adapt Step 3 fields, copy, validation rules, and CTA to match the chosen path */
const qh2=$("qh2"),qsub=$("qsub"),qrush=$("qrush"),qrf=$("qrushfields"),bagree=$("bagree"),qnote=$("qnote");
const bh=$("bh"),qhwrap=$("qhwrap"),qhslot=$("qhslot"),bmoreS=$("bmore-s");
const COPY={
 new:{h:"Where should we send your reply?",sub:"",fn:"First Name",ln:"Last Name",bm:"Anything we should know (optional)",note:'We only use your details to reply and plan your project. Getting footage ready? Read <a href="how-to-prep-wedding-footage-for-an-editor.html">how to prep it</a>.',more:'Add company details <small>(optional)</small>'},
 rush:{h:"Rush edit details",sub:"",fn:"First Name",ln:"Last Name",bm:"Which edit(s) do you need (teaser, highlight, ceremony, speeches) and roughly how much footage?",note:'We’ll check our queue and confirm exact turnaround and price (+$50 flat rush fee) before starting.',more:'Add studio details <small>(optional)</small>'},
 pricing:{h:"Tell us what you’re looking for",sub:"Custom quotes, bundles, and studio retainers are handled privately — by email or DM.",fn:"First name",ln:"Last name (optional)",bm:"Share what you need, how many weddings, or your budget range",note:"We only use your details to reply privately. No project details form unless you decide to book.",more:'More details <small>(optional)</small>'},
 quick:{h:"Ask us anything",sub:"Just a quick question — no commitment and no project details form required.",fn:"Your name",ln:"Last name (optional)",bm:"What would you like to ask?",note:"We only use your details to reply. Prefer chat? Use WhatsApp, Instagram, or Facebook below.",more:'More details <small>(optional)</small>'},
 other:{h:"Send us a note",sub:"Collabs, workflow questions, or anything else — we read every message.",fn:"Your name",ln:"Last name (optional)",bm:"How can we help?",note:"We only use your details to reply.",more:'More details <small>(optional)</small>'}
};
let cur=0,tm=0;
const syncMode=()=>{
 const m=pickMode(),c=COPY[m]||COPY.new,light=m==="quick"||m==="pricing"||m==="other";
 qh2.textContent=c.h;
 qsub.textContent=c.sub;qsub.hidden=!c.sub;
 qrush.hidden=m!=="rush";
 qrf.hidden=m!=="rush";
 $("bdead").required=m==="rush";
 $("bln").required=!light;
 $("bn").placeholder=c.fn;$("bln").placeholder=c.ln;
 $("bm").placeholder=c.bm;
 $("bm").required=m==="quick"||m==="other"||(m==="pricing"&&!att.pick);
 bagree.hidden=light;
 qnote.innerHTML=cur===0?COPY.new.note:c.note;
 bmoreS.innerHTML=c.more;
 if(m==="new"){if(bh.parentNode!==qhwrap)qhwrap.appendChild(bh)}
 else{if(bh.parentNode!==qhslot)qhslot.appendChild(bh)}
 btn.textContent=sendLabel(m);
 syncWa(cur===0?"new":m);
};

const eq=()=>{const cs=steps.slice(0,last);cs.forEach(s=>s.style.minHeight="");let m=0;cs.forEach(s=>{const h=s.hidden;s.hidden=false;m=Math.max(m,s.offsetHeight);s.hidden=h});cs.forEach(s=>s.style.minHeight=m+"px")};
const show=(n,focus)=>{
 const plan=stepPlan();
 if(!plan.includes(n))n=plan[plan.length-1];
 cur=n;
 const pos=plan.indexOf(n);
 steps.forEach((s,i)=>s.hidden=i!==n);
 bar.style.width=((pos+1)*100/plan.length)+"%";
 lab.textContent="Step "+(pos+1)+" of "+plan.length;
 const has=n<last&&!!picks[n].value;
 back.hidden=pos===0;
 nxt.hidden=n===last||(n===0&&!has);
 btn.hidden=n!==last;
 srow.hidden=n===0&&!has;
 srow.classList.toggle("one",pos===0);
 if(n<last){nxt.textContent=has?"Next":"Skip";nxt.classList.toggle("qskip",!has)}
 if(n===0&&!($("bco").value||$("bw").value||$("bh").value))$("bmore").open=false;
 syncMode();
 home();sync();
 if(focus){steps[n].querySelector(".qh").focus({preventScroll:true});if(f.getBoundingClientRect().top<90)f.scrollIntoView({block:"start",behavior:reduce?"auto":"smooth"});track("Brief Step",{step:pos+1,path:pickMode()})}};
const goNext=()=>{const plan=stepPlan(),pos=plan.indexOf(cur);if(pos<plan.length-1)show(plan[pos+1],true)};
const goBack=()=>{const plan=stepPlan(),pos=plan.indexOf(cur);if(pos>0)show(plan[pos-1],true)};
f.addEventListener("click",e=>{const b=e.target.closest(".qopt");if(!b)return;const i=cards.indexOf(b.parentNode);if(i<0)return;
 if(i===0&&b.dataset.v!=="New Project Inquiry"&&bwhen.value)bwhen.value="";
 picks[i].value=b.dataset.v;picks[i].dispatchEvent(new Event("change",{bubbles:true}));syncMode();sync();clearTimeout(tm);
 if(i===cur)tm=setTimeout(goNext,reduce?120:380)});
back.addEventListener("click",()=>{clearTimeout(tm);goBack()});
nxt.addEventListener("click",()=>{clearTimeout(tm);goNext()});
$("bdead").addEventListener("input",()=>syncWa(cur===0?"new":pickMode()));
f.addEventListener("reset",()=>setTimeout(()=>{att={};paint();$("bmore").open=false;syncMode();show(0)},0));
if($("bco").value||$("bw").value)$("bmore").open=true;
let started=false;f.addEventListener("focusin",()=>{if(!started){started=true;track("Brief Start")}});

const topic=()=>pickMode()==="rush"?"Rush Edit Request":(bs.value||"Quick Inquiry");
const name=()=>($("bn").value.trim()+" "+$("bln").value.trim()).trim();
const subj=()=>topic()+" from "+name();
const site=()=>webLink($("bw").value.trim());
/* Ready-made questionnaire link for this client; it arrives in your brief email only */
const personal=()=>{const u=new URL("project-details.html",location.href),q=new URLSearchParams({email:$("be").value.trim(),studio:$("bco").value.trim()||name()});
 if(/test edit/i.test(full()))q.set("type","test");u.hash=q.toString();return u.href};
["bn","bln","be","bdead","bm","bt2"].forEach(i=>$(i).addEventListener(i==="bt2"?"change":"input",()=>$(i).removeAttribute("aria-invalid")));
/* The error message sits under the field it is about, and returns above the button afterwards */
const home=()=>{msg.classList.remove("at");msg.textContent="";$("srow").before(msg)};
const fixed=()=>{if(msg.textContent)home()};
f.addEventListener("input",fixed);f.addEventListener("change",fixed);enterMovesOn(f);

/* Arriving with a topic already chosen (e.g. from Pricing) jumps to the next relevant step */
const initialStep=()=>($("bn").value.trim()||$("be").value.trim())?last:bs.value?(hasTimeline()?1:last):0;
syncMode();show(initialStep());eq();addEventListener("resize",eq);addEventListener("load",eq);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(eq);

/* Thank-you pop-up tailored to the path submitted */
const pop=$("bdone"),bdsteps=$("bdsteps"),bdwa=$("bdwa");
const DONE={
 new:{t:w=>"Thank you, "+w+"!",l:m=>["Your brief is in. We’ll reply to ",m," within one business day."],s:["We email you a short project details form.","You add your footage link, deadline, music and any special requests.","We confirm your price and timing within one business day, and start only once you agree. Your first draft arrives on Frame.io."],wa:"Message us on WhatsApp"},
 rush:{t:w=>"Rush request in, "+w+"!",l:m=>["We’re checking our editing queue now and will reply to ",m," as soon as possible."],s:["We confirm availability, exact turnaround for your needs, and your quote (+$50 flat rush fee).","Once you say yes, we send a quick link for your footage and details.","Editing starts right away as soon as your files are ready."],wa:"Need a faster answer? WhatsApp us"},
 pricing:{t:w=>"Got your message, "+w+"!",l:m=>["We’ll reply to ",m," within one business day with private pricing and options."],s:["We review what you need (including any custom rate, bundle, or retainer details).","We reply privately by email — or continue on WhatsApp or DM if you prefer.","No project details form is sent unless you decide to book."],wa:"Continue privately on WhatsApp"},
 quick:{t:w=>"Got your question, "+w+"!",l:m=>["We’ll reply to ",m," within one business day."],s:["We read your message personally.","You get a straight answer — no forms or commitment needed.","Want to chat sooner? Message us on WhatsApp, Instagram, or Facebook anytime."],wa:"Chat on WhatsApp"},
 other:{t:w=>"Message received, "+w+"!",l:m=>["Thanks for reaching out. We’ll reply to ",m," within one business day."],s:["We read every message personally.","We’ll get back to you by email — or chat on WhatsApp or social if you prefer."],wa:"Message us on WhatsApp"}
};
const thanks=(who,mail,m)=>{if(!pop||!pop.showModal)return;
 const d=DONE[m]||DONE.new;
 $("bdt").textContent=d.t(who);
 const l=d.l(mail),bdl=$("bdl");bdl.textContent="";const st=document.createElement("strong");st.textContent=l[1];bdl.append(l[0],st,l[2]);
 bdsteps.textContent="";d.s.forEach(txt=>{const li=document.createElement("li");li.textContent=txt;bdsteps.appendChild(li)});
 if(bdwa&&CFG.whatsapp){bdwa.textContent=d.wa;bdwa.href=waHref(m);bdwa.hidden=false}
 pop.showModal();pop.scrollTop=0};
if(pop){$("bdx").onclick=()=>pop.close();pop.addEventListener("click",e=>{if(e.target===pop)pop.close()});pop.addEventListener("close",()=>btn.focus({preventScroll:true}))}

const ok=()=>{["bn","bln","be","bdead","bm","bt2"].forEach(i=>$(i).removeAttribute("aria-invalid"));home();
 const m=pickMode(),light=m==="quick"||m==="pricing"||m==="other";
 const bad=(el,t)=>{sfx("error");(el.closest("label")||el).after(msg);msg.classList.add("at");msg.textContent=t;el.setAttribute("aria-invalid","true");el.focus({preventScroll:true});msg.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"});return false};
 if(!$("bn").value.trim())return bad($("bn"),light?"Please add your name.":"Please add your first name.");
 if(!light&&!$("bln").value.trim())return bad($("bln"),"Please add your last name.");
 const em=$("be");if(!goodEmail(em))return bad(em,"Please add a valid email so we can reply.");
 if(m==="rush"&&!$("bdead").value.trim())return bad($("bdead"),"Please add your target deadline (or type “ASAP”).");
 if((m==="quick"||m==="other"||(m==="pricing"&&!att.pick))&&!$("bm").value.trim())return bad($("bm"),m==="quick"?"Please write your question so we can help.":"Please add a short note so we know how to help.");
 if(!light&&!$("bt2").checked)return bad($("bt2"),"Please agree to the terms and conditions to continue.");
 return true};

const build=()=>{const m=pickMode(),rows=[["Name",name()],["Email",$("be").value.trim()],["Company",$("bco").value.trim()],["Website",site()],["Subject",topic()]];
 if(m==="new"&&bwhen.value)rows.push(["Timeline",bwhen.value]);
 if(m==="rush"){rows.push(["Rush fee","+$50 flat fee (turnaround depends on needs)"]);if($("bdead").value.trim())rows.push(["Deadline",$("bdead").value.trim()]);if($("bready").value)rows.push(["Footage ready",$("bready").value])}
 rows.push(["Message",full()],["Heard about us from",$("bh").value]);
 const intro=m==="rush"?"I'd like to check availability for a rush edit.":m==="quick"?"I have a quick question.":m==="pricing"?"I'd like to ask about pricing / a custom quote.":m==="other"?"I wanted to reach out.":"I'd like to book an edit.";
 return"Hi Marcus Wedding Studio,\n\n"+intro+"\n\n"+rows.filter(r=>r[1]).map(r=>r[0]+": "+r[1]).join("\n")+"\n\nThanks!"};
const mailto=()=>"mailto:"+TO+"?subject="+encodeURIComponent(subj())+"&body="+encodeURIComponent(build());
const payload=()=>{const m=pickMode();
 const o={name:name(),first_name:$("bn").value.trim(),last_name:$("bln").value.trim(),email:$("be").value.trim(),company:$("bco").value.trim(),website:site(),heard_from:$("bh").value,topic:topic(),message:full(),_subject:subj()};
 if(m==="new"&&bwhen.value)o.timeline=bwhen.value;
 if(m==="rush"){o.timeline="Rush (+$50 fee)";o.rush_fee="$50";if($("bdead").value.trim())o.Deadline=$("bdead").value.trim();if($("bready").value)o.footage_ready=$("bready").value}
 if(m==="new"||m==="rush"||m==="pricing"||att.brq)o.project_details_link=personal();
 if(CFG.formKey){o.access_key=CFG.formKey;o.subject=o._subject}
 return Object.fromEntries(Object.entries(o).filter(([,v])=>v))};

f.addEventListener("submit",async e=>{e.preventDefault();if(!ok())return;
 const m=pickMode();
 if(f.elements._gotcha&&f.elements._gotcha.value){thanks($("bn").value.trim(),$("be").value.trim(),m);return}
 if(!CFG.formEndpoint){track("Brief Submit",{method:"email",path:m});
  msg.textContent="Opening your email app. If nothing opens, email us at "+TO+".";location.href=mailto();return}
 btn.disabled=true;btn.textContent="Sending…";
 let sent=false;
 try{const pl=payload();await postForm(pl);logInquiry("brief",pl);
  sent=true;const who=$("bn").value.trim(),mail=$("be").value.trim();
  home();msg.textContent="Thank you! Your message is in.";sfx("success");track("Brief Submit",{method:"form",path:m});f.reset();try{localStorage.removeItem(KEY)}catch(e){}thanks(who,mail,m)}
 catch(err){if(sent)return;track("Brief Error",{path:m});sendFailed(msg,mailto(),TO)}
 finally{btn.disabled=false;btn.textContent=sendLabel(pickMode())}})})();

/* ===== Project details multi-step form ===== */
(()=>{const f=$("pd");if(!f)return;
const msg=$("pmsg"),nxt=$("pnext"),back=$("pback"),nav=$("pnav"),bar=$("pbar"),lab=$("plab"),done=$("pdone"),TO="marcusweddingstudio@gmail.com",KEY="projectDraft",SEND=CFG.formEndpoint?"Send details":"Email details";
const steps=[...f.querySelectorAll(".step")],titles=["The wedding","Vibe and music","Final details"],reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let cur=0;document.documentElement.classList.add("pg-c");
const v=id=>$(id).value.trim(),vals=n=>[...f.querySelectorAll('input[name="'+n+'"]:checked')].map(i=>i.value),rad=n=>vals(n)[0]||"";
const url=id=>webLink(v(id));
/* A test edit on its own needs less: couple's names, deadline and vows become optional */
const TEST="Test edit (30-60 sec)",testOnly=()=>vals("edit").join()===TEST;
const mode=()=>{const t=testOnly();f.querySelectorAll(".opt-test").forEach(x=>x.hidden=!t)};
const show=n=>{cur=n;steps.forEach((s,i)=>s.hidden=i!==n);bar.style.width=(n+1)*100/3+"%";lab.textContent="Step "+(n+1)+" of 3: "+titles[n];back.hidden=n===0;nav.classList.toggle("one",n===0);nxt.textContent=n===2?SEND:"Next";home()};
/* The error message sits beside the field it is about, and returns above the buttons afterwards */
const home=()=>{msg.textContent="";nav.before(msg)};
const top=()=>f.scrollIntoView({block:"start",behavior:reduce?"auto":"smooth"});
const excl=(name,val)=>{const all=[...f.querySelectorAll('input[name="'+name+'"]')];all.forEach(i=>i.addEventListener("change",()=>{if(!i.checked)return;all.forEach(o=>{if(i.value===val?o!==i:o.value===val)o.checked=false})}))};
excl("vibe","A bit of everything");excl("music","You pick a track that matches the day");
const clear=()=>{f.querySelectorAll("[aria-invalid]").forEach(e=>e.removeAttribute("aria-invalid"));home()};
f.addEventListener("input",clear);f.addEventListener("change",()=>{clear();mode()});enterMovesOn(f);
const bad=(el,t)=>{sfx("error");const group=el.matches("fieldset"),box=group?el:el.closest("label"),row=box.parentElement;
 if(group)el.querySelector("legend").after(msg);else(row.classList.contains("two")&&matchMedia("(min-width:34rem)").matches?row:box).after(msg);
 msg.textContent=t;el.setAttribute("aria-invalid","true");(group?el.querySelector("input"):el).focus({preventScroll:true});
 msg.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"});return false};
/* The first thing still missing on a step, or null when the step is complete */
const missing=n=>{const t=testOnly();
 if(n===0){if(!goodEmail($("pe")))return[$("pe"),"Please add the email you used for your brief."];
  if(!t&&!v("pc"))return[$("pc"),"Please add the couple’s names."];
  if(!vals("edit").length)return[$("g-edit"),"Please choose what we should edit."];
  if(!t&&!v("pdl"))return[$("pdl"),"Please add your deadline, or type “ASAP” or “not sure”."]}
 if(n===1){if(!vals("vibe").length)return[$("g-vibe"),"Please choose at least one vibe."];
  if(!vals("music").length)return[$("g-music"),"Please choose at least one music type."];
  if(!t&&!rad("vows"))return[$("g-vows"),"Please choose an option for the vows."];
  if(!$("pok").checked)return[$("pok"),"Please confirm you understand the music note."]}
 return null};
const valid=n=>{clear();const m=missing(n);return m?bad(...m):true};
const subj=()=>"Project details: "+(v("pc")||(testOnly()?"test edit":"new wedding"));
const rows=()=>[["Couple",v("pc")],["Wedding date",v("pwd")],["Studio or name",v("pn")],["Edits wanted",vals("edit").join(", ")],["Target lengths",v("ptl")],["Footage link",url("pf")],["Deadline",v("pdl")],["Must-have moments",v("pm")],["Names to spell",v("pnm")],["Vibe",vals("vibe").join(", ")],["Music",vals("music").join(", ")],["Music source",rad("msrc")],["Vows over footage",rad("vows")],["Song inspiration",v("ps")],["Audio notes",v("pa")],["Reference films",v("pr")],["Delivery format",v("px")],["Logo or watermark",v("pg")],["Anything else",v("po")]].filter(r=>r[1]);
const mailto=()=>"mailto:"+TO+"?subject="+encodeURIComponent(subj())+"&body="+encodeURIComponent("Hi Marcus Wedding Studio,\n\nHere are the project details.\n\nEmail: "+v("pe")+"\n"+rows().map(r=>r[0]+": "+r[1]).join("\n")+"\n\nThanks!");
const payload=()=>{const o={email:v("pe"),_subject:subj(),...Object.fromEntries(rows())};if(CFG.formKey){o.access_key=CFG.formKey;o.subject=o._subject}return o};
/* Remember a half-finished form in this browser until it is sent */
const keyOf=e=>e.type==="checkbox"||e.type==="radio"?e.name+"|"+e.value:e.id;
const fields=()=>[...f.querySelectorAll("input,select,textarea")].filter(e=>e.name!=="_gotcha"&&(e.id||e.name));
const save=()=>{try{const o={_step:cur};fields().forEach(e=>{o[keyOf(e)]=e.type==="checkbox"||e.type==="radio"?e.checked:e.value});localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
let resume=0;
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&Number.isInteger(o._step))resume=Math.max(0,Math.min(2,o._step));if(o&&typeof o==="object")fields().forEach(e=>{const k=keyOf(e);if(!(k in o))return;if(e.type==="checkbox"||e.type==="radio")e.checked=o[k]===true;else if(typeof o[k]==="string"&&(e.tagName!=="SELECT"||[...e.options].some(x=>x.value===o[k]||x.text===o[k])))e.value=o[k]})}catch(e){}
f.addEventListener("input",save);f.addEventListener("change",save);
/* Personal link: project-details.html#email=...&studio=... fills in both, then removes them from the address bar
   (this runs before analytics loads, so the email isn't recorded there) */
const prefill=()=>{const h=new URLSearchParams(location.hash.slice(1)),q=new URLSearchParams(location.search),get=k=>(h.get(k)||q.get(k)||"").trim().slice(0,200);
 const em=get("email").replace(/ /g,"+"),st=get("studio"),test=get("type")==="test";if(!em&&!st&&!test)return;
 /* a link for a different client starts at the first step */
 if(em&&$("pe").value&&em.toLowerCase()!==v("pe").toLowerCase()){resume=0;if(cur)show(0)}
 if(em)$("pe").value=em;if(st)$("pn").value=st;
 if(test&&!vals("edit").length)f.querySelector('input[name="edit"][value="'+TEST+'"]').checked=true;
 mode();save();
 ["email","studio","type"].forEach(k=>q.delete(k));const rest=q.toString();history.replaceState(history.state,"",location.pathname+(rest?"?"+rest:""))};
prefill();addEventListener("hashchange",prefill);
let started=false;f.addEventListener("focusin",()=>{if(!started){started=true;track("Details Start")}});
const go=n=>{show(n);save();top()};
back.onclick=()=>go(cur-1);
let who=["",""]; /* studio and email, kept for the next wedding */
const finish=()=>{who=[v("pn"),v("pe")];$("pmail").textContent=who[1];f.reset();mode();try{localStorage.removeItem(KEY)}catch(e){}
 steps.forEach(s=>s.hidden=true);nav.hidden=true;home();msg.hidden=true;f.querySelector(".pp").hidden=true;done.hidden=false;top();done.focus({preventScroll:true})};
$("pagain").onclick=()=>{[$("pn").value,$("pe").value]=who;done.hidden=true;nav.hidden=false;msg.hidden=false;f.querySelector(".pp").hidden=false;go(0)};
let busy=false;
f.addEventListener("submit",async e=>{e.preventDefault();if(busy||!valid(cur))return;
 if(cur<2){go(cur+1);return}
 /* check every step again before sending, and go to whatever is missing */
 for(let i=0;i<2;i++)if(missing(i)){go(i);valid(i);return}
 if(f.elements._gotcha&&f.elements._gotcha.value){finish();return}
 if(!CFG.formEndpoint){track("Details Submit",{method:"email"});msg.textContent="Opening your email app. If nothing opens, email us at "+TO+".";location.href=mailto();return}
 busy=true;nxt.disabled=back.disabled=true;nxt.textContent="Sending…";let sent=false;
 try{const pl=payload();await postForm(pl);logInquiry("details",pl);sent=true;track("Details Submit",{method:"form"});sfx("success");finish()}
 catch(err){if(sent)return;track("Details Error");sendFailed(msg,mailto(),TO)}
 finally{busy=false;nxt.disabled=back.disabled=false;nxt.textContent=SEND}});
/* come back to the step the visitor was on, as long as the earlier ones are complete */
mode();let start=0;while(start<resume&&!missing(start))start++;
show(start);try{if(localStorage.getItem(KEY))save()}catch(e){}})();

/* ===== Navigation polish: active page, scroll restore, focus ===== */
(()=>{
  /* Mark current page in the nav */
  const path=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  document.querySelectorAll("nav a[href]").forEach(a=>{
    const href=(a.getAttribute("href")||"").split("#")[0].split("/").pop().toLowerCase();
    if(!href)return;
    const isHome=(path===""||path==="index.html")&&(href==="index.html"||href===""||href==="#");
    const match=href===path||isHome;
    if(match)a.setAttribute("aria-current","page");
  });

  /* Close mobile menu when orientation changes or resize crosses breakpoint */
  const mq=matchMedia("(min-width:901px)");
  const menu=$("menu"),nav=$("nav");
  if(menu&&nav){
    mq.addEventListener("change",()=>{if(mq.matches){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}});
  }

})();

/* Manila clock */
(()=>{const el=document.getElementById("mnl");if(!el)return;
const draw=()=>{el.textContent="Manila time now: "+new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",weekday:"short",hour:"numeric",minute:"2-digit"}).format(new Date())+" (UTC+8)";el.hidden=false};
draw();setInterval(()=>{if(!document.hidden)draw()},10000);document.addEventListener("visibilitychange",draw)})();

/* Back to top */
(()=>{const b=document.getElementById("top");if(!b)return;const t=()=>b.classList.toggle("show",scrollY>600);addEventListener("scroll",t,{passive:true});t();b.addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}))})();

/* Contact page: copy the email address */
(()=>{const b=document.getElementById("bcopy");if(!b)return;const label=b.textContent;
b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("marcusweddingstudio@gmail.com");b.textContent="Email copied"}catch(e){b.textContent="marcusweddingstudio@gmail.com"}
setTimeout(()=>{b.textContent=label},4000)})})();
