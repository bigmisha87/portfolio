/* KMAG YOYO post. No libraries.
   1. No video starts by itself (it makes reading hard). On a computer a clip plays while the mouse
      is over it and stops when it leaves; the play button (or a tap) works everywhere.
   2. The galleries open in a viewer: a picture, or a Seedance shot that plays large.
      Move with the arrows (keyboard or buttons), Escape or a click outside closes. */
(function () {
  var hover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  // single clips with their own play button
  Array.prototype.forEach.call(document.querySelectorAll("video.hoverplay"), function (v) {
    v.muted = true;
    if (!hover) return;
    v.addEventListener("mouseenter", function () { play(v); });
    v.addEventListener("mouseleave", function () { v.pause(); });
  });

  // shot tiles: play in place under the mouse, back to the first frame when it leaves
  if (hover) Array.prototype.forEach.call(document.querySelectorAll("button[data-video] video"), function (v) {
    var b = v.parentNode;
    b.addEventListener("mouseenter", function () { play(v); });
    b.addEventListener("mouseleave", function () { v.pause(); v.currentTime = 0; });
  });

  var dlg = document.querySelector(".lb");
  if (!dlg || !dlg.showModal) return;
  var img = dlg.querySelector("img"), vid = dlg.querySelector("video"), cap = dlg.querySelector("p");
  var list = [], at = 0;
  function show(i) {
    at = (i + list.length) % list.length;
    var b = list[at], label = b.getAttribute("aria-label");
    if (b.hasAttribute("data-video")) {
      img.hidden = true; img.removeAttribute("src");
      vid.hidden = false; vid.src = b.getAttribute("data-video"); play(vid);
    } else {
      vid.pause(); vid.removeAttribute("src"); vid.hidden = true;
      img.hidden = false; img.src = b.getAttribute("data-full");
      img.width = +b.getAttribute("data-w"); img.height = +b.getAttribute("data-h"); img.alt = label;
    }
    cap.textContent = label + "  ·  " + (at + 1) + " / " + list.length;
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-gallery]"), function (g) {
    var btns = Array.prototype.slice.call(g.querySelectorAll("button[data-full], button[data-video]"));
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        var t = b.querySelector("video"); if (t) t.pause();
        list = btns; show(i); dlg.showModal();
      });
    });
  });
  dlg.querySelector(".lb__close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".lb__prev").addEventListener("click", function () { show(at - 1); });
  dlg.querySelector(".lb__next").addEventListener("click", function () { show(at + 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    // right-to-left page: the left arrow moves forward, the right arrow goes back
    if (e.key === "ArrowLeft") { show(at + 1); e.preventDefault(); }
    if (e.key === "ArrowRight") { show(at - 1); e.preventDefault(); }
  });
  dlg.addEventListener("close", function () {
    vid.pause(); vid.removeAttribute("src"); img.removeAttribute("src");
    if (list[at]) list[at].focus();
  });
})();
