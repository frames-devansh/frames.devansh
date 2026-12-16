/* Clients tab (Work page): client cards, plus a popup with a video playlist and a case study panel.
   Reads projects-data.js. Uses helpers from site.js ($, esc, parseVideo, mountVideo, closePop).
   Videos come from each client's YouTube playlist, so new uploads to the playlist appear by themselves. */
(function(){
  if(typeof CLIENT_PROJECTS === "undefined" || !CLIENT_PROJECTS.length) return;
  const P = CLIENT_PROJECTS;
  const KEY = (typeof YOUTUBE_API_KEY !== "undefined" ? String(YOUTUBE_API_KEY) : "").trim();
  const grid = $("grid"), filters = $("filters"), count = $("count");
  const sub = document.querySelector(".page-h .sub");
  const subWork = sub ? sub.textContent : "";
  const subProjects = (typeof PROJECTS_INTRO !== "undefined" && PROJECTS_INTRO) || "";
  const bg = u => u ? `background-image:url('${esc(u)}')` : "";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- loading a client's videos ---------- */
  const listId = u => { const s = String(u || "").trim(), m = s.match(/[?&]list=([\w-]+)/); return m ? m[1] : (/^[\w-]{10,}$/.test(s) ? s : ""); };
  const bestThumb = t => { t = t || {}; return (t.maxres || t.standard || t.high || t.medium || t.default || {}).url || ""; };
  async function fetchPlaylist(id){
    const ck = "yt-pl-" + id;
    try { const c = JSON.parse(sessionStorage.getItem(ck) || "null"); if(c && Date.now() - c.t < 10 * 60 * 1000) return c.v; } catch(e) {}
    const api = "https://www.googleapis.com/youtube/v3/";
    const items = []; let tok = "";
    for(let page = 0; page < 4; page++){
      const r = await fetch(`${api}playlistItems?part=snippet,status&maxResults=50&playlistId=${encodeURIComponent(id)}&key=${encodeURIComponent(KEY)}${tok ? "&pageToken=" + tok : ""}`);
      if(!r.ok) throw new Error("YouTube answered " + r.status);
      const d = await r.json();
      for(const it of d.items || []){
        const s = it.snippet || {}, vid = s.resourceId && s.resourceId.videoId, priv = it.status && it.status.privacyStatus;
        if(!vid || priv === "private" || priv === "privacyStatusUnspecified" || /^(Private|Deleted) video$/.test(s.title || "")) continue;
        items.push({ id: vid, title: s.title || "Video", thumb: bestThumb(s.thumbnails), vertical: false });
      }
      if(!d.nextPageToken) break; tok = d.nextPageToken;
    }
    // ask for the player size of each video, to spot vertical ones (Shorts, reels)
    for(let i = 0; i < items.length; i += 50){
      try {
        const chunk = items.slice(i, i + 50);
        const r = await fetch(`${api}videos?part=player&maxHeight=480&id=${chunk.map(v => v.id).join(",")}&key=${encodeURIComponent(KEY)}`);
        if(!r.ok) continue;
        const d = await r.json(), shape = {};
        for(const v of d.items || []){ const pl = v.player || {}; shape[v.id] = +pl.embedHeight > +pl.embedWidth; }
        chunk.forEach(v => { v.vertical = !!shape[v.id]; });
      } catch(e) {}
    }
    const out = items.map(v => ({ title: v.title, src: `https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`, thumb: v.thumb, vertical: v.vertical }));
    try { sessionStorage.setItem(ck, JSON.stringify({ t: Date.now(), v: out })); } catch(e) {}
    return out;
  }
  // the playlist's own thumbnail (the one YouTube shows for it); works without a key
  const playlistThumb = id => !id ? Promise.resolve("") : Promise.race([
    fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/playlist?list=" + id))
      .then(r => r.ok ? r.json() : {}).then(d => d.thumbnail_url || "").catch(() => ""),
    new Promise(r => setTimeout(() => r(""), 6000))
  ]);
  const manualVideos = p => (p.videos || []).map(v => { const x = parseVideo(v.video); return { title: v.title || "Video", src: x ? x.embed : "", thumb: v.thumb || (x && x.thumb) || "", vertical: v.format === "vertical" }; });
  // result: { mode: "list", videos: [...] }  or  { mode: "embed", src } (YouTube's own playlist player, used without a key)
  const load = p => p._load || (p._load = (async () => {
    const id = listId(p.playlist);
    if(id && KEY){
      try { const v = await fetchPlaylist(id); if(v.length) return { mode: "list", videos: v }; }
      catch(e){ console.warn("Clients tab: couldn't read the playlist for " + p.client + " (" + e.message + "). Showing YouTube's playlist player instead."); }
    }
    if(id) return { mode: "embed", src: `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(id)}&autoplay=1&rel=0` };
    return { mode: "list", videos: manualVideos(p) };
  })());

  /* ---------- tabs: Work | Clients, with a pill that glides between them ---------- */
  const tabs = document.createElement("div");
  tabs.className = "tabs"; tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", "Work or clients");
  tabs.innerHTML = `<span class="tpill" aria-hidden="true"></span><button role="tab" data-t="work">Work</button><button role="tab" data-t="projects">Clients</button>`;
  filters.insertAdjacentElement("beforebegin", tabs);
  const pill = tabs.querySelector(".tpill");
  const pgrid = document.createElement("div");
  pgrid.className = "grid"; pgrid.id = "pgrid"; pgrid.hidden = true;
  grid.insertAdjacentElement("afterend", pgrid);
  const movePill = () => {
    const b = tabs.querySelector("button.on"); if(!b) return;
    pill.style.width = b.offsetWidth + "px";
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  };
  let current = "";
  const select = (t, first) => {
    if(t === current) return;
    current = t;
    const on = t === "projects";
    tabs.querySelectorAll("button").forEach(b => { const a = b.dataset.t === t; b.classList.toggle("on", a); b.setAttribute("aria-selected", String(a)); b.tabIndex = a ? 0 : -1; });
    movePill();
    filters.hidden = on; count.hidden = on; grid.hidden = on; pgrid.hidden = !on;
    if(!first && !reduce){ const g = on ? pgrid : grid; g.classList.remove("swap"); void g.offsetWidth; g.classList.add("swap"); }
    if(sub && (!on || subProjects)) sub.textContent = on ? subProjects : subWork;
    try { history.replaceState(null, "", on ? "#clients" : location.pathname + location.search); } catch(e) {}
  };
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if(b) select(b.dataset.t); });
  tabs.addEventListener("keydown", e => {
    if(e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const next = current === "work" ? "projects" : "work";
    select(next); tabs.querySelector(`[data-t="${next}"]`).focus();
  });
  addEventListener("resize", movePill);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);

  /* ---------- client cards ---------- */
  pgrid.innerHTML = P.map((p, i) => `<button class="pcard" data-i="${i}" aria-label="Open ${esc(p.client)}">
    <div class="pcover${p.cover ? "" : " loading"}" style="${bg(p.cover)}"><span class="skel" aria-hidden="true"></span><b class="pph"></b><em class="pcount" hidden></em></div>
    <h3>${esc(p.client)}</h3><p class="pline">${esc(p.tagline || "")}</p>
    <p class="tags">${(p.highlights || []).slice(0, 3).map(h => `<span>${esc(h)}</span>`).join("")}</p></button>`).join("");
  P.forEach((p, i) => Promise.all([load(p), p.cover ? "" : playlistThumb(listId(p.playlist))]).then(([r, pthumb]) => {
    const c = pgrid.querySelector(`.pcard[data-i="${i}"] .pcover`), badge = c.querySelector(".pcount");
    const n = r.mode === "list" ? r.videos.length : 0;
    badge.textContent = r.mode === "embed" ? "Playlist" : `${n} video${n === 1 ? "" : "s"}`;
    badge.hidden = r.mode === "list" && !n;
    const u = p.cover || pthumb || (n ? r.videos[0].thumb : "");
    if(u) c.style.backgroundImage = `url('${u.replace(/'/g, "%27")}')`;
    else c.querySelector(".pph").textContent = (p.client || "")[0] || "";
    c.classList.remove("loading");
  }));

  /* ---------- popup: playlist under the player, case study opens on the right ---------- */
  document.body.insertAdjacentHTML("beforeend",
   `<dialog id="pdlg" aria-labelledby="pt"><div class="pop">
      <div class="main"><div class="vid" id="pvid"></div><div class="plist" id="plist"></div>
        <div class="info"><button class="x" id="pclose">Close</button><p class="pnow" id="pnow"></p><h3 id="pt"></h3><p class="meta" id="pm"></p><p id="pd"></p>
          <div class="info-actions"><button class="btn" id="pmore-btn" aria-expanded="false" aria-controls="pmorein" hidden>Know more about this</button></div></div></div>
      <div class="more" id="pmore"><div class="more-in cs" id="pmorein"></div></div>
    </div></dialog>`);
  const dlg = $("pdlg"), btn = $("pmore-btn");
  let cur = 0, vids = [], openToken = 0;
  const setExpanded = on => {
    dlg.classList.toggle("expanded", on);
    btn.textContent = on ? "Show less" : "Know more about this";
    btn.setAttribute("aria-expanded", String(on));
  };
  const hasCase = p => { const c = p.caseStudy || {}; return !!(c.brief || c.rolePlayed || (c.delivered || []).length || (c.challenges || []).length || (c.results || []).length || (c.quote && c.quote.text)); };
  const caseHTML = p => {
    const c = p.caseStudy || {};
    const facts = [["Client", p.client], ["Industry", p.industry], ["Year", p.year], ["Role", (p.roles || []).join(", ")]].filter(f => f[1]);
    const stat = ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;
    return `<p class="eyebrow">Case study</p>` +
      (c.brief ? `<p class="cs-lead">${esc(c.brief)}</p>` : "") +
      (facts.length ? `<dl class="facts">${facts.map(stat).join("")}</dl>` : "") +
      (c.rolePlayed ? `<h4>Role played</h4><p class="how">${esc(c.rolePlayed)}</p>` : "") +
      ((c.delivered || []).length ? `<h4>What I delivered</h4><ul class="deliv">${c.delivered.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : "") +
      ((c.challenges || []).length ? `<h4>Challenges &amp; approach</h4><ol class="chal">${c.challenges.map(([q, a], i) =>
        `<li><span class="n">${String(i + 1).padStart(2, "0")}</span><h5>${esc(q)}</h5><p class="how"><b>How I tackled it</b>${esc(a)}</p></li>`).join("")}</ol>` : "") +
      ((c.results || []).length ? `<h4>Results</h4><dl class="stats">${c.results.map(([v, k]) => `<div><dt>${esc(v)}</dt><dd>${esc(k || "")}</dd></div>`).join("")}</dl>` : "") +
      (c.quote && c.quote.text ? `<blockquote class="quote"><p>“${esc(c.quote.text)}”</p><cite>${esc(c.quote.by || "")}</cite></blockquote>` : "");
  };
  const skelOnly = box => { box.className = "vid"; box.innerHTML = `<div class="skel" aria-hidden="true"><i class="sk-play"></i><i class="sk-bar"></i><i class="sk-bar s"></i></div>`; };
  const play = vi => {
    const v = vids[vi]; if(!v) return;
    $("pvid").className = "vid" + (v.vertical ? " v" : "");
    mountVideo($("pvid"), v.src, v.title, "This video can't be played here.");
    $("plist").querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === vi));
    $("pnow").textContent = `Now playing: ${v.title} (${vi + 1} of ${vids.length})`;
  };
  const open = i => {
    const p = P[i], token = ++openToken; cur = i; vids = [];
    $("pt").textContent = p.client;
    $("pm").textContent = [(p.roles || []).join(" · "), p.industry, p.year].filter(Boolean).join("  |  ");
    $("pd").textContent = p.tagline || "";
    $("pmorein").innerHTML = hasCase(p) ? caseHTML(p) : "";
    btn.hidden = !hasCase(p);
    setExpanded(false);
    // skeleton first: player and thumbnail strip shimmer until the playlist has loaded
    skelOnly($("pvid"));
    $("plist").hidden = false; $("plist").className = "plist";
    $("plist").innerHTML = Array.from({length: 4}, () => `<span class="pthumb sk" aria-hidden="true"></span>`).join("");
    $("pnow").textContent = ""; $("pnow").hidden = false;
    dlg.showModal(); dlg.scrollTo(0, 0);
    load(p).then(r => {
      if(token !== openToken || !dlg.open) return;
      if(r.mode === "embed"){
        $("plist").hidden = true; $("pnow").hidden = true;
        mountVideo($("pvid"), r.src, p.client + " playlist");
        return;
      }
      vids = r.videos;
      $("plist").innerHTML = vids.map((v, k) => `<button class="pthumb" style="--i:${k};${bg(v.thumb)}" data-v="${k}" aria-label="Play ${esc(v.title)}" title="${esc(v.title)}"><span>${v.thumb ? "" : k + 1}</span></button>`).join("");
      $("plist").classList.add("in");
      $("plist").hidden = vids.length < 2;
      if(vids.length) play(0);
      else { mountVideo($("pvid"), "", "", "Videos coming soon."); $("pnow").hidden = true; }
    });
  };
  pgrid.addEventListener("click", e => { const c = e.target.closest(".pcard"); if(c) open(+c.dataset.i); });
  $("plist").addEventListener("click", e => { const b = e.target.closest("button"); if(b) play(+b.dataset.v); });
  btn.onclick = () => {
    const on = !dlg.classList.contains("expanded");
    setExpanded(on); $("pmorein").scrollTop = 0;
    if(matchMedia("(max-width: 999px)").matches){
      if(on) setTimeout(() => dlg.scrollTo({top: $("pmore").offsetTop - 64, behavior: "smooth"}), 300);
      else dlg.scrollTo({top: 0, behavior: "smooth"});
    }
  };
  $("pclose").onclick = () => closePop(dlg);
  dlg.addEventListener("click", e => { if(e.target === dlg) closePop(dlg); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); closePop(dlg); });
  dlg.addEventListener("close", () => { openToken++; $("pvid").innerHTML = ""; setExpanded(false); });

  select(/^#(projects|clients)$/.test(location.hash) ? "projects" : "work", true);
  requestAnimationFrame(() => requestAnimationFrame(() => tabs.classList.add("ready")));
})();
