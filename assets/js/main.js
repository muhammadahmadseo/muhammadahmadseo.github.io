(function () {
  "use strict";
  var doc = document;

  // Mobile menu
  var menuBtn = doc.querySelector(".menu-btn");
  var nav = doc.getElementById("site-nav");
  var sub = doc.querySelector(".has-sub");
  var subBtn = doc.querySelector(".sub-btn");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
  }
  function setSub(open) {
    sub.classList.toggle("open", open);
    subBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  subBtn.addEventListener("click", function () { setSub(!sub.classList.contains("open")); });
  doc.addEventListener("click", function (e) { if (!sub.contains(e.target)) setSub(false); });
  doc.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (sub.classList.contains("open")) { setSub(false); subBtn.focus(); }
    else if (nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  // Show the monogram if the portrait file has not been added yet
  doc.querySelectorAll(".frame img").forEach(function (img) {
    var fail = function () { img.parentNode.classList.add("no-photo"); };
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail);
  });

  // Gentle reveal for sections below the first screen
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    doc.querySelectorAll(".sec-body").forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("reveal"); io.observe(el); }
    });
  }

  // Contact message builder: nothing is stored or uploaded by this site
  var form = doc.getElementById("composer");
  if (form) {
    var text = function () {
      var v = function (id) { return doc.getElementById(id).value.trim(); };
      var lines = ["Hello Muhammad Ahmad,", "", "I would like help with: " + v("f-topic")];
      if (v("f-name")) lines.push("My name: " + v("f-name"));
      if (v("f-site")) lines.push("My website: " + v("f-site"));
      if (v("f-msg")) lines.push("", v("f-msg"));
      return lines.join("\n");
    };
    var waUrl = function () { return "https://wa.me/923080175697?text=" + encodeURIComponent(text()); };
    doc.getElementById("go-wa").addEventListener("click", function (e) { e.currentTarget.href = waUrl(); });
    doc.getElementById("go-mail").addEventListener("click", function (e) {
      e.currentTarget.href = "https://mail.google.com/mail/?view=cm&fs=1&to=muhammadahmadseoanalyst@gmail.com&su=" +
        encodeURIComponent("Enquiry about " + doc.getElementById("f-topic").value) + "&body=" + encodeURIComponent(text());
    });
    // Pressing Enter in a field opens the WhatsApp draft
    form.addEventListener("submit", function (e) { e.preventDefault(); doc.getElementById("go-wa").click(); });
    form.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); doc.getElementById("go-wa").click(); }
    });
  }
})();
