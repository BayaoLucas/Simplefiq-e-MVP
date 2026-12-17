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

const sectionLinks = Array.from(nav.querySelectorAll(':scope > a[href^="#"]'));
const sections = Array.from(document.querySelectorAll("main > section[id]"));
let framePending = false;
function markCurrentSection() {
  framePending = false;
  const marker = document.querySelector(".header").offsetHeight + 70;
  const selected = sections.filter((section) => section.getBoundingClientRect().top <= marker).pop();
  const activeId = selected?.id === "areas-atendimento" ? "servicos" : selected?.id;
  sectionLinks.forEach((link) => {
    if (activeId && link.hash === "#" + activeId) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
function scheduleSectionUpdate() {
  if (!framePending) {
    framePending = true;
    requestAnimationFrame(markCurrentSection);
  }
}
window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleSectionUpdate);
markCurrentSection();
