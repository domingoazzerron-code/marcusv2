/* Team: tap a portrait to light it up and show that person's description. Without JavaScript all three show in full. */
(function () {
  "use strict";
  var root = document.querySelector(".tm");
  if (!root) return;
  var people = [].slice.call(root.querySelectorAll(".tm-m")), bio = root.querySelector(".tm-bio");
  function show(i) {
    people.forEach(function (p, k) {
      p.classList.toggle("on", k === i);
      p.querySelector(".tm-pick").setAttribute("aria-pressed", String(k === i));
    });
    bio.querySelector(".tm-no").textContent = "0" + (i + 1);
    bio.querySelector("p").textContent = people[i].querySelector(".tm-txt").textContent;
  }
  people.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tm-pick";
    b.setAttribute("aria-label", "Show " + p.querySelector(".tm-name b").textContent);
    b.addEventListener("click", function () { show(i); });
    p.appendChild(b);
  });
  root.classList.add("tm-js");
  bio.hidden = false;
  show(0);
})();
