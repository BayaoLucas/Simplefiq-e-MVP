const interest = document.querySelector("#interest");
document.querySelectorAll("[data-service]").forEach((a) =>
  a.addEventListener("click", () => {
    interest.value = a.dataset.service || "";
  }),
);
document.querySelector("#lead-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  const name = document.querySelector("#name").value.trim();
  const selected = interest.value;
  const msg = document.querySelector("#message").value.trim();
  if (!name || !selected) {
    document.querySelector("#name").focus();
    return;
  }
  const text = `Olá, Simplefiq-e! Meu nome é ${name}. Gostaria de saber mais sobre: ${selected}.${msg ? "\n" + msg : ""}`;
  window.location.href =
    "https://wa.me/5521981873058?text=" + encodeURIComponent(text);
});
