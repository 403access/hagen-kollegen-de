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

  /* --- theme picker ----------------------------------------------------- */
  var root = document.documentElement;
  var THEME_KEY = "hk-theme";
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var choiceButtons = [];

  var picker = document.createElement("div");
  picker.className = "theme-picker";
  picker.setAttribute("role", "group");
  picker.setAttribute("aria-label", "Darstellung wählen");

  var pickerLabel = document.createElement("span");
  pickerLabel.className = "theme-picker-label";
  pickerLabel.textContent = "Ansicht";
  picker.appendChild(pickerLabel);

  [["classic", "Klassisch"], ["warm", "Einladend"]].forEach(function (pair) {
    var button = document.createElement("button");
    button.type = "button";
    button.setAttribute("data-theme-choice", pair[0]);
    button.setAttribute("aria-pressed", "false");
    button.textContent = pair[1];
    picker.appendChild(button);
    choiceButtons.push(button);
  });

  document.body.appendChild(picker);

  var applyTheme = function (theme, persist, updateUrl) {
    if (theme === "warm") root.setAttribute("data-theme", "warm");
    else root.removeAttribute("data-theme");

    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "warm" ? "#f8f1e6" : "#a5121f");
    }

    choiceButtons.forEach(function (button) {
      button.setAttribute(
        "aria-pressed",
        String(button.getAttribute("data-theme-choice") === theme)
      );
    });

    try {
      if (persist) localStorage.setItem(THEME_KEY, theme);
    } catch (error) { /* storage can be disabled */ }

    if (!updateUrl) return;
    try {
      var url = new URL(window.location.href);
      if (theme === "warm") url.searchParams.set("theme", "warm");
      else url.searchParams.delete("theme");
      history.replaceState(null, "", url);
    } catch (error) { /* history API unavailable */ }
  };

  picker.addEventListener("click", function (event) {
    var button = event.target.closest("[data-theme-choice]");
    if (button) applyTheme(button.getAttribute("data-theme-choice"), true, true);
  });

  var linkedTheme = new URLSearchParams(window.location.search).get("theme");
  if (linkedTheme === "warm" || linkedTheme === "classic") {
    applyTheme(linkedTheme, true, false);
  } else {
    applyTheme(root.getAttribute("data-theme") === "warm" ? "warm" : "classic", false, false);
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
