(function () {
  'use strict';

  var D = window.PLAN_DATA;
  var WEEKS = D.weeks;

  var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  var CHEVRON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  var FLAG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 21V3.5"/><path d="M5.5 4.2h11.2l-1.7 3.7 1.7 3.7H5.5"/></svg>';

  var DAY_MS = 86400000;
  var WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  var WEEK_BY_ID = {};
  var STAGE_BY_WEEK = {};
  var DAY_INFO = {};

  WEEKS.forEach(function (w) {
    WEEK_BY_ID[w.id] = w;
    w.days.forEach(function (d, i) {
      DAY_INFO[w.id + '-' + i] = { week: w, day: d, index: i };
    });
    var stage = null;
    for (var s = 0; s < D.stages.length; s++) {
      if (D.stages[s].weeks.indexOf(w.id) !== -1) { stage = D.stages[s]; break; }
    }
    STAGE_BY_WEEK[w.id] = stage;
  });

  var TOTAL_DAYS = 0;
  WEEKS.forEach(function (w) {
    w.days.forEach(function (d) { TOTAL_DAYS += d.span || 1; });
  });

  /* ---------- storage ---------- */

  var bridge = window.PlanStore || null;

  function readState() {
    var raw = '';
    try {
      if (bridge && typeof bridge.get === 'function') raw = bridge.get('plan_state') || '';
    } catch (e) { raw = ''; }
    if (!raw) {
      try { raw = localStorage.getItem('plan_state') || ''; } catch (e) { raw = ''; }
    }
    try {
      var o = raw ? JSON.parse(raw) : {};
      return { done: o.done || {}, ms: o.ms || {} };
    } catch (e) {
      return { done: {}, ms: {} };
    }
  }

  function save() {
    var payload = JSON.stringify({ v: 1, done: state.done, ms: state.ms, updated: Date.now() });
    try {
      if (bridge && typeof bridge.set === 'function') {
        bridge.set('plan_state', payload);
        return;
      }
    } catch (e) { /* fall through */ }
    try { localStorage.setItem('plan_state', payload); } catch (e) { /* ignore */ }
  }

  var saved = readState();
  var state = {
    tab: 'today',
    route: 'main',
    weekId: null,
    filter: 0,
    dayCursor: null,
    done: saved.done,
    ms: saved.ms
  };

  /* ---------- date helpers ---------- */

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function iso(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function parseISO(s) {
    var p = s.split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  function startOfToday() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  var DATE_OVERRIDE = null;

  function todayISO() {
    return DATE_OVERRIDE || iso(startOfToday());
  }

  var TODAY = todayISO();

  function fmtShort(s) {
    var d = parseISO(s);
    return (d.getMonth() + 1) + '/' + pad(d.getDate());
  }

  function fmtCN(s) {
    var d = parseISO(s);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  function fmtMD(s) {
    var d = parseISO(s);
    return (d.getMonth() + 1) + '/' + d.getDate();
  }

  function weekdayCN(s) { return WEEKDAYS[parseISO(s).getDay()]; }

  function daysBetween(a, b) {
    return Math.round((parseISO(b).getTime() - parseISO(a).getTime()) / DAY_MS);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function dayContains(day, dateStr) {
    return dateStr >= day.d && dateStr <= (day.lend || day.d);
  }

  function weekContains(week, dateStr) {
    return dateStr >= week.start && dateStr <= week.end;
  }

  function currentWeek() {
    for (var i = 0; i < WEEKS.length; i++) {
      if (weekContains(WEEKS[i], TODAY)) return WEEKS[i];
    }
    return null;
  }

  function focusInfo(dateStr) {
    var date = dateStr || TODAY;
    var wk = null;
    for (var i = 0; i < WEEKS.length; i++) {
      if (weekContains(WEEKS[i], date)) { wk = WEEKS[i]; break; }
    }
    if (wk) {
      var day = null;
      for (var j = 0; j < wk.days.length; j++) {
        if (dayContains(wk.days[j], date)) { day = wk.days[j]; break; }
      }
      return { week: wk, day: day || wk.days[0], isToday: date === TODAY, date: date, phase: '' };
    }
    if (date < WEEKS[0].start) {
      return { week: WEEKS[0], day: WEEKS[0].days[0], isToday: false, date: date, phase: 'before' };
    }
    var last = WEEKS[WEEKS.length - 1];
    return { week: last, day: last.days[last.days.length - 1], isToday: false, date: date, phase: 'after' };
  }

  function shiftDate(dateStr, delta) {
    var d = parseISO(dateStr);
    return iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta));
  }

  function focusDate() {
    return state.dayCursor || TODAY;
  }

  function daysLeft() {
    var diff = Math.round((parseISO(D.meta.end).getTime() - parseISO(TODAY).getTime()) / DAY_MS);
    return Math.max(0, diff);
  }

  /* ---------- progress ---------- */

  function dayId(week, index) { return week.id + '-' + index; }

  function weekDoneDays(week) {
    var n = 0;
    week.days.forEach(function (d, i) {
      if (state.done[dayId(week, i)]) n += d.span || 1;
    });
    return n;
  }

  function weekTotalDays(week) {
    var n = 0;
    week.days.forEach(function (d) { n += d.span || 1; });
    return n;
  }

  function stats() {
    var done = 0;
    WEEKS.forEach(function (w) { done += weekDoneDays(w); });
    return {
      done: done,
      total: TOTAL_DAYS,
      pct: Math.round((done / TOTAL_DAYS) * 100)
    };
  }

  function nextMilestone() {
    for (var i = 0; i < D.milestones.length; i++) {
      if (!state.ms['m' + i]) return { index: i, m: D.milestones[i] };
    }
    return null;
  }

  /* ---------- small ui helpers ---------- */

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1700);
  }

  function vibrate(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms || 6); } catch (e) { /* ignore */ }
  }

  function scrollTop() {
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
  }

  /* ---------- header ---------- */

  function updateBar() {
    var back = document.getElementById('backBtn');
    var brand = document.getElementById('brandMark');
    var title = document.getElementById('barTitle');
    var sub = document.getElementById('barSub');
    var pill = document.getElementById('barPill');

    if (state.route === 'week') {
      var w = WEEK_BY_ID[state.weekId];
      var stage = STAGE_BY_WEEK[w.id];
      back.hidden = false;
      brand.hidden = true;
      title.textContent = w.id + ' 周计划';
      sub.textContent = fmtShort(w.start) + ' – ' + fmtShort(w.end) + ' · 第 ' + stage.id + ' 阶段';
      pill.textContent = weekDoneDays(w) + '/' + weekTotalDays(w) + ' 天';
      pill.className = 'bar-pill';
      return;
    }

    back.hidden = true;
    brand.hidden = false;
    pill.className = 'bar-pill';

    if (state.tab === 'today') {
      var f = focusInfo(focusDate());
      title.textContent = '求职计划';
      sub.textContent = state.dayCursor ? fmtCN(f.date) + ' ' + weekdayCN(f.date) : 'Java 全栈 · 26 周';
      if (f.phase === 'before') pill.textContent = '未开始';
      else if (f.phase === 'after') pill.textContent = '26 周';
      else pill.textContent = f.week.id;
    } else if (state.tab === 'plan') {
      title.textContent = '全部计划';
      sub.textContent = '5 个阶段 · 26 周 · ' + TOTAL_DAYS + ' 天';
      pill.textContent = stats().pct + '%';
    } else {
      title.textContent = '更多';
      sub.textContent = '里程碑 · 资源 · 复盘';
      pill.textContent = stats().done + ' 天';
      pill.className = 'bar-pill pill-gold';
    }
  }

  /* ---------- render: today ---------- */

  function renderToday() {
    var f = focusInfo(focusDate());
    var wk = f.week;
    var date = f.date;
    var stage = STAGE_BY_WEEK[wk.id];
    var idx = wk.days.indexOf(f.day);
    var id = dayId(wk, idx);
    var done = !!state.done[id];
    var outIsReal = f.day.out && f.day.out !== '—';
    var title = outIsReal ? f.day.out : (f.day.learn || f.day.out || '今天休息');
    var learn = outIsReal ? (f.day.learn || '') : '';
    var s = stats();
    var left = daysLeft();

    var eyebrow;
    if (f.phase === 'before') {
      eyebrow = '计划未开始 · 距开始 ' + Math.max(0, daysBetween(date, wk.start)) + ' 天';
    } else if (f.phase === 'after') {
      eyebrow = '26 周计划已走完 · 回头看看走了多远';
    } else {
      eyebrow = fmtCN(date) + ' ' + weekdayCN(date) + ' · ' + wk.id;
    }

    var weekLabel = f.phase === 'before' ? '首周计划' : (f.phase === 'after' ? '最后一周' : (wk === currentWeek() ? '本周计划' : '当周计划'));
    var weekPct = Math.round((weekDoneDays(wk) / weekTotalDays(wk)) * 100);

    var html = '';
    html += '<section class="hero' + (done ? ' is-done' : '') + '">';
    html += '<div class="hero-top"><span>' + esc(eyebrow) + '</span><span class="hero-week">第 ' + stage.id + ' 阶段</span></div>';
    html += '<h1>' + esc(title) + '</h1>';
    if (learn) html += '<div class="hero-learn">' + esc(learn) + '</div>';
    html += '<div class="hero-foot">';
    html += '<span>本周 <b>' + weekDoneDays(wk) + '</b>/' + weekTotalDays(wk) + ' 天 · ' + (done ? '已完成，轻点可取消' : '轻点右侧打勾') + '</span>';
    html += '<button type="button" class="hero-check' + (done ? ' done' : '') + '" data-day="' + id + '" aria-label="' + (done ? '取消完成' : '标记今天完成') + '" aria-pressed="' + done + '">' + CHECK_ICON + '</button>';
    html += '</div></section>';

    html += '<div class="day-hint"><span>' + (date === TODAY ? '左右滑动查看前后日期' : '正在查看 ' + esc(fmtCN(date)) + ' ' + esc(weekdayCN(date))) + '</span>';
    if (date !== TODAY) html += '<button type="button" class="day-today" data-action="go-today">回到今天</button>';
    html += '</div>';

    html += '<div class="stats">';
    html += '<div class="stat"><div class="stat-value">' + s.done + '<span>/ ' + s.total + ' 天</span></div><div class="stat-label">已完成</div></div>';
    html += '<div class="stat"><div class="stat-value accent">' + s.pct + '<span>%</span></div><div class="stat-label">总进度</div></div>';
    html += '<div class="stat"><div class="stat-value gold">' + left + '<span>天</span></div><div class="stat-label">距 5/30</div></div>';
    html += '</div>';

    html += '<div class="sec-head"><span class="sec-title">' + weekLabel + '</span><button type="button" class="sec-action" data-week="' + wk.id + '">完整周计划' + CHEVRON_ICON + '</button></div>';
    html += weekCardHTML(wk);

    if (wk.algo && wk.algo.length) html += algoHTML(wk);

    var nm = nextMilestone();
    if (nm) {
      html += '<button type="button" class="next-ms" data-action="go-more">';
      html += '<span class="next-ms-flag">' + FLAG_ICON + '</span>';
      html += '<span class="next-ms-body"><span class="next-ms-label">' + (f.phase === 'after' ? '待完成里程碑' : '下一个里程碑') + ' · ' + fmtMD(nm.m.date) + '</span><span class="next-ms-text">' + esc(nm.m.text) + '</span></span>';
      html += CHEVRON_ICON;
      html += '</button>';
    } else {
      html += '<div class="panel"><div class="panel-title">所有里程碑已完成</div><div class="week-count" style="margin-top:6px">去投递、面试，把计划变成 offer。</div></div>';
    }

    return html;
  }

  /* ---------- render: week card / algo ---------- */

  function weekCardHTML(w) {
    var done = weekDoneDays(w);
    var total = weekTotalDays(w);
    var pct = Math.round((done / total) * 100);
    var now = weekContains(w, TODAY);

    var html = '<button type="button" class="week-card" data-week="' + w.id + '">';
    html += '<span class="week-top"><span class="week-id">' + w.id + '</span><span class="week-range">' + fmtShort(w.start) + ' – ' + fmtShort(w.end) + '</span>';
    if (now) html += '<span class="week-now">本周</span>';
    html += '</span>';
    html += '<span class="week-title">' + esc(w.title) + '</span>';
    html += '<span class="week-bottom"><span class="progress"><i style="width:' + pct + '%"></i></span><span class="week-count">' + done + '/' + total + ' 天</span>' + CHEVRON_ICON.replace('<svg ', '<svg class="week-arrow" ') + '</span>';
    html += '</button>';
    return html;
  }

  function algoHTML(w) {
    var html = '<div class="panel">';
    html += '<div class="panel-head"><span class="panel-title">本周算法</span><span class="count-badge">' + w.algo.length + ' 题</span></div>';
    html += '<div class="algo-list">';
    html += w.algo.map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('');
    html += '</div></div>';
    return html;
  }

  /* ---------- render: plan ---------- */

  function renderPlan() {
    var s = stats();
    var html = '';

    html += '<div class="overall"><span class="progress"><i style="width:' + s.pct + '%"></i></span><span class="overall-text">' + s.done + '/' + s.total + ' 天 · ' + s.pct + '%</span></div>';

    html += '<div class="chips">';
    html += '<button type="button" class="chip' + (state.filter === 0 ? ' active' : '') + '" data-filter="0">全部</button>';
    D.stages.forEach(function (st) {
      html += '<button type="button" class="chip' + (state.filter === st.id ? ' active' : '') + '" data-filter="' + st.id + '">' + esc(st.short) + '</button>';
    });
    html += '</div>';

    D.stages.forEach(function (st) {
      if (state.filter && state.filter !== st.id) return;

      var weeks = st.weeks.map(function (id) { return WEEK_BY_ID[id]; });
      var total = 0;
      var done = 0;
      weeks.forEach(function (w) { total += weekTotalDays(w); done += weekDoneDays(w); });

      html += '<section class="stage">';
      html += '<div class="stage-head"><span class="stage-idx">' + st.id + '</span><span class="stage-info"><span class="stage-name">' + esc(st.name) + '</span><span class="stage-meta">' + esc(st.period) + ' · ' + weeks.length + ' 周</span></span><span class="stage-count">' + done + '/' + total + ' 天</span></div>';
      if (st.note) html += '<div class="note"><span>' + esc(st.note) + '</span></div>';
      weeks.forEach(function (w) { html += weekCardHTML(w); });
      html += '</section>';
    });

    return html;
  }

  /* ---------- render: week detail ---------- */

  function renderWeek(w) {
    var wi = WEEKS.indexOf(w);
    var stage = STAGE_BY_WEEK[w.id];
    var done = weekDoneDays(w);
    var total = weekTotalDays(w);
    var pct = Math.round((done / total) * 100);
    var html = '';

    html += '<section class="week-hero">';
    html += '<div class="week-hero-top"><span>第 ' + stage.id + ' 阶段 · ' + esc(stage.short) + '</span><span>' + fmtShort(w.start) + ' – ' + fmtShort(w.end) + '</span></div>';
    html += '<div class="week-hero-main"><div class="week-hero-text"><h1>' + esc(w.title) + '</h1><p>已完成 ' + done + ' / ' + total + ' 天' + (done === total ? ' · 完美收官' : (done === 0 ? ' · 从今天开始' : '')) + '</p></div>';
    html += ringHTML(pct, 58);
    html += '</div></section>';

    if (w.note) html += '<div class="note"><span>' + esc(w.note) + '</span></div>';

    w.days.forEach(function (d, i) {
      html += dayHTML(w, d, i);
    });

    if (w.algo && w.algo.length) html += algoHTML(w);

    var prev = wi > 0 ? WEEKS[wi - 1] : null;
    var next = wi < WEEKS.length - 1 ? WEEKS[wi + 1] : null;

    html += '<div class="week-nav">';
    html += prev
      ? '<button type="button" class="week-nav-btn" data-week="' + prev.id + '">← ' + prev.id + '</button>'
      : '<span></span>';
    html += next
      ? '<button type="button" class="week-nav-btn" data-week="' + next.id + '">' + next.id + ' →</button>'
      : '<span></span>';
    html += '</div>';

    return html;
  }

  function dayHTML(w, d, i) {
    var id = dayId(w, i);
    var done = !!state.done[id];
    var solo = !d.learn;
    var out = d.out && d.out !== '—'
      ? '<span class="day-out"><span class="arrow">→</span><span class="v">' + esc(d.out) + '</span></span>'
      : '';
    var learn = d.learn ? '<span class="day-learn">' + esc(d.learn) + '</span>' : '';

    return '<button type="button" class="day' + (done ? ' done' : '') + (solo ? ' solo' : '') + '" data-day="' + id + '" aria-pressed="' + done + '">'
      + '<span class="tick" aria-hidden="true">' + CHECK_ICON + '</span>'
      + '<span class="day-body"><span class="day-label">' + esc(d.label) + '</span>' + learn + out + '</span>'
      + '</button>';
  }

  function ringHTML(pct, size) {
    var r = (size / 2) - 4;
    var c = 2 * Math.PI * r;
    var off = c * (1 - pct / 100);
    var half = size / 2;
    return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px">'
      + '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<circle class="track" cx="' + half + '" cy="' + half + '" r="' + r + '"/>'
      + '<circle class="bar" cx="' + half + '" cy="' + half + '" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>'
      + '</svg><b>' + pct + '%</b></div>';
  }

  /* ---------- render: more ---------- */

  function renderMore() {
    var msDone = 0;
    D.milestones.forEach(function (m, i) { if (state.ms['m' + i]) msDone++; });

    var html = '';

    html += '<div class="plan-meta"><span>计划周期 <b>2026.11.30 — 2027.05.30</b></span><span><b>26 周</b> · ' + TOTAL_DAYS + ' 天</span></div>';

    html += '<div class="sec-head"><span class="sec-title">里程碑</span><span class="sec-action" style="cursor:default">' + msDone + ' / ' + D.milestones.length + '</span></div>';
    html += '<div class="milestone-list">';
    D.milestones.forEach(function (m, i) {
      var done = !!state.ms['m' + i];
      html += '<button type="button" class="milestone' + (done ? ' done' : '') + '" data-ms="m' + i + '" aria-pressed="' + done + '">';
      html += '<span class="tick" aria-hidden="true">' + CHECK_ICON + '</span>';
      html += '<span class="ms-main"><span class="ms-date">' + fmtMD(m.date) + '</span><span class="ms-text">' + esc(m.text) + '</span></span>';
      html += '</button>';
    });
    html += '</div>';

    html += '<div class="sec-head"><span class="sec-title">资源清单</span></div>';
    html += '<div class="res-card">';
    D.resources.forEach(function (r) {
      html += '<div class="res-row"><span class="res-cat">' + esc(r.cat) + '</span><span class="res-items">' + esc(r.items) + '</span></div>';
    });
    html += '</div>';

    html += '<div class="sec-head"><span class="sec-title">每周固定节奏</span></div>';
    [D.rhythm.semester, D.rhythm.winter].forEach(function (r) {
      html += '<div class="rhythm-card"><div class="rhythm-name">' + esc(r.name) + '</div>';
      r.rows.forEach(function (row) {
        html += '<div class="rhythm-row"><span class="rhythm-when">' + esc(row.when) + '</span><span class="rhythm-what">' + esc(row.what) + '</span></div>';
      });
      html += '</div>';
    });

    html += '<div class="sec-head"><span class="sec-title">怎么用这份表</span></div>';
    html += '<ul class="tips">';
    D.howto.forEach(function (t) { html += '<li>' + esc(t) + '</li>'; });
    html += '</ul>';

    html += '<div class="quote"><p>' + esc(D.quote) + '</p><span>写在 2026 年冬天</span></div>';

    html += '<button type="button" class="danger" data-action="reset">清空所有进度</button>';
    html += '<p class="foot-note">求职计划 v1.1.0 · 数据只保存在本机<br>离线可用，不会上传任何信息</p>';

    return html;
  }

  /* ---------- render root ---------- */

  var pendingRender = null;

  function cancelPending() {
    if (pendingRender) {
      clearTimeout(pendingRender);
      pendingRender = null;
    }
  }

  function scheduleRender() {
    cancelPending();
    pendingRender = setTimeout(function () {
      pendingRender = null;
      render(false);
    }, 150);
  }

  function render(animate, dir) {
    updateBar();
    document.body.classList.toggle('detail', state.route === 'week');
    document.body.classList.toggle('swipe-mode', state.route === 'main' && state.tab === 'today');

    var view = document.getElementById('view');
    var html;

    if (state.route === 'week' && WEEK_BY_ID[state.weekId]) {
      html = renderWeek(WEEK_BY_ID[state.weekId]);
    } else if (state.tab === 'plan') {
      html = renderPlan();
    } else if (state.tab === 'more') {
      html = renderMore();
    } else {
      html = renderToday();
    }

    view.innerHTML = html;

    view.classList.remove('screen', 'screen-next', 'screen-prev');
    if (animate) {
      void view.offsetWidth;
      view.classList.add(dir === 1 ? 'screen-next' : (dir === -1 ? 'screen-prev' : 'screen'));
    }

    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', state.route !== 'week' && tabs[i].getAttribute('data-tab') === state.tab);
    }
  }

  /* ---------- navigation ---------- */

  function setTab(tab) {
    cancelPending();
    state.tab = tab;
    state.route = 'main';
    state.weekId = null;
    if (tab === 'today') state.dayCursor = null;
    render(true);
    scrollTop();
  }

  function openWeek(id) {
    if (!WEEK_BY_ID[id]) return;
    cancelPending();
    state.route = 'week';
    state.weekId = id;
    render(true);
    scrollTop();
  }

  function goBack() {
    if (state.route !== 'week') return;
    cancelPending();
    state.route = 'main';
    state.weekId = null;
    render(true);
    scrollTop();
  }

  function navigateDay(delta) {
    var base = focusDate();
    var target = shiftDate(base, delta);
    var min = WEEKS[0].start;
    var max = WEEKS[WEEKS.length - 1].end;
    if (target < min) target = min;
    if (target > max) target = max;
    if (target === base) return false;
    state.dayCursor = target === TODAY ? null : target;
    cancelPending();
    render(true, delta);
    scrollTop();
    return true;
  }

  function goToday() {
    var from = focusDate();
    if (from === TODAY) return;
    state.dayCursor = null;
    cancelPending();
    render(true, from < TODAY ? 1 : -1);
    scrollTop();
  }

  window.__back = function () {
    if (state.route === 'week') { goBack(); return 'true'; }
    if (state.tab === 'today' && state.dayCursor) { goToday(); return 'true'; }
    if (state.tab !== 'today') { setTab('today'); return 'true'; }
    return 'false';
  };

  /* ---------- toggles ---------- */

  function toggleDay(el) {
    var id = el.getAttribute('data-day');
    if (!id || !DAY_INFO[id]) return;
    var on = !state.done[id];

    if (on) state.done[id] = true;
    else delete state.done[id];

    save();
    vibrate(on ? 8 : 4);

    el.classList.toggle('done', on);
    el.setAttribute('aria-pressed', String(on));

    var info = DAY_INFO[id];
    var hero = el.closest ? el.closest('.hero') : null;
    if (hero) hero.classList.toggle('is-done', on);

    if (on && weekDoneDays(info.week) === weekTotalDays(info.week)) {
      toast('本周全部完成，漂亮');
    } else if (!on && weekDoneDays(info.week) === 0 && state.route === 'week') {
      toast('已取消本周全部进度');
    }

    scheduleRender();
  }

  function toggleMilestone(el) {
    var id = el.getAttribute('data-ms');
    if (!id) return;
    var on = !state.ms[id];

    if (on) state.ms[id] = true;
    else delete state.ms[id];

    save();
    vibrate(on ? 10 : 4);

    if (on) {
      var idx = parseInt(id.slice(1), 10);
      var m = D.milestones[idx];
      toast(m ? '里程碑达成 · ' + fmtMD(m.date) : '里程碑达成');
    }

    render(false);
  }

  /* ---------- reset sheet ---------- */

  function openReset() {
    var ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">'
      + '<div class="sheet-title">清空所有进度？</div>'
      + '<p class="sheet-text">每日打勾和里程碑会全部重置，此操作无法撤销。计划内容本身不会受影响。</p>'
      + '<div class="sheet-actions"><button type="button" class="btn-ghost" data-act="close">取消</button><button type="button" class="btn-danger" data-act="confirm">清空</button></div>'
      + '</div>';

    ov.addEventListener('click', function (e) {
      if (e.target === ov) { ov.remove(); return; }
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      if (btn.getAttribute('data-act') === 'confirm') {
        state.done = {};
        state.ms = {};
        save();
        ov.remove();
        render(false);
        scrollTop();
        toast('进度已清空');
      } else {
        ov.remove();
      }
    });

    document.body.appendChild(ov);
  }

  /* ---------- events ---------- */

  document.getElementById('backBtn').addEventListener('click', goBack);

  document.getElementById('tabbar').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-tab]');
    if (!btn) return;
    var tab = btn.getAttribute('data-tab');
    if (tab === state.tab && state.route === 'main') {
      if (tab === 'today' && state.dayCursor) { goToday(); return; }
      scrollTop();
      return;
    }
    vibrate(4);
    setTab(tab);
  });

  document.getElementById('view').addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;

    var weekBtn = e.target.closest('[data-week]');
    if (weekBtn) {
      openWeek(weekBtn.getAttribute('data-week'));
      return;
    }

    var dayBtn = e.target.closest('[data-day]');
    if (dayBtn) {
      toggleDay(dayBtn);
      return;
    }

    var msBtn = e.target.closest('[data-ms]');
    if (msBtn) {
      toggleMilestone(msBtn);
      return;
    }

    var filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      state.filter = parseInt(filterBtn.getAttribute('data-filter'), 10) || 0;
      render(false);
      return;
    }

    var actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      var action = actionBtn.getAttribute('data-action');
      if (action === 'go-plan') setTab('plan');
      else if (action === 'go-more') setTab('more');
      else if (action === 'go-today') goToday();
      else if (action === 'reset') openReset();
    }
  });

  /* ---------- swipe between days ---------- */

  var viewEl = document.getElementById('view');
  var swipe = { x: 0, y: 0, live: false, axis: '', muteClick: false };

  function swipeEnabled() {
    return state.route === 'main' && state.tab === 'today';
  }

  viewEl.addEventListener('touchstart', function (e) {
    if (!swipeEnabled() || e.touches.length !== 1) return;
    swipe.x = e.touches[0].clientX;
    swipe.y = e.touches[0].clientY;
    swipe.axis = '';
    swipe.live = true;
  }, { passive: true });

  viewEl.addEventListener('touchmove', function (e) {
    if (!swipe.live || e.touches.length !== 1) return;
    var dx = e.touches[0].clientX - swipe.x;
    var dy = e.touches[0].clientY - swipe.y;
    if (!swipe.axis) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.3) swipe.axis = 'x';
      else if (Math.abs(dy) > 12) swipe.axis = 'y';
    }
    if (swipe.axis === 'x' && e.cancelable) e.preventDefault();
  }, { passive: false });

  function endSwipe(e, cancelled) {
    if (!swipe.live) return;
    swipe.live = false;
    if (cancelled || swipe.axis !== 'x' || !e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - swipe.x;
    var dy = e.changedTouches[0].clientY - swipe.y;
    if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.1) return;
    swipe.muteClick = true;
    setTimeout(function () { swipe.muteClick = false; }, 400);
    navigateDay(dx < 0 ? 1 : -1);
  }

  viewEl.addEventListener('touchend', function (e) { endSwipe(e, false); }, { passive: true });
  viewEl.addEventListener('touchcancel', function (e) { endSwipe(e, true); }, { passive: true });

  viewEl.addEventListener('click', function (e) {
    if (!swipe.muteClick) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  document.addEventListener('keydown', function (e) {
    if (!swipeEnabled()) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); navigateDay(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); navigateDay(1); }
  });

  /* ---------- date rollover ---------- */

  function refreshToday() {
    if (DATE_OVERRIDE) return;
    var t = todayISO();
    if (t === TODAY) return;
    TODAY = t;
    if (state.dayCursor === TODAY) state.dayCursor = null;
    if (state.route === 'main' && state.tab === 'today' && !state.dayCursor) {
      render(false);
    } else {
      updateBar();
    }
  }

  window.__refreshDate = function () { refreshToday(); return 'true'; };

  setInterval(refreshToday, 60000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) refreshToday();
  });
  window.addEventListener('focus', function () { refreshToday(); });

  /* ---------- boot ---------- */

  try {
    var params = new URLSearchParams(window.location.search);
    var qDate = params.get('date');
    if (qDate && /^\d{4}-\d{2}-\d{2}$/.test(qDate)) {
      DATE_OVERRIDE = qDate;
      TODAY = qDate;
    }
    var qTab = params.get('tab');
    if (qTab === 'plan' || qTab === 'more' || qTab === 'today') state.tab = qTab;
    var qWeek = params.get('week');
    if (qWeek && WEEK_BY_ID[qWeek]) {
      state.route = 'week';
      state.weekId = qWeek;
    }
  } catch (e) { /* ignore */ }

  if (TOTAL_DAYS !== 182) {
    try { console.warn('Plan total days = ' + TOTAL_DAYS + ', expected 182'); } catch (e) { /* ignore */ }
  }

  render(true);
})();
