/* HAGEN-KOLLEGEN — progressive enhancement only.
   Everything on this site works without JavaScript; this file adds a mobile
   navigation toggle and turns the contact form into a prepared e-mail. */
(function () {
  "use strict";

  /* --- mobile navigation ------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      var label = toggle.querySelector(".nav-toggle-label");
      if (label) label.textContent = open ? "Schließen" : "Menü";
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 896) setOpen(false);
    });
  }

  /* --- contact form ----------------------------------------------------- */
  var form = document.querySelector("[data-contact-form]");

  if (form) {
    var status = form.querySelector(".form-status");
    var recipient = form.getAttribute("data-recipient") || "info@hagen-kollegen.de";

    var showStatus = function (message, isError) {
      if (!status) return;
      status.hidden = false;
      status.textContent = message;
      status.classList.toggle("form-status--error", Boolean(isError));
    };

    form.addEventListener("submit", function (event) {
      if (!form.checkValidity()) return; // let the browser show its messages

      event.preventDefault();

      var value = function (name) {
        var field = form.elements.namedItem(name);
        return field && field.value ? field.value.trim() : "";
      };

      var lines = [
        "Name: " + value("name"),
        "E-Mail: " + value("email"),
        "Telefon: " + (value("phone") || "–"),
        "Rechtsgebiet: " + (value("area") || "–"),
        "Aufmerksam geworden: " + (value("source") || "–"),
        "",
        value("message"),
        "",
        "-- ",
        "Gesendet über hagen-kollegen.de"
      ];

      var subject = "Anfrage über die Website" +
        (value("area") ? ": " + value("area") : "");
      var href = "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      window.location.href = href;
      showStatus(
        "Ihr E-Mail-Programm wurde mit der vorbereiteten Nachricht geöffnet. " +
        "Bitte prüfen und senden Sie die E-Mail dort ab.",
        false
      );
    });
  }
})();
