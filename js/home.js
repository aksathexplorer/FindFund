/* FindFund — homepage */
(function () {
  FF.mountShell();

  /* ---------- Featured banner ---------- */
  const featured = FF_EVENTS.filter((e) => e.featured); // manual flag in data.js
  const hero = document.getElementById("heroSlides");
  let index = 0;

  hero.innerHTML = featured
    .map(
      (e, i) => `
      <article class="slide${i === 0 ? " active" : ""}" aria-hidden="${i !== 0}">
        <div class="slide-visual">
          <div class="frame"><img src="${FF.esc(e.image)}" alt="" data-seed="${FF.esc(e.id)}"></div>
          <div class="date-chip"><small>${FF.formatDate(e.date, { month: "short" })}</small><b>${FF.formatDate(e.date, { day: "numeric" })}</b></div>
        </div>
        <div class="slide-text">
          <p class="slide-count">${String(i + 1).padStart(2, "0")} <span>/ ${String(featured.length).padStart(2, "0")}</span></p>
          ${FF.badge(e.category)}
          <h3 class="slide-title">${FF.esc(e.title)}</h3>
          <p class="slide-org">${FF.icons.building}${FF.esc(e.organization)}</p>
          <p class="slide-desc">${FF.esc(e.shortDescription)}</p>
          <dl class="slide-facts">
            <div><dt>Expected</dt><dd>${FF.formatNumber(e.expectedAttendance)} attendees</dd></div>
            <div><dt>Date</dt><dd>${FF.formatDate(e.date)}</dd></div>
            <div><dt>Status</dt><dd>${FF.statusPill(e.sponsorshipStatus)}</dd></div>
          </dl>
          <a class="btn btn-primary" href="event.html?id=${encodeURIComponent(e.id)}" ${i === 0 ? "" : 'tabindex="-1"'}>Explore Event <span aria-hidden="true">→</span></a>
        </div>
      </article>`
    )
    .join("");

  /* Carousel controls: prev/next on either side, dots below, swipe + arrow keys */
  const carousel = document.getElementById("featuredCarousel");
  const viewport = carousel.querySelector(".carousel-viewport");
  carousel.querySelector(".carousel-btn--prev").innerHTML = FF.icons.left;
  carousel.querySelector(".carousel-btn--next").innerHTML = FF.icons.right;
  const dotsWrap = document.getElementById("heroDots");
  dotsWrap.innerHTML = featured
    .map((e, i) => `<button class="dot${i === 0 ? " active" : ""}" data-index="${i}" aria-label="Show ${FF.esc(e.title)}"></button>`)
    .join("");

  const slides = hero.querySelectorAll(".slide"); // originals only
  const dots = dotsWrap.querySelectorAll(".dot");
  const count = slides.length;

  /* Infinite loop: a clone of the last slide is placed before the first, and a
     clone of the first after the last. The track position `pos` runs 0..count+1
     (originals are 1..count). After animating onto a clone, the track silently
     jumps to the matching original, so wrapping keeps its natural direction. */
  const looping = count > 1;
  if (looping) {
    const makeClone = (s) => {
      const c = s.cloneNode(true);
      c.classList.remove("active");
      c.classList.add("slide--clone");
      c.setAttribute("aria-hidden", "true");
      c.querySelectorAll("a, button").forEach((el) => (el.tabIndex = -1));
      return c;
    };
    hero.prepend(makeClone(slides[count - 1]));
    hero.append(makeClone(slides[0]));
  } else {
    carousel.querySelectorAll(".carousel-btn").forEach((b) => (b.hidden = true));
  }

  let pos = looping ? 1 : 0;
  let animating = false;
  let settleTimer = null;

  const setTrack = (animate) => {
    if (!animate) hero.style.transition = "none";
    hero.style.transform = `translateX(-${pos * 100}%)`;
    if (!animate) {
      void hero.offsetWidth; // apply the jump before re-enabling the transition
      hero.style.transition = "";
    }
  };

  // Keep dots, active slide and focusable links in sync with the logical index
  const syncState = () => {
    index = looping ? (pos - 1 + count) % count : 0;
    slides.forEach((s, n) => {
      const on = n === index;
      s.classList.toggle("active", on);
      s.setAttribute("aria-hidden", String(!on));
      s.querySelector(".btn").tabIndex = on ? 0 : -1;
    });
    dots.forEach((d, n) => {
      d.classList.toggle("active", n === index);
      d.setAttribute("aria-current", n === index ? "true" : "false");
    });
  };

  // Runs once per transition: from transitionend, or a timeout fallback
  // (e.g. when reduced-motion disables transitions and no event fires)
  const settle = () => {
    clearTimeout(settleTimer);
    if (!animating) return;
    animating = false;
    if (pos === 0) { pos = count; setTrack(false); }
    else if (pos === count + 1) { pos = 1; setTrack(false); }
  };
  hero.addEventListener("transitionend", (ev) => {
    if (ev.target === hero && ev.propertyName === "transform") settle();
  });

  const goTo = (targetPos) => {
    if (!looping || animating || targetPos === pos) return; // ignore clicks mid-transition
    animating = true;
    pos = targetPos;
    setTrack(true);
    syncState();
    const ms = parseFloat(getComputedStyle(hero).transitionDuration) * 1000 || 0;
    settleTimer = setTimeout(settle, ms + 80);
  };
  const step = (delta) => goTo(pos + delta);

  carousel.querySelectorAll(".carousel-btn").forEach((b) => b.addEventListener("click", () => step(Number(b.dataset.step))));
  dots.forEach((d) => d.addEventListener("click", () => goTo(Number(d.dataset.index) + 1)));
  viewport.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") step(-1);
    if (ev.key === "ArrowRight") step(1);
  });

  /* Touch swipe: horizontal movement > 45px changes slide; vertical scrolling is left alone */
  let startX = null, startY = 0;
  viewport.addEventListener("touchstart", (ev) => {
    startX = ev.touches[0].clientX;
    startY = ev.touches[0].clientY;
  }, { passive: true });
  viewport.addEventListener("touchend", (ev) => {
    if (startX === null) return;
    const dx = ev.changedTouches[0].clientX - startX;
    const dy = ev.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    startX = null;
  });
  setTrack(false);
  syncState();

  /* ---------- Category quick links ---------- */
  document.getElementById("chips").innerHTML = FF_CATEGORIES.map(
    (c) => `<a class="cat-link ${FF.catClass(c)}" href="${FF.categoryUrl(c)}"><i></i>${FF.esc(c)}</a>`
  ).join("");

  /* ---------- Discovery rows, grouped into visual bands ---------- */
  const bands = [
    { cls: "band--ivory", keys: ["trending", "technology"] },
    { cls: "band--sand", keys: ["business", "social"] },
    { cls: "band--ivory", keys: ["recent", "recommended"] },
    { cls: "band--blue", keys: ["seeking"] },
  ];
  const row = (key) => {
    const s = FF_SECTIONS.find((x) => x.key === key);
    return FF.renderRow({
      title: s.title,
      note: s.note,
      placeholder: s.placeholder,
      events: FF.resolveSection(s),
      moreUrl: s.category ? FF.categoryUrl(s.category) : `events.html?section=${s.key}`,
    });
  };
  document.getElementById("rows").innerHTML = bands
    .map(
      (b) => `
      <section class="band ${b.cls}">
        <div class="band-deco" aria-hidden="true"></div>
        <div class="container">${b.keys.map(row).join("")}</div>
      </section>`
    )
    .join("");
  FF.initCarousels();
})();
