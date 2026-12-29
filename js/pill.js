/* Collapsing header for phones and tablets (styles in pill.css). */
(function(){
var D=document,R=D.documentElement,head=D.getElementById("site"),theme=D.getElementById("theme");
if(!head)return;
var mq=matchMedia("(max-width:1023.98px)");
var SECTIONS=[["hero","Home"],["work","Films"],["workflow","Workflow"],["about","About"],["faq","FAQ"]];
var PAGES=[["index.html","Home"],["portfolio.html","Portfolio"],["tools.html","Tools"],["pricing.html","Pricing"],["contact.html","Contact"]];
var here=(location.pathname.split("/").pop()||"index").replace(/\.html$/,"");
var secs=SECTIONS.filter(function(s){return D.getElementById(s[0])});
if(secs.length<2)secs=[];
var page=PAGES.filter(function(p){return p[0].replace(".html","")===here})[0];
var el=function(tag,cls){var e=D.createElement(tag);e.className=cls;return e};
var pill=el("div","pill"),brand=el("button","pill-brand"),btn=el("button","pill-sec"),tb=el("button","pill-theme"),menu=el("div","pill-menu"),scrim=el("div","pill-scrim"),label=D.createElement("span");
brand.type=btn.type=tb.type="button";
brand.setAttribute("aria-label","Back to top");
var wm=head.querySelector(".wm");if(wm){var c=wm.cloneNode(true);[].forEach.call(c.querySelectorAll("[id]"),function(n){n.removeAttribute("id")});brand.appendChild(c)}else brand.textContent="MWS";
btn.setAttribute("aria-expanded","false");btn.appendChild(label);
tb.setAttribute("aria-label","Switch light or dark mode");
tb.innerHTML='<svg class="moon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19"/></svg>';
menu.setAttribute("role","navigation");menu.setAttribute("aria-label","Sections and pages");
var link=function(href,text,key){var a=D.createElement("a");a.href=href;a.textContent=text;a.dataset.k=key;menu.appendChild(a)};
secs.forEach(function(s){link("#"+s[0],s[1],s[0])});
if(secs.length)menu.appendChild(D.createElement("hr"));
PAGES.forEach(function(p){if(secs.length&&p===page)return;link(p[0],p[1],p[0])});
var full=D.getElementById("menu"),more;
if(full){more=el("button","pill-more");more.type="button";more.textContent="Full menu";menu.append(D.createElement("hr"),more)}
pill.append(brand,btn,tb);D.body.append(scrim,pill,menu);
var current=null,shown=null;
var open=function(on){btn.setAttribute("aria-expanded",String(on));menu.classList.toggle("on",on);scrim.classList.toggle("on",on)};
var lastY=scrollY;
var update=function(){
 var d=scrollY-lastY;if(Math.abs(d)>6){R.classList.toggle("pill-away",d>0&&!menu.classList.contains("on"));lastY=scrollY}
 var on=mq.matches&&scrollY>80;
 if(on!==shown){shown=on;R.classList.toggle("pilled",on);if(!on)open(false)}
 var was=current;
 current=secs.length?secs[0][0]:(page?page[0]:"");
 var name=secs.length?secs[0][1]:(page?page[1]:here==="project-details"?"Project":here==="collab"?"Studios":/^(guides|how-)/.test(here)?"Guides":"Menu");
 secs.forEach(function(s){if(D.getElementById(s[0]).getBoundingClientRect().top<innerHeight*.35){current=s[0];name=s[1]}});
 if(current===was)return;
 label.textContent=name;
 [].forEach.call(menu.querySelectorAll("a"),function(a){if(a.dataset.k===current)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
};
var tick=0;
addEventListener("scroll",function(){if(!tick)tick=requestAnimationFrame(function(){tick=0;update()})},{passive:true});
mq.addEventListener("change",update);addEventListener("load",update);addEventListener("pageshow",function(){open(false);update()});
brand.addEventListener("click",function(){open(false);scrollTo({top:0,behavior:"smooth"})});
btn.addEventListener("click",function(e){var on=!menu.classList.contains("on");open(on);
 if(on&&!e.detail){var a=menu.querySelector("a[aria-current]")||menu.querySelector("a");if(a)a.focus()}});
if(more)more.addEventListener("click",function(){open(false);full.click()});
scrim.addEventListener("click",function(){open(false)});
menu.addEventListener("click",function(e){if(e.target.closest("a"))open(false)});
addEventListener("keydown",function(e){if(e.key==="Escape"&&menu.classList.contains("on")){open(false);btn.focus()}});
if(theme)tb.addEventListener("click",function(e){if(e.detail)window.__tOrigin={x:e.clientX,y:e.clientY,t:Date.now()};theme.click()});
update();
})();
