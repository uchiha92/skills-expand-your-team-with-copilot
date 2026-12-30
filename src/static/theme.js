// Dark mode toggle. Loaded in the page <head> so the saved choice is applied
// before the page appears.

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

// Show the icon and description for the mode the button will switch to
function updateThemeButton(button) {
  const isDark = document.documentElement.dataset.theme === "dark";
  const description = isDark ? "Switch to light mode" : "Switch to dark mode";
  button.textContent = isDark ? "☀️" : "🌙";
  button.title = description;
  button.setAttribute("aria-label", description);
}

applyTheme(localStorage.getItem("theme") || "light");

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("theme-toggle");
  updateThemeButton(button);

  button.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeButton(button);
  });
});
