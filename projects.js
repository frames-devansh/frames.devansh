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
    const out = items.map(v => ({ id: v.id, title: v.title, src: embedOf(v.id), thumb: v.thumb, vertical: v.vertical }));
    try { sessionStorage.setItem(ck, JSON.stringify({ t: Date.now(), v: out })); } catch(e) {}
    return out;
  }
  const embedOf = id => `https://www.youtube.com/embed/${id}?rel=0&playsinline=1`;
  const cached = (k, v) => { try { if(v === undefined){ const c = JSON.parse(sessionStorage.getItem(k) || "null"); return c && Date.now() - c.t < 10 * 60 * 1000 ? c.v : null; }
    sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), v })); } catch(e) { return null; } };
  const timeout = (pr, ms, val) => Promise.race([pr, new Promise(r => setTimeout(() => r(val), ms))]);

  /* Without a key: YouTube's own player can list a playlist's videos. A hidden player loads the playlist,
     hands over the list of video ids, and is removed. Nothing plays and nothing is shown. */
  let ytApi = null;
  const loadYT = () => ytApi || (ytApi = new Promise((res, rej) => {
    if(window.YT && window.YT.Player) return res(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if(prev) prev(); res(window.YT); };
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => rej(new Error("player script didn't load")); document.head.appendChild(s);
    setTimeout(() => rej(new Error("player script timed out")), 12000);
  }));
  // a video's title, from YouTube's public oEmbed (falls back to noembed.com, then to "Video 3" and so on)
  const metaOf = vid => {
    const u = encodeURIComponent("https://www.youtube.com/watch?v=" + vid);
    const pick = d => ({ title: d.title || "", vertical: +d.height > +d.width });
    return timeout(fetch("https://www.youtube.com/oembed?format=json&url=" + u).then(r => r.ok ? r.json() : Promise.reject()).then(pick)
      .catch(() => fetch("https://noembed.com/embed?url=" + u).then(r => r.json()).then(pick)).catch(() => ({})), 6000, {});
  };
  // private or deleted videos have no real thumbnail (YouTube sends a tiny grey one), so they are left out
  const hasThumb = vid => timeout(new Promise(r => { const im = new Image();
    im.onload = () => r(im.naturalWidth > 120); im.onerror = () => r(false); im.src = `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`; }), 5000, true);
  // the playlist's own thumbnail (the one YouTube shows for it); works without a key
  const playlistThumb = id => !id ? Promise.resolve("") : Promise.race([
    fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/playlist?list=" + id))
      .then(r => r.ok ? r.json() : {}).then(d => d.thumbnail_url || "").catch(() => ""),
    new Promise(r => setTimeout(() => r(""), 6000))
  ]);
  const manualVideos = p => (p.videos || []).map(v => { const x = parseVideo(v.video); return { title: v.title || "", src: x ? noAutoplay(x.embed) : "", thumb: v.thumb || (x && x.thumb) || "", vertical: v.format === "vertical" }; });
  // result: { mode: "list", videos: [...] }, or as a last resort { mode: "embed", src } (YouTube's own playlist player)
  const load = p => p._load || (p._load = (async () => {
    const id = listId(p.playlist);
    if(id && KEY){
      try { const v = await fetchPlaylist(id); if(v.length) return { mode: "list", videos: v }; }
      catch(e){ console.warn("Clients tab: couldn't read the playlist for " + p.client + " with the key (" + e.message + ")."); }
    }
    if(id) return { mode: "live", id };
    return { mode: "list", videos: manualVideos(p) };
  })());
  const noAutoplay = u => u.replace(/([?&])autoplay=1(&|$)/, (m, a, b) => b ? a : "").replace(/[?&]$/, "");
  // fill in missing titles one by one, then tell whoever is listening
  const fillTitles = (videos, onTitle) => videos.forEach((v, k) => { if(v.title || !v.id) return;
    metaOf(v.id).then(m => { if(m.title){ v.title = m.title; v.vertical = !!m.vertical; onTitle(k); } }); });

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
    if(on) loadCards();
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
  const coverEl = i => pgrid.querySelector(`.pcard[data-i="${i}"] .pcover`);
  const setCover = (i, u) => { const c = coverEl(i); c.style.backgroundImage = `url('${u.replace(/'/g, "%27")}')`; c.classList.remove("loading"); };
  P.forEach((p, i) => { if(!p.cover) playlistThumb(listId(p.playlist)).then(u => { if(u && coverEl(i).classList.contains("loading")) setCover(i, u); }); });
  let cardsLoaded = false;
  const loadCards = () => { if(cardsLoaded) return; cardsLoaded = true;
    P.forEach((p, i) => load(p).then(r => {
      const c = coverEl(i), badge = c.querySelector(".pcount");
      const known = r.mode === "live" ? cached("yt-n-" + r.id) : null;
      const n = r.mode === "list" ? r.videos.length : (known || 0);
      badge.textContent = r.mode === "list" || known ? `${n} video${n === 1 ? "" : "s"}` : "Playlist";
      badge.hidden = r.mode === "list" && !n;
      if(r.mode === "live") c.dataset.pl = r.id;
      if(c.classList.contains("loading")){
        if(n && r.videos[0].thumb) setCover(i, r.videos[0].thumb);
        else { c.querySelector(".pph").textContent = (p.client || "")[0] || ""; c.classList.remove("loading"); }
      }
    }));
  };

  /* ---------- popup: playlist under the player, case study opens on the right ---------- */
  document.body.insertAdjacentHTML("beforeend",
   `<dialog id="pdlg" aria-labelledby="pt"><button class="xclose" id="pclose" aria-label="Close"><i></i><i></i></button><div class="pop">
      <div class="main">
        <div class="stage"><div class="vid" id="pvid"></div><div class="plist" id="plist" aria-label="Videos in this project"></div>
          <div class="vcap"><div class="vcap-t" id="pcap"><p class="vtitle" id="pvt"></p><p class="vnum" id="pvn"></p></div>
            <button class="btn" id="pmore-btn" aria-expanded="false" aria-controls="pmorein" hidden>Know more about this</button></div></div>
        <div class="info"><h3 id="pt"></h3><p class="meta" id="pm"></p><p id="pd"></p></div></div>
      <div class="more" id="pmore"><div class="more-in cs" id="pmorein"></div></div>
    </div></dialog>`);
  const dlg = $("pdlg"), btn = $("pmore-btn"), fitX = placeX(dlg);
  let cur = 0, curV = 0, vids = [], openToken = 0, live = null;
  const killLive = () => { if(live){ try { live.destroy(); } catch(e) {} live = null; } };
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
  const nameOf = k => vids[k].title || `Video ${k + 1}`;
  const watchUrl = k => vids[k] && vids[k].id ? `https://www.youtube.com/watch?v=${encodeURIComponent(vids[k].id)}` : "";
  const caption = k => {
    $("pvt").textContent = nameOf(k); $("pvn").textContent = `Video ${k + 1} of ${vids.length}`;
    const u = watchUrl(k); if (!u) return;
    const a = document.createElement("a"); a.className = "ytlink"; a.href = u; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Watch on YouTube \u2197"; $("pvn").appendChild(a);
  };
  // when YouTube refuses to play a video here, say why and offer it on YouTube instead
  const YT_WHY = {
    2: "This video link isn't valid.",
    5: "This video can't play in this browser.",
    100: "This video is private or has been removed on YouTube.",
    101: "This video's YouTube settings don't allow it to play on other websites. This often happens when it uses copyrighted music.",
    150: "This video's YouTube settings don't allow it to play on other websites. This often happens when it uses copyrighted music.",
    153: "YouTube couldn't confirm which website is asking to play this video."
  };
  const showYtError = (code, k) => {
    const box = $("pvid"); clearYtError();
    const d = document.createElement("div"); d.className = "yterr"; d.setAttribute("role", "alert");
    const p = document.createElement("p"); p.textContent = YT_WHY[code] || "YouTube couldn't play this video here.";
    const sm = document.createElement("small"); sm.textContent = "YouTube error " + code;
    d.append(p, sm);
    const u = watchUrl(k); if (u) { const a = document.createElement("a"); a.className = "btn"; a.href = u; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Watch on YouTube"; d.appendChild(a); }
    box.appendChild(d);
    console.warn("Clients popup: YouTube error " + code + " for video " + ((vids[k] || {}).id || "?") + ". " + (YT_WHY[code] || ""));
  };
  const clearYtError = () => { const e = $("pvid").querySelector(".yterr"); if (e) e.remove(); };
  const withAutoplay = u => u + (u.includes("?") ? "&" : "?") + "autoplay=1";
  // nothing plays by itself: the first video waits in the player, and a visitor picks what to watch
  const mark = vi => {
    clearYtError();
    curV = vi; const v = vids[vi] || {};
    $("pvid").classList.toggle("v", !!v.vertical);
    $("plist").querySelectorAll("button").forEach((b, i) => { b.classList.toggle("on", i === vi); b.setAttribute("aria-current", String(i === vi)); });
    caption(vi);
  };
  const play = (vi, start) => {
    const v = vids[vi]; if(!v) return;
    if(live){ mark(vi); try { live.playVideoAt(vi); } catch(e) {} return; }
    curV = vi;
    $("pvid").className = "vid" + (v.vertical ? " v" : "");
    mountVideo($("pvid"), v.src ? (start ? withAutoplay(v.src) : v.src) : "", nameOf(vi), "This video can't be played here.");
    $("plist").querySelectorAll("button").forEach((b, i) => { b.classList.toggle("on", i === vi); b.setAttribute("aria-current", String(i === vi)); });
    caption(vi);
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
    $("pvt").textContent = ""; $("pvn").textContent = ""; $("pcap").hidden = false; curV = 0;
    dlg.showModal(); dlg.scrollTo(0, 0); fitX();
    killLive();
    load(p).then(r => {
      if(token !== openToken || !dlg.open) return;
      if(r.mode === "live") return openLive(p, r.id, token);
      if(r.mode === "embed"){
        $("plist").hidden = true; $("pcap").hidden = true;
        mountVideo($("pvid"), r.src, p.client + " playlist");
        return;
      }
      showList(r.videos);
      if(vids.length) play(0, false);
      else { mountVideo($("pvid"), "", "", "Videos coming soon."); $("pcap").hidden = true; }
    });
  };
  // the thumbnail strip under the player
  const showList = list => {
      vids = list;
      $("plist").innerHTML = vids.map((v, k) => `<button class="pthumb" style="--i:${k};${bg(v.thumb)}" data-v="${k}" aria-label="Play ${esc(nameOf(k))}" title="${esc(nameOf(k))}"><span>${v.thumb ? "" : k + 1}</span></button>`).join("");
      $("plist").classList.add("in");
      $("plist").hidden = vids.length < 2;
      fillTitles(list, k => {
        if(list !== vids) return;
        const b = $("plist").querySelector(`[data-v="${k}"]`);
        if(b){ b.title = nameOf(k); b.setAttribute("aria-label", "Play " + nameOf(k)); }
        if(k === curV){ caption(k); $("pvid").classList.toggle("v", !!vids[k].vertical); }
      });
  };
  /* No key: the popup's player loads the whole playlist (visible, so the browser doesn't pause it),
     tells us which videos are in it, and the strip of thumbnails underneath switches between them. */
  const openLive = (p, id, token) => {
    const box = $("pvid"), fallback = () => {
      if(token !== openToken || !dlg.open) return;
      killLive(); $("plist").hidden = true; $("pcap").hidden = true;
      mountVideo(box, `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(id)}&rel=0`, p.client + " playlist");
    };
    loadYT().then(YT => {
      if(token !== openToken || !dlg.open) return;
      box.className = "vid";
      box.innerHTML = `<div class="skel" aria-hidden="true"><i class="sk-play"></i><i class="sk-bar"></i><i class="sk-bar s"></i></div><div class="ythost"></div>`;
      let got = false, tries = 0, poll = null;
      const grab = () => {
        if(got || !live || token !== openToken) return got;
        let l = null; try { l = live.getPlaylist && live.getPlaylist(); } catch(e) {}
        if(!l || !l.length) return false;
        got = true; clearInterval(poll);
        const list = [...new Set(l)].map(v => ({ id: v, title: "", src: embedOf(v), thumb: `https://i.ytimg.com/vi/${v}/hqdefault.jpg`, vertical: false }));
        cached("yt-n-" + id, list.length);
        const badge = pgrid.querySelector(`.pcover[data-pl="${id}"] .pcount`);
        if(badge){ badge.textContent = `${list.length} video${list.length === 1 ? "" : "s"}`; badge.hidden = false; }
        showList(list); mark(0);
        return true;
      };
      live = new YT.Player(box.querySelector(".ythost"), {
        width: "100%", height: "100%",
        playerVars: { listType: "playlist", list: id, rel: 0, playsinline: 1, modestbranding: 1 },
        events: {
          onReady: () => {
            setTimeout(() => box.classList.add("ready"), 300);
            if(grab()) return;
            poll = setInterval(() => { if(grab()) return;
              if(++tries > 40){ clearInterval(poll); $("plist").hidden = true; $("pcap").hidden = true; } }, 250);
          },
          onStateChange: e => {
            if(e && e.data === 1) clearYtError();      // playing
            if(!grab()) return;
            let k = -1; try { k = live.getPlaylistIndex(); } catch(e) {}
            if(k >= 0 && k < vids.length && k !== curV) mark(k);
          },
          onError: e => {
            const code = e && e.data;
            if(!got && code !== 100 && code !== 101 && code !== 150) return fallback();
            let k = curV; try { const i = live.getPlaylistIndex(); if(i >= 0) k = i; } catch(err) {}
            if(got && k !== curV) mark(k);
            showYtError(code, k);
          }
        }
      });
    }).catch(fallback);
  };
  pgrid.addEventListener("click", e => { const c = e.target.closest(".pcard"); if(c) open(+c.dataset.i); });
  $("plist").addEventListener("click", e => { const b = e.target.closest("button"); if(b) play(+b.dataset.v, true); });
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
  dlg.addEventListener("close", () => { openToken++; killLive(); $("pvid").innerHTML = ""; setExpanded(false); });

  select(/^#(projects|clients)$/.test(location.hash) ? "projects" : "work", true);
  requestAnimationFrame(() => requestAnimationFrame(() => tabs.classList.add("ready")));
})();
