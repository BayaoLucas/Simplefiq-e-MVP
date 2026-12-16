const dialog = document.querySelector("#privacy");
document
  .querySelectorAll("[data-privacy]")
  .forEach((b) => b.addEventListener("click", () => dialog.showModal()));
dialog
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
