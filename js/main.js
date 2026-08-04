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

  /* Reel mute toggle (native <video> cards) */
  document.querySelectorAll(".reel-card").forEach((card) => {
    const btn = card.querySelector(".reel-mute");
    const video = card.querySelector(".reel-video");
    if (!btn || btn.dataset.player === "vimeo") return;
    btn.addEventListener("click", () => {
      const willUnmute = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(willUnmute));
      btn.setAttribute("aria-label", willUnmute ? "Mute" : "Unmute");
      if (video) video.muted = !willUnmute;
    });
  });

  /* Vimeo reel card — background mode strips Vimeo's own chrome (title/
     byline/controls) so it matches the plain <video> reel cards; driven
     manually here to match their muted/autoplay-in-view/tap-to-unmute behavior. */
  const vimeoIframe = document.getElementById("vimeoReel");
  if (vimeoIframe && window.Vimeo) {
    const vimeoPlayer = new Vimeo.Player(vimeoIframe);
    vimeoPlayer.setMuted(true).catch(() => {});
    vimeoPlayer.pause().catch(() => {});

    const vimeoBtn = document.querySelector('.reel-mute[data-player="vimeo"]');
    if (vimeoBtn) {
      vimeoBtn.addEventListener("click", () => {
        const willUnmute = vimeoBtn.getAttribute("aria-pressed") !== "true";
        vimeoBtn.setAttribute("aria-pressed", String(willUnmute));
        vimeoBtn.setAttribute("aria-label", willUnmute ? "Mute" : "Unmute");
        vimeoPlayer.setMuted(!willUnmute).catch(() => {});
      });
    }

    if ("IntersectionObserver" in window) {
      const vimeoVio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) vimeoPlayer.play().catch(() => {});
            else vimeoPlayer.pause().catch(() => {});
          });
        },
        { threshold: 0.6 }
      );
      vimeoVio.observe(vimeoIframe);
    }
  }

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
})();
