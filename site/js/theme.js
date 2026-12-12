// Mode clair / sombre.
// Par défaut, le site suit le réglage du système. Le bouton du header (#theme-toggle) force un mode,
// gardé dans localStorage pour les autres pages et les visites suivantes.
// Chargé dans <head> SANS defer : data-theme est posé avant l'affichage, donc pas de flash de l'autre mode.
// Aucune classe ajoutée en JS : on change l'attribut data-theme de <html> (lu par src/input.css)
// et aria-pressed du bouton (lu par les variantes group-aria-pressed: des icônes).

const root = document.documentElement;
const systemLight = matchMedia("(prefers-color-scheme: light)");

// localStorage peut être bloqué (navigation privée, cookies refusés) : on suit alors le système.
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

// Réglage du système changé pendant la visite : on suit, sauf si le bouton a déjà été utilisé.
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
    } catch {
      // pas de mémoire : le mode change quand même sur cette page
    }
    applyTheme(theme);
  });
});
