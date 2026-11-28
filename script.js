(function () {
  "use strict";

  // Fecha de actualización
  var f = document.getElementById("fecha");
  if (f) {
    var now = new Date();
    f.dateTime = now.toISOString();
    f.textContent = now.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
  }

  // Acordeón accesible (uno abierto a la vez)
  var items = document.querySelectorAll(".acc__item");
  items.forEach(function (item) {
    var btn = item.querySelector(".acc__btn");
    var panel = item.querySelector(".acc__panel");
    btn.addEventListener("click", function () {
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      items.forEach(function (it) {
        it.classList.remove("open");
        it.querySelector(".acc__btn").setAttribute("aria-expanded", "false");
        it.querySelector(".acc__panel").hidden = true;
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });
})();
