/* Homepage intro video. Shows on the first visit only. Add ?intro=1 to the address to see it again. */
(function(){
var KEY="introSeen",force=/[?&]intro=1/.test(location.search),c=navigator.connection||{};
try{if(!force&&localStorage.getItem(KEY))return}catch(e){return}
if(!force&&(location.hash||c.saveData||/2g/.test(c.effectiveType||"")))return;
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches,tall=matchMedia("(orientation:portrait)").matches,root=document.documentElement;
var css=document.createElement("style");
css.textContent="#intro{position:fixed;inset:0;z-index:2147483000;background:#F6F5F1;display:flex;flex-direction:column;align-items:center;gap:12px;box-sizing:border-box;padding:calc(12px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom));transition:opacity .5s ease,transform .5s cubic-bezier(.6,0,.2,1)}"+
"#intro.out{opacity:0;transform:translateY(-6%);pointer-events:none}"+
"#intro video{flex:1;min-height:0;width:100%;object-fit:contain}"+
"#intro .i-top{width:100%;display:flex;justify-content:flex-end}#intro .i-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}"+
"#intro button,#intro a{font:600 15px/1 'Hanken Grotesk',system-ui,sans-serif;color:#0D0D0D;background:none;border:1.5px solid #0D0D0D;border-radius:99px;padding:14px 20px;cursor:pointer;text-decoration:none}"+
"#intro a{background:#0D0D0D;color:#F6F5F1}#intro .i-skip{border:0;text-decoration:underline;padding:12px 4px}"+
"html.intro-on{overflow:hidden}@media (prefers-reduced-motion:reduce){#intro{transition:none}}";
document.head.appendChild(css);
var el=document.createElement("div");el.id="intro";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","Intro video");
el.innerHTML='<div class="i-top"><button type="button" class="i-skip">Skip intro</button></div><video muted playsinline preload="auto" aria-label="Marcus Wedding Studio: wedding video editing for videographers"></video><div class="i-row"><button type="button" class="i-snd"></button><button type="button" class="i-go">enter site</button><a href="contact.html">work with me</a></div>';
var v=el.querySelector("video"),snd=el.querySelector(".i-snd"),done=false,timer;
v.muted=true;v.src="video/promo-"+(tall?"vertical":"wide")+".mp4?v=20261227b";
function seen(){try{localStorage.setItem(KEY,"1")}catch(e){}}
function close(){if(done)return;done=true;clearTimeout(timer);seen();v.pause();el.classList.add("out");root.classList.remove("intro-on");
 [].forEach.call(document.body.children,function(n){n.inert=false});removeEventListener("keydown",key);
 setTimeout(function(){el.remove()},calm?0:550)}
function key(e){if(e.key==="Escape")close()}
function label(){snd.textContent=v.paused?"play video":v.muted?"tap for sound":"mute"}
snd.onclick=function(){if(v.paused){v.muted=false;v.play()}else if(v.muted){v.muted=false;v.currentTime=0}else v.muted=true;label()};
el.querySelector(".i-skip").onclick=el.querySelector(".i-go").onclick=close;
el.querySelector("a").onclick=seen;
v.onended=close;v.onerror=close;v.onplaying=function(){clearTimeout(timer);label()};v.onpause=v.onvolumechange=label;
addEventListener("keydown",key);
root.classList.add("intro-on");document.body.insertBefore(el,document.body.firstChild);
document.addEventListener("DOMContentLoaded",function(){if(!done)[].forEach.call(document.body.children,function(n){if(n!==el)n.inert=true})});
label();
if(!calm){timer=setTimeout(close,8000);var p=v.play();if(p)p.catch(function(){clearTimeout(timer);label()})}
})();
