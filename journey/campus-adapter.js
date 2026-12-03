/*
 * Journey adapter for the preserved campus dashboard (/campus/demo.html).
 *
 * The dashboard's own files stay byte-identical to the baseline. When the
 * journey page embeds it, the page injects this script into the frame (same
 * origin, same global scope as demo.js), and it adds three things:
 *
 *   1. On the map: a "Public questions ↑" control, so the questions are revealed
 *      from the map itself (it toggles the dashboard's own concern mode).
 *   2. In the selected record's profile: the same reveal, and in concern mode a
 *      line saying whether this record is one of the six source-linked
 *      public-question examples (read from the saved concern-evidence.json).
 *   3. A report of the selected record (id, name, place, linked questions) to
 *      the journey page, which shows it in its trail and names it in the
 *      research-boundary notice of the explanations.
 *
 * Nothing here changes a record, a filter, a count or a source. The selected
 * record is never matched to a report case.
 */
(() => {
  if (window.__journeyAdapter || parent === window) return;
  window.__journeyAdapter = true;
  const topicsFor = (id) => [...new Set(concernEntries.filter((e) => e.id === id).flatMap((e) => e.topics))];
  const placeOf = (f) => [f.location?.city, f.location?.state].filter(Boolean).join(', ');
  let last = '';
  const report = () => {
    const f = (concernsActive ? records : filtered).find((r) => r.id === selected);
    const campus = f ? { id: f.id, name: f.name, place: placeOf(f), linked: topicsFor(f.id) } : null, key = JSON.stringify(campus);
    if (key === last) return; last = key;
    parent.postMessage({ type: 'campus-selection', campus }, location.origin);
  };
  const panel = (f) => {
    const linked = topicsFor(f.id);
    if (!concernsActive) return `<div class="profile-questions"><button type="button" data-reveal-questions>What are people concerned about? ↑</button><p>Reveal the public questions above this map. The explanations they open use the report’s own cases; this record is not matched to them.</p></div>`;
    return `<div class="profile-questions"><p>${linked.length ? `This record is a source-linked example for: <b>${linked.map((t) => esc(topicTitles[t])).join(', ')}</b>. Its sources are reporting cited in Compute Atlas, not report findings.` : 'This record is not one of the six source-linked examples. The questions above remain general; nothing in them is a finding about this campus.'}</p></div>`;
  };
  const decorate = () => {
    const box = document.getElementById('profile'), f = (concernsActive ? records : filtered).find((r) => r.id === selected);
    if (!box || !f || !f.sources || box.querySelector('.profile-questions')) return;
    const badges = box.querySelectorAll(':scope > .badge');
    badges[badges.length - 1]?.insertAdjacentHTML('afterend', panel(f));
  };
  const labels = () => document.querySelectorAll('[data-map-questions]').forEach((b) => { b.textContent = concernsActive ? 'Hide the public questions ↓' : 'Public questions ↑'; b.setAttribute('aria-expanded', String(concernsActive)); });

  // Wrap the dashboard's own functions (global declarations in demo.js); every internal call goes through them.
  const profile0 = window.profile, mode0 = window.setConcernMode;
  window.profile = async function (...a) { report(); const r = await profile0.apply(this, a); decorate(); report(); return r; };
  window.setConcernMode = function (...a) { const r = mode0.apply(this, a); labels(); requestAnimationFrame(() => { document.querySelector('.profile-questions')?.remove(); decorate(); }); return r; };
  document.getElementById('profile')?.addEventListener('click', (e) => { if (e.target.closest('[data-reveal-questions]')) window.setConcernMode(true, true); });

  // The map control waits for the dashboard's map (its data loads asynchronously).
  const attach = () => {
    if (typeof map === 'undefined' || !map || !window.L) return void setTimeout(attach, 120);
    const Questions = L.Control.extend({ onAdd() {
      const b = L.DomUtil.create('button', 'map-questions'); b.type = 'button'; b.dataset.mapQuestions = '';
      b.setAttribute('aria-controls', 'concernDeck');
      L.DomEvent.disableClickPropagation(b); L.DomEvent.on(b, 'click', () => window.setConcernMode(!concernsActive, true));
      return b;
    } });
    new Questions({ position: 'topright' }).addTo(map); labels();
    decorate(); report(); attached = true;
  };
  let attached = false;

  /*
   * REVIEW ROUTE ONLY (/review.html, components/walkthrough/review/). The motion
   * prototype calls this API directly (same origin). The production journey never
   * does, so nothing below runs there.
   *
   *   - The data center model is generic, so the map it opens has no selected
   *     campus. clearSelection() holds "no selection" until the visitor selects a
   *     record; the dashboard's own default (and its re-selection after a filter
   *     change) is suppressed while it holds.
   *   - Choosing a public question keeps the visitor's selection (the dashboard
   *     would select the question's first source-linked campus).
   *   - veil/reveal: a dark blueprint field over the map that opens as a circle.
   *   - pullback: the map's own camera, from a generic point (not a campus) out to
   *     the U.S. view. Tiles are held back during the move, so no tile is requested
   *     at the intermediate zooms; the saved U.S. tiles fade in on arrival.
   */
  const review = { active: false, held: false, skip: false, veil: null, tiles: null, pinFrom: null, at: null };
  const HOME = [[24, -125], [50, -66]];
  const mapEl = () => document.getElementById('map');
  const neutral = () => { const box = document.getElementById('profile'); if (box) box.innerHTML = '<div class="eyebrow">Campus profile</div><h2 class="review-none">No campus selected</h2><p class="muted">The data center model is generic, so it is not placed on this map. Select a marker or a record to inspect a real campus.</p>'; };
  const profile1 = window.profile;
  window.profile = async function (...a) { const r = await profile1.apply(this, a); if (review.held && selected == null) neutral(); return r; };
  const update0 = window.update;
  window.update = function (...a) { const r = update0.apply(this, a); if (review.held && selected != null) { selected = null; highlight(); renderResults(); window.profile(); } return r; };
  for (const name of ['select', 'selectConcernCampus']) { const f0 = window[name]; window[name] = function (...a) { review.held = false; return f0.apply(this, a); }; }
  const choose0 = window.chooseTopic;
  window.chooseTopic = function (...a) {
    const keep = selected, held = review.held, r = choose0.apply(this, a);
    if (review.active) { selected = keep; review.held = held; highlight(); window.profile(); document.querySelectorAll('[data-evidence-id]').forEach((c) => c.classList.toggle('selected', c.dataset.evidenceId === keep)); }
    return r;
  };
  // Opening the questions: remember where the selected marker was, so the page can carry it into view.
  const mode1 = window.setConcernMode;
  window.setConcernMode = function (active, ...rest) { if (review.active && active && !concernsActive) review.pinFrom = window.__atlasReview.selectedPoint(); return mode1.call(this, active, ...rest); };
  const frame = (ms, step) => new Promise((done) => {
    const t0 = performance.now();
    const tick = (now) => { const f = review.skip || ms <= 0 ? 1 : Math.min(1, (now - t0) / ms); step(f); if (f >= 1) done(); else requestAnimationFrame(tick); };
    if (review.skip || ms <= 0) { step(1); done(); } else requestAnimationFrame(tick);
  });
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const veilAt = (x, y, r) => { const v = review.veil; if (!v) return; const m = `radial-gradient(circle at ${x}px ${y}px, transparent ${r}px, #000 ${r + 26}px)`; v.style.webkitMaskImage = v.style.maskImage = m; };
  window.__atlasReview = {
    activate() { review.active = true; },
    ready: () => attached && typeof map !== 'undefined' && !!map,
    selection: () => selected ?? null,
    held: () => review.held,
    /** Where the selected marker was when the questions last opened (see selectedPoint), if any. */
    pinFrom: () => review.pinFrom ?? null,
    clearSelection() { review.held = true; selected = null; highlight(); renderResults(); window.profile(); report(); },
    home() { map.fitBounds(HOME, { padding: [15, 40], animate: false }); },
    mapRect() { const r = mapEl().getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; },
    /** The selected record's marker: x/y in this document's viewport, vx/vy in the journey page's. */
    selectedPoint() {
      const f = records.find((r) => r.id === selected); if (!f) return null;
      const p = map.latLngToContainerPoint([f.location.lat, f.location.lon]), r = mapEl().getBoundingClientRect();
      const fe = window.frameElement?.getBoundingClientRect() ?? { x: 0, y: 0 };
      return { x: r.x + p.x, y: r.y + p.y, vx: fe.x + r.x + p.x, vy: fe.y + r.y + p.y, name: f.name, place: placeOf(f) };
    },
    pointOf(lat, lon) { const p = map.latLngToContainerPoint([lat, lon]); return { x: p.x, y: p.y }; },
    zoom: () => map.getZoom(),
    /** Read-only, for the browser checks: the map's view and how many tile layers it has. */
    view() { const c = map.getCenter(); return { lat: +c.lat.toFixed(4), lng: +c.lng.toFixed(4), zoom: map.getZoom() }; },
    tiles() { let n = 0; map.eachLayer((l) => { if (l instanceof L.TileLayer) n++; }); return n; },
    /** A dark field over the map; `reveal` opens it as a circle from (x, y), map coordinates. */
    veil(on) {
      if (!on) { review.veil?.remove(); review.veil = null; return; }
      if (review.veil) return;
      const el = mapEl(), v = document.createElement('div'); v.className = 'review-veil';
      v.style.cssText = `position:absolute;left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${el.offsetWidth}px;height:${el.offsetHeight}px;z-index:1100;pointer-events:none;background:#102129;background-image:linear-gradient(#ffffff0d 1px,transparent 1px),linear-gradient(90deg,#ffffff0d 1px,transparent 1px);background-size:24px 24px`;
      el.offsetParent.appendChild(v); review.veil = v;
    },
    async reveal({ x, y, duration }) {
      review.skip = false; const el = mapEl(), R = Math.hypot(Math.max(x, el.offsetWidth - x), Math.max(y, el.offsetHeight - y)) + 30;
      await frame(duration, (f) => veilAt(x, y, ease(f) * R));
      this.veil(false);
    },
    /** Hold the map at a generic point and zoom, dark and without tiles, ready to pull back. */
    hold({ lat, lon, zoom }) {
      map.eachLayer((l) => { if (l instanceof L.TileLayer) review.tiles = l; });
      if (review.tiles) map.removeLayer(review.tiles);
      mapEl().style.background = '#102129';
      map.options.zoomSnap = 0; map.setView([lat, lon], zoom, { animate: false }); review.at = L.latLng(lat, lon);
    },
    async pullback({ duration, onFrame }) {
      review.skip = false;
      map.options.zoomSnap = 0.25;
      const target = map._getBoundsCenterZoom(L.latLngBounds(HOME), { padding: [15, 40] });
      map.options.zoomSnap = 0;
      // The held point glides in a straight line from the map's centre to where it sits in the U.S. view while the zoom
      // falls (panning at the zoom's own rate would throw it off the map half-way).
      const G = review.at ?? map.getCenter(), z0 = map.getZoom(), z1 = target.zoom;
      const D = map.project(G, z1).subtract(map.project(target.center, z1));
      await frame(duration, (f) => {
        const e = ease(f), z = z0 + (z1 - z0) * e, c = map.unproject(map.project(G, z).subtract(D.multiplyBy(e)), z);
        map.setView(c, z, { animate: false }); onFrame?.(z);
      });
      review.at = null;
      this.release();
    },
    /** Back to the dashboard's own state: tiles, snapping, background; no veil. Safe to call at any time. */
    release() {
      review.skip = false; this.veil(false);
      map.options.zoomSnap = 0.25; mapEl().style.background = '';
      if (review.tiles && !map.hasLayer(review.tiles)) {
        const pane = map.getPane('tilePane'); pane.style.transition = 'none'; pane.style.opacity = '0';
        review.tiles.addTo(map); requestAnimationFrame(() => { pane.style.transition = 'opacity .45s ease'; pane.style.opacity = '1'; });
      }
      review.tiles = null;
    },
    /** Finish a running reveal or pullback at once. */
    skip() { review.skip = true; },
  };
  // The dashboard's first prompt names the walkthrough's old section numbers; say what the buttons do instead.
  const prompt = document.querySelector('#concernSources .source-prompt p');
  if (prompt && /Sections 4–7/.test(prompt.textContent)) prompt.textContent = 'Read selected reporting already cited in Compute Atlas, then locate the related campuses below. “Explore the facts” opens each question’s visual explanation.';
  attach();
})();
