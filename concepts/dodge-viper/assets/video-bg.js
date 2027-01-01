/*
  YouTube videos as chapter backdrops + a full player for watching.

  Each chapter declares its clips:
    data-clips='[{"id":"VIDEO_ID","s":12,"e":90,"t":"title","c":"channel"}, {"id":..., "bg":false}]'
  - Background clips (bg not false) play muted behind the text. While the reader scrolls through
    the chapter the backdrop moves from clip to clip (one player per chapter, swapped in place).
  - Every clip, background or not, gets a "watch" card that opens the full video with sound.
  - Only the chapter on screen plays; far chapters are destroyed to save memory.
  - Uses youtube-nocookie.com (privacy-enhanced mode). The page must be served over http(s).
*/
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('[data-clips]'));
  const btn = document.getElementById('sound');
  const btnLabel = document.getElementById('sound-label');
  const now = document.getElementById('nowplaying');
  const players = new Map();
  // YouTube refuses to play inside a page opened straight from the disk (file://).
  const isFile = location.protocol === 'file:';
  let apiReady = false, soundOn = false, videosOn = !reduce && !isFile, active = null, watching = false;

  if (isFile) {
    // If the little local server is already running, jump to the served copy, where everything works.
    const served = 'http://localhost:5178/' + location.pathname.split('/').slice(-2).join('/');
    fetch('http://localhost:5178/__ping').then(r => { if (r.ok) location.replace(served); else throw 0; }).catch(() => {
      const n = document.createElement('div'); n.className = 'notice';
      n.innerHTML = '<div><span>הסרטונים לא מתנגנים כשפותחים את הקובץ בלחיצה כפולה, ולכן מוצגות כאן תמונות. כדי לראות את האתר המלא, פותחים את הקובץ <b>פתיחת-האתר</b> שבתיקייה <b>כלים</b>.</span><button class="btn" type="button">הבנתי</button></div>';
      n.querySelector('button').addEventListener('click', () => n.remove());
      document.body.appendChild(n);
    });
  }

  sections.forEach(sec => {
    const all = JSON.parse(sec.dataset.clips);
    sec._all = all;
    sec._bg = all.filter(c => c.bg !== false);
    sec._idx = 0;
  });

  // The clip picker (כלים/בחירת-קטעים.html) saves chosen start/end points to assets/clips.json.
  // They override the values written in the page. Players wait until this has been read.
  let ready = false;
  function applyOverrides(map) {
    if (!map || typeof map !== 'object') return;
    sections.forEach(sec => {
      sec._all.forEach(c => {
        const o = map[sec.id + ':' + c.id];
        if (!o) return;
        if (typeof o.s === 'number') c.s = o.s;
        if (typeof o.e === 'number') c.e = o.e;
        if (typeof o.bg === 'boolean') { if (o.bg) delete c.bg; else c.bg = false; }
      });
      sec._bg = sec._all.filter(c => c.bg !== false);
    });
  }
  const clipsUrl = document.currentScript && document.currentScript.src ? new URL('clips.json', document.currentScript.src).href : 'assets/clips.json';
  Promise.race([
    fetch(clipsUrl, { cache: 'no-store' }).then(r => (r.ok ? r.json() : null)),
    new Promise(res => setTimeout(() => res(null), 1500))
  ]).then(applyOverrides).catch(() => {}).then(() => { ready = true; update(); });

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  if (!isFile) document.head.appendChild(tag);
  window.onYouTubeIframeAPIReady = function () { apiReady = true; update(); };

  /* ---------- background players ---------- */
  function clipFor(sec) { return sec._bg[Math.min(sec._idx, sec._bg.length - 1)]; }

  function create(sec) {
    const parked = players.get(sec);
    if (parked) { parked.parked = false; return; }
    if (!apiReady || !ready || !videosOn || !sec._bg.length) return;
    const slot = sec.querySelector('.yt-slot');
    const host = document.createElement('div');
    slot.appendChild(host);
    const clip = clipFor(sec);
    const rec = { ready: false, slot, clip, t: 0 };
    rec.player = new YT.Player(host, {
      videoId: clip.id,
      host: 'https://www.youtube-nocookie.com',
      playerVars: {
        autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, modestbranding: 1,
        playsinline: 1, rel: 0, start: clip.s || 0, end: clip.e || undefined, cc_load_policy: 0, origin: location.origin
      },
      events: {
        onReady: e => {
          rec.ready = true;
          e.target.mute();
          noCaptions(e.target);
          if (sec === active && !watching) play(rec); else e.target.pauseVideo();
        },
        onStateChange: e => {
          if (e.data === YT.PlayerState.PLAYING) { clearTimeout(rec.t); rec.t = setTimeout(() => slot.classList.add('playing'), 900); noCaptions(e.target); }
          if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.BUFFERING) clearTimeout(rec.t);
          if (e.data === YT.PlayerState.ENDED) { e.target.seekTo(rec.clip.s || 0, true); e.target.playVideo(); }
        },
        onError: () => { slot.classList.remove('playing'); slot.dataset.error = '1'; }
      }
    });
    players.set(sec, rec);
  }

  // background footage never shows subtitles
  function noCaptions(p) { try { p.unloadModule('captions'); p.unloadModule('cc'); } catch (e) {} }

  function play(rec) {
    if (!rec.ready) return;
    if (soundOn) { rec.player.unMute(); rec.player.setVolume(70); } else rec.player.mute();
    rec.player.playVideo();
  }

  function swapClip(sec) {
    const rec = players.get(sec);
    const clip = clipFor(sec);
    if (!rec || !rec.ready || rec.clip === clip) return;
    rec.clip = clip;
    clearTimeout(rec.t);
    rec.slot.classList.remove('playing');           // fade to the poster, then cut to the next clip
    setTimeout(() => {
      if (rec.clip !== clip) return;
      rec.player.loadVideoById({ videoId: clip.id, startSeconds: clip.s || 0, endSeconds: clip.e || undefined });
      if (soundOn && sec === active) rec.player.unMute(); else rec.player.mute();
      if (sec !== active || watching) rec.player.pauseVideo();
    }, 600);
  }

  // Far-away chapters are parked (paused and hidden), not destroyed:
  // destroying a YouTube player throws errors inside YouTube's own code.
  function destroy(sec) {
    const rec = players.get(sec);
    if (!rec || rec.parked) return;
    rec.parked = true;
    clearTimeout(rec.t);
    rec.slot.classList.remove('playing');
    if (rec.ready) { try { rec.player.mute(); rec.player.pauseVideo(); } catch (e) {} }
  }

  // keep each loop inside its chosen stretch of the video
  setInterval(() => {
    const rec = active && players.get(active);
    if (!rec || !rec.ready || !rec.clip.e || watching) return;
    try { if (rec.player.getCurrentTime() >= rec.clip.e - 0.3) rec.player.seekTo(rec.clip.s || 0, true); } catch (e) {}
  }, 400);

  function update() {
    const vh = window.innerHeight, mid = vh / 2;
    let next = null;
    sections.forEach(sec => {
      const r = sec.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) next = sec;
      const p = Math.max(0, Math.min(0.999, (mid - r.top) / Math.max(1, r.height)));
      const idx = Math.floor(p * sec._bg.length);
      if (idx !== sec._idx) { sec._idx = idx; swapClip(sec); if (sec === active) paintNow(); }
      const near = r.bottom > -vh * 1.2 && r.top < vh * 2.2;
      if (near) create(sec); else destroy(sec);
    });
    if (next !== active) {
      players.forEach((rec, sec) => { if (sec !== next && rec.ready) { clearTimeout(rec.t); rec.slot.classList.remove('playing'); rec.player.mute(); rec.player.pauseVideo(); } });
      active = next;
      const rec = active && players.get(active);
      if (rec && !watching) play(rec);
      paintNow();
    }
  }

  function paintNow() {
    if (!now) return;
    if (!active || !videosOn || !active._bg.length) { now.classList.add('off'); return; }
    const clip = clipFor(active);
    now.innerHTML = '';
    const a = document.createElement('a');
    a.href = 'https://www.youtube.com/watch?v=' + clip.id; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = clip.t;
    now.append('ברקע: ', a, clip.c ? ', ' + clip.c : '');
    if (active._bg.length > 1) now.append(' (קטע ' + (Math.min(active._idx, active._bg.length - 1) + 1) + ' מתוך ' + active._bg.length + ')');
    now.classList.remove('off');
  }

  if (btn) btn.addEventListener('click', () => {
    soundOn = !soundOn;
    if (!videosOn) { videosOn = true; update(); }
    btn.setAttribute('aria-pressed', String(soundOn));
    btnLabel.textContent = soundOn ? 'השתקה' : 'הפעלת סאונד';
    const rec = active && players.get(active);
    if (rec && !watching) play(rec);
    paintNow();
  });

  /* ---------- watch cards + full player ---------- */
  const dlg = document.getElementById('watch');
  const dlgTitle = document.getElementById('watch-title');
  const dlgMeta = document.getElementById('watch-meta');
  const dlgHost = document.getElementById('watch-host');
  let full = null;

  function card(clip) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'vid';
    b.innerHTML = '<span class="vid-thumb"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + clip.id + '/mqdefault.jpg"><span class="vid-play" aria-hidden="true"></span></span><span class="vid-text"><b></b><small></small></span>';
    b.querySelector('b').textContent = clip.t;
    b.querySelector('small').textContent = clip.c || '';
    b.setAttribute('aria-label', 'צפייה בסרטון: ' + clip.t);
    b.addEventListener('click', () => openWatch(clip));
    return b;
  }

  function openWatch(clip) {
    if (isFile) { window.open('https://www.youtube.com/watch?v=' + clip.id, '_blank', 'noopener'); return; }
    if (!dlg) return;
    watching = true;
    players.forEach(rec => { if (rec.ready) { rec.player.mute(); rec.player.pauseVideo(); } });
    dlgTitle.textContent = clip.t;
    dlgMeta.innerHTML = '';
    const a = document.createElement('a');
    a.href = 'https://www.youtube.com/watch?v=' + clip.id; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'פתיחה ביוטיוב';
    dlgMeta.append((clip.c ? clip.c + '. ' : ''), a);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    // one full player is created once and reused for every video
    if (full && full.loadVideoById) { full.loadVideoById(clip.id); full.unMute(); full.setVolume(80); return; }
    dlgHost.innerHTML = '<div></div>';
    if (apiReady) {
      full = new YT.Player(dlgHost.firstChild, {
        videoId: clip.id, host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: 1, controls: 1, rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
        events: { onReady: e => { e.target.unMute(); e.target.setVolume(80); e.target.playVideo(); } }
      });
    }
  }

  function closeWatch() {
    if (!watching) return;
    if (full) { try { full.stopVideo(); } catch (e) {} }
    watching = false;
    const rec = active && players.get(active);
    if (rec) play(rec);
  }
  if (dlg) {
    dlg.addEventListener('close', closeWatch);
    dlg.addEventListener('cancel', () => setTimeout(closeWatch, 0));
    // safety net: however the dialog got closed, never leave the full video playing behind it
    setInterval(() => { if (watching && !dlg.open) closeWatch(); }, 300);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    document.getElementById('watch-close').addEventListener('click', () => dlg.close());
  }

  // a row of watch cards at the end of every chapter's story
  sections.forEach(sec => {
    const story = sec.querySelector('.story');
    if (!story || !sec._all.length) return;
    const box = document.createElement('div');
    box.className = 'vids';
    const h = document.createElement('h3'); h.textContent = sec._all.length > 1 ? 'סרטונים מהפרק' : 'הסרטון מהפרק';
    box.appendChild(h);
    const row = document.createElement('div'); row.className = 'vid-row';
    sec._all.forEach(c => row.appendChild(card(c)));
    box.appendChild(row);
    story.appendChild(box);
  });

  // the full gallery near the end of the page, one card per unique video
  const gallery = document.getElementById('gallery');
  if (gallery) {
    const seen = new Set();
    sections.forEach(sec => sec._all.forEach(c => {
      if (seen.has(c.id)) return; seen.add(c.id);
      gallery.appendChild(card(c));
    }));
  }
  window.__viperClips = () => sections.flatMap(s => s._all);

  /* ---------- wiring ---------- */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', update);
  document.addEventListener('visibilitychange', () => {
    const rec = active && players.get(active);
    if (!rec || !rec.ready || watching) return;
    if (document.hidden) rec.player.pauseVideo(); else play(rec);
  });
  update();
})();
