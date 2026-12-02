const emailButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("#email-copy-status");

emailButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailButton.dataset.copyEmail);
    copyStatus.textContent = "Email copied to clipboard.";
  } catch {
    copyStatus.textContent =
      "Could not copy. Please copy the address manually.";
  }
});

const dialog = document.querySelector(".certificate-dialog");
const preview = dialog?.querySelector(".certificate-preview");

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-certificate-src]");
  if (!button || !preview) return;

  preview.src = button.dataset.certificateSrc;
  preview.alt = button.dataset.certificateAlt ?? "";
  dialog.showModal();
});

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
