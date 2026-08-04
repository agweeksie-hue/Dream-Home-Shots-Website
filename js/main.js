(() => {
  "use strict";

  /* Footer year */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header scroll state */
  const header = document.getElementById("site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav toggle */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Selected work slider */
  const slider = document.getElementById("workSlider");
  if (slider) {
    const slides = Array.from(slider.querySelectorAll(".work-slide"));
    const dots = Array.from(slider.querySelectorAll(".dot"));
    let index = 0;
    let timer = null;

    const goTo = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-selected", String(i === index));
      });
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        goTo(i);
        restart();
      });
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => {
      if (prefersReducedMotion || slides.length < 2) return;
      timer = window.setInterval(() => goTo(index + 1), 6000);
    };
    const restart = () => {
      if (timer) window.clearInterval(timer);
      start();
    };
    start();
  }

  /* Reel mute toggle */
  document.querySelectorAll(".reel-card").forEach((card) => {
    const btn = card.querySelector(".reel-mute");
    const video = card.querySelector(".reel-video");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willUnmute = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(willUnmute));
      btn.setAttribute("aria-label", willUnmute ? "Mute" : "Unmute");
      if (video) video.muted = !willUnmute;
    });
  });

  /* Reel video autoplay-in-view (muted, like a reel/short feed) */
  const reelVideos = document.querySelectorAll(".reel-video");
  if ("IntersectionObserver" in window && reelVideos.length) {
    const vio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.6 }
    );
    reelVideos.forEach((video) => vio.observe(video));
  }

  /* Reel expand-to-lightbox */
  const lightbox = document.getElementById("reelLightbox");
  const lightboxVideo = document.getElementById("reelLightboxVideo");
  const lightboxClose = document.getElementById("reelLightboxClose");
  if (lightbox && lightboxVideo && lightboxClose) {
    let lastTrigger = null;
    let lastCardVideo = null;

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
      lightboxVideo.load();
      window.setTimeout(() => { lightbox.hidden = true; }, 220);
      if (lastCardVideo) lastCardVideo.play().catch(() => {});
      if (lastTrigger) lastTrigger.focus();
    };

    document.querySelectorAll(".reel-expand").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".reel-card");
        const cardVideo = card && card.querySelector(".reel-video");
        if (!cardVideo) return;
        lastTrigger = btn;
        lastCardVideo = cardVideo;
        cardVideo.pause();
        lightboxVideo.src = cardVideo.currentSrc;
        lightbox.hidden = false;
        requestAnimationFrame(() => lightbox.classList.add("is-open"));
        lightboxVideo.currentTime = 0;
        lightboxVideo.muted = false;
        lightboxVideo.play().catch(() => {});
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }
})();
