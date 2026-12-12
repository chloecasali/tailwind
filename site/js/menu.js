const button = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu");

function setOpen(open) {
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", () => {
  setOpen(button.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    button.getAttribute("aria-expanded") === "true"
  ) {
    setOpen(false);
    button.focus();
  }
});
