/* the scene at the top: a timeline to drag, and switches for the edits */
(function () {
  var $ = function (i) { return document.getElementById(i); }, stage = $("stage"), t = $("t"), cmp = $("cmp"), ops = $("ops");
  var svgs = stage.querySelectorAll("svg"), on = function (b) { return b.getAttribute("aria-pressed") === "true"; };
  function paint() {
    var v = +t.value, split = on(cmp);
    stage.classList.toggle("gap", v < 28 || v > 72); stage.classList.toggle("split", split);
    ops.querySelectorAll("[data-o]").forEach(function (b) { svgs[1].classList.toggle(b.dataset.o, on(b)); });
    svgs.forEach(function (s) {
      var q = function (c) { return s.querySelector(c); }, a = Math.sin(v * 0.9) * 22;
      q(".who").setAttribute("transform", "translate(" + (130 + v * 6.9) + " 0)"); q(".who").style.opacity = v < 6 ? v / 6 : 1;
      q(".l1").setAttribute("transform", "rotate(" + a + " 0 372)"); q(".l2").setAttribute("transform", "rotate(" + -a + " 0 372)");
      q(".bus").setAttribute("transform", "translate(" + (v > 72 ? 960 - (v - 72) * 11 : 980) + " 0)");
    });
    $("ta").style.display = split ? "" : "none";
    $("tb").textContent = v < 28 ? "הומצא: מה קרה לפני" : v > 72 ? "הומצא: מה קרה אחרי" : "אחרי עריכה";
  }
  t.addEventListener("input", paint);
  ops.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { b.setAttribute("aria-pressed", String(!on(b))); paint(); } });
  paint();
})();

/* copy buttons */
document.querySelectorAll(".pr").forEach(function (p) {
  var b = p.querySelector("button"), pre = p.querySelector("pre"), was = b.textContent;
  function say(s) { b.textContent = s; setTimeout(function () { b.textContent = was; }, 2000); }
  function pick() { var r = document.createRange(), s = getSelection(), ok = false; r.selectNodeContents(pre); s.removeAllRanges(); s.addRange(r); try { ok = document.execCommand("copy"); } catch (e) {} say(ok ? "הועתק" : "הטקסט מסומן, אפשר להעתיק"); }
  b.addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(function () { say("הועתק"); }, pick); else pick(); });
});

// the side menu: marks where the reader is, and opens as a drawer on narrow screens
(function () {
  var toc = document.getElementById("toc"), list = toc.querySelector(".toc__list"), layout = document.querySelector(".layout"), root = document.documentElement;
  var btn = document.querySelector(".tocbtn"), shade = document.querySelector(".toc-shade"), x = toc.querySelector(".toc__x");
  function read(sel) { return [].map.call(toc.querySelectorAll(sel), function (a) { return { a: a, el: document.getElementById(a.hash.slice(1)) }; }); }
  var chapters = read(".toc__list > li > a"), parts = read(".toc__list ol a"), picked = null, last = null;
  // the lowest heading that already passed the upper part of the screen; of two side by side, the first
  function current(items) {
    var best = null, top = -Infinity;
    items.forEach(function (i) { var y = i.el.getBoundingClientRect().top; if (y <= innerHeight * 0.35 && y > top + 2) { best = i; top = y; } });
    return best;
  }
  function update() {
    var ch = current(chapters), end = scrollY + innerHeight >= root.scrollHeight - 4;
    if (end) ch = chapters[chapters.length - 1];
    var part = ch && current(parts.filter(function (p) { return ch.el.contains(p.el); }));
    if (picked && Math.abs(scrollY - picked.y) < 40) { if (picked.part) { part = picked.item; ch = chapters.filter(function (c) { return c.el.contains(part.el); })[0]; } else { ch = picked.item; part = null; } }
    else picked = null;
    chapters.forEach(function (c) { var on = c === ch; c.a.parentNode.classList.toggle("is-open", on); if (on) c.a.setAttribute("aria-current", "true"); else c.a.removeAttribute("aria-current"); });
    parts.forEach(function (p) { if (p === part) p.a.setAttribute("aria-current", "true"); else p.a.removeAttribute("aria-current"); });
    var now = part || ch;
    if (now && now !== last) { var r = now.a.getBoundingClientRect(), l = list.getBoundingClientRect(); if (r.top < l.top || r.bottom > l.bottom) list.scrollTop += r.top - l.top - l.height / 3; }
    last = now;
    var b = layout.getBoundingClientRect();
    toc.querySelector(".toc__track i").style.transform = "scaleY(" + Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - innerHeight))).toFixed(4) + ")";
    btn.hidden = b.top > innerHeight * 0.6;
  }
  function open(on) {
    toc.classList.toggle("is-open", on); shade.hidden = !on; root.classList.toggle("toc-open", on);
    btn.setAttribute("aria-expanded", on ? "true" : "false");
    if (on) x.focus(); else if (toc.contains(document.activeElement)) btn.focus({ preventScroll: true });
  }
  btn.addEventListener("click", function () { open(true); });
  x.addEventListener("click", function () { open(false); });
  shade.addEventListener("click", function () { open(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && toc.classList.contains("is-open")) open(false); });
  chapters.concat(parts).forEach(function (i) { i.a.addEventListener("click", function () {
    if (toc.classList.contains("is-open")) open(false);
    setTimeout(function () { picked = { item: i, part: parts.indexOf(i) > -1, y: scrollY }; update(); }, 60);
  }); });
  var waiting = false;
  function soon() { if (!waiting) { waiting = true; requestAnimationFrame(function () { waiting = false; update(); }); } }
  addEventListener("scroll", soon, { passive: true }); addEventListener("resize", soon); addEventListener("load", update);
  update();
})();
