// Contact : envoi SIMULÉ, aucun serveur ne reçoit le message.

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
