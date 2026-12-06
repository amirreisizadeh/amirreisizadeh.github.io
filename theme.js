// Dark-mode toggle, remembered per browser.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (saved === "dark" || (!saved && prefersDark)) root.classList.add("dark");

  function setIcon(btn) {
    var icon = btn.querySelector("i");
    if (icon) icon.className = root.classList.contains("dark") ? "fas fa-sun" : "fas fa-moon";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    setIcon(btn);
    btn.addEventListener("click", function () {
      root.classList.toggle("dark");
      try { localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
      setIcon(btn);
    });
  });
})();
