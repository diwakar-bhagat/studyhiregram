(function () {
  "use strict";
  var d = document;

  /* ---- header: solid background once scrolled ------------------------- */
  var header = d.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 24) header.setAttribute("data-scrolled", "");
      else header.removeAttribute("data-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- mobile navigation ---------------------------------------------- */
  var toggle = d.querySelector("[data-mnav-toggle]");
  var mnav = d.getElementById("hg-mnav");
  if (toggle && mnav) {
    var setOpen = function (open) {
      mnav.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () { setOpen(mnav.hidden); });
    mnav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && !mnav.hidden) setOpen(false); });
  }

  /* ---- mark the current section in the navigation --------------------- */
  var path = location.pathname.replace(/index\.html$/, "");
  Array.prototype.forEach.call(d.querySelectorAll(".hg-nav-link, .hg-mnav-link"), function (a) {
    var href = a.getAttribute("href");
    if (!href || href === "/") return;
    if (path === href || path.indexOf(href + "/") === 0) a.setAttribute("aria-current", "page");
  });

  /* ---- forms: honest local handling (no backend exists) --------------- */
  Array.prototype.forEach.call(d.querySelectorAll("form[data-hg-form]"), function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector("[data-hg-form-note]");
      if (!note) return;
      note.hidden = false;
      note.textContent =
        "This static reconstruction has no backend connected, so nothing was sent. " +
        "Write to support@hireox.in instead.";
    });
  });
})();
