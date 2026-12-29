/* Contact button: tap to split into links, tap outside or press Esc to merge back. Links come from config.js. */
(function(){
 var NS="http://www.w3.org/2000/svg",reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
 var out=function(t){return 1-Math.pow(1-t,3)},inOut=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
 var all=[].map.call(document.querySelectorAll(".csplit"),function(c,id){
  var btn=c.querySelector(".csplit-btn"),links=[].slice.call(c.querySelectorAll("a[data-k]")),icons=links.map(function(a){return a.firstElementChild});
  var svg=c.querySelector(".csplit-goo"),g=svg.querySelector("g"),f=svg.querySelector("filter"),open=false,raf=0;
  f.id="csgoo"+id;
  var rects=links.map(function(){return g.appendChild(document.createElementNS(NS,"rect"))});
  links.forEach(function(a){var k=a.dataset.k,v=CFG[k];if(v)a.href=k==="whatsapp"?"https://wa.me/"+v.replace(/\D/g,"")+"?text="+encodeURIComponent("Hi Marcus Wedding Studio, I\u2019d like to ask about an edit."):v});
  /* split: 0 = one button, 1 = four squares. icon[i] and label go 0..1 */
  var now={split:0,label:1,icon:[0,0,0,0]};
  var draw=function(){
   var x0=c.closest(".stage")?0:63,s=now.split;
   rects.forEach(function(r,i){var a={x:x0+i*88/3,y:5,w:48,h:48},b={x:i*68,y:0,w:58,h:58},m=function(k){return a[k]+(b[k]-a[k])*s};
    r.setAttribute("x",m("x")+20);r.setAttribute("y",m("y")+20);r.setAttribute("width",m("w"));r.setAttribute("height",m("h"));r.setAttribute("rx",10)});
   /* the liquid filter is only on while shapes move, so the resting edges stay crisp */
   if(s>.001&&s<.999)g.setAttribute("filter","url(#"+f.id+")");else g.removeAttribute("filter");
   btn.style.opacity=now.label;
   icons.forEach(function(el,i){var v=now.icon[i];el.style.opacity=Math.min(1,v*2);el.style.transform="scale("+(.25+.75*v)+")"});
  };
  var set=function(on){
   if(on===open)return;open=on;cancelAnimationFrame(raf);
   c.classList.toggle("open",on);c.classList.add("busy");btn.setAttribute("aria-expanded",on);
   var from={split:now.split,label:now.label,icon:now.icon.slice()},t0=null;
   /* [delay, duration] in ms, timed from the reference recording */
   var T=on?{split:[0,260,out],label:[0,60],icon:function(i){return[200+i*90,190]},end:660}
           :{split:[70,270,inOut],label:[230,120],icon:function(){return[0,130]},end:360};
   var step=function(ts){
    if(t0===null)t0=ts;var t=reduce?T.end:ts-t0;
    var p=function(d,e){var k=Math.min(1,Math.max(0,(t-d[0])/d[1]));return(e||out)(k)};
    var mix=function(a,b,k){return a+(b-a)*k};
    now.split=mix(from.split,on?1:0,p(T.split,T.split[2]));
    now.label=mix(from.label,on?0:1,p(T.label));
    now.icon=from.icon.map(function(v,i){return mix(v,on?1:0,p(T.icon(i)))});
    draw();
    if(t<T.end)raf=requestAnimationFrame(step);else c.classList.remove("busy");
   };
   raf=requestAnimationFrame(step);
  };
  draw();
  btn.addEventListener("click",function(e){set(true);if(!e.detail)setTimeout(function(){links[0].focus()},300)});
  btn.addEventListener("pointerdown",function(){g.style.transform="scale(.97)"});
  ["pointerup","pointercancel","pointerleave"].forEach(function(n){btn.addEventListener(n,function(){g.style.transform=""})});
  return{el:c,btn:btn,set:set,isOpen:function(){return open}};
 });
 document.addEventListener("click",function(e){all.forEach(function(o){if(!o.el.contains(e.target))o.set(false)})});
 document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;all.forEach(function(o){if(o.isOpen()){o.set(false);o.btn.style.visibility="visible";o.btn.focus();o.btn.style.visibility=""}})});
})();
