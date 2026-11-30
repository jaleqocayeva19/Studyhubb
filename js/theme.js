(() => {
  const storageKey = "studyhub-theme";
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    root.dataset.theme = selectedTheme;
    if (themeColor) themeColor.content = selectedTheme === "dark" ? "#0F172A" : "#3B5BDB";
    const button = document.getElementById("theme-toggle");
    const icon = button && button.querySelector("[data-theme-icon]");
    if (button) button.setAttribute("aria-label", selectedTheme === "dark" ? "İşıqlı rejimi aktivləşdir" : "Qaranlıq rejimi aktivləşdir");
    if (icon) icon.textContent = selectedTheme === "dark" ? "☀" : "☾";
  }

  try {
    applyTheme(localStorage.getItem(storageKey));
  } catch (error) {
    console.error("Tema seçimini oxumaq mümkün olmadı.", error);
    applyTheme("light");
  }
  document.addEventListener("DOMContentLoaded", () => applyTheme(root.dataset.theme));

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-theme-toggle]");
    if (!button) return;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch (error) {
      console.error("Tema seçimini yadda saxlamaq mümkün olmadı.", error);
    }
  });
})();
