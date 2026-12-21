/* Political Science Documentaries — lazy-loaded reference tool (v69).
   Data lives in data/documentaries.json and is fetched ONLY when the
   Documentaries tab is opened, so first-load size stays unchanged. */
(function () {
  'use strict';
  var cache = null, loading = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function loadData() {
    if (cache) return Promise.resolve(cache);
    if (!loading) loading = fetch('data/documentaries.json').then(function (r) {
      if (!r.ok) throw new Error('load failed');
      return r.json();
    }).then(function (d) { cache = d; return d; });
    return loading;
  }
  function card(f) {
    var meta = [f.year, f.director, f.duration].filter(Boolean).join(' · ');
    return '<article style="background:#fff;border:1px solid #e7e2f5;border-radius:14px;padding:16px 18px;box-shadow:0 1px 4px rgba(60,40,120,.06)">' +
      '<h3 style="margin:0 0 4px;font-size:1.05rem;color:#241b3a">' + esc(f.title) + '</h3>' +
      (meta ? '<p style="margin:0 0 8px;color:#6b5b95;font-size:.85rem;font-weight:600">' + esc(meta) + '</p>' : '') +
      '<p style="margin:0 0 8px;color:#3c3550;line-height:1.55">' + esc(f.about) + '</p>' +
      '<p style="margin:0 0 6px;color:#3c3550;line-height:1.55"><strong>Why watch:</strong> ' + esc(f.why) + '</p>' +
      '<p style="margin:0 0 10px;color:#6b5b95;font-size:.85rem"><strong>Syllabus link:</strong> ' + esc(f.syllabus) + '</p>' +
      (f.link ? '<a href="' + esc(f.link) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#6d28d9;color:#fff;padding:8px 16px;border-radius:999px;font-weight:600;text-decoration:none;font-size:.9rem">▶ Watch / details</a>' : '') +
      '</article>';
  }
  function render(data) {
    var el = document.getElementById('pageContainer');
    if (!el) return;
    var total = data.eras.reduce(function (n, e) { return n + e.films.length; }, 0);
    var html = '<div class="pw-workspace pw-stack">' +
      '<header class="pw-head"><div><p class="pw-kicker">Reference tools</p>' +
      '<h1 tabindex="-1" id="pwDocHeading">Political Science Documentaries</h1>' +
      '<p class="pw-muted">' + total + ' documentaries arranged as a timeline — from ancient Greece to AI and climate politics. Watch in order to see how political ideas grew, or jump to the era you are studying.</p></div></header>' +
      '<button type="button" id="pwDocBack" class="pw-button" style="align-self:flex-start">← Back to Reference tools</button>';
    data.eras.forEach(function (era) {
      html += '<section aria-label="' + esc(era.title) + '" style="border-left:3px solid #c4b5fd;padding-left:18px;margin-left:6px">' +
        '<h2 style="color:#4c1d95;margin:18px 0 2px">' + esc(era.period) + ' — ' + esc(era.title) + '</h2>' +
        '<p class="pw-muted" style="margin:0 0 14px;line-height:1.55">' + esc(era.intro) + '</p>' +
        '<div style="display:grid;gap:14px">' + era.films.map(card).join('') + '</div></section>';
    });
    html += '<p class="pw-muted" style="margin-top:20px">Links open the official page or a reference page for each film. Availability can differ by country and platform.</p></div>';
    el.innerHTML = html;
    var back = document.getElementById('pwDocBack');
    if (back) back.onclick = function () { history.back(); };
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
    b.innerHTML = '<i data-lucide="clapperboard" aria-hidden="true"></i><span><strong>Political Science Documentaries</strong><small>Timeline-wise films, ancient Greece to AI</small></span><i data-lucide="chevron-right" aria-hidden="true"></i>';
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
  window.PWDocumentaries = { open: open };
})();
