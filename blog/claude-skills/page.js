/* Draws the skills library from skills.js. Runs right away (not deferred), so links from other posts
   such as blog/claude-skills/#mishas-motion find their skill already on the page. */
(function () {
  var D = window.SKILLS, I = window.SKILL_ICONS, ART = window.SKILL_ART, $ = function (id) { return document.getElementById(id); };
  if (!D) return;
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  // Latin runs inside a Hebrew title stay in one piece
  var bdi = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/(?<!&)\b[A-Za-z][A-Za-z0-9.]*(?: [A-Za-z0-9.]+)*/g, "<bdi>$&</bdi>"); };
  var of = function (c) { return D.skills.filter(function (s) { return s.cat === c.id; }); };
  var HE = ["אפס", "אחד", "שניים", "שלושה", "ארבעה", "חמישה", "שישה", "שבעה", "שמונה", "תשעה", "עשרה"];

  // an icon in the text colour, and a logo: a drawing in the text colour or a picture in its own colours
  var ico = function (n) { return I.ui[n] ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + I.ui[n] + "</svg>" : ""; };
  var logo = function (n) {
    var l = I.logos[n]; if (!l) return "";
    return l.svg ? '<svg class="logo" viewBox="0 0 24 24" aria-hidden="true">' + l.svg + "</svg>" : '<img class="logo" src="' + l.src + '" alt="" width="24" height="24">';
  };
  [].forEach.call(document.querySelectorAll("[data-ico]"), function (el) { el.innerHTML = ico(el.getAttribute("data-ico")); });
  [].forEach.call(document.querySelectorAll("[data-logo]"), function (el) { el.innerHTML = logo(el.getAttribute("data-logo")); });

  var mine = D.skills.filter(function (s) { return s.mine; }).length;
  $("count-mine").textContent = HE[mine] || mine;
  $("count-other").textContent = D.skills.length - mine;
  $("updated").textContent = D.updated;

  $("drawer").innerHTML = D.cats.map(function (c, i) {
    return '<div class="row' + (c.id === "mine" ? " row--mine" : "") + '" style="--i:' + i + '"><h2 class="row__name"><a href="#' + c.id + '">' + ico(c.icon) + bdi(c.name) + '</a></h2><ul>' +
      of(c).map(function (s) { return '<li><a class="tab" dir="ltr" href="#' + s.id + '">' + esc(s.name) + "</a></li>"; }).join("") + "</ul></div>";
  }).join("");

  // the shelf: every skill is one small folder, a row for each subject
  $("shelf").innerHTML = D.cats.map(function (c) {
    var list = of(c);
    return '<li><a class="shelf__name" href="#' + c.id + '">' + ico(c.icon) + bdi(c.name) + '</a><span class="shelf__row">' +
      list.map(function (s) { return '<a class="fold' + (s.mine ? " fold--mine" : "") + '" href="#' + s.id + '" title="' + esc(s.name) + '" aria-label="' + esc(s.name) + '"></a>'; }).join("") +
      '</span><b class="num">' + list.length + "</b></li>";
  }).join("");

  // the tools, the ones that most skills use first. Each logo leads to the first skill that uses it
  var used = {};
  D.skills.forEach(function (s) { (s.tools || []).forEach(function (t) { (used[t] = used[t] || []).push(s.id); }); });
  $("wall").innerHTML = Object.keys(used).sort(function (a, b) { return used[b].length - used[a].length; }).map(function (t) {
    return '<li><a href="#' + used[t][0] + '">' + logo(t) + "<bdi>" + esc(I.logos[t].name) + "</bdi></a></li>";
  }).join("");

  function flow(s) {
    if (!s.flow) return "";
    return '<ol class="flow">' + s.flow.map(function (x) { return "<li>" + ico(x[0]) + "<span>" + bdi(x[1]) + "</span></li>"; }).join("") + "</ol>";
  }
  function tools(s) {
    if (!s.tools) return "";
    return '<ul class="tools" aria-label="עובד עם">' + s.tools.map(function (t) { return "<li>" + logo(t) + "<bdi>" + esc(I.logos[t].name) + "</bdi></li>"; }).join("") + "</ul>";
  }
  function art(s) {
    if (!s.art || !ART[s.art]) return "";
    var a = ART[s.art]();
    return '<figure class="art">' + a[0] + (a[1] ? "<figcaption>" + a[1] + "</figcaption>" : "") + "</figure>";
  }
  function facts(s) {
    var f = [];
    if (s.mine) {
      if (s.version) f.push(s.version);
      f.push('עודכן <span class="num">' + s.updated + "</span>");
    } else if (s.by) {
      f.push("מאת <bdi>" + esc(s.by) + "</bdi>");
      f.push("רישיון: " + bdi(s.license));
    }
    if (!f.length) return "";
    return '<ul class="facts">' + f.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }
  function action(s) {
    var files = s.files || (s.file ? [s] : []);
    if (files.length) return files.map(function (f) {
      return '<a class="btn" href="files/' + f.file + '" download data-track="skill:' + f.file.replace(".skill", "") + '">' + ico("download") + (f.label ? "<bdi>" + esc(f.label) + "</bdi>" : "הורדה") + ' <span class="btn__size" dir="ltr">' + f.size + "</span></a>";
    }).join("") + '<a class="quiet" href="#install">איך מתקינים</a>';
    if (s.link) return '<a class="btn btn--line" href="' + esc(s.link) + '" target="_blank" rel="noopener">' + (/github\.com/.test(s.link) ? logo("github") : ico("globe")) + bdi(s.linkLabel || "למקור") + "</a>";
    return "";
  }
  function entry(s) {
    var act = action(s);
    var more = (s.more || []).map(function (m) { return '<p class="more"><a href="' + m[1] + '">' + bdi(m[0]) + "</a></p>"; }).join("");
    return '<article class="skill' + (s.mine ? " skill--mine" : "") + '" id="' + s.id + '">' +
      '<p class="skill__tab" dir="ltr">' + esc(s.name) + "</p>" +
      '<div class="skill__body"><div class="skill__side"><h3>' + bdi(s.title) + "</h3>" + tools(s) + facts(s) + (act ? '<div class="skill__act">' + act + "</div>" : "") + art(s) + "</div>" +
      '<div class="skill__text">' + flow(s) + '<p>' + s.what + '</p><h4>למה הוא טוב</h4><p>' + s.good + "</p>" + more + "</div></div></article>";
  }
  $("library").innerHTML = D.cats.map(function (c) {
    return '<section class="block" id="' + c.id + '"><div class="block__head"><h2>' + ico(c.icon) + bdi(c.name) + "</h2><p>" + c.note + "</p></div>" + of(c).map(entry).join("") + "</section>";
  }).join("");

  $("log").innerHTML = D.log.map(function (l) { return '<div><dt class="num">' + l[0] + "</dt><dd>" + l[1] + "</dd></div>"; }).join("");

  /* ---------- the side navigation ---------- */
  var side = $("side");
  side.innerHTML = '<button class="side__btn" type="button" aria-expanded="false" aria-controls="side-list"><span class="side__label">כל הסקילים</span><span class="side__now" id="side-now"></span></button>' +
    '<div class="side__list" id="side-list"><div class="grp"><a class="grp__name" href="#how">' + ico("puzzle") + 'איך סקיל עובד</a></div>' + D.cats.map(function (c) {
      return '<div class="grp"><a class="grp__name" href="#' + c.id + '">' + ico(c.icon) + bdi(c.name) + "</a><ul>" +
        of(c).map(function (s) { return '<li><a href="#' + s.id + '"><bdi dir="ltr">' + esc(s.name) + "</bdi></a></li>"; }).join("") + "</ul></div>";
    }).join("") +
    '<div class="grp grp--end"><a class="grp__name" href="#install">' + ico("download") + 'איך מתקינים</a><a class="grp__name" href="#news">' + ico("scroll-text") + 'מה חדש</a></div></div>';

  var btn = side.querySelector(".side__btn"), list = $("side-list"), now = $("side-now");
  var links = [].slice.call(list.querySelectorAll("a"));
  var spots = links.map(function (a) { return { a: a, grp: a.parentNode.closest(".grp"), el: $(a.getAttribute("href").slice(1)) }; });
  var current, queued = false;

  // what is being read: the last subject or skill whose top has reached the top of the screen
  function mark() {
    queued = false;
    var line = 120, found = null;
    spots.forEach(function (p) { if (p.el.getBoundingClientRect().top <= line) found = p; });
    // at the very end the last sections cannot reach the top, so trust the link that was pressed
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
      found = spots.filter(function (p) { return "#" + p.el.id === location.hash && p.el.getBoundingClientRect().top >= 0; })[0] || spots[spots.length - 1];
    }
    if (found === current) return;
    current = found;
    spots.forEach(function (p) {
      if (p === found) p.a.setAttribute("aria-current", "location"); else p.a.removeAttribute("aria-current");
      p.grp.classList.toggle("is-open", p.grp === (found || spots[0]).grp);
    });
    now.innerHTML = found ? found.a.innerHTML : "";
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(mark); } }
  // on a low screen the whole list does not fit, so only the subject being read stays open
  function fit() {
    side.classList.remove("is-tight");
    if (getComputedStyle(btn).display === "none" && list.scrollHeight > list.clientHeight + 1) side.classList.add("is-tight");
    queue();
  }
  function open(on) { btn.setAttribute("aria-expanded", on); side.classList.toggle("is-shown", on); }

  btn.addEventListener("click", function () {
    var on = btn.getAttribute("aria-expanded") !== "true";
    open(on);
    if (on && current) list.scrollTop = current.a.offsetTop - list.clientHeight / 2;
  });
  list.addEventListener("click", function (e) { if (e.target.closest("a")) open(false); });
  document.addEventListener("click", function (e) { if (!side.contains(e.target)) open(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && side.classList.contains("is-shown")) { open(false); btn.focus(); } });
  addEventListener("scroll", queue, { passive: true });
  addEventListener("hashchange", queue);
  addEventListener("resize", fit);
  mark(); fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  // the skill was drawn after the browser looked for the address, so go there now, and again once fonts settle
  function go() { var t = location.hash && $(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
  if (location.hash) { go(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); }
})();
