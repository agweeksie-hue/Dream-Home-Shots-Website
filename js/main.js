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

  /* Portfolio filter tabs: show only the matching category's section(s) */
  const filterNav = document.querySelector(".portfolio-filter-tabs");
  if (filterNav) {
    const tabs = filterNav.querySelectorAll("a");
    const sections = document.querySelectorAll("[data-category]");

    const applyFilter = (filter) => {
      sections.forEach((el) => {
        const category = el.dataset.category;
        let show;
        if (category === "floor-plans-tours") {
          show = filter === "all" || filter === "floor-plans" || filter === "tours";
        } else if (category === "cta") {
          show = filter === "all";
        } else {
          show = filter === "all" || filter === category;
        }
        el.hidden = !show;
        if (show) el.querySelectorAll(".reveal").forEach((r) => r.classList.add("is-visible"));
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.preventDefault();
        const filter = tab.dataset.filter;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        applyFilter(filter);

        const target = filter === "all" ? filterNav : document.getElementById(tab.getAttribute("href").slice(1));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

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

  /* Stats count-up on scroll */
  const statEls = document.querySelectorAll(".stats .stat strong");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (statEls.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const parseStat = (el) => {
      const text = el.textContent.trim();
      const match = text.match(/[\d,]+/);
      if (!match) return null;
      const raw = match[0];
      const countToAttr = el.dataset.countTo;
      const value = countToAttr ? parseInt(countToAttr, 10) : parseInt(raw.replace(/,/g, ""), 10);
      const suffix = el.dataset.countSuffix !== undefined ? el.dataset.countSuffix : text.slice(match.index + raw.length);
      return {
        value,
        prefix: text.slice(0, match.index),
        suffix,
        hasComma: raw.includes(",") || Boolean(countToAttr),
        finalText: text,
      };
    };
    const formatStat = (n, hasComma) =>
      hasComma ? Math.round(n).toLocaleString("en-US") : String(Math.round(n));

    const stats = Array.from(statEls)
      .map((el) => ({ el, stat: parseStat(el) }))
      .filter(({ stat }) => stat);

    stats.forEach(({ el, stat }) => {
      el.textContent = `${stat.prefix}${formatStat(0, stat.hasComma)}${stat.suffix}`;
    });

    const animateStat = (el, stat) => {
      const duration = 1500;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        if (progress >= 1) {
          el.textContent = stat.finalText;
          return;
        }
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${stat.prefix}${formatStat(stat.value * eased, stat.hasComma)}${stat.suffix}`;
        window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const match = stats.find(({ el }) => el === entry.target);
          if (match) animateStat(match.el, match.stat);
          statsObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    stats.forEach(({ el }) => statsObserver.observe(el));
  }

  /* Lineup card carousel */
  document.querySelectorAll(".lineup-section").forEach((section) => {
    const track = section.querySelector(".lineup-track");
    const prevBtn = section.querySelector(".lineup-prev");
    const nextBtn = section.querySelector(".lineup-next");
    if (!track) return;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const animateScrollTo = (targetLeft, duration = 650) => {
      // Mandatory scroll-snap re-corrects to the nearest snap point after every
      // scrollLeft write, which fights a multi-frame animation -- suspend it
      // for the duration of the animation and restore it once we land exactly
      // on the (already snap-aligned) target.
      track.style.scrollSnapType = "none";
      const startLeft = track.scrollLeft;
      const maxLeft = track.scrollWidth - track.clientWidth;
      const clampedTarget = Math.max(0, Math.min(maxLeft, targetLeft));
      const change = clampedTarget - startLeft;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        track.scrollLeft = startLeft + change * easeOutCubic(progress);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          track.style.scrollSnapType = "";
        }
      };
      window.requestAnimationFrame(step);
    };

    const scrollByCard = (dir) => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const distance = card ? card.getBoundingClientRect().width + gap : 260;
      animateScrollTo(track.scrollLeft + dir * distance);
    };
    if (prevBtn) prevBtn.addEventListener("click", () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollByCard(1));

    const updateNav = () => {
      if (!prevBtn || !nextBtn) return;
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    };
    track.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav, { passive: true });
    track.scrollLeft = 0;
    updateNav();
  });

  /* Reel volume slider + mute toggle + click-to-play/pause */
  document.querySelectorAll(".reel-card").forEach((card) => {
    const slider = card.querySelector(".reel-volume");
    const control = card.querySelector(".reel-volume-control");
    const toggleBtn = card.querySelector(".reel-volume-toggle");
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

    if (video) {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".reel-volume-control")) return;
        if (video.paused) {
          if (video.muted) setVolume(0.2);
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
    const reelPauseObserver = new IntersectionObserver(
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
