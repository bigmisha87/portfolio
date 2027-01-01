/*
  Viper site: motion and staging.
  - horsepower gauge in the header that climbs chapter by chapter
  - per chapter: racing-stripe seam, rolling year, masked title reveal, a pinned "giant number" moment,
    footage that clears when no text is on screen, photo reveals
  - arrow keys jump between slides
  Uses GSAP + ScrollTrigger when available; without them (or with reduced motion) the page is static and complete.
*/
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 861px)').matches;
  const G = window.gsap, ST = window.ScrollTrigger;
  const motion = !!(G && ST) && !reduce;
  if (!motion) root.classList.add('no-motion');

  /* ---------------- horsepower gauge ---------------- */
  const MAXHP = 700, A0 = -120, A1 = 120;
  const ang = hp => A0 + Math.max(0, Math.min(MAXHP, hp)) / MAXHP * (A1 - A0);
  const pt = (a, r) => { const t = (a - 90) * Math.PI / 180; return [(30 + r * Math.cos(t)).toFixed(2), (30 + r * Math.sin(t)).toFixed(2)]; };
  function arc(a0, a1, r) { const p0 = pt(a0, r), p1 = pt(a1, r); return 'M' + p0[0] + ' ' + p0[1] + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + p1[0] + ' ' + p1[1]; }
  function dial() {
    let ticks = '';
    for (let hp = 0; hp <= MAXHP; hp += 100) {
      const o = pt(ang(hp), 24), i = pt(ang(hp), hp % 200 === 0 ? 18.5 : 20.5);
      ticks += '<line class="t-tick' + (hp >= 600 ? ' t-red' : '') + '" x1="' + i[0] + '" y1="' + i[1] + '" x2="' + o[0] + '" y2="' + o[1] + '"/>';
    }
    return '<svg viewBox="0 0 60 60" aria-hidden="true"><path class="t-arc" d="' + arc(A0, ang(600), 26.5) + '"/><path class="t-arc t-red" d="' + arc(ang(600), A1, 26.5) + '"/>' +
      ticks + '<line class="t-needle" x1="30" y1="34" x2="30" y2="9"/><circle class="t-hub" cx="30" cy="30" r="2.6"/></svg>';
  }
  const tach = $('#tach');
  if (tach) tach.innerHTML = dial() + '<div class="t-read"><b>0</b><span>כוחות סוס</span></div>';

  let countRaf = 0;
  function countTo(el, to) {
    cancelAnimationFrame(countRaf);
    const from = parseInt(el.textContent, 10) || 0, t0 = performance.now(), dur = reduce ? 0 : 900;
    (function tick(now) {
      const p = dur ? Math.min(1, (now - t0) / dur) : 1, k = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * k);
      if (p < 1) countRaf = requestAnimationFrame(tick);
    })(t0);
  }
  const hpSecs = $$('[data-hp]');
  let lastHp;
  function tachFrame() {
    if (!tach) return;
    const mid = innerHeight / 2;
    let cur = null;
    hpSecs.forEach(s => { if (s.getBoundingClientRect().top <= mid) cur = s; });
    const hp = cur ? cur.dataset.hp : null;
    if (hp === lastHp) return;
    lastHp = hp;
    tach.classList.toggle('off', hp == null);
    tach.classList.toggle('unknown', hp === '?');
    const b = $('.t-read b', tach);
    if (hp == null) return;
    if (hp === '?') { cancelAnimationFrame(countRaf); b.textContent = '?'; return; }
    tach.style.setProperty('--a', ang(+hp) + 'deg');
    countTo(b, +hp);
  }

  /* ---------------- small text helpers ---------------- */
  // wrap every word in a mask so it can rise into place
  function splitWords(el) {
    if (el.dataset.split) return $$('.wi', el);
    el.dataset.split = '1';
    const out = [];
    Array.from(el.childNodes).forEach(node => {
      if (node.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span'); w.className = 'w';
        const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = tok;
        w.appendChild(wi); frag.appendChild(w); out.push(wi);
      });
      node.parentNode.replaceChild(frag, node);
    });
    return out;
  }
  // the year as an odometer: each digit is a strip that rolls from the previous chapter's year
  function odometer(el, prev) {
    const fin = el.textContent.trim();
    el.setAttribute('aria-label', fin);
    el.textContent = '';
    const wrap = document.createElement('span'); wrap.className = 'odo'; wrap.setAttribute('aria-hidden', 'true');
    const strips = [];
    fin.split('').forEach((d, i) => {
      const c = document.createElement('span'); c.className = 'c';
      const strip = document.createElement('span');
      const from = parseInt(prev[i] != null ? prev[i] : d, 10), to = parseInt(d, 10);
      const seq = [from]; let x = from, guard = 0;
      while (x !== to && guard++ < 12) { x = (x + 1) % 10; seq.push(x); }
      if (seq.length === 1 && i >= 2) for (let k = 1; k <= 10; k++) seq.push((from + k) % 10);
      seq.forEach(n => { const it = document.createElement('i'); it.textContent = n; strip.appendChild(it); });
      c.appendChild(strip); wrap.appendChild(c);
      strips.push({ el: strip, shift: (seq.length - 1) / seq.length * 100 });
    });
    el.appendChild(wrap);
    return { strips, fin };
  }

  /* ---------------- hero entrance ---------------- */
  function heroIn() {
    if (!motion) return;
    G.timeline()
      .from('#hero-word', { opacity: 0, duration: 1.1, ease: 'power2.out' }, 0)
      .from('.hero-years', { autoAlpha: 0, y: 30, duration: 0.9, ease: 'power3.out' }, 0.5)
      .fromTo('.hero .stripes i', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.out', stagger: 0.12 }, 0.7)
      .from('.hero .lead, .hero .cue', { autoAlpha: 0, y: 22, duration: 0.8, ease: 'power2.out', stagger: 0.15 }, 0.95);
  }

  /* ---------------- chapters ---------------- */
  const momentST = new Map();
  let gensST = null, heroEnd = 0;
  let veils = [];
  if (motion) {
    G.registerPlugin(ST);
    ST.config({ ignoreMobileResize: true });

    // the hero holds (CSS sticky) while the camera flies through the letters of the title into the footage
    let heroST = null;
    if ($('.hero-mask')) {
      const word = $('#hero-word');
      // zoom around a point inside the first letter, so the camera flies through its stroke
      const origin = () => {
        try { const b = word.getExtentOfChar(0); return (b.x + b.width / 2) + ' ' + (b.y + b.height * 0.55); }
        catch (e) { return (innerWidth / 2) + ' ' + (innerHeight * 0.5); }
      };
      const htl = G.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } });
      htl.fromTo('.hero-copy', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -40, duration: 0.22, ease: 'power1.in', immediateRender: false }, 0)
         .fromTo(word, { scale: 1, svgOrigin: origin }, { scale: 30, svgOrigin: origin, duration: 1, ease: 'power2.in', immediateRender: false }, 0)
         .fromTo('.hero-mask', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.28, ease: 'none', immediateRender: false }, 0.72);
      heroST = htl.scrollTrigger;
    }

    const chapters = $$('.ch:not(.hero)');
    let prevYear = '1980';
    // ScrollTriggers are created top to bottom, in page order (pins depend on it)
    $$('main > section').forEach(ch => {
      if (ch.id === 'gens') {
        const track = $('#gens-track');
        if (!track || !desktop) return;
        // content sits right-to-left, so the strip slides right to bring the next generation in
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        // the section is as tall as the sideways travel needs; its content sticks while the strip slides
        const size = () => { ch.style.height = (innerHeight + Math.round(dist() * 0.6)) + 'px'; };
        size();
        ST.addEventListener('refreshInit', size);
        const tw = G.to(track, { x: dist, ease: 'none', scrollTrigger: { trigger: ch, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
        gensST = tw.scrollTrigger;
        return;
      }
      if (!ch.matches('.ch:not(.hero)')) return;
      const intro = $('.intro', ch), moment = $('.moment', ch), seam = $('.seam', ch);

      if (seam) G.fromTo(seam.children, { xPercent: 135 }, { xPercent: -135, ease: 'none', stagger: 0.14, scrollTrigger: { trigger: ch, start: 'top bottom', end: 'top 12%', scrub: true } });

      if (intro) {
        const year = $('.year', intro), h2 = $('h2', intro), lead = $('.lead', intro);
        const tl = G.timeline({ scrollTrigger: { trigger: intro, start: 'top 72%', toggleActions: 'play none none reverse' } });
        if (year) {
          const o = odometer(year, prevYear); prevYear = o.fin;
          o.strips.forEach((s, i) => tl.fromTo(s.el, { yPercent: 0 }, { yPercent: -s.shift, duration: 1.15 + i * 0.14, ease: 'power3.inOut' }, 0));
        }
        const model = $('.model', intro);
        if (model) tl.from(model, { autoAlpha: 0, x: 50, duration: 0.7, ease: 'power3.out' }, 0.12);
        if (h2) tl.from(splitWords(h2), { yPercent: 118, duration: 0.85, ease: 'power4.out', stagger: 0.07 }, 0.2);
        if (lead) tl.from(lead, { autoAlpha: 0, y: 26, duration: 0.8, ease: 'power2.out' }, 0.55);
      }

      if (moment) {
        const specs = $('.specs', moment), hero = $('.spec--hero', moment) || $('.spec', moment);
        const num = $('b', hero), label = $('span', hero), rest = $$('.spec', moment).filter(x => x !== hero);
        const txt = num.textContent.trim(), m = /^(\d[\d,]*)(?:\.(\d+))?$/.exec(txt);
        const target = m ? parseFloat(txt.replace(/,/g, '')) : 0, dec = m && m[2] ? m[2].length : 0, comma = txt.indexOf(',') > -1;
        const fmt = v => comma ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec);
        // the moment holds with CSS sticky; the timeline is scrubbed across its height
        const tlm = G.timeline({ scrollTrigger: desktop
          ? { trigger: moment, start: 'top top', end: 'bottom bottom', scrub: 0.5 }
          : { trigger: moment, start: 'top 85%', end: 'center 42%', scrub: 0.5 } });
        const tag = $('.mtag', moment), seg = tag && $('.mtag-axis i', tag);
        if (tag) tlm.from(tag, { autoAlpha: 0, y: -24, duration: 0.35, ease: 'power2.out' }, 0);
        if (seg) tlm.from(seg, { scaleX: 0, duration: 0.5, ease: 'power2.out' }, 0.15);
        tlm.fromTo(num, { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0);
        if (m && target > 0 && !num.hasAttribute('data-nocount')) {
          const o = { v: 0 };
          tlm.to(o, { v: target, duration: 1, ease: 'power2.out', onUpdate: () => { num.textContent = fmt(o.v); } }, 0);
        }
        if (label) tlm.from(label, { autoAlpha: 0, y: 22, duration: 0.4, ease: 'power2.out' }, 0.7);
        if (rest.length) tlm.from(rest, { autoAlpha: 0, y: 34, duration: 0.5, ease: 'power2.out', stagger: 0.18 }, 0.95);
        if (desktop) tlm.to([tag, specs].filter(Boolean), { autoAlpha: 0, yPercent: -8, duration: 0.6, ease: 'power1.in' }, 2.1);
        momentST.set(moment, tlm.scrollTrigger);
      }
    });

    // footage clears whenever no text block is on screen
    veils = chapters.map(ch => ({ ch, blocks: [$('.intro', ch)].filter(Boolean), set: G.quickTo($('.veil', ch), 'opacity', { duration: 0.6, ease: 'power2.out' }) }));

    if (heroST) heroEnd = () => heroST.end;
    const photos = $$('.photo');
    G.set(photos, { clipPath: 'inset(0% 0% 100% 0%)' });
    photos.forEach(ph => G.set($('img', ph), { scale: 1.22 }));
    ST.batch(photos, { start: 'top 88%', once: true, onEnter: els => {
      G.to(els, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.out', stagger: 0.12 });
      G.to(els.map(e => $('img', e)), { scale: 1, duration: 1.6, ease: 'power2.out', stagger: 0.12 });
    } });

    $$('.solid h2.disp').forEach(h => {
      const words = splitWords(h);
      if (words.length) G.from(words, { yPercent: 118, duration: 0.8, ease: 'power4.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });

    // positions change once fonts and images settle
    addEventListener('load', () => ST.refresh());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
  }

  function veilFrame() {
    const vh = innerHeight;
    veils.forEach(v => {
      const r = v.ch.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      let cover = 0;
      v.blocks.forEach(el => {
        const b = el.getBoundingClientRect();
        cover = Math.max(cover, (Math.min(b.bottom, vh * 0.88) - Math.max(b.top, vh * 0.12)) / (vh * 0.76));
      });
      v.set(0.16 + 0.84 * Math.max(0, Math.min(1, cover * 2.4)));
    });
  }

  heroIn();

  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { ticking = false; tachFrame(); if (veils.length) veilFrame(); });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- slide-to-slide with the arrow keys ---------------- */
  function stops() {
    const ys = [0], vh = innerHeight, top = el => el.getBoundingClientRect().top + scrollY;
    $$('.ch:not(.hero)').forEach(ch => {
      const intro = $('.intro', ch), moment = $('.moment', ch), story = $('.story', ch), st = momentST.get(moment);
      if (intro) ys.push(top(intro) - vh * 0.22);
      if (st && desktop) ys.push(st.start + (st.end - st.start) * 0.6);
      else if (moment) ys.push(top(moment) - vh * 0.1);
      if (story) ys.push(top(story) - vh * 0.22);
    });
    if (typeof heroEnd === 'function') ys.push(heroEnd());
    if (gensST && desktop) { const n = $$('.gen').length; for (let i = 0; i < n; i++) ys.push(gensST.start + (gensST.end - gensST.start) * (n > 1 ? i / (n - 1) : 0)); }
    else if ($('#gens')) ys.push(top($('#gens')) - 70);
    $$('.solid').forEach(s => ys.push(top(s) - 70));
    return ys.sort((a, b) => a - b);
  }
  function go(dir) {
    const y = scrollY, ys = stops();
    let t = null;
    if (dir > 0) t = ys.find(v => v > y + 12);
    else for (let i = ys.length - 1; i >= 0; i--) if (ys[i] < y - 12) { t = ys[i]; break; }
    if (t != null) scrollTo({ top: Math.max(0, t), behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('keydown', e => {
    const dlg = $('#watch');
    if ((dlg && dlg.open) || e.target.closest('input, textarea, select, summary')) return;
    if (e.key === 'ArrowLeft' || e.key === 'PageDown') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowRight' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
  });
})();
