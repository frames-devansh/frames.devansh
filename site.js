const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function banner(msg){ document.body.insertAdjacentHTML("afterbegin", `<p style="background:#e5382b;color:#fff;padding:12px 20px;font:600 15px sans-serif">Site error: ${esc(msg)}. Check site-data.js for a missing comma, quote or bracket.</p>`); }
window.addEventListener("error", e => banner(e.message));
if(typeof SITE === "undefined"){ banner("site-data.js did not load"); throw new Error("SITE missing"); }

const page = document.body.dataset.page;
const ROLES = SITE.roles;
document.title = (page === "home" ? "" : document.body.dataset.title + " | ") + SITE.name + (page === "home" ? " | Video portfolio" : "");

// tab icon (same on every page)
document.head.insertAdjacentHTML("beforeend", '<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500&display=swap" rel="stylesheet">');
document.head.insertAdjacentHTML("beforeend", '<link rel="icon" type="image/png" href="favicon.png"><link rel="apple-touch-icon" href="favicon.png">');
if(!document.querySelector('script[src*="scrollbar.js"]')){ const sb = document.createElement("script"); sb.src = "scrollbar.js"; document.body.appendChild(sb); }
if(!document.querySelector('script[src*="fx.js"]')){ const fx = document.createElement("script"); fx.src = "fx.js"; document.body.appendChild(fx); }

// shared header + footer
const links = [["home","index.html","Home"],["work","work.html","Work"],["about","about.html","About"],["contact","contact.html","Contact"]];
$("nav").innerHTML = `<a class="brand" href="index.html">${esc(SITE.name)}</a><div>` +
  links.map(([k,h,l]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${l}</a>`).join("") + `</div>`;
$("foot").textContent = `© ${new Date().getFullYear()} ${SITE.name}. ${SITE.location}.`;

// popups: skeleton handoff for the video, and a soft close
// mountVideo shows a shimmering placeholder until the player has loaded, then wipes it away to reveal the video.
function mountVideo(box, src, title, emptyMsg){
  box.classList.remove("ready");
  if(!src){ box.innerHTML = `<p>${esc(emptyMsg || "No video yet.")}</p>`; box.classList.add("ready"); return; }
  box.innerHTML = `<div class="skel" aria-hidden="true"><i class="sk-play"></i><i class="sk-bar"></i><i class="sk-bar s"></i></div>` +
    `<iframe src="${esc(src)}" title="${esc(title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  const f = box.querySelector("iframe"), t0 = Date.now(); let done = false;
  const go = () => { if(done || !box.contains(f)) return; done = true; setTimeout(() => box.classList.add("ready"), Math.max(0, 450 - (Date.now() - t0))); };
  f.addEventListener("load", go); setTimeout(go, 4000);
}
// the round close button: sits just outside the popup's top-right corner (inside it on narrow screens)
function placeX(dlg){
  const x = dlg.querySelector(".xclose"); if(!x) return;
  const fit = () => { if(!dlg.open) return;
    const r = dlg.getBoundingClientRect(), s = x.offsetWidth || 40, out = innerWidth - r.right >= s + 22;
    x.style.left = (out ? r.right + 12 : r.right - s - 12) + "px";
    x.style.top = (out ? r.top : r.top + 12) + "px"; };
  if(window.ResizeObserver) new ResizeObserver(fit).observe(dlg);
  addEventListener("resize", fit);
  dlg.addEventListener("transitionend", fit);
  dlg.addEventListener("animationend", e => { if(e.target === dlg) fit(); });
  return fit;
}
function closePop(dlg){
  if(!dlg.open || dlg.classList.contains("closing")) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){ dlg.close(); return; }
  dlg.classList.add("closing");
  setTimeout(() => { dlg.classList.remove("closing"); dlg.close(); }, 200);
}

// video + cards
function parseVideo(url){
  if(!url) return null;
  let m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if(m) return {embed:`https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`, thumb:`https://img.youtube.com/vi/${m[1]}/hqdefault.jpg`};
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if(m) return {embed:`https://player.vimeo.com/video/${m[1]}?autoplay=1`, thumb:""};
  return null;
}
const sortRoles = p => [...p.roles].sort((a,b) => ROLES.indexOf(a) - ROLES.indexOf(b));
function cards(list){
  if(!list.length) return `<p class="lead">No video has all of the selected roles. Try removing a filter.</p>`;
  return list.map(p => {
    const i = SITE.projects.indexOf(p), v = parseVideo(p.video), img = p.thumb || (v && v.thumb);
    return `<button class="card" data-i="${i}" aria-label="Play ${esc(p.title)}"><div class="th"${img ? ` style="background-image:url('${esc(img)}')"` : ""}>${img ? "" : `<b>${esc(p.title[0])}</b>`}</div>
      <h3>${esc(p.title)}</h3><p class="tags">${sortRoles(p).map(r => `<span>${esc(r)}</span>`).join("")}${p.year ? `<em>${esc(p.year)}</em>` : ""}</p></button>`;
  }).join("");
}

// project pop-up: video, with a "Know more about this" button that grows the pop-up to show the case study
if(document.querySelector("[data-cards]")){
  // case studies live in case-studies.js (keyed by project title) or inside site-data.js
  const cs = document.createElement("script"); cs.src = "case-studies.js"; document.head.appendChild(cs);
  // optional client "Projects" tab (projects-data.js + projects.js)
  const loadJS = src => new Promise(r => { const t = document.createElement("script"); t.src = src; t.onload = () => r(true); t.onerror = () => r(false); document.head.appendChild(t); });
  loadJS("projects-data.js").then(ok => ok && loadJS("projects.js"));
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, "");
  const findCase = p => {
    if(typeof CASE_STUDIES === "undefined") return {};
    const n = norm(p.title); let near = null;
    for(const k of Object.keys(CASE_STUDIES)){
      const kn = norm(k);
      if(kn === n) return CASE_STUDIES[k];
      if(!near && n.length >= 4 && kn.length >= 4 && (kn.includes(n) || n.includes(kn))) near = CASE_STUDIES[k];
    }
    return near || {};
  };
  const caseOf = p => { const c = findCase(p);
    return { blurb: c.blurb ?? p.blurb ?? "", facts: c.facts ?? p.facts ?? [], story: c.story ?? p.story ?? [], challenges: c.challenges ?? p.challenges ?? [] }; };
  const hasCase = c => !!(c.facts.length || c.story.length || c.challenges.length);

  document.body.insertAdjacentHTML("beforeend",
   `<dialog id="dlg" aria-labelledby="dt"><button class="xclose" id="close" aria-label="Close"><i></i><i></i></button><div class="pop">
      <div class="main"><div class="vid" id="vid"></div>
        <div class="info"><h3 id="dt"></h3><p class="meta" id="dm"></p><p id="db"></p>
          <div class="info-actions"><button class="btn" id="more-btn" aria-expanded="false" aria-controls="morein" hidden>Know more about this</button></div></div></div>
      <div class="more" id="more"><div class="more-in cs" id="morein"></div></div>
    </div></dialog>`);
  const dlg = $("dlg"), btn = $("more-btn"); const fitX = placeX(dlg);
  const setExpanded = on => {
    dlg.classList.toggle("expanded", on);
    btn.textContent = on ? "Show less" : "Know more about this";
    btn.setAttribute("aria-expanded", String(on));
  };
  const shut = () => closePop(dlg);
  const meta = p => [sortRoles(p).join(" · "), p.client, p.year].filter(Boolean).join("  |  ");
  const caseHTML = (p, c) => {
    const facts = [["Role", sortRoles(p).join(", ")], ["Client", p.client], ["Year", p.year], ...c.facts].filter(f => f[1]);
    return `<p class="eyebrow">Case study</p>` +
      (c.blurb ? `<p class="cs-lead">${esc(c.blurb)}</p>` : "") +
      (facts.length ? `<dl class="facts">${facts.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "") +
      (c.challenges.length ? `<h4>Challenges &amp; approach</h4><ol class="chal">${c.challenges.map(([q,a], i) =>
        `<li><span class="n">${String(i+1).padStart(2,"0")}</span><h5>${esc(q)}</h5><p class="how"><b>How I tackled it</b>${esc(a)}</p></li>`).join("")}</ol>` : "") +
      c.story.map(([h,t]) => `<h4>${esc(h)}</h4><p class="how">${esc(t)}</p>`).join("");
  };
  const openVideo = i => {
    const p = SITE.projects[i], v = parseVideo(p.video), c = caseOf(p);
    mountVideo($("vid"), v && v.embed, p.title, "No video yet. Add a YouTube or Vimeo link to this project in site-data.js.");
    $("dt").textContent = p.title; $("dm").textContent = meta(p); $("db").textContent = c.blurb || "";
    $("morein").innerHTML = hasCase(c) ? caseHTML(p, c) : "";
    btn.hidden = !hasCase(c);
    setExpanded(false);
    dlg.showModal(); dlg.scrollTo(0, 0); fitX();
  };
  btn.onclick = () => {
    const on = !dlg.classList.contains("expanded");
    setExpanded(on);
    $("morein").scrollTop = 0;
    if(matchMedia("(max-width: 999px)").matches){   // stacked layout: bring the case study into view
      if(on) setTimeout(() => dlg.scrollTo({top: $("more").offsetTop - 64, behavior: "smooth"}), 300);
      else dlg.scrollTo({top: 0, behavior: "smooth"});
    }
  };
  $("close").onclick = shut;
  dlg.addEventListener("click", e => { if(e.target === dlg) shut(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); shut(); });
  dlg.addEventListener("close", () => { $("vid").innerHTML = ""; setExpanded(false); });
  document.addEventListener("click", e => { const c = e.target.closest(".card"); if(c) openVideo(c.dataset.i); });
}

// ---- per page ----
if(page === "home"){
  $("h1").textContent = SITE.name; $("tag").textContent = SITE.tagline;
  const f = SITE.projects.filter(p => p.featured);
  $("grid").innerHTML = cards(f.length ? f : SITE.projects.slice(0,3));
  $("idx").innerHTML = ROLES.map(r => `<a href="work.html?filter=${encodeURIComponent(r)}">${esc(r)}</a>`).join("");
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const t0 = performance.now(), pad = n => String(n).padStart(2,"0");
    (function tick(){
      const fr = Math.floor((performance.now()-t0)/1000*24);
      $("tc").textContent = [Math.floor(fr/86400)%100, Math.floor(fr/1440)%60, Math.floor(fr/24)%60, fr%24].map(pad).join(":");
      requestAnimationFrame(tick);
    })();
  }
}
if(page === "work"){
  const sel = new Set((new URLSearchParams(location.search).get("filter") || "").split(",").filter(r => ROLES.includes(r)));
  $("filters").innerHTML = `<button data-r="">All</button>` + ROLES.map(r => `<button data-r="${esc(r)}">${esc(r)}</button>`).join("");
  const draw = () => {
    $("filters").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.r ? sel.has(b.dataset.r) : sel.size === 0));
    const list = SITE.projects.filter(p => [...sel].every(r => p.roles.includes(r)));
    $("count").textContent = sel.size ? `Showing ${list.length} of ${SITE.projects.length}: ${[...sel].join(" + ")}` : `Showing all ${SITE.projects.length}`;
    $("grid").innerHTML = cards(list);
  };
  $("filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if(!b) return;
    const r = b.dataset.r;
    if(!r) sel.clear(); else if(sel.has(r)) sel.delete(r); else sel.add(r);
    draw();
  });
  draw();
}
if(page === "about"){
  $("bio").innerHTML = (SITE.photo ? `<img src="${esc(SITE.photo)}" alt="${esc(SITE.name)}">` : "") + SITE.about.map(p => `<p>${esc(p)}</p>`).join("");
  $("skills").innerHTML = SITE.skills.map(([a,b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
}
if(page === "contact"){
  $("mail").textContent = SITE.email; $("mail").href = "mailto:" + SITE.email;
  $("soc").innerHTML = SITE.socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
  $("form").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("fn").value, m = $("fm").value;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry from " + n)}&body=${encodeURIComponent(m)}`;
  });
}
