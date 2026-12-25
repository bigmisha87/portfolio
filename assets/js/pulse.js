/* Counts visits for Misha's private statistics. No cookies, nothing personal is stored.
   The dashboard and the server part live outside the site, in the folder NEW PORTFOLIO/analytics.
   To leave a device out of the count, open the site once with ?nostat=1 (and ?nostat=0 to count it again). */
(function () {
  var TO = "https://misha-pulse.bigdeal1.workers.dev/e"; // the collector's address. Empty = counts nothing
  var here = location.hostname, q = new URLSearchParams(location.search);
  try {
    if (q.get("nostat") === "1") { localStorage.setItem("nostat", "1"); alert("המכשיר הזה לא נספר יותר בסטטיסטיקה של האתר."); }
    if (q.get("nostat") === "0") { localStorage.removeItem("nostat"); alert("המכשיר הזה נספר שוב בסטטיסטיקה של האתר."); }
    if (localStorage.getItem("nostat")) return;
  } catch (e) {}
  if (here === "localhost") { try { TO = localStorage.getItem("pulse-test") || ""; } catch (e) { TO = ""; } } // local tests only
  else if (!/(^|\.)misha\.co\.il$/.test(here)) return;
  if (!TO || navigator.webdriver || window.top !== window.self) return;

  var id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
  var path = location.pathname + location.search;
  function send(o) {
    o.id = id; o.p = path;
    try { fetch(TO, { method: "POST", body: JSON.stringify(o), keepalive: true, credentials: "omit" }).catch(function () {}); } catch (e) {}
  }

  // post.html passes some posts on to their own page. The page that only passes on is left before it counts (0.8 s),
  // and the outside address the visitor came from is remembered for the page they land on
  var from = document.referrer, inside = /^https?:\/\/((www\.)?misha\.co\.il|localhost(:\d+)?)\//.test(from);
  try {
    if (!inside) sessionStorage.setItem("pulse-from", from || "direct");
    else if (sessionStorage.getItem("pulse-from") && !sessionStorage.getItem("pulse-in")) { from = sessionStorage.getItem("pulse-from"); if (from === "direct") from = ""; }
  } catch (e) {}

  var sent = false, shown = 0, since = 0;
  function view() {
    if (sent) return; sent = true;
    try { sessionStorage.setItem("pulse-in", "1"); } catch (e) {}
    send({ t: "view", title: document.title.replace(/\s*\|\s*מישה קרץ'\s*$/, ""), r: from, u: q.get("utm_source") || "", w: screen.width });
  }
  // a page opened in a background tab counts once it is looked at; time counts only while it is on screen
  function state() {
    if (document.visibilityState === "visible") { if (!since) since = Date.now(); setTimeout(function () { if (document.visibilityState === "visible") view(); }, 800); }
    else if (since) { shown += Date.now() - since; since = 0; if (sent) send({ t: "time", s: shown / 1000 }); }
  }
  document.addEventListener("visibilitychange", state);
  addEventListener("pagehide", function () { if (since) { shown += Date.now() - since; since = 0; if (sent) send({ t: "time", s: shown / 1000 }); } });
  addEventListener("pageshow", function (e) { if (e.persisted) state(); });
  if (document.readyState === "complete") state(); else addEventListener("load", state);

  // the contact form says so itself when a message was really sent (site.js)
  addEventListener("pulse", function (e) { send(Object.assign({}, e.detail)); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (/^(mailto|tel|whatsapp):$/.test(u.protocol) || /^(wa\.me|api\.whatsapp\.com)$/.test(u.hostname)) return send({ t: "contact", x: u.protocol === "mailto:" ? "דוא\"ל" : u.protocol === "tel:" ? "טלפון" : "וואטסאפ" });
    if (a.hasAttribute("download") || /\.(zip|pdf|skill|zxp|jsx|dmg|exe|msi|mp4|txt)$/i.test(u.pathname)) return send({ t: "file", x: decodeURIComponent(u.pathname.split("/").pop()) });
    if (/^https?:$/.test(u.protocol) && u.hostname !== here) send({ t: "link", x: u.hostname.replace(/^www\./, "") + (u.pathname.length > 1 ? u.pathname.slice(0, 80) : "") });
  }, true);
})();
