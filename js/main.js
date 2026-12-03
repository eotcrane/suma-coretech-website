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
      var map = { cranes: "Crane", hoists: "Hoist or chain pulley block", components: "Winch, trolley, lifting beam or crane kit", spm: "Special purpose machine" };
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
      // Email the enquiry to sales@sumacoretech.com through Web3Forms.
      var btn = form.querySelector('button[type="submit"]');
      var err = form.querySelector("[data-form-error]");
      if (!err) {
        err = document.createElement("p");
        err.setAttribute("data-form-error", "");
        err.setAttribute("role", "alert");
        err.style.cssText = "color:#b00020;margin:16px 0 0;font-weight:600";
        err.hidden = true;
        form.appendChild(err);
      }
      var val = function (name) {
        var el = form.elements[name];
        return el && el.value ? el.value.trim() : "";
      };
      var payload = {
        access_key: "79703252-40ef-41e4-b33c-d6bff80d0798",
        subject: "Website enquiry: " + val("interest") + " - " + val("company"),
        from_name: "sumacoretech.com enquiry form",
        name: val("name"),
        company: val("company"),
        phone: val("phone"),
        email: val("email"),
        enquiry_about: val("interest"),
        message: val("message")
      };
      var label = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
      err.hidden = true;
      var reset = function () {
        if (btn) { btn.disabled = false; btn.textContent = label; }
      };
      var fail = function () {
        reset();
        err.textContent = "Sorry, your enquiry could not be sent. Please try again, or call +91 97434 55082.";
        err.hidden = false;
      };
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || !data.success) { fail(); return; }
          reset();
          // Count the enquiry in Google Analytics (no personal details are sent).
          if (typeof window.gtag === "function") {
            window.gtag("event", "generate_lead", { form_name: "enquiry", enquiry_about: val("interest") });
          }
          form.classList.add("is-done");
          var done = form.querySelector(".form__done");
          if (done) { done.setAttribute("tabindex", "-1"); done.focus(); }
        })
        .catch(fail);
    });
  }

  /* 4. Footer year ------------------------------------------------------ */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
