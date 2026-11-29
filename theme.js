(() => {
  const key = "patch-panel.theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;
  let button;
  try {
    preference = localStorage.getItem(key);
  } catch {
    // Storage can be unavailable when the site is opened as a local file.
  }

  function applyTheme() {
    const explicit = preference === "dark" || preference === "light";
    const dark = explicit ? preference === "dark" : system.matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#20221f" : "#f5f3ec";
    if (button) {
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  // Read the saved choice before the stylesheet paints the page.
  applyTheme();
  system.addEventListener("change", applyTheme);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      applyTheme();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    button = document.getElementById("theme-toggle");
    applyTheme();
    button.hidden = false;
    button.addEventListener("click", () => {
      preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The selected theme still applies for this visit.
      }
    });
  });
})();
