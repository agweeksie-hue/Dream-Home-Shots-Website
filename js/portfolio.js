/* ============================================================
   Portfolio page interactions.
   DATA below is the only thing to edit when real per-home
   shoot photos are ready: swap each "src" for the real file
   path and the galleries rebuild themselves.
   ============================================================ */
(() => {
  "use strict";

  const IMG = "assets/images/";

  /* ---------- Featured homes ----------
     All three homes use their own shoot files, pulled from the
     Tonomo delivery folders (Dec 2026): 353 Pool St, 33 Log N
     Rock Rd, and 47 Warren Ln. */
  const HOMES = [
    {
      id: "pool", addr: "353 Pool St", town: "Biddeford, Maine",
      hero: IMG + "pool-353-front-005.jpg", heroPos: "50% 50%",
      tags: ["Premium Video", "3D Tour", "Floor Plan"],
      gallery: [
        { src: IMG + "pool-353-front-005.jpg", cap: "Front Exterior", pos: "50% 50%" },
        { src: IMG + "pool-353-kitchen.jpg", cap: "Kitchen", pos: "50% 50%" },
        { src: IMG + "pool-353-bath.jpg", cap: "Primary Bath", pos: "50% 50%" },
        { src: IMG + "pool-353-drone.jpg", cap: "Drone", pos: "50% 50%" }
      ],
      deliv: [
        "Interior, exterior & drone photos",
        "Premium Video",
        "3D Zillow Tour and Interactive Floor Plan"
      ],
      video: { src: "assets/video/pool-353-premium.mp4", label: "Premium Video" },
      tour: "https://www.zillow.com/view-imx/31fa315a-3437-4dcc-94f9-ccbf1af46222?setAttribution=mls&wl=true&initialViewType=pano&utm_source=dashboard",
      tourLabel: "Launch the Zillow tour",
      proof: "The full set for one listing: photos, drone, Premium Video, and the Zillow 3D tour with floor plan."
    },
    {
      id: "lognrock", addr: "33 Log N Rock Rd", town: "Eliot, Maine",
      hero: IMG + "lognrock-front.jpg", heroPos: "50% 50%",
      tags: ["Highlight Video", "Drone", "Floor Plan"],
      gallery: [
        { src: IMG + "lognrock-front.jpg", cap: "Front Exterior", pos: "50% 50%" },
        { src: IMG + "lognrock-kitchen.jpg", cap: "Kitchen", pos: "50% 50%" },
        { src: IMG + "lognrock-sunroom.jpg", cap: "Sun Room", pos: "50% 50%" },
        { src: IMG + "lognrock-drone.jpg", cap: "Drone", pos: "50% 50%" }
      ],
      deliv: [
        "Interior & exterior photos",
        "Drone photo set",
        "Property Highlight Video",
        "2D floor plan"
      ],
      video: { src: "assets/video/lognrock-highlight.mp4", label: "Property Highlight Video" },
      floorplan: IMG + "lognrock-floorplan.jpg",
      hideTourButton: true,
      proof: "<b>1,908 Zillow views and 150 saves</b> in its first 54 days on market."
    },
    {
      id: "warren", addr: "47 Warren Ln", town: "Litchfield, Maine",
      hero: IMG + "warren-front.jpg", heroPos: "50% 50%",
      tags: ["Highlight Video", "3D Tour", "Floor Plan"],
      gallery: [
        { src: IMG + "warren-front.jpg", cap: "Front Exterior", pos: "50% 50%" },
        { src: IMG + "warren-kitchen.jpg", cap: "Kitchen", pos: "50% 50%" },
        { src: IMG + "warren-living.jpg", cap: "Living Room", pos: "50% 50%" },
        { src: IMG + "warren-drone.jpg", cap: "Drone", pos: "50% 50%" }
      ],
      deliv: [
        "Interior & exterior photos",
        "Drone photos with lot lines",
        "Property Highlight Video",
        "3D virtual tour",
        "2D floor plan"
      ],
      video: { src: "assets/video/warren-highlight.mp4", label: "Property Highlight Video" },
      floorplan: IMG + "warren-floorplan.jpg",
      tour: "https://mls.ricoh360.com/dacc49f6-389a-46d8-bb0f-f828ac9a10b2",
      proof: "<b>Pending in under three weeks</b> at $849,900."
    }
  ];

  /* ---------- Photo gallery ---------- */
  /* Real photos from the three featured shoots above (Dec 2026),
     plus one twilight frame from earlier work. */
  const PHOTOS = [
    { src: IMG + "gal-warren-living.jpg", cat: "interior", catLabel: "Interior", room: "Living Room", town: "Litchfield", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-pool-kitchen.jpg", cat: "interior", catLabel: "Interior", room: "Kitchen", town: "Biddeford", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-pool-bath.jpg", cat: "interior", catLabel: "Interior", room: "Primary Bath", town: "Biddeford", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-lognrock-suite.jpg", cat: "interior", catLabel: "Interior", room: "Primary Suite", town: "Eliot", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-lognrock-dining.jpg", cat: "interior", catLabel: "Interior", room: "Dining", town: "Eliot", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-mitchell-living.jpg", cat: "interior", catLabel: "Interior", room: "Living Room", town: "Casco", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-mitchell-kitchen.jpg", cat: "interior", catLabel: "Interior", room: "Kitchen", town: "Casco", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-lakeshore-greatroom.jpg", cat: "interior", catLabel: "Interior", room: "Great Room", town: "Naples", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-lakeshore-kitchen.jpg", cat: "interior", catLabel: "Interior", room: "Kitchen", town: "Naples", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-fortbaldwin-sunroom.jpg", cat: "interior", catLabel: "Interior", room: "Sun Room", town: "Phippsburg", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-fortbaldwin-kitchen.jpg", cat: "interior", catLabel: "Interior", room: "Kitchen", town: "Phippsburg", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-pinepoint-kitchen.jpg", cat: "interior", catLabel: "Interior", room: "Kitchen", town: "Winthrop", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-pinepoint-dining.jpg", cat: "interior", catLabel: "Interior", room: "Dining", town: "Winthrop", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-warren-front.jpg", cat: "exterior", catLabel: "Exterior", room: "Front Exterior", town: "Litchfield", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-warren-patio.jpg", cat: "exterior", catLabel: "Exterior", room: "Lakefront Patio", town: "Litchfield", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-pool-porch.jpg", cat: "exterior", catLabel: "Exterior", room: "Covered Porch", town: "Biddeford", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-aldis-front.jpg", cat: "exterior", catLabel: "Exterior", room: "Front Exterior", town: "York", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-aldis-porch.jpg", cat: "exterior", catLabel: "Exterior", room: "Covered Porch", town: "York", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-mitchell-front.jpg", cat: "exterior", catLabel: "Exterior", room: "Front Exterior", town: "Casco", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-lakeshore-front.jpg", cat: "exterior", catLabel: "Exterior", room: "Front Exterior", town: "Naples", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-fortbaldwin-patio.jpg", cat: "exterior", catLabel: "Exterior", room: "Waterfront Patio", town: "Phippsburg", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-pinepoint-back.jpg", cat: "exterior", catLabel: "Exterior", room: "Back Exterior", town: "Winthrop", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-pool-aerial.jpg", cat: "drone", catLabel: "Drone", room: "Aerial — Lot & Setting", town: "Biddeford", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-warren-lake.jpg", cat: "drone", catLabel: "Drone", room: "Aerial — Lake", town: "Litchfield", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-lognrock-aerial.jpg", cat: "drone", catLabel: "Drone", room: "Aerial — Wooded Lot", town: "Eliot", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-aldis-aerial.jpg", cat: "drone", catLabel: "Drone", room: "Aerial — Coast", town: "York", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-twilight-aldis-aerial.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight Aerial — Coast", town: "York", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-twilight-aldis-deck.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight — Back Deck", town: "York", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-twilight-lakeshore.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight — Lakefront", town: "Naples", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-twilight-lakeshore-dock.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight — Dock", town: "Naples", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-twilight-whitney-front.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight Exterior", town: "Boxford", season: "Spring", pos: "50% 50%" },
    { src: IMG + "gal-twilight-fortbaldwin-firepit.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight — Fire Pit", town: "Phippsburg", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-twilight-fortbaldwin-dock.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight — Dock", town: "Phippsburg", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-twilight-pinepoint-back.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight Exterior", town: "Winthrop", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-twilight-pinepoint-lake.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight — Lakefront", town: "Winthrop", season: "Fall", pos: "50% 50%" },
    { src: IMG + "gal-twilight-york-front.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight Exterior", town: "York", season: "Summer", pos: "50% 50%" },
    { src: IMG + "gal-twilight-oceanblvd-aerial.jpg", cat: "twilight", catLabel: "Twilight", room: "Twilight Aerial — Coast", town: "Hampton", season: "Spring", pos: "50% 50%" }
  ];

  /* ---------- Video types ---------- */
  const REELS_URL = "https://www.instagram.com/dreamhomeshots/reels/";
  const VIDEOS = {
    highlight: {
      tab: "Property Highlight", sub: "The standard listing film",
      name: "Property Highlight Video",
      desc: "A walk through the whole home in about a minute — paced for the MLS, Zillow, and social. The video most listings need, and the one buyers actually finish.",
      player: { kind: "video", poster: IMG + "feature-real-estate-video-poster.jpg", webm: "assets/video/feature-real-estate-video.webm", mp4: "assets/video/feature-real-estate-video.mp4" },
      shots: [
        ["0:00", "Opening frame — best exterior or drone shot"],
        ["0:10", "Living spaces — wide, bright, steady moves"],
        ["0:30", "Kitchen & dining — the rooms that sell"],
        ["0:50", "Primary suite & bath"],
        ["1:05", "Yard, deck & setting — closing frame with address"]
      ],
      incl: ["Ground camera walkthrough", "Licensed music track", "Address & agent branding outro", "One revision round"],
      fmt: ["16:9 — MLS & YouTube", "9:16 — Reels & TikTok"]
    },
    premium: {
      tab: "Premium Video", sub: "Cinematic, with twilight",
      name: "Premium Video",
      desc: "The full production: drone woven through the interior story, detail shots, and a twilight finale. Built for higher-end listings — and for agents who want the listing to feel like an event.",
      player: { kind: "link", poster: IMG + "lineup-twilight-photography.jpg", href: REELS_URL, label: "Watch Premium examples on Instagram" },
      shots: [
        ["0:00", "Drone cold open — coastline, lot, approach"],
        ["0:20", "Cinematic interior pass — gimbal & detail shots"],
        ["1:10", "Kitchen & living — lifestyle pacing"],
        ["1:45", "Suites, baths & standout features"],
        ["2:10", "Twilight finale — lights on, sky down"]
      ],
      incl: ["Everything in Property Highlight", "Drone footage woven in", "Twilight session included", "Agent intro / voiceover option", "AI social clips option"],
      fmt: ["16:9 — MLS & YouTube", "9:16 — Reels & TikTok", "0:30 teaser cut"]
    },
    drone: {
      tab: "Drone Video", sub: "The home in its setting",
      name: "Drone Video",
      desc: "Pure aerial: the lot lines, the water, the road in, the neighborhood. The fastest way to answer \u201Cwhere exactly is it?\u201D — and the scroll-stopper on every feed.",
      player: { kind: "link", poster: IMG + "lineup-drone-photography.jpg", href: REELS_URL, label: "Watch drone films on Instagram" },
      shots: [
        ["0:00", "High establishing shot — the full property"],
        ["0:12", "Orbit — every side of the home"],
        ["0:28", "Top-down — lot, driveway, outbuildings"],
        ["0:42", "Push-in — water, woods, neighborhood context"],
        ["0:52", "Reveal & settle — closing frame"]
      ],
      incl: ["Licensed drone pilot, insured", "Lot-line context shots", "Licensed music track", "Stills pulled from the flight"],
      fmt: ["16:9 — MLS & YouTube", "9:16 — Reels & TikTok"]
    },
    branding: {
      tab: "Branding Video", sub: "Agents & small businesses",
      name: "Branding Video",
      desc: "You on camera, in your market or your shop — an intro, a walk-and-talk, a story. The asset that makes every future listing video (and every first meeting) easier.",
      player: { kind: "video", poster: IMG + "feature-agent-branding-poster.png", webm: "assets/video/feature-agent-branding.webm", mp4: "assets/video/feature-agent-branding.mp4" },
      shots: [
        ["0:00", "Hook — you, on camera, first three seconds"],
        ["0:15", "Intro — who you help and where"],
        ["0:40", "On location — listing, neighborhood, or shop floor"],
        ["1:05", "Proof — results, reviews, the work itself"],
        ["1:20", "Close — name, market, call to action"]
      ],
      incl: ["On-camera coaching & scripting help", "B-roll of your market or business", "Drone exterior of the location", "Vertical cuts for Reels & TikTok"],
      fmt: ["16:9 — Website & YouTube", "9:16 — Reels & TikTok", "Square — feed posts"]
    }
  };

  /* ---------- Lightbox (shared) ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  let lbList = [], lbIndex = 0, lbReturnFocus = null;

  const openLightbox = (list, index, trigger) => {
    lbList = list; lbIndex = index; lbReturnFocus = trigger || null;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxClose").focus();
  };
  const renderLightbox = () => {
    const item = lbList[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.cap || "";
    lbCap.textContent = `${item.cap || ""} · ${lbIndex + 1} of ${lbList.length}`;
  };
  const stepLightbox = (dir) => {
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    renderLightbox();
  };
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lbReturnFocus) lbReturnFocus.focus();
  };
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------- Video pop-up ---------- */
  const videobox = document.getElementById("videobox");
  const vbVideo = document.getElementById("videoboxVideo");
  const vbCap = document.getElementById("videoboxCaption");
  let vbReturnFocus = null;
  const openVideobox = (home, trigger) => {
    vbReturnFocus = trigger || null;
    vbVideo.src = home.video.src;
    vbVideo.volume = 1 / 3;
    // Paused on the first frame (no poster): nudge to 0.1s once
    // metadata loads so the opening frame paints.
    vbVideo.addEventListener("loadedmetadata", () => { vbVideo.currentTime = 0.1; }, { once: true });
    vbCap.textContent = `${home.addr}, ${home.town} — ${home.video.label || "Premium Video"}`;
    videobox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("videoboxClose").focus();
  };
  const closeVideobox = () => {
    vbVideo.pause();
    vbVideo.removeAttribute("src");
    vbVideo.load();
    videobox.hidden = true;
    document.body.style.overflow = "";
    if (vbReturnFocus) vbReturnFocus.focus();
  };
  document.getElementById("videoboxClose").addEventListener("click", closeVideobox);
  videobox.addEventListener("click", (e) => { if (e.target === videobox) closeVideobox(); });
  document.addEventListener("keydown", (e) => {
    if (videobox.hidden) return;
    if (e.key === "Escape") closeVideobox();
  });

  /* ---------- 3D tour pop-up ---------- */
  const tourbox = document.getElementById("tourbox");
  const tbFrame = document.getElementById("tourboxFrame");
  const tbCap = document.getElementById("tourboxCaption");
  let tbReturnFocus = null;
  const openTourbox = (home, trigger) => {
    tbReturnFocus = trigger || null;
    tbFrame.src = home.tour;
    tbCap.textContent = `${home.addr}, ${home.town} — 3D tour`;
    tourbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("tourboxClose").focus();
  };
  const closeTourbox = () => {
    tbFrame.removeAttribute("src");
    tourbox.hidden = true;
    document.body.style.overflow = "";
    if (tbReturnFocus) tbReturnFocus.focus();
  };
  document.getElementById("tourboxClose").addEventListener("click", closeTourbox);
  tourbox.addEventListener("click", (e) => { if (e.target === tourbox) closeTourbox(); });
  document.addEventListener("keydown", (e) => {
    if (tourbox.hidden) return;
    if (e.key === "Escape") closeTourbox();
  });

  /* ---------- Featured homes ---------- */
  const switcher = document.getElementById("homeSwitcher");
  const panel = document.getElementById("homePanel");

  const renderHome = (home) => {
    panel.innerHTML = `
      <div class="pf-home-media">
        <div class="pf-home-hero">
          <img src="${home.hero}" alt="${home.addr}, ${home.town}" style="object-position:${home.heroPos}">
          <div class="pf-home-badge">
            <h3>${home.addr}</h3>
            <p>${home.town}</p>
          </div>
        </div>
        <div class="pf-home-thumbs">
          ${home.gallery.map((g, i) => `
            <button type="button" class="pf-thumb" data-thumb="${i}" aria-label="View ${g.cap} photo of ${home.addr}">
              <img src="${g.src}" alt="${g.cap} — ${home.addr}" style="object-position:${g.pos}" loading="lazy">
              <span>${g.cap}</span>
            </button>`).join("")}
        </div>
      </div>
      <aside class="pf-home-side">
        <div class="pf-home-tags">${home.tags.map((t) => `<span class="pf-tag">${t}</span>`).join("")}</div>
        <h4>Delivered for this home</h4>
        <ul class="pf-checklist">${home.deliv.map((d) => `<li>${d}</li>`).join("")}</ul>
        <div class="pf-home-actions">
          ${home.video
            ? `<button type="button" class="btn btn-solid" data-watch>Watch the video</button>`
            : `<a class="btn btn-solid" href="#video">Watch the video</a>`}
          ${home.floorplan
            ? `<button type="button" class="btn btn-outline" data-floorplan>View the floor plan</button>`
            : home.tour
              ? `<button type="button" class="btn btn-outline" data-tour>View the floor plan</button>`
              : `<a class="btn btn-outline" href="#floor-plans">View the floor plan</a>`}
          ${home.hideTourButton
            ? ""
            : home.tour
              ? `<button type="button" class="btn btn-outline" data-tour>${home.tourLabel || "Launch the 3D tour"}</button>`
              : `<a class="btn btn-outline" href="#tours">Launch the 3D tour</a>`}
        </div>
        <p class="pf-home-proof">${home.proof}</p>
      </aside>`;
    panel.querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(home.gallery.map((g) => ({ src: g.src, cap: `${g.cap} · ${home.addr}` })), Number(btn.dataset.thumb), btn);
      });
    });
    const watchBtn = panel.querySelector("[data-watch]");
    if (watchBtn && home.video) {
      watchBtn.addEventListener("click", () => openVideobox(home, watchBtn));
    }
    if (home.tour) {
      panel.querySelectorAll("[data-tour]").forEach((btn) => {
        btn.addEventListener("click", () => openTourbox(home, btn));
      });
    }
    const fpBtn = panel.querySelector("[data-floorplan]");
    if (fpBtn && home.floorplan) {
      fpBtn.addEventListener("click", () => {
        openLightbox([{ src: home.floorplan, cap: `Floor plan · ${home.addr}` }], 0, fpBtn);
      });
    }
  };

  HOMES.forEach((home, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pf-home-btn" + (i === 0 ? " is-active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
    btn.innerHTML = `${home.addr}<small>${home.town}</small>`;
    btn.addEventListener("click", () => {
      switcher.querySelectorAll(".pf-home-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      renderHome(home);
    });
    switcher.appendChild(btn);
  });
  renderHome(HOMES[0]);

  /* ---------- Photo gallery ---------- */
  const gallery = document.getElementById("photoGallery");
  PHOTOS.forEach((photo, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pf-photo";
    btn.dataset.cat = photo.cat;
    btn.setAttribute("aria-label", `View ${photo.room} photo full-screen`);
    btn.innerHTML = `
      <img src="${photo.src}" alt="${photo.room}" style="object-position:${photo.pos}" loading="lazy">
      <span class="pf-photo-cap">${photo.town} · ${photo.season}</span>`;
    btn.addEventListener("click", () => {
      const visible = PHOTOS.filter((p) => currentFilter === "all" || p.cat === currentFilter);
      openLightbox(visible.map((p) => ({ src: p.src, cap: `${p.town} · ${p.season} · ${p.catLabel}` })), visible.indexOf(photo), btn);
    });
    gallery.appendChild(btn);
  });

  let currentFilter = "all";
  document.querySelectorAll("#photoFilters .pf-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentFilter = chip.dataset.filter;
      document.querySelectorAll("#photoFilters .pf-chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      gallery.querySelectorAll(".pf-photo").forEach((el) => {
        el.classList.toggle("is-hidden", currentFilter !== "all" && el.dataset.cat !== currentFilter);
      });
    });
  });

  /* ---------- Video tabs ---------- */
  const videoTabs = document.getElementById("videoTabs");
  const videoPanel = document.getElementById("videoPanel");

  const renderVideo = (key) => {
    const v = VIDEOS[key];
    const player = v.player.kind === "video"
      ? `<video controls preload="metadata" poster="${v.player.poster}">
           <source src="${v.player.webm}" type="video/webm">
           <source src="${v.player.mp4}" type="video/mp4">
         </video>`
      : `<a class="pf-video-posterlink" href="${v.player.href}" target="_blank" rel="noopener" aria-label="${v.player.label}">
           <img src="${v.player.poster}" alt="${v.name} example frame">
           <span class="pf-video-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg></span>
           <span class="pf-video-watchlabel">${v.player.label} ↗</span>
         </a>`;
    videoPanel.innerHTML = `
      <div class="pf-video-player">${player}</div>
      <div class="pf-video-info">
        <p class="eyebrow">${v.sub}</p>
        <h3>${v.name}</h3>
        <p>${v.desc}</p>
        <h4>What's included</h4>
        <ul class="pf-checklist">${v.incl.map((x) => `<li>${x}</li>`).join("")}</ul>
        <h4>Shot list</h4>
        <ul class="pf-shotlist">${v.shots.map(([t, label]) => `<li><time>${t}</time><span>${label}</span></li>`).join("")}</ul>
        <h4>Delivered as</h4>
        <div class="pf-fmtlist">${v.fmt.map((f) => `<span class="pf-tag">${f}</span>`).join("")}</div>
      </div>`;
  };

  Object.entries(VIDEOS).forEach(([key, v], i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pf-video-tab" + (i === 0 ? " is-active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
    btn.innerHTML = `<strong>${v.tab}</strong><small>${v.sub}</small>`;
    btn.addEventListener("click", () => {
      videoTabs.querySelectorAll(".pf-video-tab").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      renderVideo(key);
    });
    videoTabs.appendChild(btn);
  });
  renderVideo("highlight");

  /* ---------- Floor plan viewer ---------- */
  const planSvg = document.getElementById("planSvg");
  const planState = { level: "main", measure: true, furniture: false };

  const room = (x, y, w, h, name, dims, fill) => `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#0B1320" stroke-width="2"/>
      <text x="${x + w / 2}" y="${y + h / 2 - 4}" text-anchor="middle" font-size="15" font-weight="600" fill="#0B1320" font-family="Inter, sans-serif">${name}</text>
      <text class="plan-dims" x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="12" fill="#46658F" font-family="Inter, sans-serif">${dims}</text>
    </g>`;
  const furn = (x, y, w, h, rx = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#C6D3E4" stroke="#587AA8" stroke-width="1"/>`;

  const PLANS = {
    main: `
      <svg viewBox="-16 -16 832 592" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="788" height="548" fill="#F7F8FA"/>
        ${room(30, 30, 300, 210, "Living Room", "18' × 14'", "#F1F5FA")}
        ${room(330, 30, 210, 210, "Kitchen", "14' × 12'", "#FFFFFF")}
        ${room(540, 30, 230, 210, "Dining", "13' × 11'", "#F1F5FA")}
        ${room(30, 240, 210, 150, "Foyer", "10' × 8'", "#FFFFFF")}
        ${room(240, 240, 300, 150, "Primary Suite", "16' × 13'", "#F1F5FA")}
        ${room(540, 240, 230, 150, "Bath", "9' × 6'", "#FFFFFF")}
        ${room(30, 390, 300, 140, "Garage", "22' × 20'", "#EFF1F4")}
        ${room(330, 390, 210, 140, "Bedroom", "12' × 11'", "#FFFFFF")}
        ${room(540, 390, 230, 140, "Laundry", "8' × 6'", "#F1F5FA")}
        <g class="plan-furniture">
          ${furn(70, 60, 140, 45)}${furn(70, 150, 60, 60)}${furn(370, 50, 130, 24)}${furn(410, 130, 70, 45)}
          ${furn(590, 90, 130, 70)}${furn(300, 270, 120, 70)}${furn(380, 420, 90, 60)}${furn(580, 260, 60, 40)}
        </g>
        <g class="plan-measure" font-family="Inter, sans-serif" font-size="12" fill="#46658F">
          <line x1="30" y1="545" x2="770" y2="545" stroke="#46658F" stroke-width="1"/>
          <text x="400" y="538" text-anchor="middle">52' overall</text>
          <line x1="782" y1="30" x2="782" y2="530" stroke="#46658F" stroke-width="1"/>
          <text x="776" y="285" text-anchor="middle" transform="rotate(-90 776 285)">38' overall</text>
        </g>
      </svg>`,
    upper: `
      <svg viewBox="-16 -16 832 592" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="788" height="548" fill="#F7F8FA"/>
        ${room(30, 30, 320, 240, "Primary Suite", "17' × 14'", "#F1F5FA")}
        ${room(350, 30, 200, 240, "Bath", "10' × 7'", "#FFFFFF")}
        ${room(550, 30, 220, 240, "Office", "12' × 10'", "#F1F5FA")}
        ${room(30, 270, 320, 260, "Bedroom 2", "13' × 12'", "#FFFFFF")}
        ${room(350, 270, 200, 260, "Loft", "12' × 10'", "#F1F5FA")}
        ${room(550, 270, 220, 260, "Bedroom 3", "12' × 11'", "#FFFFFF")}
        <g class="plan-furniture">
          ${furn(110, 70, 130, 75)}${furn(400, 60, 60, 45)}${furn(600, 60, 110, 40)}
          ${furn(110, 320, 110, 65)}${furn(400, 320, 100, 45)}${furn(600, 320, 110, 65)}
        </g>
        <g class="plan-measure" font-family="Inter, sans-serif" font-size="12" fill="#46658F">
          <line x1="30" y1="545" x2="770" y2="545" stroke="#46658F" stroke-width="1"/>
          <text x="400" y="538" text-anchor="middle">52' overall</text>
          <line x1="782" y1="30" x2="782" y2="530" stroke="#46658F" stroke-width="1"/>
          <text x="776" y="285" text-anchor="middle" transform="rotate(-90 776 285)">38' overall</text>
        </g>
      </svg>`
  };

  const renderPlan = () => {
    planSvg.innerHTML = PLANS[planState.level];
    planSvg.querySelectorAll(".plan-dims, .plan-measure").forEach((el) => {
      el.style.display = planState.measure ? "" : "none";
    });
    planSvg.querySelectorAll(".plan-furniture").forEach((el) => {
      el.style.display = planState.furniture ? "" : "none";
    });
  };
  document.querySelectorAll("#planLevel button").forEach((btn) => {
    btn.addEventListener("click", () => {
      planState.level = btn.dataset.level;
      document.querySelectorAll("#planLevel button").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPlan();
    });
  });
  const measureBtn = document.getElementById("planMeasure");
  measureBtn.addEventListener("click", () => {
    planState.measure = !planState.measure;
    measureBtn.setAttribute("aria-pressed", String(planState.measure));
    renderPlan();
  });
  const furnitureBtn = document.getElementById("planFurniture");
  furnitureBtn.addEventListener("click", () => {
    planState.furniture = !planState.furniture;
    furnitureBtn.setAttribute("aria-pressed", String(planState.furniture));
    renderPlan();
  });
  const tiltBtn = document.getElementById("planTilt");
  tiltBtn.addEventListener("click", () => {
    const on = planSvg.classList.toggle("is-tilted");
    tiltBtn.setAttribute("aria-pressed", String(on));
  });
  renderPlan();

  /* ---------- 3D tour demo ---------- */
  const TOUR_ROOMS = [
    { name: "Living Room", img: IMG + "lineup-interior-photography.jpg" },
    { name: "Front Exterior", img: IMG + "lineup-exterior-photography.jpg" },
    { name: "Aerial View", img: IMG + "lineup-drone-photography.jpg" },
    { name: "Twilight", img: IMG + "lineup-twilight-photography.jpg" }
  ];
  const tourFrame = document.getElementById("tourFrame");
  const tourPano = document.getElementById("tourPano");
  const tourRoomLabel = document.getElementById("tourRoom");
  const tourRoomsEl = document.getElementById("tourRooms");
  let tourIndex = 0, tourX = 50;

  const renderTour = () => {
    tourPano.style.backgroundImage = `url("${TOUR_ROOMS[tourIndex].img}")`;
    tourPano.style.backgroundPosition = `${tourX}% 50%`;
    tourRoomLabel.textContent = TOUR_ROOMS[tourIndex].name;
    tourRoomsEl.querySelectorAll(".pf-chip").forEach((c, i) => c.classList.toggle("is-active", i === tourIndex));
  };
  TOUR_ROOMS.forEach((roomItem, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pf-chip";
    btn.textContent = roomItem.name;
    btn.addEventListener("click", () => { tourIndex = i; tourX = 50; renderTour(); });
    tourRoomsEl.appendChild(btn);
  });
  document.getElementById("tourHotspot").addEventListener("click", () => {
    tourIndex = (tourIndex + 1) % TOUR_ROOMS.length;
    tourX = 50;
    renderTour();
  });
  let dragging = false, dragStartX = 0, dragStartPos = 50;
  tourFrame.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".pf-tour-hotspot")) return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartPos = tourX;
    tourFrame.setPointerCapture(e.pointerId);
  });
  tourFrame.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const rect = tourFrame.getBoundingClientRect();
    tourX = Math.max(0, Math.min(100, dragStartPos - ((e.clientX - dragStartX) / rect.width) * 100));
    tourPano.style.backgroundPosition = `${tourX}% 50%`;
  });
  tourFrame.addEventListener("pointerup", () => { dragging = false; });
  tourFrame.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { tourX = Math.max(0, tourX - 6); tourPano.style.backgroundPosition = `${tourX}% 50%`; e.preventDefault(); }
    if (e.key === "ArrowRight") { tourX = Math.min(100, tourX + 6); tourPano.style.backgroundPosition = `${tourX}% 50%`; e.preventDefault(); }
  });
  renderTour();
})();
