// Contact : envoi SIMULÉ. Le site est sur GitHub Pages, aucun serveur ne reçoit le message :
// rien n'est envoyé, on affiche directement « Message envoyé ».
// La validation reste celle du navigateur (required, type="email", pattern) : il bloque l'envoi
// et met le focus sur le premier champ en erreur, donc submit n'arrive ici que si tout est valide.
// Aucune classe ajoutée en JS : on bascule l'attribut hidden.

const form = document.querySelector("#contact-form");
const sent = document.querySelector("#contact-sent");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const prenom = form.elements.nom.value.trim().split(" ")[0];
  document.querySelector("#contact-prenom").textContent = prenom;
  form.hidden = true;
  sent.hidden = false;
  document.querySelector("#contact-sent-title").focus();
});

document.querySelector("#contact-again")?.addEventListener("click", () => {
  form.reset();
  sent.hidden = true;
  form.hidden = false;
  document.querySelector("#nom").focus();
});
