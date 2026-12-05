/* FindFund — event detail page */
(function () {
  FF.mountShell();

  const id = new URLSearchParams(location.search).get("id");
  const e = FF.getEvent(id);
  const root = document.getElementById("main");

  if (!e) {
    document.title = "Event not found — FindFund";
    root.innerHTML = `
      <div class="container page empty empty--page">
        <h1>Event not found</h1>
        <p class="muted">The event you're looking for doesn't exist or may have been removed.</p>
        <a class="btn btn-primary" href="events.html">Browse all events</a>
      </div>`;
    return;
  }

  document.title = `${e.title} — FindFund`;
  const esc = FF.esc;
  const NP = '<span class="np">Not provided</span>';
  const list = (arr) => (arr && arr.length ? `<ul class="ticks">${arr.map((x) => `<li>${FF.icons.check}<span>${esc(x)}</span></li>`).join("")}</ul>` : NP);
  const tags = (arr) => (arr && arr.length ? `<div class="tags">${arr.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>` : NP);

  const stat = (label, value, kind, icon) => `
    <div class="stat">
      <div class="stat-top">${icon ? `<span class="stat-icon">${icon}</span>` : ""}<span class="stat-kind stat-kind--${kind}">${kind === "projected" ? "Projected" : "Historical"}</span></div>
      <div class="stat-value">${value}</div>
      <div class="stat-label">${esc(label)}</div>
    </div>`;

  const year = e.date.slice(0, 4);
  const hist = e.historicalAttendance || [];
  const prev = e.previousEdition;
  const last = hist[hist.length - 1];

  /* Single-series bar chart: past attendance + this edition's projection.
     Projected bar uses a hatched fill so it isn't distinguished by colour alone. */
  const chart = () => {
    if (!hist.length) return "";
    const bars = [...hist.map((h) => ({ ...h, projected: false })), { year: Number(year), attendance: e.expectedAttendance, projected: true }];
    const max = Math.max(...bars.map((b) => b.attendance));
    return `
      <figure class="chart">
        <figcaption>Attendance by edition</figcaption>
        <div class="bars" role="img" aria-label="${bars.map((b) => `${b.year}: ${b.attendance}${b.projected ? " (projected)" : ""}`).join(", ")}">
          ${bars
            .map(
              (b) => `
            <div class="bar-col" tabindex="0">
              <div class="bar-tip">${b.year}${b.projected ? " (projected)" : ""}: ${FF.formatNumber(b.attendance)} attendees</div>
              <div class="bar${b.projected ? " bar--projected" : ""}" style="height:${Math.max(6, (b.attendance / max) * 82)}%"></div>
              <span class="bar-year">${b.year}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="chart-key"><span><i class="key key--hist"></i>Historical</span><span><i class="key key--proj"></i>Projected</span></div>
        <table class="sr-only"><caption>Attendance by edition</caption><tr><th>Year</th><th>Attendance</th></tr>
          ${bars.map((b) => `<tr><td>${b.year}${b.projected ? " (projected)" : ""}</td><td>${b.attendance}</td></tr>`).join("")}</table>
      </figure>`;
  };

  const related = FF_EVENTS.filter((x) => x.category === e.category && x.id !== e.id);

  root.innerHTML = `
    <section class="detail-hero">
      <img class="slide-img" src="${esc(e.image)}" alt="" data-seed="${esc(e.id)}">
      <div class="slide-shade"></div>
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container detail-hero-content">
        <nav class="breadcrumb breadcrumb--light" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span>/</span><a href="${FF.categoryUrl(e.category)}">${esc(e.category)}</a>
        </nav>
        ${FF.badge(e.category)}
        <h1>${esc(e.title)}</h1>
        <p class="slide-org">${FF.icons.building}${esc(e.organization)}</p>
        <div class="slide-meta">
          <span>${FF.icons.calendar}${FF.formatDate(e.date)}</span>
          <span>${FF.icons.pin}${esc(e.location)}</span>
          <span>${FF.icons.users}Expected: ${FF.formatNumber(e.expectedAttendance)} attendees</span>
        </div>
        <div class="detail-hero-actions">
          ${FF.statusPill(e.sponsorshipStatus)}
          <button class="btn btn-primary btn-lg" data-interest>Interested in Sponsoring?</button>
          <a class="btn btn-outline-light" href="#packages">View packages</a>
        </div>
      </div>
    </section>

    <div class="container detail-layout">
      <div class="detail-main">
        <nav class="subnav" aria-label="On this page">
          <a href="#overview">Overview</a><a href="#audience">Audience & Reach</a><a href="#performance">Past Performance</a><a href="#packages">Sponsorship</a><a href="#organizer">Organizer</a>
        </nav>

        <section id="overview" class="block">
          <h2>Event Overview</h2>
          <p class="lead">${esc(e.fullDescription)}</p>
          <div class="two-col">
            <div><h3>Objectives</h3>${list(e.objectives)}</div>
            <div><h3>What makes it valuable</h3>${list(e.valueHighlights)}</div>
          </div>
          <h3>Why it's being organized</h3>
          <p>${esc(e.whyOrganized)}</p>
          <h3>Target audience</h3>
          ${tags(e.targetAudience)}
        </section>

        <section id="audience" class="block">
          <div class="block-head">
            <h2>Audience & Reach</h2>
            <p class="muted small">Figures for the ${year} edition are organizer projections, not guarantees.</p>
          </div>
          <div class="stats">
            ${stat("Expected attendees", FF.formatNumber(e.expectedAttendance), "projected", FF.icons.users)}
            ${stat("Expected online reach", e.projectedOnlineReach ? FF.formatNumber(e.projectedOnlineReach) : NP, "projected", FF.icons.globe)}
            ${stat("Participating universities", e.participatingUniversities.length, "projected", FF.icons.school)}
          </div>
          <div class="two-col">
            <div><h3>Academic disciplines</h3>${tags(e.disciplines)}</div>
            <div><h3>Participating universities</h3>${tags(e.participatingUniversities)}</div>
          </div>
        </section>

        <section id="performance" class="block">
          <div class="block-head">
            <h2>Previous Event Performance</h2>
            <p class="muted small">Historical figures as reported by the organizer.</p>
          </div>
          ${
            hist.length || prev
              ? `
            <div class="perf">
              ${chart()}
              <div class="stats stats--stack">
                ${stat(last ? `Attendance (${last.year})` : "Previous attendance", last ? FF.formatNumber(last.attendance) : NP, "historical")}
                ${stat("Participating organizations", prev && prev.organizations != null ? prev.organizations : NP, "historical")}
                ${stat("Audience reach (online)", prev && prev.onlineReach ? FF.formatNumber(prev.onlineReach) : NP, "historical")}
              </div>
            </div>
            <div class="two-col">
              <div><h3>Previous sponsors</h3>${tags(e.previousSponsors)}</div>
              <div><h3>Achievements</h3>${list(prev && prev.achievements)}</div>
            </div>`
              : `<div class="notice"><strong>Not provided.</strong> This is a first-edition event, so no historical attendance, reach or sponsor data is available yet.</div>`
          }
        </section>

        <section id="packages" class="block">
          <div class="block-head">
            <h2>Sponsorship Opportunities</h2>
            <p class="muted small">Prices are placeholders set by the organizer and may be negotiated.</p>
          </div>
          <div class="packages">
            ${e.sponsorshipPackages
              .map(
                (p) => `
              <article class="package package--${p.tier.toLowerCase()}">
                ${p.tier === "Gold" ? '<span class="package-flag">Highest visibility</span>' : ""}
                <span class="package-tier">${esc(p.tier)} Sponsor</span>
                <div class="package-price">${FF.formatPrice(p.price)}</div>
                ${list(p.benefits)}
                <button class="btn ${p.tier === "Gold" ? "btn-primary" : "btn-ghost"}" data-interest="${esc(p.tier)}">Select ${esc(p.tier)}</button>
              </article>`
              )
              .join("")}
          </div>
        </section>

        <section id="organizer" class="block">
          <h2>Organizer Information</h2>
          <div class="organizer">
            <div class="org-avatar" aria-hidden="true">${esc(e.organization.split(" ").filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join(""))}</div>
            <div>
              <h3>${esc(e.organization)}</h3>
              <p>${esc(e.organizer.description)}</p>
            </div>
          </div>
          <div class="two-col">
            <div>
              <h3>Contact</h3>
              <dl class="contact">
                <dt>Name</dt><dd>${esc(e.contactInformation.name)}, ${esc(e.contactInformation.role)}</dd>
                <dt>Email</dt><dd>${esc(e.contactInformation.email)} <span class="tag tag--muted">placeholder</span></dd>
                <dt>Phone</dt><dd>${e.contactInformation.phone === "Not provided" ? NP : esc(e.contactInformation.phone) + ' <span class="tag tag--muted">placeholder</span>'}</dd>
              </dl>
            </div>
            <div>
              <h3>Previous events organized</h3>
              ${list(e.organizer.eventsOrganized)}
            </div>
          </div>
          <h3>Social media</h3>
          <div class="tags">${e.organizer.socials.map((s) => `<span class="tag tag--social" title="Placeholder — links not available in this prototype">${esc(s)}</span>`).join("")}</div>
          <p class="muted small">Social links are placeholders in this prototype.</p>
        </section>
      </div>

      <aside class="detail-side">
        <div class="side-card">
          ${FF.statusPill(e.sponsorshipStatus)}
          <dl class="facts">
            <dt>${FF.icons.calendar}Date</dt><dd>${FF.formatDate(e.date)}</dd>
            <dt>${FF.icons.pin}Location</dt><dd>${esc(e.location)}</dd>
            <dt>${FF.icons.users}Expected</dt><dd>${FF.formatNumber(e.expectedAttendance)} attendees</dd>
            <dt>${FF.icons.building}Organizer</dt><dd>${esc(e.organization)}</dd>
            <dt>${FF.icons.check}Packages from</dt><dd>${(() => {
              const prices = e.sponsorshipPackages.map((p) => p.price).filter((p) => p != null);
              return prices.length ? FF.formatPrice(Math.min(...prices)) : "Negotiable";
            })()}</dd>
          </dl>
          <button class="btn btn-primary btn-block" data-interest>Express Sponsorship Interest</button>
        </div>
      </aside>
    </div>

    <section class="cta">
      <div class="cta-deco" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="container cta-inner">
        <div>
          <h2>Interested in supporting this event?</h2>
          <p>Let ${esc(e.organization)} know your company would like to sponsor ${esc(e.title)}.</p>
        </div>
        <button class="btn btn-primary btn-lg" data-interest>Express Sponsorship Interest</button>
      </div>
    </section>

    ${
      related.length
        ? `<div class="container">${FF.renderRow({
            title: `More in ${e.category}`,
            events: related,
            moreUrl: FF.categoryUrl(e.category),
          })}</div>`
        : ""
    }`;

  FF.initCarousels(root);

  /* ---------- Sponsorship interest modal (mock — nothing is sent) ---------- */
  const openInterest = (tier) => {
    FF.openModal(`
      <h2 id="modal-title">Express sponsorship interest</h2>
      <p class="muted">${esc(e.title)} · ${esc(e.organization)}</p>
      <form class="form" id="interestForm" novalidate>
        <label>Company name<input name="company" required autocomplete="organization"></label>
        <label>Contact person's name<input name="name" required autocomplete="name"></label>
        <label>Email address<input name="email" type="email" required autocomplete="email"></label>
        <label>Package of interest
          <select name="tier">
            <option value="">Not sure yet</option>
            ${e.sponsorshipPackages.map((p) => `<option ${p.tier === tier ? "selected" : ""}>${esc(p.tier)}</option>`).join("")}
          </select>
        </label>
        <label>Message<textarea name="message" rows="4" placeholder="Tell the organizers about your company and goals…"></textarea></label>
        <p class="form-error" hidden></p>
        <p class="muted small">Demo only: this form doesn't send any information anywhere.</p>
        <button class="btn btn-primary btn-block" type="submit">Submit interest</button>
      </form>`);

    const form = document.getElementById("interestForm");
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const err = form.querySelector(".form-error");
      const invalid = [...form.querySelectorAll("[required]")].filter((f) => !f.checkValidity());
      form.querySelectorAll("input").forEach((f) => f.classList.toggle("invalid", invalid.includes(f)));
      if (invalid.length) {
        err.textContent = invalid.some((f) => f.type === "email" && f.value)
          ? "Please enter a valid email address."
          : "Please fill in company name, contact name and email.";
        err.hidden = false;
        invalid[0].focus();
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      document.querySelector(".modal-content").innerHTML = `
        <div class="success">
          <div class="modal-icon modal-icon--success">${FF.icons.check}</div>
          <h2 id="modal-title">Thanks, ${esc(data.name)}!</h2>
          <p>Your interest in sponsoring <strong>${esc(e.title)}</strong> on behalf of <strong>${esc(data.company)}</strong> has been recorded.</p>
          <p class="muted small">This is a prototype — no message was actually sent to the organizer.</p>
          <button class="btn btn-primary" data-close-modal>Done</button>
        </div>`;
      document.querySelector(".modal-content .btn").focus();
      FF.toast("Sponsorship interest submitted (demo)");
    });
  };

  root.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-interest]");
    if (btn) openInterest(btn.dataset.interest);
  });
})();
