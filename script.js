(function () {
  "use strict";

  // Barra de progreso de lectura
  var bar = document.getElementById("progress");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Índice lateral: resalta la sección visible
  var links = document.querySelectorAll(".toc a");
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("on"); });
          map[e.target.id].classList.add("on");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  // Lista "antes de salir" (solo en el blog 1)
  var check = document.getElementById("check");
  if (check) {
    var boxes = check.querySelectorAll("input");
    var out = document.getElementById("check-count");
    var update = function () {
      var n = check.querySelectorAll("input:checked").length;
      out.textContent = n === boxes.length ? "¡Todo listo!" : n + " de " + boxes.length;
    };
    boxes.forEach(function (b) { b.addEventListener("change", update); });
  }
})();
