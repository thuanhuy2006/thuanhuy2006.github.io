(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;

  if (canHover && !reduceMotion) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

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
