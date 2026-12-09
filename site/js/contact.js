// Contact : envoie le formulaire sans recharger la page et affiche « Message envoyé ».
// La validation reste celle du navigateur (required, type="email") : il bloque l'envoi
// et met le focus sur le premier champ en erreur, donc submit n'arrive ici que si tout est valide.
// Sans JS, le formulaire s'envoie de façon classique (Netlify Forms).
// Aucune classe ajoutée en JS : on bascule l'attribut hidden.

const form = document.querySelector("#contact-form");
const sent = document.querySelector("#contact-sent");
const error = document.querySelector("#contact-error");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button[type=submit]");
  const data = new FormData(form);
  button.disabled = true;
  error.textContent = "";

  try {
    const res = await fetch("/", {
      method: "POST",
      body: new URLSearchParams(data),
    });
    if (!res.ok) throw new Error(res.status);
    // on n'arrive ici que si le serveur a répondu 2xx
    document.querySelector("#contact-prenom").textContent = data
      .get("nom")
      .trim()
      .split(" ")[0];
    form.hidden = true;
    sent.hidden = false;
    document.querySelector("#contact-sent-title").focus();
  } catch {
    error.textContent = "L'envoi a échoué, réessaie dans un instant.";
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#contact-again")?.addEventListener("click", () => {
  form.reset();
  sent.hidden = true;
  form.hidden = false;
  document.querySelector("#nom").focus();
});
