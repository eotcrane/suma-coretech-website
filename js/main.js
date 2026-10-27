/* SUMA CORETECH ENGINEERING — site behaviour
   1. Mobile menu
   2. Product filter (cranes & hoists page)
   3. Enquiry form: prefill from ?product=, field checks (UI only — no email is sent yet)
   4. Footer year */
(function () {
  "use strict";

  /* 1. Mobile menu ------------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* 2. Product filter --------------------------------------------------- */
  var filter = document.querySelector("[data-filter]");
  if (filter) {
    var buttons = filter.querySelectorAll("button");
    var products = document.querySelectorAll(".card[data-group]");
    var count = document.querySelector("[data-count]");

    function apply(group) {
      var shown = 0;
      products.forEach(function (p) {
        var show = group === "all" || p.getAttribute("data-group") === group;
        p.hidden = !show;
        if (show) shown += 1;
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-group") === group ? "true" : "false");
      });
      if (count) count.textContent = shown + (shown === 1 ? " product" : " products");
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        apply(b.getAttribute("data-group"));
        if (history.replaceState) history.replaceState(null, "", "#" + b.getAttribute("data-group"));
      });
    });
    var initial = (location.hash || "#all").slice(1);
    var valid = Array.prototype.some.call(buttons, function (b) { return b.getAttribute("data-group") === initial; });
    apply(valid ? initial : "all");
  }

  /* 3. Enquiry form ----------------------------------------------------- */
  var form = document.querySelector(".form");
  if (form) {
    // Prefill from the Enquire buttons on the product cards (contact.html?product=...&group=...)
    var params = new URLSearchParams(location.search);
    var product = params.get("product");
    var group = params.get("group");
    var chip = document.querySelector(".chip");
    var select = form.querySelector("#f-interest");
    var message = form.querySelector("#f-message");
    if (product) {
      if (chip) { chip.querySelector("strong").textContent = product; chip.classList.add("is-on"); }
      if (message && !message.value) message.value = "Enquiry about: " + product + "\n";
      var map = { cranes: "LOADMATE crane", hoists: "LOADMATE hoist or chain pulley block", components: "Winch, trolley, lifting beam or crane kit", spm: "Special purpose machine", service: "Service, AMC or spares" };
      if (select && map[group]) select.value = map[group];
    }

    var fields = form.querySelectorAll("[required]");
    function check(el) {
      var wrap = el.closest(".field");
      var ok = el.value.trim() !== "";
      if (ok && el.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      if (ok && el.name === "phone") ok = el.value.replace(/\D/g, "").length >= 10;
      if (wrap) wrap.classList.toggle("is-invalid", !ok);
      return ok;
    }
    fields.forEach(function (el) {
      el.addEventListener("blur", function () { check(el); });
      el.addEventListener("input", function () {
        var wrap = el.closest(".field");
        if (wrap && wrap.classList.contains("is-invalid")) check(el);
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allOk = true, first = null;
      fields.forEach(function (el) {
        var ok = check(el);
        if (!ok && !first) first = el;
        allOk = allOk && ok;
      });
      if (!allOk) { first.focus(); return; }
      // UI only: replace this block with the call to your email service / CRM.
      form.classList.add("is-done");
      var done = form.querySelector(".form__done");
      if (done) { done.setAttribute("tabindex", "-1"); done.focus(); }
    });
  }

  /* 4. Footer year ------------------------------------------------------ */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
