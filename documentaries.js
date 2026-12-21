/* Political Science Documentaries — lazy-loaded reference tool (v71).
   Data lives in data/documentaries.json and is fetched ONLY when the
   Documentaries tab is opened. The YouTube iframe is created ONLY when
   a student taps "Watch in app", so first-load size/speed are unchanged
   and videos play inline inside the app (iPad Safari included). */
(function () {
  'use strict';
  var cache = null, loading = null, lastFocus = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function validId(id) { return typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id); }
  function loadData() {
    if (cache) return Promise.resolve(cache);
    if (!loading) loading = fetch('data/documentaries.json?v=71').then(function (r) {
      if (!r.ok) throw new Error('load failed');
      return r.json();
    }).then(function (d) { cache = d; return d; });
    return loading;
  }
  function typeLabel(f) {
    if (f.youtubeType === 'trailer') return 'Official trailer';
    if (f.youtubeType === 'episode') return 'Watch episode in app';
    return 'Watch in app';
  }
  function card(f) {
    var meta = [f.year, f.director, f.duration].filter(Boolean).join(' · ');
    var actions = '';
    if (validId(f.youtubeId)) {
      actions += '<button type="button" data-pw-play="' + esc(f.youtubeId) + '" data-pw-title="' + esc(f.title) + '"' +
        ' data-pw-channel="' + esc(f.youtubeChannel || '') + '" data-pw-type="' + esc(f.youtubeType || 'full') + '"' +
        ' style="display:inline-block;background:#6d28d9;color:#fff;padding:10px 18px;border:0;border-radius:999px;font-weight:700;font-size:.92rem;cursor:pointer;min-height:44px">▶ ' + esc(typeLabel(f)) + '</button> ';
      if (f.link) actions += '<a href="' + esc(f.link) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;color:#6d28d9;padding:10px 8px;font-weight:600;text-decoration:none;font-size:.9rem">Details ↗</a>';
      if (f.youtubeChannel) actions += '<span style="display:block;margin-top:6px;color:#6b5b95;font-size:.82rem">Plays inside the app · ' + esc(f.youtubeChannel) + ' on YouTube</span>';
    } else {
      if (f.link) actions += '<a href="' + esc(f.link) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#6d28d9;color:#fff;padding:10px 18px;border-radius:999px;font-weight:700;text-decoration:none;font-size:.92rem;min-height:44px;box-sizing:border-box">▶ Watch / details</a>';
      actions += '<span style="display:block;margin-top:6px;color:#6b5b95;font-size:.82rem">In-app video is not available for this title yet — the link opens its official/reference page.</span>';
    }
    return '<article style="background:#fff;border:1px solid #e7e2f5;border-radius:14px;padding:16px 18px;box-shadow:0 1px 4px rgba(60,40,120,.06)">' +
      '<h3 style="margin:0 0 4px;font-size:1.05rem;color:#241b3a">' + esc(f.title) + '</h3>' +
      (meta ? '<p style="margin:0 0 8px;color:#6b5b95;font-size:.85rem;font-weight:600">' + esc(meta) + '</p>' : '') +
      '<p style="margin:0 0 8px;color:#3c3550;line-height:1.55">' + esc(f.about) + '</p>' +
      '<p style="margin:0 0 6px;color:#3c3550;line-height:1.55"><strong>Why watch:</strong> ' + esc(f.why) + '</p>' +
      '<p style="margin:0 0 10px;color:#6b5b95;font-size:.85rem"><strong>Syllabus link:</strong> ' + esc(f.syllabus) + '</p>' +
      actions +
      '</article>';
  }
  function closePlayer() {
    var old = document.getElementById('pwDocPlayer');
    if (old) old.remove(); /* removing the iframe stops playback */
    document.removeEventListener('keydown', onKey, true);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); closePlayer(); } }
  function openPlayer(id, title, channel, type) {
    if (!validId(id)) return;
    closePlayer();
    lastFocus = document.activeElement;
    var overlay = document.createElement('div');
    overlay.id = 'pwDocPlayer';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', title);
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(18,12,34,.88);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box';
    var note = type === 'trailer' ? 'Official trailer — full film availability can differ by country/platform.'
      : type === 'episode' ? 'Episode plays inside the app. More episodes may be on the channel.'
      : 'Playing inside the app.';
    overlay.innerHTML =
      '<div style="width:min(960px,100%);max-height:100%;overflow:auto;background:#17102b;border-radius:16px;padding:14px;box-sizing:border-box;box-shadow:0 18px 60px rgba(0,0,0,.5)">' +
        '<div style="display:flex;align-items:flex-start;gap:12px;margin:0 0 10px">' +
          '<div style="flex:1;min-width:0"><h2 style="margin:0;color:#fff;font-size:1.05rem;line-height:1.35">' + esc(title) + '</h2>' +
          '<p style="margin:3px 0 0;color:#c4b5fd;font-size:.85rem">' + esc(note) + (channel ? ' · ' + esc(channel) : '') + '</p></div>' +
          '<button type="button" id="pwDocPlayerClose" aria-label="Close video" style="flex:0 0 auto;width:44px;height:44px;border:0;border-radius:999px;background:#6d28d9;color:#fff;font-size:1.15rem;font-weight:700;cursor:pointer">✕</button>' +
        '</div>' +
        '<div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden">' +
          '<iframe id="pwDocPlayerFrame" title="' + esc(title) + '" src="https://www.youtube-nocookie.com/embed/' + esc(id) + '?playsinline=1&rel=0&autoplay=1"' +
          ' style="position:absolute;inset:0;width:100%;height:100%;border:0" loading="lazy"' +
          ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"' +
          ' allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
        '</div>' +
        '<p style="margin:10px 2px 2px;color:#c4b5fd;font-size:.85rem">If the video does not start, tap the play button inside the player. ' +
        '<a href="https://www.youtube.com/watch?v=' + esc(id) + '" target="_blank" rel="noopener noreferrer" style="color:#fff;font-weight:700">Open on YouTube ↗</a></p>' +
      '</div>';
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closePlayer(); });
    document.body.appendChild(overlay);
    document.addEventListener('keydown', onKey, true);
    var close = document.getElementById('pwDocPlayerClose');
    if (close) { close.onclick = closePlayer; close.focus({ preventScroll: true }); }
  }
  function render(data) {
    var el = document.getElementById('pageContainer');
    if (!el) return;
    var total = 0, playable = 0;
    data.eras.forEach(function (e) { e.films.forEach(function (f) { total++; if (validId(f.youtubeId)) playable++; }); });
    var html = '<div class="pw-workspace pw-stack">' +
      '<header class="pw-head"><div><p class="pw-kicker">Reference tools</p>' +
      '<h1 tabindex="-1" id="pwDocHeading">Political Science Documentaries</h1>' +
      '<p class="pw-muted">' + total + ' documentaries arranged as a timeline — from ancient Greece to AI and climate politics. ' +
      playable + ' can be watched directly inside the app; tap “Watch in app” to open the embedded player. Watch in order to see how political ideas grew, or jump to the era you are studying.</p></div></header>' +
      '<button type="button" id="pwDocBack" class="pw-button" style="align-self:flex-start">← Back to Reference tools</button>' +
      '<section class="pw-panel pw-stack" aria-labelledby="pwDocLibraryTitle"><h2 id="pwDocLibraryTitle">Browse by political science subject</h2>' +
      '<p class="pw-muted">Find animated explainers and documentaries on political thought, Indian politics, international relations, public administration, and more.</p>' +
      '<button type="button" id="pwDocOpenLibrary" class="pw-button" style="align-self:flex-start">Open video library</button></section>';
    data.eras.forEach(function (era) {
      html += '<section aria-label="' + esc(era.title) + '" style="border-left:3px solid #c4b5fd;padding-left:18px;margin-left:6px">' +
        '<h2 style="color:#4c1d95;margin:18px 0 2px">' + esc(era.period) + ' — ' + esc(era.title) + '</h2>' +
        '<p class="pw-muted" style="margin:0 0 14px;line-height:1.55">' + esc(era.intro) + '</p>' +
        '<div style="display:grid;gap:14px">' + era.films.map(card).join('') + '</div></section>';
    });
    html += '<p class="pw-muted" style="margin-top:20px">In-app videos stream from YouTube only after you tap Watch, so the app stays light. Other links open the official page or a reference page for each film. Availability can differ by country and platform.</p></div>';
    el.innerHTML = html;
    var back = document.getElementById('pwDocBack');
    if (back) back.onclick = function () { closePlayer(); history.back(); };
    var library = el.querySelector('#pwDocOpenLibrary');
    if (library && typeof window.PWOpenStudyVideoLibrary === 'function') {
      library.onclick = function () { window.PWOpenStudyVideoLibrary(library); };
    } else if (library) {
      library.closest('section').remove();
    }
    el.querySelectorAll('[data-pw-play]').forEach(function (b) {
      b.onclick = function () { openPlayer(b.getAttribute('data-pw-play'), b.getAttribute('data-pw-title'), b.getAttribute('data-pw-channel'), b.getAttribute('data-pw-type')); };
    });
    var h = document.getElementById('pwDocHeading');
    if (h) h.focus({ preventScroll: true });
    var sc = document.getElementById('mainScroll');
    if (sc) sc.scrollTop = 0;
    if (window.lucide) lucide.createIcons();
  }
  function open() {
    var el = document.getElementById('pageContainer');
    if (el) el.innerHTML = '<div class="pw-workspace"><p class="pw-muted" role="status">Loading documentaries…</p></div>';
    loadData().then(render).catch(function () {
      if (el) el.innerHTML = '<div class="pw-workspace"><h1>Political Science Documentaries</h1><p class="pw-muted">The list could not load. Check your connection and try again.</p><button type="button" class="pw-button" onclick="history.back()">← Back</button></div>';
    });
  }
  function addButton() {
    var list = document.querySelector('.pw-more-reference .pw-more-link-list');
    if (!list || list.querySelector('[data-pw-documentaries]')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-pw-documentaries', '1');
    b.innerHTML = '<i data-lucide="clapperboard" aria-hidden="true"></i><span><strong>Political Science Documentaries</strong><small>Browse by era or subject · watch in app</small></span><i data-lucide="chevron-right" aria-hidden="true"></i>';
    b.onclick = function () {
      try { history.pushState({ pwDocumentaries: 1 }, '', location.href); } catch (e) {}
      open();
    };
    list.appendChild(b);
    if (window.lucide) lucide.createIcons();
  }
  function watch() {
    addButton();
    var root = document.getElementById('pageContainer');
    if (root && window.MutationObserver) new MutationObserver(addButton).observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
  window.PWDocumentaries = { open: open, closePlayer: closePlayer };
})();
