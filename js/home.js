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

  const slides = hero.querySelectorAll(".slide");
  const dots = dotsWrap.querySelectorAll(".dot");
  const show = (i) => {
    index = (i + featured.length) % featured.length;
    hero.style.transform = `translateX(-${index * 100}%)`;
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
  carousel.querySelectorAll(".carousel-btn").forEach((b) => b.addEventListener("click", () => show(index + Number(b.dataset.step))));
  dots.forEach((d) => d.addEventListener("click", () => show(Number(d.dataset.index))));
  viewport.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") show(index - 1);
    if (ev.key === "ArrowRight") show(index + 1);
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
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
  show(0);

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
