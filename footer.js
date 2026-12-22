/* frames.devansh: site footer (used on every page).
   To change a detail, edit the values in FOOTER below. Instagram and LinkedIn links are taken from
   site-data.js when they are there, so you only have to update them in one place. */
(function () {
  var S = (typeof SITE !== "undefined" && SITE) || {};
  var social = function (label, fallback) {
    var s = (S.socials || []).filter(function (x) { return (x.label || "").toLowerCase() === label; })[0];
    return (s && s.url) || fallback;
  };
  var FOOTER = {
    name: "frames.devansh",
    role: "Video editor \u00B7 Filmmaker",
    phone: "+91 93289 77377",           // shown on the page
    phoneLink: "+919328977377",         // used when someone taps it
    email: S.email || "devanshprof09@gmail.com",
    location: S.location || "Mumbai, India",
    instagram: social("instagram", "https://www.instagram.com/frames.devansh/"),
    linkedin: social("linkedin", "https://www.linkedin.com/in/devansh-ranadive-1b8662254"),
    whatsapp: social("whatsapp", "https://wa.me/919328977377"),
    pages: [["Home", "index.html"], ["Work", "work.html"], ["About", "about.html"], ["Contact", "contact.html"]]
  };

  var css = "" +
    "#foot,#root footer:not(.fdf){display:none!important}" +
    ".fdf{position:relative;z-index:20;background:#0c0d11;color:#e9ecf2;border-top:1px solid rgba(255,255,255,.08);font:400 15px/1.5 Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased}" +
    ".fdf *{box-sizing:border-box}" +
    ".fdf.fdf-clear{background:transparent;border-top-color:rgba(255,255,255,.1)}" +
    ".fdf a{color:inherit;text-decoration:none}" +
    ".fdf-in{max-width:1240px;margin:0 auto;padding:64px clamp(20px,5vw,48px) 28px}" +
    ".fdf-top{display:flex;align-items:center;justify-content:space-between;gap:32px;flex-wrap:wrap}" +
    ".fdf-brand{display:flex;align-items:center;gap:16px}" +
    ".fdf-mark{width:56px;height:56px;flex:none;display:block}" +
    ".fdf-name{display:flex;flex-direction:column;gap:4px;font:700 clamp(24px,3vw,32px)/1 Syne,system-ui,sans-serif;letter-spacing:-.01em}" +
    ".fdf-name small{font:500 12px/1.2 Manrope,system-ui,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#8d94a3}" +
    ".fdf-social{display:flex;gap:14px;list-style:none;margin:0;padding:0}" +
    ".fdf-ic{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.2);color:#e9ecf2;transition:background .25s,border-color .25s,color .25s,box-shadow .25s,transform .25s}" +
    ".fdf-ic svg{width:22px;height:22px}" +
    ".fdf-ic:hover,.fdf-ic:focus-visible{background:oklch(0.62 0.17 260);border-color:oklch(0.62 0.17 260);color:#fff;box-shadow:0 0 28px -4px oklch(0.62 0.17 260);transform:translateY(-2px);outline:none}" +
    ".fdf-rule{height:1px;background:rgba(255,255,255,.08);margin:44px 0}" +
    ".fdf-info{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}" +
    ".fdf-info>div{display:flex;flex-direction:column;gap:8px}" +
    ".fdf-info>div:nth-child(2){align-items:center;text-align:center}" +
    ".fdf-info>div:nth-child(3){align-items:flex-end;text-align:right}" +
    ".fdf-k{margin:0;font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#8d94a3}" +
    ".fdf-v{margin:0;font-size:clamp(16px,1.6vw,19px);font-weight:500;overflow-wrap:anywhere}" +
    "a.fdf-v{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .3s,color .25s}" +
    "a.fdf-v:hover,a.fdf-v:focus-visible{background-size:100% 1px;color:#fff;outline:none}" +
    ".fdf-bottom{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-top:56px;padding-top:22px;border-top:1px solid rgba(255,255,255,.08)}" +
    ".fdf-nav{display:flex;gap:28px;flex-wrap:wrap}" +
    ".fdf-nav a{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#c9ced8;transition:color .2s}" +
    ".fdf-nav a:hover,.fdf-nav a:focus-visible{color:#fff;outline:none}" +
    ".fdf-copy{margin:0;font-size:13px;color:#8d94a3}" +
    "@media (max-width:760px){" +
      ".fdf-in{padding-top:52px}" +
      ".fdf-top{flex-direction:column;justify-content:center;text-align:center;gap:28px}" +
      ".fdf-brand{flex-direction:column;gap:14px}.fdf-name{align-items:center}" +
      ".fdf-rule{margin:36px 0}" +
      ".fdf-info{grid-template-columns:minmax(0,1fr);gap:26px}" +
      ".fdf-info>div,.fdf-info>div:nth-child(2),.fdf-info>div:nth-child(3){align-items:center;text-align:center}" +
      ".fdf-bottom{flex-direction:column;justify-content:center;text-align:center;margin-top:44px}" +
      ".fdf-nav{justify-content:center;gap:22px}" +
    "}";

  var ICON = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7z"/><path fill="currentColor" stroke="none" d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.4 2.4.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .5-.2 1.3-.9 1.7-.6.4-1.5.5-2.6.1-1.9-.7-3.5-2.2-4.5-4-.5-1-.7-2-.5-2.8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="8" cy="8.1" r="1.15" fill="currentColor" stroke="none"/><path d="M8 11v6M11.6 17v-6M11.6 13.6c0-1.7 1.1-2.7 2.5-2.7s2.4.9 2.4 2.8V17"/></svg>'
  };
  // the "f." logo, drawn as a vector so it stays sharp at any size
  var MARK = '<svg class="fdf-mark" viewBox="0 0 64 64" aria-hidden="true"><rect x="1.5" y="1.5" width="61" height="61" rx="14" fill="#0b0b0d" stroke="#a9c1ff" stroke-width="1.6"/>' +
    '<path fill="#eeeff2" d="M13.5 48.5V22.4c0-5.6 3.4-8.9 9-8.9H29v6.6h-5.3c-1.5 0-2.2.8-2.2 2.3v26.1z"/><rect x="10" y="23.8" width="19" height="5.6" fill="#eeeff2"/>' +
    '<circle cx="41.6" cy="46.2" r="4.4" fill="#4f84ff"/></svg>';

  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var ext = ' target="_blank" rel="noopener"';
  var html = '<div class="fdf-in">' +
    '<div class="fdf-top">' +
      '<a class="fdf-brand" href="index.html" aria-label="' + esc(FOOTER.name) + ', home">' + MARK + '<span class="fdf-name">' + esc(FOOTER.name) + '<small>' + esc(FOOTER.role) + '</small></span></a>' +
      '<ul class="fdf-social">' +
        '<li><a class="fdf-ic" href="' + esc(FOOTER.instagram) + '"' + ext + ' aria-label="Instagram">' + ICON.instagram + '</a></li>' +
        '<li><a class="fdf-ic" href="mailto:' + esc(FOOTER.email) + '" aria-label="Email ' + esc(FOOTER.email) + '">' + ICON.mail + '</a></li>' +
        '<li><a class="fdf-ic" href="' + esc(FOOTER.whatsapp) + '"' + ext + ' aria-label="WhatsApp">' + ICON.whatsapp + '</a></li>' +
        '<li><a class="fdf-ic" href="' + esc(FOOTER.linkedin) + '"' + ext + ' aria-label="LinkedIn">' + ICON.linkedin + '</a></li>' +
      '</ul>' +
    '</div>' +
    '<div class="fdf-rule"></div>' +
    '<div class="fdf-info">' +
      '<div><p class="fdf-k">Call</p><a class="fdf-v" href="tel:' + esc(FOOTER.phoneLink) + '">' + esc(FOOTER.phone) + '</a></div>' +
      '<div><p class="fdf-k">Email</p><a class="fdf-v" href="mailto:' + esc(FOOTER.email) + '">' + esc(FOOTER.email) + '</a></div>' +
      '<div><p class="fdf-k">Based in</p><p class="fdf-v">' + esc(FOOTER.location) + '</p></div>' +
    '</div>' +
    '<div class="fdf-bottom">' +
      '<nav class="fdf-nav" aria-label="Footer">' + FOOTER.pages.map(function (p) { return '<a href="' + esc(p[1]) + '">' + esc(p[0]) + '</a>'; }).join("") + '</nav>' +
      '<p class="fdf-copy">\u00A9 ' + new Date().getFullYear() + ' ' + esc(FOOTER.name) + '. All rights reserved.</p>' +
    '</div>' +
  '</div>';

  var add = function () {
    if (document.querySelector("footer.fdf")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var f = document.createElement("footer"); f.className = "fdf"; f.innerHTML = html;
    if (document.getElementById("root")) f.classList.add("fdf-clear");   // home page: let the 3D scene show through
    document.body.appendChild(f);
  };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
