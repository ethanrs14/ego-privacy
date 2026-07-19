(function () {
  var KEY = "ego-lang";

  function preferred() {
    var params = new URLSearchParams(window.location.search);
    var fromQuery = params.get("lang");
    if (fromQuery === "fr" || fromQuery === "en") return fromQuery;
    try {
      var stored = localStorage.getItem(KEY);
      if (stored === "fr" || stored === "en") return stored;
    } catch (_) {}
    var nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("fr") ? "fr" : "en";
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang-panel]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang-panel") !== lang;
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (el) {
      var isCurrent = el.getAttribute("data-set-lang") === lang;
      el.setAttribute("aria-current", isCurrent ? "true" : "false");
    });
    try {
      localStorage.setItem(KEY, lang);
    } catch (_) {}
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest("[data-set-lang]");
    if (!link) return;
    e.preventDefault();
    var lang = link.getAttribute("data-set-lang");
    apply(lang);
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  });

  apply(preferred());
})();
