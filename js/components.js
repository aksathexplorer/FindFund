/*
 * FindFund — shared UI components
 * Plain scripts (no modules) so the site also works when opened via file://
 * Everything is exposed on a single global namespace: window.FF
 */
(function () {
  const FF = (window.FF = {});

  /* ---------- Utilities ---------- */
  FF.esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  FF.formatDate = (iso, opts = { month: "long", day: "numeric", year: "numeric" }) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-US", opts);

  FF.formatNumber = (n) => (n == null ? "Not provided" : Number(n).toLocaleString("en-US"));

  FF.formatPrice = (p) => (p == null ? "Negotiable" : "$" + Number(p).toLocaleString("en-US"));

  FF.statusLabel = (key) => FF_STATUS[key] || "Not provided";

  FF.getEvent = (id) => FF_EVENTS.find((e) => e.id === id);

  FF.categoryUrl = (cat) => "events.html?category=" + encodeURIComponent(cat);

  /* Category → colour class (see .cat-* in styles.css) */
  const CAT_CLASS = {
    "Technology & Innovation": "cat-tech",
    "Business & Entrepreneurship": "cat-biz",
    "Social Impact": "cat-social",
    Education: "cat-edu",
    "Arts & Culture": "cat-arts",
    "Science & Research": "cat-sci",
    Sports: "cat-sport",
    "Environmental Sustainability": "cat-env",
  };
  FF.catClass = (cat) => CAT_CLASS[cat] || "cat-tech";
  FF.badge = (cat, extra = "") => `<span class="badge ${FF.catClass(cat)} ${extra}">${FF.esc(cat)}</span>`;

  /* Resolve a section definition (static ids OR simple filter) into events.
     No scoring/ranking: static lists keep their manual order; filters keep data order. */
  FF.resolveSection = (section) => {
    if (section.ids) return section.ids.map(FF.getEvent).filter(Boolean);
    if (section.category) return FF_EVENTS.filter((e) => e.category === section.category);
    if (section.status) return FF_EVENTS.filter((e) => e.sponsorshipStatus === section.status);
    return FF_EVENTS.slice();
  };

  /* Simple text matching used by the search bar and browse page */
  FF.matchesQuery = (event, query) => {
    const tokens = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const haystack = [
      event.title, event.organization, event.category, event.shortDescription,
      event.location, ...(event.keywords || []), ...(event.disciplines || []),
    ].join(" ").toLowerCase();
    // Each token must match the start of a word ("ai" matches "AI", not "training")
    return tokens.every((t) => new RegExp("(^|[^a-z0-9])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(haystack));
  };

  /* ---------- Icons (inline SVG) ---------- */
  const svg = (d, extra = "") =>
    `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  FF.icons = {
    menu: svg('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'),
    close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
    bell: svg('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'),
    left: svg('<polyline points="15 18 9 12 15 6"/>'),
    right: svg('<polyline points="9 18 15 12 9 6"/>'),
    users: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'),
    pin: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
    building: svg('<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="8" y1="6" x2="8" y2="6"/><line x1="12" y1="6" x2="12" y2="6"/><line x1="16" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8" y2="10"/><line x1="12" y1="10" x2="12" y2="10"/><line x1="16" y1="10" x2="16" y2="10"/>'),
    check: svg('<polyline points="20 6 9 17 4 12"/>'),
    globe: svg('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    school: svg('<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
    mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>'),
  };

  /* ---------- Status pill ---------- */
  FF.statusPill = (key) =>
    `<span class="status status--${FF.esc(key)}"><span class="status-dot"></span>${FF.esc(FF.statusLabel(key))}</span>`;

  /* ---------- Event card ---------- */
  FF.renderCard = (e) => `
    <a class="card ${FF.catClass(e.category)}${e.featured ? " card--featured" : ""}" href="event.html?id=${encodeURIComponent(e.id)}" aria-label="${FF.esc(e.title)}">
      <div class="card-media">
        <img src="${FF.esc(e.image)}" alt="" loading="lazy" data-seed="${FF.esc(e.id)}">
        ${e.featured ? '<span class="ribbon">★ Featured</span>' : ""}
      </div>
      <div class="card-body">
        ${FF.badge(e.category)}
        <h3 class="card-title">${FF.esc(e.title)}</h3>
        <p class="card-desc">${FF.esc(e.shortDescription)}</p>
        <p class="card-org">${FF.icons.building}<span>${FF.esc(e.organization)}</span></p>
        <div class="card-meta">
          <span>${FF.icons.users}Expected: ${FF.formatNumber(e.expectedAttendance)} attendees</span>
          <span>${FF.icons.calendar}${FF.formatDate(e.date)}</span>
        </div>
        <div class="card-foot">${FF.statusPill(e.sponsorshipStatus)}</div>
      </div>
    </a>`;

  /* ---------- Horizontal carousel row ---------- */
  FF.renderRow = ({ title, events, moreUrl, note, placeholder }) => `
    <section class="row">
      <div class="row-head">
        <div>
          <h2 class="row-title">${FF.esc(title)}${placeholder ? ' <span class="tag-preview">Preview</span>' : ""}</h2>
          ${note ? `<p class="row-note">${FF.esc(note)}</p>` : ""}
        </div>
        <div class="row-actions">
          ${moreUrl ? `<a class="link" href="${FF.esc(moreUrl)}">See all</a>` : ""}
          <button class="arrow" data-dir="-1" aria-label="Scroll ${FF.esc(title)} left">${FF.icons.left}</button>
          <button class="arrow" data-dir="1" aria-label="Scroll ${FF.esc(title)} right">${FF.icons.right}</button>
        </div>
      </div>
      <div class="track" tabindex="0">${events.map(FF.renderCard).join("")}</div>
    </section>`;

  FF.initCarousels = (root = document) => {
    root.querySelectorAll(".row").forEach((row) => {
      const track = row.querySelector(".track");
      const [prev, next] = row.querySelectorAll(".arrow");
      const update = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max;
      };
      row.querySelectorAll(".arrow").forEach((btn) =>
        btn.addEventListener("click", () =>
          track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.85, behavior: "smooth" })
        )
      );
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  };

  /* ---------- Modal ---------- */
  let lastFocus = null;
  FF.openModal = (html, { labelledBy = "modal-title" } = {}) => {
    const root = document.getElementById("modal");
    const box = root.querySelector(".modal-content");
    box.innerHTML = html;
    root.querySelector(".modal-dialog").setAttribute("aria-labelledby", labelledBy);
    lastFocus = document.activeElement;
    root.hidden = false;
    document.body.classList.add("no-scroll");
    const focusable = box.querySelector("input, textarea, select, button, a[href]") || root.querySelector(".modal-close");
    focusable.focus();
  };
  FF.closeModal = () => {
    const root = document.getElementById("modal");
    if (root.hidden) return;
    root.hidden = true;
    if (!document.querySelector(".sidebar.open")) document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  };

  /* Placeholder modal for features not available in this prototype */
  FF.openAccountModal = (mode) => {
    const title = mode === "register" ? "Create an account" : "Sign in";
    FF.openModal(`
      <div class="modal-icon">${FF.icons.users}</div>
      <h2 id="modal-title">${title}</h2>
      <p class="muted">Accounts aren't available in this prototype. findfund is an early MVP that uses mock data only —
      sign-in and registration for organizers and companies are planned for a future version.</p>
      <div class="modal-actions">
        <a class="btn btn-primary" href="events.html">Browse events</a>
        <button class="btn btn-ghost" data-close-modal>Close</button>
      </div>`);
  };

  /* ---------- Toast ---------- */
  FF.toast = (msg) => {
    const el = document.getElementById("toast");
    el.innerHTML = `${FF.icons.check}<span>${FF.esc(msg)}</span>`;
    el.classList.add("show");
    clearTimeout(FF._toastTimer);
    FF._toastTimer = setTimeout(() => el.classList.remove("show"), 4000);
  };

  /* ---------- App shell: header, sidebar, footer, modal ---------- */
  const sidebarLinks = () => `
    <nav class="side-nav" aria-label="Main">
      <h3>Discover</h3>
      <a href="events.html">All Events</a>
      <a href="events.html?section=trending">Trending Events</a>
      <a href="events.html?section=recent">Recently Added</a>
      <a href="events.html?section=recommended">Recommended</a>
      <h3>Categories</h3>
      ${FF_CATEGORIES.map((c) => `<a href="${FF.categoryUrl(c)}">${FF.esc(c)}</a>`).join("")}
      <h3>For Organizers</h3>
      <a href="about.html#find-sponsors">Find Sponsors</a>
      <a href="about.html#how-it-works">How findfund Works</a>
      <h3>For Companies</h3>
      <a href="events.html?section=seeking">Discover Events</a>
      <a href="about.html#why-sponsor">Why Sponsor University Events</a>
    </nav>`;

  FF.mountShell = () => {
    const q = new URLSearchParams(location.search).get("q") || "";

    document.body.insertAdjacentHTML(
      "afterbegin",
      `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="topbar">
        <div class="topbar-inner">
          <button class="icon-btn" id="menuBtn" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false">${FF.icons.menu}</button>
          <a class="logo" href="index.html" aria-label="FindFund home"><span class="logo-mark">F</span><span class="logo-text">find<b>fund</b></span></a>
          <form class="search" action="events.html" role="search" autocomplete="off">
            <input type="search" name="q" value="${FF.esc(q)}" placeholder="Search events, organizations, or industries..." aria-label="Search events">
            <button type="submit" aria-label="Search">${FF.icons.search}</button>
            <div class="suggest" hidden></div>
          </form>
          <div class="topbar-actions">
            <div class="notif">
              <button class="icon-btn" id="notifBtn" aria-label="Notifications (placeholder)" aria-expanded="false">${FF.icons.bell}</button>
              <div class="notif-pop" hidden>
                <strong>Notifications</strong>
                <p class="muted">Notifications are a visual placeholder in this prototype and aren't available yet.</p>
              </div>
            </div>
            <button class="btn btn-ghost hide-sm" data-account="signin">Sign In</button>
            <button class="btn btn-primary hide-sm" data-account="register">Register</button>
          </div>
        </div>
      </header>
      <div class="overlay" id="overlay" hidden></div>
      <aside class="sidebar" id="sidebar" aria-label="Site navigation" aria-hidden="true">
        <div class="side-head">
          <span class="logo-text">find<b>fund</b></span>
          <button class="icon-btn" id="closeSidebar" aria-label="Close menu">${FF.icons.close}</button>
        </div>
        <div class="side-account">
          <button class="btn btn-primary" data-account="register">Register</button>
          <button class="btn btn-ghost" data-account="signin">Sign In</button>
        </div>
        ${sidebarLinks()}
      </aside>`
    );

    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <footer class="footer">
        <div class="footer-deco" aria-hidden="true"></div>
        <div class="container footer-grid">
          <div>
            <a class="logo" href="index.html"><span class="logo-mark">F</span><span class="logo-text">find<b>fund</b></span></a>
            <p class="muted">Connecting university event organizers with companies looking to reach students.</p>
          </div>
          <div><h4>Discover</h4><a href="events.html">All Events</a><a href="events.html?section=trending">Trending</a><a href="events.html?section=recent">Recently Added</a></div>
          <div><h4>Organizers</h4><a href="about.html#find-sponsors">Find Sponsors</a><a href="about.html#how-it-works">How It Works</a></div>
          <div><h4>Companies</h4><a href="events.html?section=seeking">Discover Events</a><a href="about.html#why-sponsor">Why Sponsor</a></div>
        </div>
        <div class="container footer-note">
          Experimental prototype for educational purposes. All events, organizations, people and figures shown are fictional mock data.
        </div>
      </footer>
      <div class="modal" id="modal" hidden>
        <div class="modal-backdrop" data-close-modal></div>
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <button class="icon-btn modal-close" data-close-modal aria-label="Close dialog">${FF.icons.close}</button>
          <div class="modal-content"></div>
        </div>
      </div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`
    );

    /* Sidebar */
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const menuBtn = document.getElementById("menuBtn");
    const openSidebar = () => {
      overlay.hidden = false;
      requestAnimationFrame(() => {
        sidebar.classList.add("open");
        overlay.classList.add("show");
      });
      sidebar.setAttribute("aria-hidden", "false");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
      document.getElementById("closeSidebar").focus();
    };
    const closeSidebar = () => {
      if (!sidebar.classList.contains("open")) return;
      sidebar.classList.remove("open");
      overlay.classList.remove("show");
      sidebar.setAttribute("aria-hidden", "true");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
      setTimeout(() => (overlay.hidden = true), 250);
      menuBtn.focus();
    };
    menuBtn.addEventListener("click", openSidebar);
    overlay.addEventListener("click", closeSidebar);
    document.getElementById("closeSidebar").addEventListener("click", closeSidebar);
    // Close sidebar when following an in-page (same document) link
    sidebar.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeSidebar));

    /* Notifications placeholder */
    const notifBtn = document.getElementById("notifBtn");
    const notifPop = document.querySelector(".notif-pop");
    notifBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      notifPop.hidden = !notifPop.hidden;
      notifBtn.setAttribute("aria-expanded", String(!notifPop.hidden));
    });
    document.addEventListener("click", (ev) => {
      if (!notifPop.hidden && !ev.target.closest(".notif")) {
        notifPop.hidden = true;
        notifBtn.setAttribute("aria-expanded", "false");
      }
    });

    /* Account placeholders */
    document.querySelectorAll("[data-account]").forEach((btn) =>
      btn.addEventListener("click", () => {
        closeSidebar();
        FF.openAccountModal(btn.dataset.account);
      })
    );

    /* Modal closing */
    document.getElementById("modal").addEventListener("click", (ev) => {
      if (ev.target.closest("[data-close-modal]")) FF.closeModal();
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape") return;
      FF.closeModal();
      closeSidebar();
      notifPop.hidden = true;
    });

    /* Search suggestions */
    const form = document.querySelector(".search");
    const input = form.querySelector("input");
    const suggest = form.querySelector(".suggest");
    input.addEventListener("input", () => {
      const val = input.value.trim();
      if (val.length < 2) return (suggest.hidden = true);
      const hits = FF_EVENTS.filter((e) => FF.matchesQuery(e, val)).slice(0, 5);
      suggest.innerHTML = hits.length
        ? hits
            .map(
              (e) => `<a href="event.html?id=${encodeURIComponent(e.id)}"><strong>${FF.esc(e.title)}</strong><span>${FF.esc(e.organization)}</span></a>`
            )
            .join("") + `<a class="suggest-all" href="events.html?q=${encodeURIComponent(val)}">See all results for “${FF.esc(val)}”</a>`
        : `<p class="suggest-empty">No events match “${FF.esc(val)}”.</p>`;
      suggest.hidden = false;
    });
    document.addEventListener("click", (ev) => {
      if (!ev.target.closest(".search")) suggest.hidden = true;
    });
    form.addEventListener("submit", (ev) => {
      if (!input.value.trim()) {
        ev.preventDefault();
        location.href = "events.html";
      }
    });

    /* Broken image fallback → deterministic placeholder */
    document.addEventListener(
      "error",
      (ev) => {
        const img = ev.target;
        if (img.tagName !== "IMG" || img.dataset.fallback) return;
        img.dataset.fallback = "1";
        img.src = `https://picsum.photos/seed/${encodeURIComponent(img.dataset.seed || "findfund")}/1200/675`;
      },
      true
    );
  };
})();
