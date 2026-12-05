{
  const AREAS = window.AREAS || [], PLACES = window.PLACES || [], RUSH = window.RUSH || [];
  const L_ = window.LISTINGS || { jhouse: [], airbnb: [], snapshot: "", usdPerEur: 1.15 };
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const V = { best: ["Best fit", "--best"], good: ["Also good", "--good"], consider: ["Possible", "--consider"], no: ["Not for you", "--no"], avoid: ["Avoid", "--avoid"] };
  const PT = { shop: ["Shops", "--shop"], gym: ["Gym", "--gym"], pool: ["Pools", "--pool"], market: ["Markets", "--market"], transport: ["Shuttle", "--transport"], school: ["RMIT", "--school"], other: ["Other", "--no"] };

  // ---------- map ----------
  const map = L.map("map", { zoomControl: true, minZoom: 11, maxZoom: 18 }).setView([10.7845, 106.6985], 15);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  // zones: wards (real boundaries) first, the street-bounded sweet spot on top, Bùi Viện as the street line
  const GEO = window.AREA_GEO || {}, BV = window.BUIVIEN || [];
  const zoneLayers = {};
  const order = [...AREAS.filter(a => a.id !== "best"), ...AREAS.filter(a => a.id === "best")];
  order.forEach(a => {
    const col = css(V[a.verdict][1]);
    let layer;
    if (a.line) layer = L.polyline(BV, { color: col, weight: 7, opacity: .85, lineCap: "round" });
    else if (GEO[a.id]) layer = L.polygon(GEO[a.id], {
      color: a.verdict === "best" ? css("--best") : col, weight: a.verdict === "best" ? 3.5 : 1.8,
      fillColor: col, fillOpacity: a.verdict === "best" ? .32 : a.verdict === "no" ? .12 : .18,
      dashArray: a.verdict === "no" ? "6 5" : null });
    else return;
    layer.addTo(map);
    layer.bindTooltip(a.line ? "Bùi Viện" : a.name, { permanent: true, direction: "center", className: "zlabel" + (a.verdict === "best" ? " zbest" : "") });
    layer.bindPopup(areaPopup(a), { maxWidth: 300 });
    layer.on("click", () => selectArea(a.id, false));
    zoneLayers[a.id] = layer;
  });
  function areaPopup(a) {
    return `<h4>${esc(a.name)}</h4><b style="color:${css(V[a.verdict][1])}">${esc(a.label)}</b><br>
      Shuttle: ${esc(a.shuttle)}<br>${esc(a.grab)}<br>Rent: ${esc(a.rent)}<br>
      <span style="color:#1f8a4c">+ ${a.pros.map(esc).join("<br>+ ")}</span><br>
      <span style="color:#e4002b">− ${a.cons.map(esc).join("<br>− ")}</span>`;
  }

  // places
  const pin = (color, hollow, big) => L.divIcon({ className: "", html: `<div class="pin${hollow ? " hollow" : ""}${big ? " big" : ""}" style="background:${color};border-color:${hollow ? color : "#fff"}"></div>`, iconSize: big ? [22, 22] : [16, 16], iconAnchor: big ? [11, 11] : [8, 8] });
  const placeGroups = {};
  Object.keys(PT).forEach(t => placeGroups[t] = L.layerGroup().addTo(map));
  const placeMarkers = PLACES.map(p => {
    const big = p.t === "transport" || p.t === "school";
    const m = L.marker(p.p, { icon: pin(css(PT[p.t][1]), !p.exact, big), zIndexOffset: big ? 900 : 500, title: p.n })
      .bindPopup(`<h4>${esc(p.n)}</h4>${esc(p.d)}${p.link ? `<br><a href="${esc(p.link)}" target="_blank" rel="noopener">Website</a>` : ""}${p.exact ? "" : `<br><small>Approximate: placed on the street, not the exact door.</small>`}`);
    m.addTo(placeGroups[p.t]);
    return m;
  });

  // shuttle route (straight line, for orientation only)
  const route = L.polyline([[10.7826109, 106.695933], [10.7640, 106.7050], [10.7460, 106.7070], [10.7297551, 106.694012]], { color: css("--transport"), weight: 4, dashArray: "8 8" })
    .bindTooltip("RMIT shuttle · ~25–35 min off-peak, 45–60 at rush hour", { sticky: true });

  // apartments
  const cluster = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 40, disableClusteringAtZoom: 17 });
  map.addLayer(cluster);

  // ---------- tabs ----------
  const tabs = document.querySelectorAll(".tabs button");
  function showTab(id) {
    tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    document.querySelectorAll(".tab").forEach(s => s.hidden = s.id !== "tab-" + id);
    if (id === "flats") map.addLayer(cluster); else map.removeLayer(cluster);
    if (id === "commute") { map.addLayer(route); map.flyToBounds(route.getBounds(), { padding: [60, 60], duration: .6 }); } else map.removeLayer(route);
    try { localStorage.setItem("slm-tab", id); } catch (e) {}
    if (id === "flats") renderFlats();
  }
  tabs.forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

  // ---------- areas tab ----------
  document.getElementById("legend").innerHTML = Object.values(V).map(([n, c]) => `<span><i class="sw" style="background:${css(c)}"></i>${n}</span>`).join("");
  const areaList = document.getElementById("areaList");
  areaList.innerHTML = AREAS.map(a => `
    <article class="card" tabindex="0" data-id="${a.id}">
      <div class="top"><h3>${esc(a.name)}</h3><span class="tag" style="background:${css(V[a.verdict][1])}">${esc(a.label)}</span></div>
      <div class="sub">${esc(a.sub)}</div>
      <div class="facts"><div><b>Shuttle</b> · ${esc(a.shuttle)}</div><div><b>Commute</b> · ${esc(a.grab)}</div><div><b>Rent</b> · ${esc(a.rent)}</div></div>
      <div class="pc"><div class="plus"><div class="h">Pros</div><ul>${a.pros.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="minus"><div class="h">Cons</div><ul>${a.cons.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
    </article>`).join("");
  function selectArea(id, fly = true) {
    areaList.querySelectorAll(".card").forEach(c => c.classList.toggle("on", c.dataset.id === id));
    if (fly) { map.flyToBounds(zoneLayers[id].getBounds(), { padding: [40, 40], maxZoom: 16, duration: .6 }); setTimeout(() => zoneLayers[id].openPopup(), 650); }
    else areaList.querySelector(`[data-id="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  areaList.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) selectArea(c.dataset.id); });
  areaList.addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) selectArea(c.dataset.id); } });

  // ---------- places tab ----------
  const placeFilters = document.getElementById("placeFilters");
  placeFilters.innerHTML = Object.entries(PT).filter(([t]) => PLACES.some(p => p.t === t)).map(([t, [n, c]]) =>
    `<button class="chip" aria-pressed="true" data-t="${t}"><i class="dot" style="background:${css(c)}"></i>${n}</button>`).join("");
  placeFilters.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on));
    map[on ? "addLayer" : "removeLayer"](placeGroups[b.dataset.t]);
  });
  const placeList = document.getElementById("placeList");
  placeList.innerHTML = PLACES.map((p, i) => `<div class="prow" data-i="${i}"><i class="dot" style="background:${css(PT[p.t][1])}"></i><div><b>${esc(p.n)}</b><small>${esc(p.d)}</small></div></div>`).join("");
  placeList.addEventListener("click", e => { const r = e.target.closest(".prow"); if (!r) return; const m = placeMarkers[+r.dataset.i]; map.flyTo(m.getLatLng(), 17, { duration: .6 }); setTimeout(() => m.openPopup(), 650); });

  // ---------- apartments tab ----------
  const goodIds = new Set(["best", "tandinh", "xuanhoa"]);
  const inPoly = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [yi, xi] = poly[i], [yj, xj] = poly[j]; if ((yi > pt[0]) !== (yj > pt[0]) && pt[1] < (xj - xi) * (pt[0] - yi) / (yj - yi) + xi) c = !c; } return c; };
  const areaOf = p => (["best", ...AREAS.map(a => a.id).filter(i => i !== "best")].find(id => (GEO[id] || []).some(r => inPoly(p, r))));
  const all = [
    ...L_.jhouse.map(x => ({ ...x, src: "jhouse", eur: Math.round(x.usd / L_.usdPerEur) })),
    ...L_.airbnb.map(x => ({ ...x, src: "airbnb" }))
  ].map(x => ({ ...x, area: areaOf(x.p) }));
  const st = { src: "all", size: "solo", max: 650, good: true, pool: false, shown: 40 };
  try { Object.assign(st, JSON.parse(localStorage.getItem("slm-flats") || "{}"), { shown: 40 }); } catch (e) {}
  const maxEl = document.getElementById("maxPrice"), maxOut = document.getElementById("maxOut");
  function syncControls() {
    document.querySelectorAll("#srcSeg button").forEach(b => b.classList.toggle("on", b.dataset.v === st.src));
    document.querySelectorAll("#sizeSeg button").forEach(b => b.classList.toggle("on", b.dataset.v === st.size));
    const cap = st.size === "solo" ? 650 : 1300; maxEl.max = cap; maxEl.min = st.size === "solo" ? 250 : 500; maxEl.step = st.size === "solo" ? 25 : 50;
    if (st.max > cap) st.max = cap; maxEl.value = st.max; maxOut.textContent = "€" + st.max;
    document.getElementById("onlyGood").checked = st.good; document.getElementById("onlyPool").checked = st.pool;
  }
  const seg = (id, key) => document.getElementById(id).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st[key] = b.dataset.v; if (key === "size") st.max = b.dataset.v === "solo" ? 650 : 1300; st.shown = 40; renderFlats(); });
  seg("srcSeg", "src"); seg("sizeSeg", "size");
  maxEl.addEventListener("input", () => { st.max = +maxEl.value; st.shown = 40; renderFlats(); });
  document.getElementById("onlyGood").addEventListener("change", e => { st.good = e.target.checked; st.shown = 40; renderFlats(); });
  document.getElementById("onlyPool").addEventListener("change", e => { st.pool = e.target.checked; st.shown = 40; renderFlats(); });

  function flatPopup(x) {
    const a = AREAS.find(z => z.id === x.area);
    if (x.src === "jhouse") return `<h4>${esc(x.title)}</h4><b>$${x.usd}/month</b> (~€${x.eur}) · ${esc(x.size)}<br>${esc(x.building || "")} · ${esc(x.addr || "")}<br>
      ${[x.pool && "Pool", x.gym && "Gym", x.balcony && "Balcony", x.washer && "Washer"].filter(Boolean).join(" · ") || "No pool/gym listed"}<br>
      Min. lease: ${esc(x.lease || "ask")} · ${esc(x.avail)}${a ? `<br>Area: ${esc(a.name)}` : ""}<br><a href="${esc(x.url)}" target="_blank" rel="noopener">Open on Jhouse →</a><br><small>${x.prec === "area" ? "Pin shows the district only – street not found on the map." : "Pin is on the street, not the exact building."}</small>`;
    return `<h4>${esc(x.name)}</h4><b>€${x.eur}/month</b> (Airbnb monthly total, 15 Feb–31 May)<br>${esc(x.beds)}${x.rating ? ` · ★ ${esc(x.rating)}` : ""}${a ? `<br>Area: ${esc(a.name)}` : ""}<br><a href="${esc(x.url)}" target="_blank" rel="noopener">Open on Airbnb →</a><br><small>Airbnb shows an approximate location.</small>`;
  }
  function renderFlats() {
    syncControls();
    try { localStorage.setItem("slm-flats", JSON.stringify({ src: st.src, size: st.size, max: st.max, good: st.good, pool: st.pool })); } catch (e) {}
    const list = all.filter(x => (st.src === "all" || x.src === st.src) && x.cat === st.size && x.eur <= st.max
      && (!st.good || goodIds.has(x.area)) && (!st.pool || x.pool)).sort((a, b) => a.eur - b.eur);
    cluster.clearLayers();
    const markers = list.map(x => L.marker(x.p, { icon: pin(css(x.src === "jhouse" ? "--jh" : "--ab")), title: x.title || x.name }).bindPopup(flatPopup(x), { maxWidth: 290 }));
    cluster.addLayers(markers);
    document.getElementById("flatCount").textContent = `${list.length} place${list.length === 1 ? "" : "s"} · sorted by price · tap one to see it on the map`;
    const el = document.getElementById("flatList");
    el.innerHTML = list.slice(0, st.shown).map((x, i) => `<div class="flat" data-i="${i}"><span class="src" style="background:${css(x.src === "jhouse" ? "--jh" : "--ab")}">${x.src === "jhouse" ? "JH" : "AB"}</span>
      <span class="t">${esc(x.title || x.name)}</span><span class="pr">€${x.eur}</span>
      <span class="m">${esc((AREAS.find(a => a.id === x.area) || {}).name || "Outside marked areas")} · ${esc(x.src === "jhouse" ? x.size + (x.pool ? " · pool" : "") + (x.gym ? " · gym" : "") : x.beds + (x.rating ? " · ★ " + x.rating : ""))}</span></div>`).join("")
      + (list.length > st.shown ? `<button class="more" id="more">Show ${Math.min(40, list.length - st.shown)} more</button>` : "")
      + (list.length ? "" : `<p class="note">Nothing matches. Try a higher max, or untick “Only in the best / good areas”.</p>`);
    el.onclick = e => {
      if (e.target.id === "more") { st.shown += 40; renderFlats(); return; }
      const r = e.target.closest(".flat"); if (!r) return; const m = markers[+r.dataset.i];
      cluster.zoomToShowLayer(m, () => m.openPopup());
    };
  }
  document.getElementById("snapNote").textContent = `Snapshot ${L_.snapshot}: ${L_.jhouse.length} Jhouse units (available or coming soon) and ${L_.airbnb.length} Airbnb places in budget. Listings change daily, so prices and availability will differ. Jhouse prices are in USD, converted at about $${L_.usdPerEur} per €.`;

  // ---------- commute tab ----------
  const lv = [["Light", "#9ad5a8"], ["Moderate", "#f2c14e"], ["Heavy-ish", "#f28c38"], ["Heavy", "#e4002b"]];
  document.getElementById("rush").innerHTML = RUSH.map(r => `<div class="rrow"><span>${esc(r.leave)}</span><span class="bar" title="${lv[r.level][0]}"><i style="width:${25 + r.level * 25}%;background:${lv[r.level][1]}"></i></span><span class="mn">${esc(r.min)} min</span></div>`).join("");
  document.getElementById("walk").innerHTML = [["Đa Kao (Phùng Khắc Khoan)", "7 min"], ["South Tân Định (Hai Bà Trưng × Võ Thị Sáu)", "10 min"], ["Between Ben Thanh and Turtle Lake", "10 min"], ["Civilis House, north Tân Định", "17 min"], ["Tân Định, near Trần Quang Khải", "21 min"], ["Downtown (Thi Sách)", "20 min"]]
    .map(([a, b]) => `<div class="w"><span>${a}</span><b>${b}</b></div>`).join("");

  // start
  const H = { areas: "areas", places: "places", apartments: "flats", commute: "commute" };
  let start = H[location.hash.slice(1)] || "areas";
  if (!location.hash) { try { start = localStorage.getItem("slm-tab") || "areas"; } catch (e) {} }
  showTab(start);
  window.addEventListener("hashchange", () => H[location.hash.slice(1)] && showTab(H[location.hash.slice(1)]));
  zoneLayers.best && zoneLayers.best.bringToFront(); zoneLayers.buivien && zoneLayers.buivien.bringToFront();
}
