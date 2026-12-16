const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav-links");
const social = nav.querySelector(".social-menu");
document.addEventListener("click", (e) => {
  if (!social.contains(e.target)) social.open = false;
});
social.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && social.open) {
    e.stopPropagation();
    social.open = false;
    social.querySelector("summary").focus();
  }
});
function closeMenu() {
  social.open = false;
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
}
toggle.addEventListener("click", () => {
  social.open = false;
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
