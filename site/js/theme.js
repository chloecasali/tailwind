const root = document.documentElement;
const systemLight = matchMedia("(prefers-color-scheme: light)");

function savedTheme() {
  try {
    const theme = localStorage.getItem("theme");
    return theme === "light" || theme === "dark" ? theme : null;
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  document
    .querySelector("#theme-toggle")
    ?.setAttribute("aria-pressed", String(theme === "light"));
}

applyTheme(savedTheme() ?? (systemLight.matches ? "light" : "dark"));

systemLight.addEventListener("change", (event) => {
  if (!savedTheme()) applyTheme(event.matches ? "light" : "dark");
});

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("#theme-toggle");
  if (!button) return;
  applyTheme(root.dataset.theme);
  button.addEventListener("click", () => {
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", theme);
    } catch {}
    applyTheme(theme);
  });
});
