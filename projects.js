/* Projects tab (Work page): client cards, plus a popup with a video playlist and a case study panel.
   Reads projects-data.js. Uses helpers from site.js ($, esc, parseVideo). */
(function(){
  if(typeof CLIENT_PROJECTS === "undefined" || !CLIENT_PROJECTS.length) return;
  const P = CLIENT_PROJECTS;
  const grid = $("grid"), filters = $("filters"), count = $("count");
  const sub = document.querySelector(".page-h .sub");
  const subWork = sub ? sub.textContent : "";
  const subProjects = (typeof PROJECTS_INTRO !== "undefined" && PROJECTS_INTRO) || "";
  const thumbOf = v => { const x = parseVideo(v.video); return v.thumb || (x && x.thumb) || ""; };
  const bg = u => u ? `background-image:url('${esc(u)}')` : "";

  /* ---- tabs: Work | Projects ---- */
  const tabs = document.createElement("div");
  tabs.className = "tabs"; tabs.setAttribute("role", "tablist");
  tabs.innerHTML = `<button role="tab" data-t="work">Work</button><button role="tab" data-t="projects">Projects</button>`;
  filters.insertAdjacentElement("beforebegin", tabs);
  const pgrid = document.createElement("div");
  pgrid.className = "grid"; pgrid.id = "pgrid"; pgrid.hidden = true;
  grid.insertAdjacentElement("afterend", pgrid);
  const select = t => {
    const on = t === "projects";
    tabs.querySelectorAll("button").forEach(b => { const a = b.dataset.t === t; b.classList.toggle("on", a); b.setAttribute("aria-selected", String(a)); });
    filters.hidden = on; count.hidden = on; grid.hidden = on; pgrid.hidden = !on;
    if(sub && (!on || subProjects)) sub.textContent = on ? subProjects : subWork;
    try { history.replaceState(null, "", on ? "#projects" : location.pathname + location.search); } catch(e) {}
  };
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if(b) select(b.dataset.t); });

  /* ---- client cards ---- */
  const cover = p => {
    const n = p.videos.length;
    const badge = `<em class="pcount">${n} video${n === 1 ? "" : "s"}</em>`;
    if(p.cover || n < 2){
      const u = p.cover || (n ? thumbOf(p.videos[0]) : "");
      return `<div class="pcover" style="${bg(u)}">${u ? "" : `<b class="pph">${esc(p.client[0] || "")}</b>`}${badge}</div>`;
    }
    return `<div class="pcover collage c${Math.min(n, 4)}">` + p.videos.slice(0, 4).map((v, i) => { const u = thumbOf(v); return `<span style="${bg(u)}">${u ? "" : i + 1}</span>`; }).join("") + badge + `</div>`;
  };
  pgrid.innerHTML = P.map((p, i) => `<button class="pcard" data-i="${i}" aria-label="Open ${esc(p.client)}">${cover(p)}
    <h3>${esc(p.client)}</h3><p class="pline">${esc(p.tagline || "")}</p>
    <p class="tags">${(p.highlights || []).slice(0, 3).map(h => `<span>${esc(h)}</span>`).join("")}</p></button>`).join("");

  /* ---- popup: playlist on the left, case study opens on the right ---- */
  document.body.insertAdjacentHTML("beforeend",
   `<dialog id="pdlg" aria-labelledby="pt"><div class="pop">
      <div class="main"><div class="vid" id="pvid"></div><div class="plist" id="plist"></div>
        <div class="info"><button class="x" id="pclose">Close</button><p class="pnow" id="pnow"></p><h3 id="pt"></h3><p class="meta" id="pm"></p><p id="pd"></p>
          <div class="info-actions"><button class="btn" id="pmore-btn" aria-expanded="false" aria-controls="pmorein" hidden>Know more about this</button></div></div></div>
      <div class="more" id="pmore"><div class="more-in cs" id="pmorein"></div></div>
    </div></dialog>`);
  const dlg = $("pdlg"), btn = $("pmore-btn");
  let cur = 0;
  const setExpanded = on => {
    dlg.classList.toggle("expanded", on);
    btn.textContent = on ? "Show less" : "Know more about this";
    btn.setAttribute("aria-expanded", String(on));
  };
  const hasCase = p => { const c = p.caseStudy || {}; return !!(c.brief || (c.delivered || []).length || (c.challenges || []).length || (c.results || []).length || (c.quote && c.quote.text)); };
  const caseHTML = p => {
    const c = p.caseStudy || {};
    const facts = [["Client", p.client], ["Industry", p.industry], ["Year", p.year], ["Role", (p.roles || []).join(", ")]].filter(f => f[1]);
    const stat = ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;
    return `<p class="eyebrow">Case study</p>` +
      (c.brief ? `<p class="cs-lead">${esc(c.brief)}</p>` : "") +
      (facts.length ? `<dl class="facts">${facts.map(stat).join("")}</dl>` : "") +
      ((c.delivered || []).length ? `<h4>What I delivered</h4><ul class="deliv">${c.delivered.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : "") +
      ((c.challenges || []).length ? `<h4>Challenges &amp; approach</h4><ol class="chal">${c.challenges.map(([q, a], i) =>
        `<li><span class="n">${String(i + 1).padStart(2, "0")}</span><h5>${esc(q)}</h5><p class="how"><b>How I tackled it</b>${esc(a)}</p></li>`).join("")}</ol>` : "") +
      ((c.results || []).length ? `<h4>Results</h4><dl class="facts">${c.results.map(stat).join("")}</dl>` : "") +
      (c.quote && c.quote.text ? `<blockquote class="quote"><p>“${esc(c.quote.text)}”</p><cite>${esc(c.quote.by || "")}</cite></blockquote>` : "");
  };
  const play = vi => {
    const p = P[cur], v = p.videos[vi], x = parseVideo(v.video);
    $("pvid").className = "vid" + (v.format === "vertical" ? " v" : "");
    $("pvid").innerHTML = x ? `<iframe src="${esc(x.embed)}" title="${esc(v.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
      : `<p>Video coming soon. Add a YouTube or Vimeo link to this video in projects-data.js.</p>`;
    $("plist").querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === vi));
    $("pnow").textContent = `Now playing: ${v.title} (${vi + 1} of ${p.videos.length})`;
  };
  const open = i => {
    const p = P[i]; cur = i;
    $("plist").innerHTML = p.videos.map((v, k) => `<button class="pthumb" data-v="${k}" aria-label="Play ${esc(v.title)}" title="${esc(v.title)}" style="${bg(thumbOf(v))}"><span>${k + 1}</span></button>`).join("");
    $("plist").hidden = p.videos.length < 2;
    $("pt").textContent = p.client;
    $("pm").textContent = [(p.roles || []).join(" · "), p.industry, p.year].filter(Boolean).join("  |  ");
    $("pd").textContent = p.tagline || "";
    $("pmorein").innerHTML = hasCase(p) ? caseHTML(p) : "";
    btn.hidden = !hasCase(p);
    setExpanded(false);
    if(p.videos.length) play(0); else { $("pvid").innerHTML = ""; $("pnow").textContent = ""; }
    dlg.showModal(); dlg.scrollTo(0, 0);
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
  $("pclose").onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if(e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { $("pvid").innerHTML = ""; setExpanded(false); });

  select(location.hash === "#projects" ? "projects" : "work");
})();
