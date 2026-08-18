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

  /* Reel expand-to-lightbox */
  const lightbox = document.getElementById("reelLightbox");
  const lightboxSlot = lightbox ? lightbox.querySelector(".lightbox-video-slot") : null;
  const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  let activeLightboxVideo = null;
  let activeLightboxHome = null;
  let reelPauseObserver = null;

  const openLightbox = (video) => {
    if (!lightbox || !lightboxSlot) return;
    if (reelPauseObserver) reelPauseObserver.unobserve(video);
    activeLightboxVideo = video;
    activeLightboxHome = video.parentElement;
    lightboxSlot.appendChild(video);
    video.controls = true;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    video.play().catch(() => {});
  };

  const closeLightbox = () => {
    if (!activeLightboxVideo) return;
    activeLightboxVideo.controls = false;
    activeLightboxHome.appendChild(activeLightboxVideo);
    if (reelPauseObserver) reelPauseObserver.observe(activeLightboxVideo);
    lightbox.hidden = true;
    document.body.style.overflow = "";
    activeLightboxVideo = null;
    activeLightboxHome = null;
  };

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* Reel volume slider + mute toggle + click-to-play/pause */
  document.querySelectorAll(".reel-card").forEach((card) => {
    const slider = card.querySelector(".reel-volume");
    const control = card.querySelector(".reel-volume-control");
    const toggleBtn = card.querySelector(".reel-volume-toggle");
    const expandBtn = card.querySelector(".reel-expand");
    const video = card.querySelector(".reel-video");

    const setVolume = (level) => {
      video.volume = level;
      video.muted = level === 0;
      control.classList.toggle("is-muted", level === 0);
      slider.value = level;
      slider.style.setProperty("--fill", `${level * 100}%`);
      toggleBtn.setAttribute("aria-label", level === 0 ? "Unmute" : "Mute");
    };

    if (slider && video) {
      slider.addEventListener("input", () => setVolume(Number(slider.value)));
    }

    if (toggleBtn && video) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setVolume(Number(slider.value) === 0 ? 1 / 3 : 0);
      });
    }

    if (expandBtn && video) {
      expandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(video);
      });
    }

    if (video) {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".reel-volume-control")) return;
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
      video.addEventListener("play", () => card.classList.add("is-playing"));
      video.addEventListener("pause", () => card.classList.remove("is-playing"));
    }
  });

  /* Reel videos: pause when scrolled out of view (no autoplay on enter) */
  const reelVideos = document.querySelectorAll(".reel-video");
  if ("IntersectionObserver" in window && reelVideos.length) {
    reelPauseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) entry.target.pause();
        });
      },
      { threshold: 0.6 }
    );
    reelVideos.forEach((video) => reelPauseObserver.observe(video));
  }

  /* Feature tile videos: autoplay-in-view (muted, decorative loop) */
  const featureVideos = document.querySelectorAll(".feature-tile-video");
  if ("IntersectionObserver" in window && featureVideos.length) {
    const featureVideoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.play().catch(() => {});
          } else {
            entry.target.pause();
          }
        });
      },
      { threshold: 0.6 }
    );
    featureVideos.forEach((video) => featureVideoObserver.observe(video));
  }

  /* Contact form: submit via Web3Forms without leaving the page */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      formStatus.textContent = "Sending...";
      formStatus.classList.remove("is-error", "is-success");

      try {
        const res = await fetch(contactForm.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm),
        });
        const data = await res.json();

        if (data.success) {
          formStatus.textContent = "Thanks! Your inquiry has been sent — we'll be in touch soon.";
          formStatus.classList.add("is-success");
          contactForm.reset();
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch (err) {
        formStatus.textContent = "Something went wrong sending your message. Please email us directly at dreamhomeshotsofficial@gmail.com.";
        formStatus.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
