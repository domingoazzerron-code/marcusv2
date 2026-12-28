/* Contact button: tap to split into links, tap outside or press Esc to merge back. Links come from config.js. */
(function(){
 var all=[].slice.call(document.querySelectorAll(".csplit"));
 var set=function(c,on){c.classList.toggle("open",on);c.querySelector(".csplit-btn").setAttribute("aria-expanded",on)};
 all.forEach(function(c){
  c.querySelectorAll("a[data-k]").forEach(function(a){var k=a.dataset.k,v=CFG[k];
   if(!v){a.hidden=true;return}
   a.href=k==="whatsapp"?"https://wa.me/"+v.replace(/\D/g,"")+"?text="+encodeURIComponent("Hi Marcus Wedding Studio, I\u2019d like to ask about an edit."):v});
  c.querySelector(".csplit-btn").addEventListener("click",function(e){set(c,true);if(!e.detail)c.querySelector("a:not([hidden])").focus()});
 });
 document.addEventListener("click",function(e){all.forEach(function(c){if(!c.contains(e.target))set(c,false)})});
 document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;all.forEach(function(c){if(c.classList.contains("open")){set(c,false);c.querySelector(".csplit-btn").focus()}})});
})();
