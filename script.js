(() => {
  "use strict";

  const openButton = document.querySelector("#openStory");
  const musicButton = document.querySelector("#musicToggle");
  const musicLabel = document.querySelector("#musicLabel");
  const music = document.querySelector("#backgroundMusic");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightboxImage");
  const lightboxCaption = document.querySelector("#lightboxCaption");
  const closeLightbox = document.querySelector("#closeLightbox");
  const toast = document.querySelector("#toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Missing photos become designed scrapbook placeholders instead of broken-image icons.
  document.querySelectorAll(".photo-frame img").forEach((image) => {
    const frame = image.closest(".photo-frame");
    const markMissing = () => frame?.classList.add("is-missing");
    image.addEventListener("error", markMissing, { once: true });
    if (image.complete && image.naturalWidth === 0) markMissing();
  });

  openButton?.addEventListener("click", () => {
    document.querySelector("#story")?.scrollIntoView({ behavior: "smooth" });
  });

  musicButton?.addEventListener("click", async () => {
    if (!music) return;
    if (music.paused) {
      try {
        await music.play();
        musicButton.setAttribute("aria-pressed", "true");
        musicLabel.textContent = "Pause music";
      } catch {
        showToast("Add your music file at assets/music.mp3 first.");
      }
    } else {
      music.pause();
      musicButton.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Play music";
    }
  });

  function openPhoto(button) {
    const image = button.querySelector("img");
    const source = button.dataset.photo;
    if (!source || button.classList.contains("is-missing") || !image?.naturalWidth) {
      showToast("Add this photograph in the assets folder to view it here.");
      return;
    }
    lightboxImage.src = source;
    lightboxImage.alt = image.alt || "Family photograph";
    lightboxCaption.textContent = button.dataset.caption || "";
    if (typeof lightbox.showModal === "function") lightbox.showModal();
  }

  document.querySelectorAll(".memory-card").forEach((card) => {
    card.addEventListener("click", () => openPhoto(card));
  });

  closeLightbox?.addEventListener("click", () => lightbox.close());
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox?.open) lightbox.close();
  });

  // Smooth anchor navigation with a small offset for the sticky header.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // First-visit envelope introduction. The dialog keeps focus inside the intro
  // until the visitor opens or skips it.
  const welcome = document.createElement("dialog");
  welcome.className = "welcome-overlay";
  welcome.setAttribute("aria-labelledby", "welcomeTitle");
  welcome.innerHTML = `
    <div class="welcome-inner">
      <p class="welcome-overline">A LITTLE SOMETHING FOR YOU BOTH</p>
      <h1 class="welcome-title" id="welcomeTitle">For <em>Anamika</em><br>&amp; Rajeev</h1>
      <p class="welcome-subtitle">A small surprise, made with love, to celebrate 22 years of your story.</p>
      <p class="welcome-hindi" lang="hi">22 साल का साथ, अनगिनत यादें।</p>
      <div class="envelope-stage" aria-hidden="true">
        <div class="envelope-shadow"></div>
        <div class="envelope">
          <div class="envelope-letter">A little piece of our love for you.<small>WITH LOVE, FROM YOUR SON</small></div>
          <div class="envelope-flap"></div>
          <div class="envelope-seal">♡</div>
        </div>
      </div>
      <div class="welcome-actions">
        <button class="welcome-open" type="button">Open your letter <span aria-hidden="true">↗</span></button>
        <button class="welcome-skip" type="button">Skip intro</button>
      </div>
      <p class="welcome-credit">MADE WITH LOVE · PROJECT FOREVER</p>
    </div>
  `;
  document.body.prepend(welcome);

  function closeWelcome(withAnimation) {
    if (!welcome.open) return;
    if (!withAnimation) {
      welcome.close();
      return;
    }
    welcome.classList.add("is-leaving");
    window.setTimeout(() => {
      if (welcome.open) welcome.close();
      welcome.classList.remove("is-leaving", "is-opening");
    }, 420);
  }

  const welcomeOpen = welcome.querySelector(".welcome-open");
  const welcomeSkip = welcome.querySelector(".welcome-skip");

  welcomeOpen.addEventListener("click", () => {
    welcome.classList.add("is-opening");
    welcomeOpen.disabled = true;
    window.setTimeout(() => closeWelcome(true), 1050);
  });
  welcomeSkip.addEventListener("click", () => closeWelcome(true));

  if (typeof welcome.showModal === "function") {
    welcome.showModal();
    welcomeOpen.focus();
  }

})();
