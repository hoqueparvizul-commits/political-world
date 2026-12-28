/* Political World engagement layer (v169): Today card, streak, What's New,
   copy topic link, wrong-MCQ -> flashcard bridge, weak-topic actions,
   coverage/countdown surfacing, report-error (copy only), trust message.
   Lazy, device-local, guest-free. Reads existing planner/MCQ/card keys;
   never invents dates, counts, addresses or results. */
(function (root) {
  'use strict';
  var STREAK_KEY = 'pw_streak_v1', SEEN_KEY = 'pw_whats_new_seen_v1';
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function lsGet(k, fb) { try { var v = root.localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (_) { return fb; } }
  function lsSet(k, v) { try { root.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } }
  function todayIST(d) { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d || new Date()); } catch (_) { var x = d || new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); } }
  function serial(day) { return Date.parse(day + 'T00:00:00Z') / 86400000; }
  function plusDays(day, n) { return new Date((serial(day) + n) * 86400000).toISOString().slice(0, 10); }
  function dayLabel(day) { try { return new Date(day + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (_) { return day; } }
  function release() { var n = Number(document.querySelector('meta[name="pw-release"]')?.content); return Number.isSafeInteger(n) && n > 0 ? n : null; }
  function toast(msg) { try { if (typeof root.showToast === 'function') { root.showToast(msg); return; } } catch (_) {} var el = document.getElementById('pwEngStatus'); if (el) el.textContent = msg; }
  function appState() { try { return (typeof state !== 'undefined' && state) || lsGet('political_world_pw_v6', {}) || {}; } catch (_) { return lsGet('political_world_pw_v6', {}) || {}; } }
  function campus() { return appState().selectedUnivId || 'gu'; }
  function semester() {
    var m = (document.getElementById('pwCurrentSemester')?.textContent || '').match(/(\d+)/);
    if (m) return Number(m[1]);
    var s = appState(); var v = Number(s.studyDeskSem?.[campus()] || s.selectedSem);
    return Number.isInteger(v) && v >= 1 && v <= 8 ? v : null;
  }
  function workspace() {
    try { if (root.PWStudyLearning?.load) return root.PWStudyLearning.load(); } catch (_) {}
    var w = lsGet('pw_learning_workspace_v1', null);
    return (w && Array.isArray(w.cards) && Array.isArray(w.plans)) ? w : { version: 1, cards: [], plans: [] };
  }
  function pins() { var p = lsGet('pw_study_calendar_pins_v1', {}); return (p && typeof p === 'object' && !Array.isArray(p)) ? p : {}; }
  function planFor(sem) {
    var plans = workspace().plans || [];
    if (sem) { var exact = plans.find(function (p) { return p.id === campus() + '|' + sem; }); if (exact) return exact; }
    return plans.find(function (p) { return String(p.id).indexOf(campus() + '|') === 0; }) || null;
  }
  function weakTopic() {
    try {
      var a = root.PWMCQ?.analytics?.();
      if (a?.topics?.length) {
        var list = a.topics.filter(function (t) { return t.wrong > 0; })
          .sort(function (x, y) { return (y.attempted >= 3) - (x.attempted >= 3) || y.wrong - x.wrong || x.accuracy - y.accuracy; });
        if (list[0]) return list[0];
      }
    } catch (_) {}
    return null;
  }
  function coverage(sem) {
    try {
      if (!sem || typeof getActivePapers !== 'function') return null;
      var papers = getActivePapers().filter(function (p) {
        try { return typeof pwPaperOffered === 'function' ? pwPaperOffered(p, sem) : Number(p.sem) === sem; }
        catch (_) { return Number(p.sem) === sem; }
      });
      var progress = appState().progress || {}, total = 0, done = 0;
      papers.forEach(function (p) { (p.units || []).forEach(function (_, i) { total++; if (progress[p.code + '-' + i] === 'read') done++; }); });
      return total ? { done: done, total: total, pct: Math.round(done / total * 100) } : null;
    } catch (_) { return null; }
  }

  /* ---------- streak: IST day, one grace day, calm copy ---------- */
  function counters() {
    var w = workspace(), reviews = 0, completed = 0;
    (w.cards || []).forEach(function (c) { reviews += Number(c.reviews) || 0; });
    (w.plans || []).forEach(function (p) { completed += (p.completed || []).length; });
    var hist = lsGet('pwMcqTopicHistoryV1', {}), answered = hist && typeof hist === 'object' ? Object.keys(hist).length : 0;
    var session = lsGet('pwMcqSessionV1', null);
    return { reviews: reviews, completed: completed, answered: answered, sessionDoneToday: !!(session && session.done && session.date === todayIST()) };
  }
  function streakData() {
    var d = lsGet(STREAK_KEY, null);
    if (!d || !Array.isArray(d.days)) d = { days: [], snapshot: null };
    d.days = d.days.filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x); }).sort().slice(-180);
    return d;
  }
  function streakCount(days) {
    if (!days.length) return { count: 0, grace: false, activeToday: false };
    var set = new Set(days), today = todayIST(), cursor = today, grace = false, count = 0;
    if (!set.has(cursor)) { cursor = plusDays(cursor, -1); if (!set.has(cursor)) { cursor = plusDays(cursor, -1); if (!set.has(cursor)) return { count: 0, grace: false, activeToday: false }; grace = true; } }
    while (true) {
      if (set.has(cursor)) { count++; cursor = plusDays(cursor, -1); }
      else if (!grace && set.has(plusDays(cursor, -1))) { grace = true; cursor = plusDays(cursor, -1); }
      else break;
    }
    return { count: count, grace: grace, activeToday: set.has(today) };
  }
  function updateStreak() {
    var d = streakData(), now = counters(), today = todayIST(), marked = false;
    if (now.sessionDoneToday) marked = true;
    if (d.snapshot && (now.reviews > d.snapshot.reviews || now.completed > d.snapshot.completed || now.answered > d.snapshot.answered)) marked = true;
    if (marked && !d.days.includes(today)) d.days.push(today);
    d.snapshot = { reviews: now.reviews, completed: now.completed, answered: now.answered };
    d.days = d.days.sort().slice(-180);
    lsSet(STREAK_KEY, d);
    return streakCount(d.days);
  }

  /* ---------- dialogs: What's New + report error ---------- */
  var FALLBACK_NEWS = [{ version: 169, date: '2026-12-28', title: 'Your study loop, on Home', items: [
    'New Today card: due revision cards, today\u2019s planner target, exam countdown and coverage in one place.',
    'Missed MCQs can now become revision flashcards in one tap.',
    'Copy a direct link to any topic, and report an error by copying a ready-made report.',
    'A gentle study streak (with a grace day) and weak-topic actions in Practice insights.',
    'Still free forever, with no login and no payment.'] }];
  function openDialog(label, html) {
    document.querySelectorAll('dialog.pw-eng-dialog').forEach(function (d) { d.close(); d.remove(); });
    var dialog = document.createElement('dialog');
    dialog.className = 'pw-eng-dialog'; dialog.setAttribute('aria-label', label);
    dialog.innerHTML = html;
    var opener = document.activeElement;
    dialog.addEventListener('close', function () { dialog.remove(); if (opener?.isConnected) opener.focus({ preventScroll: true }); });
    dialog.querySelectorAll('[data-eng-close]').forEach(function (b) { b.onclick = function () { dialog.close(); }; });
    document.body.append(dialog);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    dialog.querySelector('textarea,button:not([data-eng-close]),[data-eng-close]')?.focus({ preventScroll: true });
    return dialog;
  }
  function showWhatsNew(markSeen) {
    var render = function (entries) {
      var list = (Array.isArray(entries) && entries.length ? entries : FALLBACK_NEWS).slice(0, 3);
      var dialog = openDialog("What's new in Political World",
        '<div class="pw-eng-head"><h2>What\u2019s new</h2><button type="button" class="pw-button" data-eng-close aria-label="Close what\u2019s new">\u00d7</button></div>' +
        list.map(function (e) {
          return '<section class="pw-eng-news"><h3>Version ' + esc(e.version) + (e.title ? ' \u00b7 ' + esc(e.title) : '') + '</h3>' +
            (e.date ? '<p class="pw-muted">' + esc(dayLabel(e.date)) + '</p>' : '') +
            '<ul>' + (e.items || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></section>';
        }).join('') +
        '<p class="pw-eng-trust">Free forever \u00b7 No login \u00b7 No payment</p>' +
        '<div class="pw-eng-actions"><button type="button" class="pw-button pw-button-primary" data-eng-close>Start studying</button></div>');
      if (markSeen && release()) lsSet(SEEN_KEY, release());
      return dialog;
    };
    fetch('./data/whats-new.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error(String(r.status))); })
      .then(render).catch(function () { render(FALLBACK_NEWS); });
  }
  function copyText(text, okMsg) {
    var done = function (ok) { toast(ok ? okMsg : 'Copy did not work here \u2014 select the text and copy it manually.'); return ok; };
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).then(function () { return done(true); }).catch(function () { return done(fallbackCopy(text)); });
    return Promise.resolve(done(fallbackCopy(text)));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy') === true; } catch (_) {}
    ta.remove(); return ok;
  }
  function reportContext(extra) {
    var topic = document.querySelector('#single-topic-title')?.textContent?.trim();
    return { topic: topic || '', route: location.hash || '#/home', version: release(), extra: extra || '' };
  }
  function showReport(extra) {
    var ctx = reportContext(extra);
    var dialog = openDialog('Report an error',
      '<div class="pw-eng-head"><h2>Report an error</h2><button type="button" class="pw-button" data-eng-close aria-label="Close report form">\u00d7</button></div>' +
      '<p class="pw-muted">Describe the mistake. We will prepare a short report you can copy and paste wherever you contact the maintainer \u2014 nothing is sent automatically and no account is needed.</p>' +
      (ctx.topic ? '<p class="pw-muted">Topic: <strong>' + esc(ctx.topic) + '</strong></p>' : '') +
      '<label class="pw-eng-label">What is wrong?<textarea data-eng-report rows="4" maxlength="1200" placeholder="Example: The answer marked correct should be B, because\u2026"></textarea></label>' +
      '<p class="pw-muted" data-eng-report-status role="status"></p>' +
      '<div class="pw-eng-actions"><button type="button" class="pw-button" data-eng-close>Cancel</button>' +
      '<button type="button" class="pw-button pw-button-primary" data-eng-copy-report>Copy report text</button></div>');
    dialog.querySelector('[data-eng-copy-report]').onclick = function () {
      var text = dialog.querySelector('[data-eng-report]').value.trim();
      var status = dialog.querySelector('[data-eng-report-status]');
      if (!text) { status.textContent = 'Please describe the error first.'; return; }
      var report = ['Political World \u2014 error report',
        'Version: ' + (ctx.version || 'unknown'),
        'Date (IST): ' + todayIST(),
        'Page: ' + location.origin + location.pathname + ctx.route,
        ctx.topic ? 'Topic: ' + ctx.topic : null,
        ctx.extra ? 'Item: ' + ctx.extra : null,
        'Problem: ' + text].filter(Boolean).join('\n');
      copyText(report, 'Report copied \u2014 paste it wherever you contact the maintainer.')
        .then(function (ok) { status.textContent = ok ? 'Report copied. Paste it wherever you contact the maintainer.' : 'Copy failed \u2014 your text is still in the box above.'; });
    };
  }

  /* ---------- Home Today card ---------- */
  function todayStats() {
    var sem = semester(), w = workspace(), today = todayIST();
    var due = (w.cards || []).filter(function (c) { return c.campus === campus() && c.due <= today; }).length;
    var plan = planFor(sem), target = null, countdown = null;
    if (plan) {
      var ids = (plan.today && plan.today.date === today && Array.isArray(plan.today.ids)) ? plan.today.ids : null;
      if (ids) {
        var doneIds = new Set(plan.completed || []);
        var firstOpen = ids.find(function (id) { return !doneIds.has(id); });
        var label = '';
        try { label = firstOpen ? (JSON.parse(firstOpen)[2] || '') : ''; } catch (_) {}
        target = { done: ids.filter(function (id) { return doneIds.has(id); }).length, total: ids.length, next: label };
      }
      var allPins = pins();
      if (plan.pin && plan.pin.date >= today && Array.isArray(allPins[plan.pin.date]) && allPins[plan.pin.date].includes(plan.pin.text)) {
        countdown = { date: plan.pin.date, text: plan.pin.text, days: Math.round(serial(plan.pin.date) - serial(today)) };
      }
    }
    return { sem: sem, due: due, cards: (w.cards || []).filter(function (c) { return c.campus === campus(); }).length,
      target: target, countdown: countdown, coverage: coverage(sem), weak: weakTopic(), streak: updateStreak() };
  }
  function mountToday() {
    var host = document.querySelector('.pw-home .pw-desk-primary');
    if (!host) return;
    var s = todayStats();
    var signature = JSON.stringify([s.sem, s.due, s.cards, s.target, s.countdown, s.coverage, s.weak?.label, s.weak?.accuracy, s.streak, release()]);
    var existing = host.querySelector('#pwTodayCard');
    if (existing && existing.dataset.signature === signature) return;
    var streakLine = s.streak.count > 0
      ? s.streak.count + '-day study streak' + (s.streak.activeToday ? ' \u00b7 studied today' : ' \u00b7 a short session today keeps it going') + (s.streak.grace ? ' \u00b7 grace day included, no penalty' : '')
      : 'No streak yet \u2014 finish one MCQ session, review a card, or complete a planner topic to start, gently.';
    var targetLine = s.target
      ? (s.target.total === 0 ? 'Planner target for today is empty.' :
         s.target.done + '/' + s.target.total + ' planner topics done today' + (s.target.next ? ' \u00b7 next: ' + s.target.next : ' \u00b7 today\u2019s target complete'))
      : 'No planner target for today yet \u2014 open the planner to set one.';
    var examLine = s.countdown
      ? (s.countdown.days === 0 ? 'Exam/target is today' : 'Exam/target in ' + s.countdown.days + ' day' + (s.countdown.days === 1 ? '' : 's')) + ' \u00b7 ' + dayLabel(s.countdown.date) + ' \u00b7 ' + s.countdown.text
      : 'No exam date pinned \u2014 pin one in your calendar/planner. No date is assumed for you.';
    var coverageLine = s.coverage
      ? 'Semester ' + s.sem + ' coverage: ' + s.coverage.pct + '% (' + s.coverage.done + '/' + s.coverage.total + ' units marked read)'
      : 'Coverage will appear here as you mark units read.';
    var weakLine = s.weak
      ? 'Weakest recent topic: ' + s.weak.label + ' (' + s.weak.accuracy + '% \u00b7 ' + s.weak.wrong + ' missed' + (s.weak.attempted < 3 ? ' \u00b7 small sample' : '') + ')'
      : 'No weak topic yet \u2014 complete an MCQ session and your priorities will appear here.';
    var primary = s.due > 0 ? ['#/tools/learning', 'Start today\u2019s revision (' + s.due + ' due)']
      : (s.target && s.target.done < s.target.total ? ['#/tools/learning', 'Open today\u2019s planner target'] : ['#/mcq', 'Practise MCQs']);
    var card = document.createElement('section');
    card.id = 'pwTodayCard'; card.className = 'pw-panel pw-eng-today'; card.dataset.signature = signature;
    card.setAttribute('aria-labelledby', 'pwTodayTitle');
    card.innerHTML =
      '<div class="pw-eng-head"><div><p class="pw-eng-eyebrow">Today</p><h2 id="pwTodayTitle">Your next step</h2></div>' +
      '<span class="pw-eng-streak" aria-label="Study streak">' + esc(s.streak.count > 0 ? s.streak.count + ' day' + (s.streak.count === 1 ? '' : 's') : 'Start today') + '</span></div>' +
      '<p class="pw-eng-trust">Free forever \u00b7 No login \u00b7 No payment \u00b7 Saved on this device</p>' +
      '<ul class="pw-eng-lines">' +
      '<li><strong>' + s.due + ' revision card' + (s.due === 1 ? '' : 's') + ' due</strong>' + (s.cards ? ' of ' + s.cards + ' saved' : ' \u2014 create your first from a note or a missed MCQ') + '</li>' +
      '<li>' + esc(targetLine) + '</li><li>' + esc(examLine) + '</li>' +
      '<li>' + esc(coverageLine) + '</li><li>' + esc(weakLine) + '</li><li>' + esc(streakLine) + '</li></ul>' +
      (s.coverage ? '<progress class="pw-eng-progress" max="100" value="' + s.coverage.pct + '" aria-label="Semester coverage">' + s.coverage.pct + '%</progress>' : '') +
      '<div class="pw-eng-actions">' +
      '<button type="button" class="pw-button pw-button-primary" data-eng-go="' + primary[0] + '">' + esc(primary[1]) + '</button>' +
      '<button type="button" class="pw-button" data-eng-go="#/tools/learning">Planner &amp; revision</button>' +
      '<button type="button" class="pw-button" data-eng-go="#/insights">Weak topics</button>' +
      '<button type="button" class="pw-button" data-eng-whatsnew>What\u2019s new</button>' +
      '<button type="button" class="pw-button" data-eng-report>Report an error</button></div>' +
      '<p id="pwEngStatus" class="pw-muted" role="status"></p>';
    card.querySelectorAll('[data-eng-go]').forEach(function (b) { b.onclick = function () { location.hash = b.dataset.engGo; }; });
    card.querySelector('[data-eng-whatsnew]').onclick = function () { showWhatsNew(true); };
    card.querySelector('[data-eng-report]').onclick = function () { showReport('Home / Today card'); };
    if (existing) existing.replaceWith(card);
    else {
      var heading = host.querySelector('.pw-dashboard-heading');
      if (heading) heading.after(card); else host.prepend(card);
    }
  }

  /* ---------- reader: copy topic link + report ---------- */
  function mountReader() {
    document.querySelectorAll('.pw-topic-topbar').forEach(function (bar) {
      if (bar.querySelector('[data-eng-copy-topic]')) return;
      var copy = document.createElement('button');
      copy.type = 'button'; copy.className = 'pw-button'; copy.dataset.engCopyTopic = ''; copy.textContent = 'Copy topic link';
      copy.onclick = function () {
        var url = location.href;
        if (navigator.share) {
          navigator.share({ title: document.querySelector('#single-topic-title')?.textContent?.trim() || 'Political World topic', url: url })
            .catch(function (e) { if (e?.name !== 'AbortError') copyText(url, 'Topic link copied'); });
        } else copyText(url, 'Topic link copied');
      };
      var report = document.createElement('button');
      report.type = 'button'; report.className = 'pw-button'; report.dataset.engReportTopic = ''; report.textContent = 'Report an error';
      report.onclick = function () { showReport('Notes topic'); };
      bar.append(copy, report);
    });
  }

  /* ---------- wrong MCQ -> flashcard bridge ---------- */
  function addCardsFromMissed(items) {
    var SL = root.PWStudyLearning;
    if (!SL?.load || !SL?.save || !SL?.newCard) { toast('Revision cards are unavailable right now.'); return 0; }
    var data = SL.load(), added = 0, skipped = 0;
    items.slice(0, 30).forEach(function (it) {
      var id = 'mcq-' + String(it.id || '').slice(0, 180);
      if (data.cards.some(function (c) { return c.id === id; })) { skipped++; return; }
      if (data.cards.length >= 2500) { skipped++; return; }
      var question = String(it.q || '').trim().slice(0, 500);
      var correct = Array.isArray(it.opts) ? String(it.opts[it.ans] || '') : '';
      var answer = ('Correct answer: ' + correct + (it.exp ? '\n' + String(it.exp) : '')).trim().slice(0, 2000);
      if (!question || !answer) { skipped++; return; }
      var card = SL.newCard(campus(), question, answer, null);
      card.id = id;
      data.cards.push(card); added++;
    });
    if (added && !SL.save(data)) { toast('Could not save revision cards on this device.'); return 0; }
    updateStreak();
    toast(added ? added + ' missed question' + (added === 1 ? '' : 's') + ' added to revision \u2014 due today.' :
      'Those questions are already in your revision deck.');
    return added;
  }
  function mountMcqResults() {
    var card = document.querySelector('.mq-card');
    if (!card || card.querySelector('[data-eng-missed]') || !/Session complete/.test(card.querySelector('h2')?.textContent || '')) return;
    var session = lsGet('pwMcqSessionV1', null);
    if (!session?.done || !Array.isArray(session.items)) return;
    updateStreak();
    var wrong = session.items.filter(function (it) { return session.answers?.[it.id] !== undefined && session.answers[it.id] !== it.ans; });
    var row = document.createElement('div');
    row.className = 'pw-eng-actions pw-eng-mcq-actions';
    row.innerHTML = (wrong.length
      ? '<button type="button" class="pw-button pw-button-primary" data-eng-missed>Add ' + Math.min(wrong.length, 30) + ' missed to revision flashcards</button>'
      : '<span class="pw-muted" data-eng-missed>No missed questions to add \u2014 well done.</span>') +
      '<button type="button" class="pw-button" data-eng-report-mcq>Report an error in a question</button>';
    var anchor = card.querySelector('.mq-label') || card.lastElementChild;
    if (anchor) anchor.before(row); else card.append(row);
    row.querySelector('button[data-eng-missed]')?.addEventListener('click', function (e) {
      var n = addCardsFromMissed(wrong);
      if (n) e.currentTarget.textContent = n + ' added \u2014 open Planner & revision from Home';
    });
    row.querySelector('[data-eng-report-mcq]').onclick = function () { showReport('MCQ practice session ' + (session.date || '')); };
    /* Per-question add buttons inside each wrong review entry. */
    var details = card.querySelectorAll('details');
    session.items.forEach(function (it, i) {
      var isWrong = session.answers?.[it.id] !== undefined && session.answers[it.id] !== it.ans;
      var body = details[i]?.querySelector('.mq-review-body');
      if (!isWrong || !body || body.querySelector('[data-eng-one]')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'pw-button'; b.dataset.engOne = ''; b.textContent = 'Add this question to revision';
      b.onclick = function () { if (addCardsFromMissed([it])) b.textContent = 'Added to revision'; };
      body.append(document.createElement('br'), b);
    });
  }

  /* ---------- weak-topic actions in Practice insights ---------- */
  function mountInsights() {
    document.querySelectorAll('.pw-insight-row').forEach(function (row) {
      if (row.querySelector('[data-eng-weak]')) return;
      var label = row.querySelector('strong')?.textContent?.trim() || '';
      var small = row.querySelector('small')?.textContent || '';
      var category = small.includes('\u00b7') ? small.split('\u00b7')[0].trim() : label;
      if (!label) return;
      var wrap = document.createElement('div');
      wrap.className = 'pw-eng-actions pw-eng-weak-actions'; wrap.dataset.engWeak = '';
      wrap.innerHTML =
        '<button type="button" class="pw-button" data-eng-weak-practise>Practise ' + esc(category) + '</button>' +
        '<button type="button" class="pw-button" data-eng-weak-notes>Find in notes</button>' +
        '<button type="button" class="pw-button" data-eng-weak-card>Add revision reminder</button>';
      wrap.querySelector('[data-eng-weak-practise]').onclick = function () {
        try { root.PWMCQ?.openAnalyticsPractice?.(category); } catch (_) { location.hash = '#/mcq'; }
      };
      wrap.querySelector('[data-eng-weak-notes]').onclick = function () {
        var input = document.getElementById('globalSearch');
        if (input) { input.focus(); input.value = label; input.dispatchEvent(new Event('input', { bubbles: true })); }
        else toast('Use search at the top to find notes on ' + label + '.');
      };
      wrap.querySelector('[data-eng-weak-card]').onclick = function (e) {
        var SL = root.PWStudyLearning;
        if (!SL?.load || !SL?.save || !SL?.newCard) { toast('Revision cards are unavailable right now.'); return; }
        var data = SL.load();
        var question = ('Recall the key points: ' + label).slice(0, 500);
        if (data.cards.some(function (c) { return c.campus === campus() && c.question === question; })) { toast('That revision reminder already exists.'); return; }
        var answer = ('Category: ' + category + '. ' + small + '\nRevise this topic in your notes, then write its key points from memory before checking.').slice(0, 2000);
        data.cards.push(SL.newCard(campus(), question, answer, null));
        if (SL.save(data)) { e.currentTarget.textContent = 'Reminder added'; toast('Revision reminder added \u2014 due today.'); }
        else toast('Could not save on this device.');
      };
      row.append(wrap);
    });
  }

  /* ---------- Settings trust / What's New / report ---------- */
  function mountSettings() {
    var anchor = document.getElementById('pwAppUpdateSettings');
    if (!anchor || document.getElementById('pwEngSettings')) return;
    var streak = streakCount(streakData().days);
    var section = document.createElement('section');
    section.id = 'pwEngSettings'; section.className = 'pw-panel pw-tools-card pw-eng-settings';
    section.setAttribute('aria-labelledby', 'pwEngSettingsTitle');
    section.innerHTML = '<h2 id="pwEngSettingsTitle">Free forever \u00b7 No login</h2>' +
      '<p class="pw-muted">Political World is free, with no login, no payment and no ads. Your progress, flashcards and streak are saved only on this device' +
      (streak.count ? ' \u00b7 current streak: ' + streak.count + ' day' + (streak.count === 1 ? '' : 's') + (streak.grace ? ' (grace day included)' : '') : '') + '.</p>' +
      '<div class="pw-eng-actions"><button type="button" class="pw-button" data-eng-whatsnew>What\u2019s new</button>' +
      '<button type="button" class="pw-button" data-eng-report>Report an error</button></div>';
    section.querySelector('[data-eng-whatsnew]').onclick = function () { showWhatsNew(true); };
    section.querySelector('[data-eng-report]').onclick = function () { showReport('Settings'); };
    anchor.after(section);
  }


  /* Floating What's New notification: dismissible, remembers version, never a permanent panel */
  function mountWhatsNewToast() {
    if (!document.querySelector('.pw-home')) { var old=document.querySelector('#pwWhatsNewToast'); if(old) old.remove(); return; }
    if (!release() || lsGet(SEEN_KEY, null) === release()) return;
    if (document.querySelector('#pwWhatsNewToast') || document.querySelector('dialog[open]')) return;
    fetch('./data/whats-new.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error(String(r.status))); })
      .then(function (entries) {
        if (!document.querySelector('.pw-home') || document.querySelector('#pwWhatsNewToast')) return;
        var e = (Array.isArray(entries) && entries[0]) || FALLBACK_NEWS[0];
        var toast = document.createElement('div');
        toast.id = 'pwWhatsNewToast'; toast.className = 'pw-eng-toast'; toast.setAttribute('role', 'status');
        toast.innerHTML = '<div class="pw-eng-toast-text"><strong>What\u2019s new \u00b7 v' + esc(e.version || release()) + '</strong>' +
          '<span>' + esc(e.title || (e.items && e.items[0]) || 'Political World updated') + '</span></div>' +
          '<button type="button" class="pw-button pw-button-primary" data-eng-toast-view>View</button>' +
          '<button type="button" class="pw-eng-toast-close" data-eng-toast-close aria-label="Dismiss what\u2019s new notification">\u00d7</button>';
        toast.querySelector('[data-eng-toast-close]').onclick = function () { lsSet(SEEN_KEY, release()); toast.remove(); };
        toast.querySelector('[data-eng-toast-view]').onclick = function () { toast.remove(); showWhatsNew(true); };
        document.body.append(toast);
      }).catch(function () {});
  }

  /* ---------- scan / boot ---------- */
  var scanTimer = null, autoNewsTried = false;
  function scan() {
    try { var tc=document.querySelector('#pwTodayCard'); if(tc) tc.remove(); } catch (_) {}
    try { mountReader(); } catch (_) {}
    try { mountMcqResults(); } catch (_) {}
    try { mountInsights(); } catch (_) {}
    try { mountSettings(); } catch (_) {}
    try { mountWhatsNewToast(); } catch (_) {}

  }
  function scheduleScan() { clearTimeout(scanTimer); scanTimer = setTimeout(scan, 160); }
  root.PWEngagement = {
    todayIST: todayIST, streakCount: function () { return streakCount(streakData().days); },
    showWhatsNew: function () { showWhatsNew(true); }, showReport: showReport,
    exportState: function () { return { streak: streakData(), whatsNewSeen: lsGet(SEEN_KEY, null) }; },
    validateState: function (v) {
      if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('Engagement data is damaged.');
      if (v.streak != null && (!v.streak || !Array.isArray(v.streak.days) || v.streak.days.length > 366 ||
          v.streak.days.some(function (d) { return !/^\d{4}-\d{2}-\d{2}$/.test(d); }))) throw new Error('Streak data is damaged.');
      return v;
    },
    restoreState: function (v) {
      this.validateState(v);
      if (v.streak) lsSet(STREAK_KEY, v.streak);
      if (v.whatsNewSeen != null) lsSet(SEEN_KEY, v.whatsNewSeen);
      scheduleScan();
    },
    _test: { streakCount: streakCount, todayIST: todayIST, plusDays: plusDays }
  };
  function boot() {
    updateStreak(); scan();
    new MutationObserver(scheduleScan).observe(document.body, { childList: true, subtree: true });
    root.addEventListener('hashchange', scheduleScan);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { updateStreak(); scheduleScan(); } });
    setInterval(function () { if (!document.hidden) { updateStreak(); scheduleScan(); } }, 30000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
