/* «Мои финансы» — views: Обзор, Аналитика, Категория, Баланс, Бюджет, Операции, Настройки.
   Uses globals from app.js: screen, overviewMonth, ui. */
var ICON = {
  back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  backspace: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7 6-7z"/><path d="M12 9l5 6M17 9l-5 6"/></svg>',
  comment: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l9-9h9v9l-9 9-9-9z"/><circle cx="16" cy="8" r="1.3"/></svg>',
  repeatSvg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13-6l3 3M20 12a8 8 0 0 1-13 6l-3-3"/><path d="M20 4v5h-5M4 20v-5h5"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>',
  person: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/></svg>',
  target: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/></svg>',
  scan: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M7 9h10M7 12h10M7 15h6"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.9 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8L12 3z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>',
  banknote: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
  list: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>'
};

/* ---------- Shared header ---------- */

/* opts: { left: "back" | "close" | null, menu: true, sub: "..." } */
function pageHeader(title, opts) {
  opts = opts || {};
  var left = "";
  if (opts.left === "back") left = '<button class="round-btn" data-action="nav-back" aria-label="Назад">' + ICON.back + '</button>';
  else if (opts.left === "close") left = '<button class="round-btn" data-action="nav-back" aria-label="Закрыть">' + ICON.x + '</button>';
  else left = '<span style="width:44px;flex:0 0 auto"></span>';
  var right = opts.menu === false
    ? '<span style="width:44px;flex:0 0 auto"></span>'
    : '<button class="round-btn dots" data-action="toggle-menu" data-menu="main" aria-label="Меню">•••</button>';
  return '<div class="page-head">' + left +
    '<div class="page-title"><h1>' + FN.esc(title) + '</h1>' +
    (opts.sub ? '<div class="page-sub">' + FN.esc(opts.sub) + '</div>' : '') + '</div>' + right + '</div>';
}

function screenWrap(header, body, extra) {
  return '<div class="screen">' + header + '<div class="screen-main">' + body + '</div>' + (extra || '') + '</div>';
}

/* ---------- Charts ---------- */

/* Area line chart with dashed grid, start dot and optional limit line. */
function chartSvg(series, color, opts) {
  opts = opts || {};
  var W = 300, H = opts.height || 110, pad = 8;
  var n = series.length || 1;
  var maxV = Math.max.apply(null, series.concat([opts.minZero === false ? -Infinity : 0]));
  var minV = Math.min.apply(null, series.concat([0]));
  if (opts.limit) { maxV = Math.max(maxV, opts.limit); minV = Math.min(minV, 0); }
  if (!isFinite(maxV)) maxV = 1;
  if (maxV === minV) maxV = minV + 1;
  var span = maxV - minV;
  var pts = [];
  for (var i = 0; i < n; i++) {
    var x = pad + (n > 1 ? (i / (n - 1)) * (W - 2 * pad) : 0);
    var y = H - pad - ((series[i] - minV) / span) * (H - 2 * pad);
    pts.push(x.toFixed(1) + "," + y.toFixed(1));
  }
  var line = "M" + pts.join(" L");
  var zeroY = H - pad - ((0 - minV) / span) * (H - 2 * pad);
  var area = line + " L" + (W - pad).toFixed(1) + "," + zeroY.toFixed(1) + " L" + pad + "," + zeroY.toFixed(1) + " Z";
  var grid = "";
  if (opts.grid !== false) {
    var cols = 8, rows = 4;
    for (var g = 0; g <= rows; g++) {
      var gy = pad + (H - 2 * pad) * g / rows;
      grid += '<line x1="' + pad + '" y1="' + gy.toFixed(1) + '" x2="' + (W - pad) + '" y2="' + gy.toFixed(1) + '" stroke="rgba(255,255,255,0.14)" stroke-width="1" stroke-dasharray="3 4"></line>';
    }
    for (var c = 0; c <= cols; c++) {
      var gx = pad + (W - 2 * pad) * c / cols;
      grid += '<line x1="' + gx.toFixed(1) + '" y1="' + pad + '" x2="' + gx.toFixed(1) + '" y2="' + (H - pad) + '" stroke="rgba(255,255,255,0.10)" stroke-width="1" stroke-dasharray="3 4"></line>';
    }
  }
  var extra = "";
  var first = pts[0].split(",");
  if (opts.dots) {
    extra += '<circle cx="' + first[0] + '" cy="' + first[1] + '" r="4" fill="none" stroke="' + (opts.dotColor || color) + '" stroke-width="2.4"></circle>';
  }
  if (opts.limit) {
    var ly = H - pad - ((opts.limit - minV) / span) * (H - 2 * pad);
    extra += '<line x1="' + pad + '" y1="' + ly.toFixed(1) + '" x2="' + (W - pad) + '" y2="' + ly.toFixed(1) + '" stroke="#ff9f0a" stroke-width="1.6" stroke-dasharray="4 4"></line>';
  }
  var id = "grad" + Math.random().toString(36).slice(2, 8);
  return '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity="0.22"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
    grid +
    '<path d="' + area + '" fill="url(#' + id + ')"></path>' +
    '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>' +
    extra + '</svg>';
}

/* Small sparkline for overview cards. */
function sparkSvg(series, color, opts) {
  opts = opts || {};
  var W = 100, H = 30;
  var n = series.length || 1;
  var maxV = Math.max.apply(null, series.concat([1]));
  if (opts.limit) maxV = Math.max(maxV, opts.limit);
  var out = "";
  var first = series.length ? series[0] : 0;
  var grid = "";
  if (opts.grid) {
    for (var gy = 0; gy <= 3; gy++) {
      var yy = (gy * H / 3).toFixed(1);
      grid += '<line x1="0" y1="' + yy + '" x2="100" y2="' + yy + '" stroke="rgba(255,255,255,0.16)" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"></line>';
    }
    for (var gx = 0; gx <= 8; gx++) {
      var xx = (gx * W / 8).toFixed(1);
      grid += '<line x1="' + xx + '" y1="0" x2="' + xx + '" y2="' + H + '" stroke="rgba(255,255,255,0.12)" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"></line>';
    }
  }
  if (opts.limit) {
    grid += '<line x1="0" y1="4" x2="100" y2="4" stroke="#ff9f0a" stroke-width="1.6" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"></line>';
  }
  var pts = [];
  for (var i = 0; i < n; i++) {
    var x = n > 1 ? (i / (n - 1)) * W : 0;
    var y = H - (series[i] / maxV) * (H - 6) - 2;
    pts.push(x.toFixed(1) + "," + y.toFixed(1));
  }
  var line = "M" + pts.join(" L");
  var area = line + " L" + W + "," + H + " L0," + H + " Z";
  out += '<path d="' + area + '" fill="' + color + '" opacity="0.12"></path>' +
    '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="1.8" vector-effect="non-scaling-stroke"></path>';
  if (opts.dots && pts.length) {
    var p0 = pts[0].split(",");
    var p1 = pts[pts.length - 1].split(",");
    out += '<circle cx="' + p0[0] + '" cy="' + p0[1] + '" r="2" fill="none" stroke="' + color + '" stroke-width="1.4"></circle>';
    out += '<circle cx="' + p1[0] + '" cy="' + p1[1] + '" r="1.8" fill="#6b6b70"></circle>';
  }
  return '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + grid + out + '</svg>';
}

function xLabels(ym) {
  var n = FN.daysInMonthYM(ym);
  var days = [1, 5, 9, 13, 17, 21, 25, 29].filter(function (d) { return d <= n; });
  return '<div class="x-labels">' + days.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div>';
}

/* Ring progress with emoji inside. */
function ringHtml(pct, color, icon, size) {
  var s = size || 60;
  var r = (s - 8) / 2;
  var cx = s / 2;
  var c = 2 * Math.PI * r;
  var p = Math.max(0, Math.min(100, Number(pct) || 0));
  var off = c * (1 - p / 100);
  var col = p >= 99.5 ? color : (color === "var(--blue)" || color === "#0a84ff" ? "#0a84ff" : "#8e8e93");
  return '<span class="ring" style="width:' + s + 'px;height:' + s + 'px">' +
    '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '">' +
    '<circle cx="' + cx + '" cy="' + cx + '" r="' + r + '" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" stroke-width="4"></circle>' +
    (p > 0.5 ? '<circle cx="' + cx + '" cy="' + cx + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + cx + ' ' + cx + ')"></circle>' : "") +
    '</svg><span class="ring-em">' + icon + '</span></span>';
}

/* ---------- Operation row ---------- */

function opRowHtml(t) {
  var cat = FN.categoryById(t.categoryId);
  var emoji = cat ? cat.icon : "📦";
  var name = cat ? cat.name + (t.subcategory ? " · " + t.subcategory : "") : (t.kind === "income" ? "Доход" : "Расход");
  var when = FN.dateHuman(t.date) + (t.createdAt ? ", " + FN.timeHM(t.createdAt) : "");
  var sign = t.kind === "income" ? "+" : "−";
  return '<button class="op-row" data-action="edit-tx" data-id="' + t.id + '"><div class="op-row-in">' +
    '<span class="op-ic' + (t.kind === "income" ? " inc" : "") + '">' + emoji + '</span>' +
    '<span class="grow"><span class="op-name">' + FN.esc(name) + '</span>' +
    '<span class="op-when">' + FN.esc(when) + '</span></span>' +
    '<span class="op-amount' + (t.kind === "income" ? " pos" : "") + '">' + sign + FN.esc(FN.money(t.amount)) + '</span></div></button>';
}

function sortedTransactionsDesc(list) {
  return list.slice().sort(function (a, b) {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return String(b.createdAt || "") < String(a.createdAt || "") ? -1 : 1;
  });
}

function plannedRowHtml(p) {
  var cat = FN.categoryById(p.categoryId);
  return '<button class="op-row" data-action="pay-planned" data-id="' + p.id + '"><div class="op-row-in">' +
    '<span class="op-ic">' + (cat ? cat.icon : "📅") + '</span>' +
    '<span class="grow"><span class="op-name">' + FN.esc(p.name) + '</span>' +
    '<span class="op-when">' + FN.esc(FN.dateHuman(p.nextDate)) + ' · предстоящий платёж</span></span>' +
    '<span class="op-amount">−' + FN.esc(FN.money(p.amount)) + '</span></div></button>';
}

function topCategoryTopText(ym, kind) {
  var top = FN.topCategory(ym, kind);
  return top ? top.category.icon + " " + top.category.name : "";
}

/* ---------- 1. Обзор (Overview) ---------- */

function viewOverview() {
  var ym = overviewMonth;
  var totals = FN.monthTotals(ym);
  var inc = totals.income, exp = totals.expense;
  var net = FN.round2(inc - exp);
  var balance = FN.totalBalance();
  var goalsExist = (state.goals || []).length > 0;
  var free = FN.freeBalance();
  var incDaily = FN.dailySeries(ym, "income");
  var expDaily = FN.dailySeries(ym, "expense");
  var balSeries = FN.balanceSeries(ym);
  var topExp = FN.topCategory(ym, "expense");
  var today = FN.todayISO();
  var spentToday = FN.spentOn(today);
  var budget = FN.budgetInfo(today);

  function statCard(action, screenName, inner, extraClass) {
    return '<button class="stat-card' + (extraClass ? " " + extraClass : "") + '" data-action="' + action + '"' + (screenName ? ' data-screen="' + screenName + '"' : '') + '>' + inner + '</button>';
  }

  /* Верхняя карточка: доход и расход в одном блоке */
  var spentCats = FN.spentByCategory(ym);
  var expTop = state.categories.filter(function (c) { return c.kind === "expense"; })
    .map(function (c) { return { c: c, amount: spentCats[c.id] || 0 }; })
    .filter(function (x) { return x.amount > 0; })
    .sort(function (a, b) { return b.amount - a.amount; }).slice(0, 2);
  var expSegs = expTop.map(function (x) {
    var share = exp > 0 ? x.amount / exp * 100 : 0;
    return { icon: x.c.icon, pct: share, name: x.c.name };
  });
  var expCatsLine = expSegs.length
    ? expSegs.map(function (s) { return '<span class="ov-tc-cat">' + s.icon + ' ' + FN.pct(s.pct) + '%</span>'; }).join('')
    : '<span class="ov-tc-cat">Пока нет</span>';
  var expBar = expSegs.length
    ? expSegs.map(function (s, i) {
        return '<span class="ov-seg" style="width:' + Math.max(2, s.pct).toFixed(1) + '%;background:' + (i === 0 ? "#8e8e93" : "#5e5e63") + '"></span>';
      }).join('')
    : '';
  var topInc = FN.topCategory(ym, "income");
  var incCatsLine = topInc ? '<span class="ov-tc-cat">' + FN.esc(topInc.category.icon + " " + topInc.category.name) + '</span>' : '<span class="ov-tc-cat">Пока нет</span>';

  var topCard = '<div class="card ov-top">' +
    '<button class="stat-chev" data-action="open-screen" data-screen="analytics" aria-label="Аналитика">' + ICON.chev + '</button>' +
    '<div class="ov-top-cols">' +
      '<button class="ov-top-col" data-action="open-screen" data-screen="analytics">' +
        '<span class="ov-tc-amount"><i class="cdot" style="background:var(--blue)"></i>' + FN.esc(FN.money(inc)) + '</span>' +
        '<span class="ov-tc-cap">Доход за месяц</span>' +
        incCatsLine +
        '<span class="ov-bar"><span class="ov-bar-fill" style="width:' + (inc > 0 ? 100 : 0) + '%"></span></span>' +
      '</button>' +
      '<button class="ov-top-col" data-action="open-screen" data-screen="analytics">' +
        '<span class="ov-tc-amount"><i class="cdot" style="background:#8e8e93"></i>' + FN.esc(FN.money(exp)) + '</span>' +
        '<span class="ov-tc-cap">Расход за месяц</span>' +
        '<span class="ov-tc-cats">' + expCatsLine + '</span>' +
        '<span class="ov-bar ov-bar-split">' + expBar + '</span>' +
      '</button>' +
    '</div></div>';

  var cardBalance = statCard("open-screen", "balance",
    '<span class="stat-chev">' + ICON.chev + '</span>' +
    '<span class="stat-title">Баланс</span>' +
    '<span class="stat-val">' + FN.esc(FN.money(goalsExist ? free : balance)) + '</span>' +
    '<span class="stat-cap">' + (goalsExist ? "Свободно" : "Всего") + '</span>' +
    '<span class="stat-extra"><span class="v blue">' + (net >= 0 ? "+" : "−") + FN.esc(FN.money(Math.abs(net))) + '</span><span class="l">За месяц</span></span>' +
    sparkSvg(balSeries, "#0a84ff", { dots: true, limit: null, grid: true }));

  var budgetHasLimit = budget.limit > 0;
  var cardBudget = statCard("open-screen", "budget",
    '<span class="stat-chev">' + ICON.chev + '</span>' +
    '<span class="stat-title">Бюджет</span>' +
    '<span class="stat-val">' + FN.esc(FN.money(budgetHasLimit ? budget.leftToday : spentToday)) + '</span>' +
    '<span class="stat-cap">' + (budgetHasLimit ? "Осталось на сегодня" : "Потрачено сегодня") + '</span>' +
    '<span class="stat-extra"><span class="v">' + FN.esc(FN.money(budgetHasLimit ? Math.max(0, budget.remaining) : exp)) + '</span><span class="l">' + (budgetHasLimit ? "Осталось в бюджете" : "Потрачено") + '</span></span>' +
    sparkSvg(expDaily, "#0a84ff", { limit: budgetHasLimit ? budget.perDay : null, grid: true }));

  var body = topCard + '<div class="grid2">' + cardBalance + cardBudget + '</div>';

  var todayISO = FN.todayISO();
  var upcoming = (state.planned || []).filter(function (p) { return p.nextDate >= todayISO; })
    .sort(function (a, b) { return a.nextDate < b.nextDate ? -1 : 1; });
  var recent = sortedTransactionsDesc(state.transactions).slice(0, 5);
  var listHtml = "";
  upcoming.slice(0, 3).forEach(function (p) { listHtml += plannedRowHtml(p); });
  recent.forEach(function (t) { listHtml += opRowHtml(t); });
  if (!listHtml) listHtml = '<div class="hint" style="padding:10px 4px">Операций пока нет — нажмите синюю кнопку «+», чтобы добавить первую.</div>';

  body += '<div class="ops-head"><div><div class="h2">Операции</div><div class="cap">Предстоящие и прошлые</div></div>' +
    '<button class="pill-btn" data-action="open-screen" data-screen="operations">См. все</button></div>' +
    '<div class="ops-list">' + listHtml + '</div>' +
    '<div class="footnote">Предстоящие на месяц и 5 последних операций</div>';

  var header = '<div class="ov-head"><button class="ov-space" data-action="open-info" data-topic="space">ЛИЧНОЕ <span>›</span></button>' +
    '<div class="ov-title-row"><h1>Обзор</h1>' +
    '<button class="round-btn dots" data-action="toggle-menu" data-menu="main" aria-label="Меню">•••</button></div></div>';

  var bottom = '<div class="ov-bottom">' +
    '<button class="fab" data-action="quick-add" aria-label="Новая операция">+</button></div>';

  return screenWrap(header, body, bottom);
}

/* ---------- 2. Аналитика ---------- */

function viewAnalytics() {
  var ym = analyticsMonth;
  var totals = FN.monthTotals(ym);
  var incDaily = FN.dailySeries(ym, "income");
  var expDaily = FN.dailySeries(ym, "expense");
  var incCum = FN.cumulative(incDaily);
  var expCum = FN.cumulative(expDaily);

  var incSpent = FN.spentByCategory(ym, "income");
  var expSpent = FN.spentByCategory(ym, "expense");
  var incomeCats = state.categories.filter(function (c) { return c.kind === "income"; })
    .map(function (c) { return { c: c, amount: incSpent[c.id] || 0 }; })
    .filter(function (x) { return x.amount > 0; })
    .sort(function (a, b) { return b.amount - a.amount; });
  var expenseCats = state.categories.filter(function (c) { return c.kind === "expense"; })
    .map(function (c) { return { c: c, amount: expSpent[c.id] || 0 }; })
    .filter(function (x) { return x.amount > 0; })
    .sort(function (a, b) { return b.amount - a.amount; });
  var incTotal = FN.round2(incomeCats.reduce(function (s, x) { return s + x.amount; }, 0));
  var expTotal = FN.round2(expenseCats.reduce(function (s, x) { return s + x.amount; }, 0));

  function catCard(x, total) {
    var share = total > 0 ? x.amount / total * 100 : 0;
    var color = x.c.kind === "income" ? "#0a84ff" : "#8e8e93";
    var sub = x.c.kind === "income" ? "income" : "expense";
    return '<button class="cat-stat" data-action="open-category" data-id="' + x.c.id + '">' +
      ringHtml(share, color, x.c.icon, 58) +
      '<span class="cat-stat-body"><span class="badge' + (share >= 99.5 ? " blue" : "") + '">' + FN.pct(share) + ' %</span>' +
      '<span class="cat-stat-name">' + FN.esc(x.c.name) + '</span>' +
      '<span class="cat-stat-amount">' + FN.esc(FN.money(x.amount)) + '</span></span>' +
      '<span class="cat-stat-chev">' + ICON.chev + '</span></button>';
  }

  var body = '<button class="an-period" data-action="open-an-period">' + ICON.calendar +
    '<span class="an-period-label">' + FN.esc(FN.monthLabel(ym)) + '</span>' +
    '<span class="an-period-chev">' + ICON.chev + '</span></button>' +
    '<div class="card an-top">' +
    '<div class="an-col"><div class="stat-label"><i class="cdot" style="background:var(--blue)"></i>Доход</div>' +
    '<div class="an-val">' + FN.esc(FN.money(totals.income)) + '</div>' +
    '<div class="an-cap">' + FN.esc(FN.money(FN.avgPerDay(ym, "income"))) + ' в день</div>' +
    chartSvg(incCum, "#0a84ff", { grid: true, height: 86, dots: true }) + xLabels(ym) + '</div>' +
    '<div class="an-col"><div class="stat-label"><i class="cdot" style="background:#8e8e93"></i>Расходы</div>' +
    '<div class="an-val">' + FN.esc(FN.money(totals.expense)) + '</div>' +
    '<div class="an-cap">' + FN.esc(FN.money(FN.avgPerDay(ym, "expense"))) + ' в день</div>' +
    chartSvg(expCum, "#8e8e93", { grid: true, height: 86, dots: true }) + xLabels(ym) + '</div>' +
    '</div>';

  body += '<div class="sec-title">Распределение</div>';
  body += '<div class="sec-sub">Доход</div>';
  if (!incomeCats.length) body += '<div class="hint" style="padding:2px 2px 6px">За этот месяц доходов нет.</div>';
  else body += '<div class="cat-grid">' + incomeCats.map(function (x) { return catCard(x, incTotal); }).join('') + '</div>';

  body += '<div class="sec-sub">Расходы</div>';
  if (!expenseCats.length) body += '<div class="hint" style="padding:2px 2px 6px">За этот месяц расходов нет.</div>';
  else body += '<div class="cat-grid">' + expenseCats.map(function (x) { return catCard(x, expTotal); }).join('') + '</div>';

  var bottom = '<div class="ov-bottom">' +
    '<div class="ov-arrows"><button class="round-btn sm" data-action="ov-month" data-delta="-1" aria-label="Предыдущий месяц">‹</button>' +
    '<button class="round-btn sm" data-action="ov-month" data-delta="1" aria-label="Следующий месяц">›</button></div>' +
    '<button class="fab" data-action="quick-add" aria-label="Новая операция">+</button></div>';

  var header = pageHeader("Аналитика", { left: "back", menu: true, sub: FN.monthLabel(ym) + " · по категориям" });
  return screenWrap(header, body, bottom);
}

/* ---------- 3. Карточка категории ---------- */

function categoryStats(catId, ym) {
  var cat = FN.categoryById(catId);
  var list = (state.transactions || []).filter(function (t) { return t.categoryId === catId && FN.monthKey(t.date) === ym; });
  var amount = FN.round2(list.reduce(function (s, t) { return s + (Number(t.amount) || 0); }, 0));
  var totals = FN.monthTotals(ym);
  return { cat: cat, list: sortedTransactionsDesc(list), amount: amount, totals: totals, count: list.length };
}

function viewCategory() {
  var catId = ui.catId;
  var ym = ui.catMonth || overviewMonth;
  var st = categoryStats(catId, ym);
  var cat = st.cat;
  if (!cat) return screenWrap(pageHeader("Категория", { left: "back" }), '<div class="hint">Категория не найдена</div>');

  var isIncome = cat.kind === "income";
  var total = isIncome ? st.totals.income : st.totals.expense;
  var share = total > 0 ? st.amount / total * 100 : 0;
  var color = isIncome ? "#0a84ff" : "#8e8e93";
  var boxLabel = isIncome ? "Получено" : "Потрачено";
  var boxSub = isIncome ? (FN.pct(share) + " % от доходов") : (FN.pct(share) + " % от расходов");

  var body = '<div class="card cat-hero">' +
    ringHtml(share, color, cat.icon, 76) +
    '<div class="cat-hero-name">' + FN.esc(cat.name + (cat.kind === "income" ? "" : "")) + '</div>' +
    '<div class="cat-hero-sub">' + FN.esc(FN.monthLabel(ym)) + '</div>' +
    '<div class="cat-hero-boxes">' +
      '<div class="ch-box"><div class="lbl">' + boxLabel + '</div><div class="val">' + FN.esc(FN.money(st.amount)) + '</div><div class="lbl">' + FN.esc(boxSub) + '</div></div>' +
      '<div class="ch-box"><div class="lbl">Операции</div><div class="val">' + st.count + '</div></div>' +
    '</div></div>';

  body += '<button class="cat-all-ops" data-action="open-catops">' +
    '<span class="op-ic blue-ic">' + ICON.list + '</span>' +
    '<span class="grow cat-all-name">Все операции</span>' +
    '<span class="cat-all-count">' + st.count + '</span>' +
    '<span class="cat-stat-chev">' + ICON.chev + '</span></button>';

  var bottom = '<div class="ov-bottom"><button class="fab" data-action="quick-add" aria-label="Новая операция">+</button></div>';
  var header = '<div class="page-head"><button class="round-btn" data-action="nav-back" aria-label="Назад">' + ICON.back + '</button></div>';
  return screenWrap(header, body, bottom);
}

/* ---------- 4. Операции категории ---------- */

function viewCategoryOps() {
  var catId = ui.catId;
  var ym = ui.catMonth || overviewMonth;
  var st = categoryStats(catId, ym);
  var cat = st.cat;
  if (!cat) return screenWrap(pageHeader("Операции", { left: "back" }), '<div class="hint">Категория не найдена</div>');

  var body = '';
  if (!st.list.length) {
    body += '<div class="empty" style="padding:28px 4px"><div class="t" style="font-size:17px">Операций нет</div><div class="m">В этом месяце по категории пока ничего нет.</div></div>';
  } else {
    var byDate = {}, dates = [];
    st.list.forEach(function (t) {
      if (!byDate[t.date]) { byDate[t.date] = []; dates.push(t.date); }
      byDate[t.date].push(t);
    });
    body += dates.map(function (d) {
      var items = byDate[d];
      var dayIncome = items.reduce(function (s, t) { return s + (t.kind === "income" ? (Number(t.amount) || 0) : 0); }, 0);
      var dayExpense = items.reduce(function (s, t) { return s + (t.kind === "expense" ? (Number(t.amount) || 0) : 0); }, 0);
      var arrow = items[0].kind === "income" ? "↑" : "↑";
      var total = FN.round2(items.reduce(function (s, t) { return s + (Number(t.amount) || 0); }, 0));
      return '<div class="day-head2"><div>' + FN.esc(FN.dateHuman(d)) + '</div>' +
        '<div class="day-sum"><span class="up">' + arrow + ' ' + FN.esc(FN.money(total)) + '</span>' +
        '<span class="neg">−' + FN.esc(FN.money(total)) + '</span></div></div>' +
        '<div class="list-card">' + items.map(opRowHtml).join('') + '</div>';
    }).join('');
  }

  var bottom = '<div class="ov-bottom"><button class="fab" data-action="quick-add" aria-label="Новая операция">+</button></div>';
  var header = pageHeader(cat.name, { left: "back", menu: true, sub: FN.monthLabel(ym) });
  return screenWrap(header, body, bottom);
}

/* ---------- 5. Баланс ---------- */

function viewBalance() {
  var ym = overviewMonth;
  var totals = FN.monthTotals(ym);
  var net = FN.round2(totals.income - totals.expense);
  var total = FN.totalBalance();
  var goals = state.goals || [];
  var saved = FN.goalsTotal();
  var free = FN.freeBalance();
  var series = FN.balanceSeries(ym);

  var body = '';
  if (!goals.length) {
    body += '<div class="info-card"><span class="ic">' + ICON.banknote + '</span>' +
      '<span class="grow"><span class="t">Накопления</span><span class="s" style="display:block">Отложите на отпуск<br>или ремонт</span></span>' +
      '<button class="pill-blue" data-action="open-goal-new">Создать</button></div>';

    body += '<div class="stats2"><div class="box"><div class="lbl">Всего</div><div class="val">' + FN.esc(FN.money(total)) + '</div></div>' +
      '<div class="box"><div class="lbl">За месяц</div><div class="val blue">' + (net >= 0 ? "+" : "−") + FN.esc(FN.money(Math.abs(net))) + '</div></div></div>';
  } else {
    var pctFree = total > 0 ? Math.max(0, Math.min(100, free / total * 100)) : (free >= 0 ? 100 : 0);
    body += '<div class="card bal-top">' +
      '<div class="bal-cols">' +
        '<div class="bal-col"><div class="lbl">Свободно</div><div class="val">' + FN.esc(FN.money(free)) + '</div><div class="sub">Тратить или отложить</div></div>' +
        '<div class="bal-div"></div>' +
        '<div class="bal-col"><div class="lbl">Всего</div><div class="val">' + FN.esc(FN.money(total)) + '</div><div class="sub"><span class="blue">' + (net >= 0 ? "+" : "−") + FN.esc(FN.money(Math.abs(net))) + '</span> за месяц</div></div>' +
      '</div>' +
      '<div class="bal-pct">🧊 ' + FN.pct(pctFree) + '%</div>' +
      '<div class="prog"><span style="width:' + pctFree.toFixed(1) + '%"></span></div>' +
      '<div class="bal-sav-head"><span class="st">Накопления</span><span class="cnt">' + FN.esc(FN.money(saved)) + ' из ' + FN.esc(FN.money(total)) + '</span></div>' +
      '<div class="goal-grid">' + goals.map(function (g) {
        return '<button class="goal-card" data-action="open-goal" data-id="' + g.id + '">' +
          '<span class="goal-ic">' + (g.emoji || "💼") + '</span>' +
          '<span class="goal-txt"><span class="gn">' + FN.esc(g.name) + '</span><span class="ga">' + FN.esc(FN.money(g.amount)) + '</span></span>' +
          '<span class="cat-stat-chev">' + ICON.chev + '</span></button>';
      }).join('') + '</div>' +
      '</div>';
  }

  body += '<div class="card chart-card"><div class="h">История и прогноз</div><div class="cap">Всего на балансе</div>' +
    chartSvg(series, "#0a84ff", { grid: true, height: 120, dots: true }) +
    '<div class="chart-marks"><span class="m-now">Сейчас</span><span class="m-end">' + FN.esc(FN.monthShort(ym).split(" ")[0]) + '</span></div>' +
    '<div class="h" style="margin-top:10px">' + FN.esc(forecastTitle(ym)) + '</div>' +
    '<div class="cap">По прошлым и предстоящим операциям</div>' +
    (goals.length
      ? '<div class="forecast-boxes"><div class="fbox"><div class="lbl">Свободно</div><div class="val">' + FN.esc(FN.money(free)) + '</div></div>' +
        '<div class="fbox"><div class="lbl">Всего</div><div class="val">' + FN.esc(FN.money(total)) + '</div></div></div>'
      : '<div class="fbox wide"><span class="lbl">Всего</span><span class="val">' + FN.esc(FN.money(total)) + '</span></div>') +
    '</div>';

  var incomeMonth = totals.income;
  var typical = incomeMonth > 0 ? FN.round2(Math.max(0, totals.income - totals.expense)) : 0;
  body += '<div class="card chart-card"><div class="h">Норма сбережений</div><div class="cap">Сколько дохода остаётся</div>' +
    '<div class="forecast-boxes"><div class="fbox"><div class="lbl">Всего накопили</div><div class="val">' + FN.esc(FN.money(saved)) + '</div></div>' +
    '<div class="fbox"><div class="lbl">Обычно оставляете</div><div class="val orange">' + (incomeMonth > 0 ? FN.esc(FN.money(typical)) : "—") + '</div></div></div>' +
    chartSvg(series.map(function () { return 0; }), "#ff9f0a", { grid: true, height: 70 }) + '</div>';

  var header = pageHeader("Баланс", { left: "back", menu: true });
  return screenWrap(header, body);
}

function forecastTitle(ym) {
  var n = FN.daysInMonthYM(ym);
  return "Прогноз к " + n + " " + FN.monthShort(ym).split(" ")[0];
}

/* ---------- 6. Бюджет ---------- */

function viewBudget() {
  var today = FN.todayISO();
  var ym = FN.monthKey(today);
  var info = FN.budgetInfo(today);
  var expDaily = FN.dailySeries(ym, "expense");
  var expCum = FN.cumulative(expDaily);
  var totals = FN.monthTotals(ym);
  var fc = FN.forecastExpense(ym);
  var startDay = FN.parseISODate(info.start).getDate();
  var monthShort = FN.monthShort(ym).split(" ")[0];

  var body = '';
  if (info.limit <= 0) {
    body += '<div class="info-card"><span class="ic">' + ICON.target + '</span>' +
      '<span class="grow"><span class="t">Лимит трат</span>' +
      '<span class="s" style="display:block">С лимитом на неделю или месяц видно, сколько можно тратить в день</span></span>' +
      '<button class="pill-blue" data-action="open-limit">Задать</button></div>';

    body += '<div class="stats2"><div class="box"><div class="lbl">Потрачено</div><div class="val">' + FN.esc(FN.money(totals.expense)) + '</div><div class="lbl">с ' + startDay + ' ' + monthShort + '</div></div>' +
      '<div class="box"><div class="lbl">Потрачено</div><div class="val">' + FN.esc(FN.money(FN.spentOn(today))) + '</div><div class="lbl">Сегодня</div></div></div>';
  } else {
    var spentPct = info.limit > 0 ? Math.max(0, Math.min(100, info.spentPeriod / info.limit * 100)) : 0;
    var leftPct = Math.max(0, 100 - spentPct);
    var endDay = FN.parseISODate(info.end).getDate();
    var endLabel = info.period === "week" ? ("до " + FN.dateShort(info.end)) : ("до " + endDay + " " + monthShort);
    body += '<div class="card bal-top">' +
      '<div class="stats2 bare"><div class="box"><div class="lbl">Осталось</div><div class="val">' + FN.esc(FN.money(Math.max(0, info.remaining))) + '</div><div class="lbl">из ' + FN.esc(FN.money(info.limit)) + ' ' + FN.esc(endLabel) + '</div></div>' +
      '<div class="box"><div class="lbl">В день</div><div class="val">' + FN.esc(FN.money(info.perDay)) + '</div><div class="lbl">Можно тратить</div></div></div>' +
      '<div class="bud-pcts"><span>↑ ' + FN.pct(spentPct) + '%</span><span>🧊 ' + FN.pct(leftPct) + '%</span></div>' +
      '<div class="prog"><span style="width:' + spentPct.toFixed(1) + '%"></span></div>' +
      '</div>';

    var spent = FN.spentByCategory(ym);
    var list = state.categories.filter(function (c) { return c.kind === "expense"; })
      .map(function (c) { return { c: c, amount: spent[c.id] || 0 }; })
      .filter(function (x) { return x.amount > 0; })
      .sort(function (a, b) { return b.amount - a.amount; });
    if (list.length) {
      body += '<div class="bud-where"><b>Куда уходит</b> <span>' + FN.esc(FN.money(info.spentPeriod)) + ' из ' + FN.esc(FN.money(info.limit)) + '</span></div>';
      body += '<div class="cat-grid">' + list.map(function (x) {
        var share = info.limit > 0 ? x.amount / info.limit * 100 : 0;
        return '<button class="cat-stat" data-action="open-category" data-id="' + x.c.id + '">' +
          ringHtml(share, "#8e8e93", x.c.icon, 46) +
          '<span class="cat-stat-body"><span class="cat-stat-name">' + FN.esc(x.c.name) + '</span>' +
          '<span class="cat-stat-amount">' + FN.esc(FN.money(x.amount)) + '</span>' +
          '<span class="cat-stat-sub">от лимита · ' + FN.pct(share) + '%</span></span>' +
          '<span class="cat-stat-chev">' + ICON.chev + '</span></button>';
      }).join('') + '</div>';
    }
    body += '<div class="lim-edit"><button class="pill-btn" data-action="open-limit">Изменить лимит</button></div>';
  }

  body += '<div class="card chart-card"><div class="h">Траты и прогноз</div><div class="cap">' + FN.esc(FN.monthLabel(ym)) + '</div>' +
    chartSvg(expCum, "#0a84ff", { grid: true, height: 120, dots: true, limit: info.limit > 0 ? info.limit : null }) +
    '<div class="h" style="margin-top:10px">' + FN.esc(forecastTitle(ym)) + '</div>' +
    '<div class="cap">По прошлым и предстоящим операциям</div>' +
    (info.limit > 0
      ? '<div class="forecast-boxes"><div class="fbox"><div class="lbl">Потратите</div><div class="val">' + FN.esc(FN.money(fc)) + '</div></div>' +
        '<div class="fbox"><div class="lbl">Останется</div><div class="val">' + FN.esc(FN.money(Math.max(0, info.limit - fc))) + '</div></div></div>'
      : '<div class="fbox wide"><span class="lbl">Потратите</span><span class="val">' + FN.esc(FN.money(fc)) + '</span></div>') +
    '</div>';

  var header = pageHeader("Бюджет", { left: "back", menu: true });
  return screenWrap(header, body);
}

/* ---------- 7. Операции (все) ---------- */

function opsRangeInfo() {
  var today = FN.todayISO();
  var period = ui.opsPeriod === "week" ? "week" : (ui.opsPeriod === "range" ? "range" : "month");
  var from, to, label;
  if (period === "week") {
    var td = FN.parseISODate(today);
    var dow = (td.getDay() + 6) % 7;
    var s = new Date(td.getFullYear(), td.getMonth(), td.getDate() - dow);
    var e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
    from = FN.isoFromDate(s);
    to = FN.isoFromDate(e);
    var ms = FN.monthShort(FN.monthKey(from)).split(" ")[0];
    var mse = FN.monthShort(FN.monthKey(to)).split(" ")[0];
    label = (FN.monthKey(from) === FN.monthKey(to))
      ? (FN.parseISODate(from).getDate() + " – " + FN.parseISODate(to).getDate() + " " + mse)
      : (FN.parseISODate(from).getDate() + " " + ms + " – " + FN.parseISODate(to).getDate() + " " + mse);
  } else if (period === "range") {
    from = ui.opsFrom || (FN.monthKey(today) + "-01");
    to = ui.opsTo || today;
    if (from > to) { var tmp = from; from = to; to = tmp; }
    label = FN.dateShort(from) + " – " + FN.dateShort(to);
  } else {
    var ym2 = FN.monthKey(today);
    var parts = ym2.split("-");
    from = ym2 + "-01";
    to = ym2 + "-" + FN.pad2(FN.daysInMonthYM(ym2));
    label = FN.monthLabel(ym2);
  }
  return { period: period, from: from, to: to, label: label };
}

function viewOperations() {
  var info = opsRangeInfo();
  var q = String(ui.opsSearch || "").trim().toLowerCase();
  var list = sortedTransactionsDesc(state.transactions.filter(function (t) { return t.date >= info.from && t.date <= info.to; }));
  if (q) {
    list = list.filter(function (t) {
      var cat = FN.categoryById(t.categoryId);
      var name = (cat ? cat.name : "") + " " + (t.subcategory || "") + " " + (t.note || "");
      return name.toLowerCase().indexOf(q) !== -1;
    });
  }

  var body = '<div class="seg ops-seg">' +
    '<button class="' + (info.period === "week" ? "active" : "") + '" data-action="ops-period" data-period="week">Неделя</button>' +
    '<button class="' + (info.period === "month" ? "active" : "") + '" data-action="ops-period" data-period="month">Месяц</button>' +
    '<button class="' + (info.period === "range" ? "active" : "") + '" data-action="ops-period" data-period="range">Период</button>' +
    '</div>';
  if (info.period === "range") {
    body += '<button class="ops-range-btn" data-action="open-opsrange">' + ICON.calendar + '<span>' + FN.esc(info.label) + '</span><span class="chev">' + ICON.chev + '</span></button>';
  } else {
    body += '<div class="ops-range-info">' + ICON.calendar + '<span>' + FN.esc(info.label) + '</span></div>';
  }

  if (!list.length) {
    body += '<div class="empty" style="padding:28px 4px"><div class="t" style="font-size:17px">' + (q ? "Ничего не найдено" : "За этот период операций нет") + '</div>' +
      '<div class="m">' + (q ? "Попробуйте изменить запрос." : "Нажмите «+», чтобы добавить расход или доход.") + '</div></div>';
  } else {
    var byDate = {}, dates = [];
    list.forEach(function (t) {
      if (!byDate[t.date]) { byDate[t.date] = []; dates.push(t.date); }
      byDate[t.date].push(t);
    });
    body += dates.map(function (d) {
      var items = byDate[d];
      var dayInc = items.reduce(function (s, t) { return s + (t.kind === "income" ? (Number(t.amount) || 0) : 0); }, 0);
      var dayExp = items.reduce(function (s, t) { return s + (t.kind === "expense" ? (Number(t.amount) || 0) : 0); }, 0);
      var dayNet = FN.round2(dayInc - dayExp);
      return '<div class="day-head2"><div>' + FN.esc(FN.dateHuman(d)) + '</div>' +
        '<div class="day-sum"><span class="up">↓ ' + FN.esc(FN.money(dayInc)) + '</span>' +
        '<span>↑ ' + FN.esc(FN.money(dayExp)) + '</span>' +
        '<span class="net">' + (dayNet >= 0 ? "+" : "−") + FN.esc(FN.money(Math.abs(dayNet))) + '</span></div></div>' +
        '<div class="list-card">' + items.map(opRowHtml).join('') + '</div>';
    }).join('');
  }

  var bottom = '<div class="ov-bottom"><div class="ops-bottom">' +
    '<div class="ops-search">' + ICON.search + '<input id="ops-search" autocomplete="off" placeholder="Поиск" value="' + FN.esc(ui.opsSearch || "") + '"></div>' +
    '<button class="fab inline-fab" data-action="quick-add" aria-label="Новая операция">+</button></div></div>';

  var header = pageHeader("Операции", { left: "back", menu: true, sub: info.label });
  return screenWrap(header, body, bottom);
}

/* ---------- 8. Настройки ---------- */

function viewSettings() {
  var body = '';

  body += '<button class="info-card" style="width:100%;border:0;text-align:left;cursor:pointer" data-action="open-info" data-topic="space">' +
    '<span class="ic">' + ICON.person + '</span>' +
    '<span class="grow"><span class="t">Личное</span><span class="s" style="display:block">Управление пространствами</span></span></button>';

  body += '<div class="list-card">' +
    '<button class="list-row" data-action="open-info" data-topic="add"><span class="ic" style="background:rgba(10,132,255,0.18);color:var(--blue)">' + ICON.plus + '</span><span>Добавление операций</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-info" data-topic="recognition"><span class="ic" style="background:rgba(255,159,10,0.18);color:var(--warn)">' + ICON.scan + '</span><span>Распознавание</span><span class="val">Авто</span><span class="chev">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-info" data-topic="automation"><span class="ic" style="background:rgba(255,55,95,0.18);color:#ff375f">' + ICON.sliders + '</span><span>Автоматизации</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '</div>';

  body += '<div class="list-card">' +
    '<button class="list-row" data-action="open-info" data-topic="appearance"><span>Оформление</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-info" data-topic="language"><span>Язык приложения</span><span class="val">Русский</span><span class="chev">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-info" data-topic="notifications"><span>Уведомления</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-info" data-topic="privacy"><span>Конфиденциальность</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-backup"><span>Резервная копия</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '<button class="list-row" data-action="open-info" data-topic="about"><span>О приложении</span><span class="chev" style="margin-left:auto">' + ICON.chev + '</span></button>' +
    '</div>';

  body += '<div class="info-card"><span class="ic" style="background:rgba(255,214,10,0.18);color:#ffd60a">' + ICON.star + '</span>' +
    '<span class="grow"><span class="t">Все функции</span><span class="s" style="display:block">Без ограничений — всё бесплатно</span></span>' +
    '<button class="pill-blue" data-action="open-info" data-topic="pro">Открыто</button></div>';

  var header = pageHeader("Настройки", { left: "close", menu: false });
  return screenWrap(header, body);
}
