/* FindFund — browse, search, filter & sort */
(function () {
  FF.mountShell();

  const params = new URLSearchParams(location.search);
  const state = {
    q: params.get("q") || "",
    category: params.get("category") || "",
    section: params.get("section") || "",
    status: params.get("status") || "",
    sort: params.get("sort") || "popular",
  };
  if (state.category && !FF_CATEGORIES.includes(state.category)) state.category = "";
  const section = FF_SECTIONS.find((s) => s.key === state.section) || null;
  if (!section) state.section = "";

  const els = {
    title: document.getElementById("browseTitle"),
    note: document.getElementById("browseNote"),
    q: document.getElementById("filterQuery"),
    chips: document.getElementById("filterChips"),
    status: document.getElementById("filterStatus"),
    sort: document.getElementById("filterSort"),
    count: document.getElementById("resultCount"),
    grid: document.getElementById("results"),
    clear: document.getElementById("clearFilters"),
    sortNote: document.getElementById("sortNote"),
  };

  /* Sorting — "Most Popular" uses the manually curated order of FF_EVENTS
     (or the section's static order). No popularity score is computed. */
  const curatedIndex = (list) => new Map(list.map((e, i) => [e.id, i]));
  const sorters = {
    popular: (list, base) => {
      const idx = curatedIndex(base);
      return list.sort((a, b) => idx.get(a.id) - idx.get(b.id));
    },
    newest: (list) => list.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded)),
    attendance: (list) => list.sort((a, b) => b.expectedAttendance - a.expectedAttendance),
    date: (list) => list.sort((a, b) => a.date.localeCompare(b.date)),
  };

  /* Controls */
  els.q.value = state.q;
  els.status.value = state.status;
  els.sort.value = sorters[state.sort] ? state.sort : (state.sort = "popular");
  els.chips.innerHTML = ["", ...FF_CATEGORIES]
    .map((c) => `<button type="button" class="chip" data-cat="${FF.esc(c)}" aria-pressed="false">${c ? FF.esc(c) : "All categories"}</button>`)
    .join("");

  function syncUrl() {
    const p = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => v && !(k === "sort" && v === "popular") && p.set(k, v));
    history.replaceState(null, "", "events.html" + (p.toString() ? "?" + p : ""));
    const headerInput = document.querySelector(".search input");
    if (headerInput) headerInput.value = state.q;
  }

  function heading() {
    if (state.q) return `Results for “${FF.esc(state.q)}”`;
    if (section) return FF.esc(section.title);
    if (state.category) return FF.esc(state.category);
    return "All Events";
  }

  function render() {
    const base = section ? FF.resolveSection(section) : FF_EVENTS.slice();
    let list = base.filter(
      (e) =>
        FF.matchesQuery(e, state.q) &&
        (!state.category || e.category === state.category) &&
        (!state.status || e.sponsorshipStatus === state.status)
    );
    list = sorters[state.sort](list, base);

    els.title.innerHTML = heading();
    const contextBits = [];
    if (section && state.q) contextBits.push(`Within: ${FF.esc(section.title)}`);
    if (section && section.note) contextBits.push(FF.esc(section.note));
    els.note.innerHTML = contextBits.join(" · ");
    els.note.hidden = !contextBits.length;

    els.chips.querySelectorAll(".chip").forEach((c) => {
      const on = c.dataset.cat === state.category;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    els.count.textContent = `${list.length} event${list.length === 1 ? "" : "s"}`;
    els.clear.hidden = !(state.q || state.category || state.status || state.section);
    els.sortNote.hidden = state.sort !== "popular";

    els.grid.innerHTML = list.length
      ? list.map(FF.renderCard).join("")
      : `<div class="empty">
           <h3>No events found</h3>
           <p class="muted">Try a different keyword, or remove some filters.</p>
           <button class="btn btn-primary" type="button" id="emptyReset">Clear all filters</button>
         </div>`;
    const reset = document.getElementById("emptyReset");
    if (reset) reset.addEventListener("click", clearAll);
    syncUrl();
  }

  function clearAll() {
    Object.assign(state, { q: "", category: "", status: "", section: "" });
    location.href = "events.html" + (state.sort !== "popular" ? "?sort=" + state.sort : "");
  }

  let t;
  els.q.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      state.q = els.q.value.trim();
      render();
    }, 150);
  });
  els.chips.addEventListener("click", (ev) => {
    const chip = ev.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.cat;
    render();
  });
  els.status.addEventListener("change", () => ((state.status = els.status.value), render()));
  els.sort.addEventListener("change", () => ((state.sort = els.sort.value), render()));
  els.clear.addEventListener("click", clearAll);

  render();
})();
