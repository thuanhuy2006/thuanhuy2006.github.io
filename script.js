(() => {
  const emailBtn = document.getElementById("copy-email");
  if (!emailBtn) return;

  const original = emailBtn.textContent.trim();
  let timer = null;

  emailBtn.addEventListener("click", async () => {
    const email = emailBtn.getAttribute("data-email") || original;
    try {
      await navigator.clipboard.writeText(email);
      emailBtn.textContent = "Đã sao chép email";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        emailBtn.textContent = original;
      }, 1800);
    } catch {
      window.location.href = "mailto:" + email;
    }
  });
})();
