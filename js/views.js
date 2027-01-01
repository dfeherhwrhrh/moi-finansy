/* «Мои финансы» — views: Обзор, Аналитика, Баланс, Бюджет, Операции, Настройки.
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
  chart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>'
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

/* Smooth area line chart. series: array of numbers (>= 0 for income/expense, any for balance). */
function chartSvg(series, color, opts) {
  opts = opts || {};
  var W = 300, H = opts.height || 110, pad = 8;
  var n = series.length || 1;
  var maxV = Math.max.apply(null, series.concat([opts.minZero === false ? -Infinity : 0]));
  var minV = Math.min.apply(null, series.concat([0]));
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
    for (var g = 0; g < 4; g++) {
      var gy = pad + (H - 2 * pad) * g / 3;
      grid += '<line x1="' + pad + '" y1="' + gy.toFixed(1) + '" x2="' + (W - pad) + '" y2="' + gy.toFixed(1) + '" stroke="rgba(255,255,255,0.07)" stroke-width="1"></line>';
    }
  }
  var todayMark = "";
  if (opts.todayIndex !== undefined && opts.todayIndex !== null) {
    var tx = pad + (n > 1 ? (opts.todayIndex / (n - 1)) * (W - 2 * pad) : 0);
    todayMark = '<line x1="' + tx.toFixed(1) + '" y1="' + (pad - 2) + '" x2="' + tx.toFixed(1) + '" y2="' + (H - pad) + '" stroke="' + color + '" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"></line>' +
      '<text x="' + Math.min(Math.max(tx, 16), W - 30).toFixed(1) + '" y="' + (pad - 1) + '" fill="' + color + '" font-size="9" text-anchor="middle">Сегодня</text>';
  }
  var id = "grad" + Math.random().toString(36).slice(2, 8);
  return '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity="0.32"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
    grid +
    '<path d="' + area + '" fill="url(#' + id + ')"></path>' +
    '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>' +
    todayMark + '</svg>';
}

/* Small sparkline for overview cards. */
function sparkSvg(series, color, bars) {
  var W = 100, H = 30;
  var n = series.length || 1;
  var maxV = Math.max.apply(null, series.concat([1]));
  var out = "";
  if (bars) {
    var bw = W / n;
    series.forEach(function (v, i) {
      if (v <= 0) return;
      var h = Math.max(2, v / maxV * H);
      out += '<rect x="' + (i * bw + 0.4).toFixed(2) + '" y="' + (H - h).toFixed(2) + '" width="' + Math.max(1, bw - 1.2).toFixed(2) + '" height="' + h.toFixed(2) + '" rx="1" fill="' + color + '"></rect>';
    });
    return '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + out + '</svg>';
  }
  var pts = [];
  for (var i = 0; i < n; i++) {
    var x = n > 1 ? (i / (n - 1)) * W : 0;
    var y = H - (series[i] / maxV) * (H - 3) - 1;
    pts.push(x.toFixed(1) + "," + y.toFixed(1));
  }
  var line = "M" + pts.join(" L");
  var area = line + " L" + W + "," + H + " L0," + H + " Z";
  return '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
    '<path d="' + area + '" fill="' + color + '" opacity="0.14"></path>' +
    '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="1.6" vector-effect="non-scaling-stroke"></path></svg>';
}

function xLabels(ym) {
  var n = FN.daysInMonthYM(ym);
  var days = [1, 5, 9, 13, 17, 21, 25, 29].filter(function (d) { return d <= n; });
  return '<div class="x-labels">' + days.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div>';
}

/* ---------- Operation row ---------- */

function opRowHtml(t) {
  var cat = FN.categoryById(t.categoryId);
  var emoji = cat ? cat.icon : "📦";
  var name = cat ? cat.name + (t.subcategory ? " · " + t.subcategory : "") : (t.kind === "income" ? "Доход" : "Расход");
  var when = FN.dateHuman(t.date) + (t.createdAt ? ", " + FN.timeHM(t.createdAt) : "");
  var sign = t.kind === "income" ? "+ " : "− ";
  return '<button class="op-row" data-action="edit-tx" data-id="' + t.id + '"><div class="op-row-in">' +
    '<span class="op-ic">' + emoji + '</span>' +
    '<span class="grow"><span class="op-name">' + FN.esc(name) + '</span>' +
    '<span class="op-when">' + FN.esc(when) + '</span></span>' +
    '<span class="op-amount">' + sign + FN.esc(FN.money(t.amount)) + '</span></div></button>';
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
    '<span class="op-amount">− ' + FN.esc(FN.money(p.amount)) + '</span></div></button>';
}

/* ---------- 1. Обзор (Overview) ---------- */

function viewOverview() {
  var ym = overviewMonth;
  var totals = FN.monthTotals(ym);
  var inc = totals.income, exp = totals.expense;
  var net = FN.round2(inc - exp);
  var balance = FN.totalBalance();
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

  var cardIncome = statCard("open-screen", "analytics",
    '<span class="stat-label"><i class="cdot" style="background:var(--blue)"></i>Доход за месяц</span>' +
    '<span class="stat-val">' + FN.esc(FN.money(inc)) + '</span>' +
    '<span class="stat-cap">' + (inc > 0 ? FN.esc(topCategoryTopText(ym, "income")) : "Пока нет") + '</span>' +
    sparkSvg(FN.cumulative(incDaily), "#0a84ff", false));

  var cardExpense = statCard("open-screen", "analytics",
    '<span class="stat-label"><i class="cdot" style="background:var(--danger)"></i>Расход за месяц</span>' +
    '<span class="stat-val">' + FN.esc(FN.money(exp)) + '</span>' +
    '<span class="stat-cap">' + (topExp ? FN.esc(topExp.category.icon + " " + topExp.category.name) : "Пока нет") + '</span>' +
    sparkSvg(expDaily, "#ff453a", true));

  var cardBalance = statCard("open-screen", "balance",
    '<span class="stat-label">Баланс</span>' +
    '<span class="stat-val">' + FN.esc(FN.money(balance)) + '</span>' +
    '<span class="stat-cap">Всего</span>' +
    '<span class="stat-extra"><span class="v">' + FN.esc(FN.money(net)) + '</span><span class="l">За месяц</span></span>' +
    sparkSvg(balSeries, "#0a84ff", false));

  var cardBudget = statCard("open-screen", "budget",
    '<span class="stat-label">Бюджет</span>' +
    '<span class="stat-val">' + FN.esc(FN.money(spentToday)) + '</span>' +
    '<span class="stat-cap">Потрачено сегодня</span>' +
    '<span class="stat-extra"><span class="v">' + FN.esc(FN.money(exp)) + '</span><span class="l">Потрачено</span></span>' +
    sparkSvg(expDaily, "#0a84ff", false));

  var body = '<div class="grid2">' + cardIncome + cardExpense + cardBalance + cardBudget + '</div>';

  var todayISO = FN.todayISO();
  var upcoming = (state.planned || []).filter(function (p) { return p.nextDate >= todayISO; })
    .sort(function (a, b) { return a.nextDate < b.nextDate ? -1 : 1; });
  var recent = sortedTransactionsDesc(state.transactions).slice(0, 5);
  var listHtml = "";
  upcoming.slice(0, 3).forEach(function (p) { listHtml += plannedRowHtml(p); });
  recent.forEach(function (t) { listHtml += opRowHtml(t); });
  if (!listHtml) listHtml = '<div class="hint" style="padding:6px 2px 10px">Операций пока нет — нажмите синюю кнопку «+», чтобы добавить первую.</div>';

  body += '<div class="ops-head"><div><div class="h2">Операции</div><div class="cap">Предстоящие и прошлые</div></div>' +
    '<button class="pill-btn" data-action="open-screen" data-screen="operations">См. все</button></div>' +
    '<div class="ops-list">' + listHtml + '</div>' +
    '<div class="footnote">Предстоящие на месяц и 5 последних операций</div>';

  var header = '<div class="ov-head"><button class="ov-space" data-action="open-info" data-topic="space">ЛИЧНОЕ <span>›</span></button>' +
    '<div class="ov-title-row"><h1>Обзор</h1>' +
    '<button class="round-btn dots" data-action="toggle-menu" data-menu="main" aria-label="Меню">•••</button></div></div>';

  var bottom = '<div class="ov-bottom">' +
    '<div class="ov-arrows"><button class="round-btn sm" data-action="ov-month" data-delta="-1" aria-label="Предыдущий месяц">‹</button>' +
    '<button class="round-btn sm" data-action="ov-month" data-delta="1" aria-label="Следующий месяц">›</button></div>' +
    '<button class="fab" data-action="quick-add" aria-label="Новая операция">+</button></div>';

  return screenWrap(header, body, bottom);
}

function topCategoryTopText(ym, kind) {
  var top = FN.topCategory(ym, kind);
  return top ? top.category.icon + " " + top.category.name : "";
}

/* ---------- 2. Аналитика ---------- */

function viewAnalytics() {
  var ym = overviewMonth;
  var totals = FN.monthTotals(ym);
  var incDaily = FN.dailySeries(ym, "income");
  var expDaily = FN.dailySeries(ym, "expense");
  var incCum = FN.cumulative(incDaily);
  var expCum = FN.cumulative(expDaily);
  var spent = FN.spentByCategory(ym);
  var cats = state.categories.filter(function (c) { return c.kind === "expense"; });
  var rows = cats.map(function (c) { return { c: c, amount: spent[c.id] || 0 }; })
    .filter(function (x) { return x.amount > 0; })
    .sort(function (a, b) { return b.amount - a.amount; });
  var expTotal = FN.round2(rows.reduce(function (s, x) { return s + x.amount; }, 0));

  var body = '';
  body += '<div class="card chart-card">' +
    '<div class="stat-label"><i class="cdot" style="background:var(--blue)"></i>Доход</div>' +
    '<div class="stat-val">' + FN.esc(FN.money(totals.income)) + '</div>' +
    '<div class="stat-cap">' + FN.esc(FN.money(FN.avgPerDay(ym, "income"))) + ' в день</div>' +
    chartSvg(incCum, "#0a84ff", { grid: false, height: 96 }) + xLabels(ym) + '</div>';

  body += '<div class="card chart-card">' +
    '<div class="stat-label"><i class="cdot" style="background:var(--danger)"></i>Расходы</div>' +
    '<div class="stat-val">' + FN.esc(FN.money(totals.expense)) + '</div>' +
    '<div class="stat-cap">' + FN.esc(FN.money(FN.avgPerDay(ym, "expense"))) + ' в день</div>' +
    chartSvg(expCum, "#ff453a", { grid: false, height: 96 }) + xLabels(ym) + '</div>';

  body += '<div class="card"><div class="h">Распределение</div><div class="cap" style="margin-bottom:4px">Расходы</div>';
  if (!rows.length) {
    body += '<div class="hint" style="padding:8px 0">В этом месяце расходов нет.</div>';
  } else {
    body += rows.map(function (x) {
      var share = expTotal > 0 ? x.amount / expTotal * 100 : 0;
      return '<div class="dist-row"><span class="op-ic">' + x.c.icon + '</span>' +
        '<span class="grow"><span class="dist-pct">' + FN.pct(share) + '%</span>' +
        '<span class="dist-name" style="display:block">' + FN.esc(x.c.name) + '</span></span>' +
        '<span class="dist-amount">' + FN.esc(FN.money(x.amount)) + '</span><span class="muted">' + ICON.chev + '</span></div>';
    }).join('');
  }
  body += '</div>';

  var header = pageHeader("Аналитика", { left: "back", menu: true, sub: FN.monthLabel(ym) + " · по категориям" });
  return screenWrap(header, body);
}

/* ---------- 3. Баланс ---------- */

function viewBalance() {
  var ym = overviewMonth;
  var totals = FN.monthTotals(ym);
  var net = FN.round2(totals.income - totals.expense);
  var total = FN.totalBalance();
  var series = FN.balanceSeries(ym);
  var n = series.length;
  var todayIdx = null;
  if (ym === FN.monthKey(FN.todayISO())) todayIdx = Math.min(n - 1, Math.max(0, FN.parseISODate(FN.todayISO()).getDate() - 1));

  var body = '';
  body += '<div class="info-card"><span class="ic">' + ICON.wallet + '</span>' +
    '<span class="grow"><span class="t">Начальный баланс</span><span class="s" style="display:block">Укажите, сколько у вас денег</span></span>' +
    '<button class="pill-blue" data-action="open-initial">Задать</button></div>';

  body += '<div class="stats2">' +
    '<div class="box"><div class="lbl">Всего</div><div class="val">' + FN.esc(FN.money(total)) + '</div></div>' +
    '<div class="box"><div class="lbl">За месяц</div><div class="val">' + FN.esc(FN.money(net)) + '</div></div></div>';

  body += '<div class="card chart-card"><div class="h">История и прогноз</div><div class="cap">Всего на балансе</div>' +
    chartSvg(series, "#0a84ff", { grid: true, height: 130, todayIndex: todayIdx }) +
    '<div class="cap" style="margin-top:8px">' + FN.esc(forecastTitle(ym)) + '</div>' +
    '<div class="cap">По прошлым и предстоящим операциям</div>' +
    '<div class="row" style="border:0;padding:8px 0 0"><span class="grow" style="font-weight:700">Всего</span>' +
    '<span class="amount">' + FN.esc(FN.money(forecastBalanceValue(ym))) + '</span></div></div>';

  var header = pageHeader("Баланс", { left: "back", menu: true });
  return screenWrap(header, body);
}

function forecastTitle(ym) {
  var n = FN.daysInMonthYM(ym);
  return "Прогноз к " + n + " " + FN.monthShort(ym).split(" ")[0];
}

function forecastBalanceValue(ym) {
  /* no future operations by default: end-of-month balance equals the current total balance */
  return FN.totalBalance();
}

/* ---------- 4. Бюджет ---------- */

function viewBudget() {
  var today = FN.todayISO();
  var ym = FN.monthKey(today);
  var info = FN.budgetInfo(today);
  var expDaily = FN.dailySeries(ym, "expense");
  var expCum = FN.cumulative(expDaily);
  var totals = FN.monthTotals(ym);
  var fc = FN.forecastExpense(ym);
  var day1 = FN.monthLabel(ym).split(" ")[0].toLowerCase();
  var startDay = FN.parseISODate(info.start).getDate();
  var periodNote = info.period === "week"
    ? '<div class="cap">Лимит на неделю: ' + FN.esc(FN.money(info.limit)) + ' · осталось ' + FN.esc(FN.money(Math.max(0, info.remaining))) + ' · можно тратить ' + FN.esc(FN.money(info.perDay)) + ' в день</div>'
    : (info.limit > 0
      ? '<div class="cap">Лимит на месяц: ' + FN.esc(FN.money(info.limit)) + ' · осталось ' + FN.esc(FN.money(Math.max(0, info.remaining))) + ' · можно тратить ' + FN.esc(FN.money(info.perDay)) + ' в день</div>'
      : '');

  var body = '';
  body += '<div class="info-card"><span class="ic">' + ICON.target + '</span>' +
    '<span class="grow"><span class="t">Лимит трат</span>' +
    '<span class="s" style="display:block">' + (info.limit > 0 ? periodNote.replace(/^<div class="cap">|<\/div>$/g, '') : 'С лимитом на неделю или месяц видно, сколько можно тратить в день') + '</span></span>' +
    '<button class="pill-blue" data-action="open-limit">' + (info.limit > 0 ? 'Изменить' : 'Задать') + '</button></div>';

  body += '<div class="stats2">' +
    '<div class="box"><div class="lbl">Потрачено</div><div class="val">' + FN.esc(FN.money(totals.expense)) + '</div><div class="lbl">с ' + startDay + ' ' + FN.monthShort(ym).split(" ")[0] + '</div></div>' +
    '<div class="box"><div class="lbl">Потрачено</div><div class="val">' + FN.esc(FN.money(FN.spentOn(today))) + '</div><div class="lbl">Сегодня</div></div></div>';

  body += '<div class="card chart-card"><div class="h">Траты и прогноз</div><div class="cap">' + FN.esc(FN.monthLabel(ym)) + '</div>' +
    chartSvg(expCum, "#0a84ff", { grid: true, height: 130, todayIndex: Math.min(expCum.length - 1, Math.max(0, FN.parseISODate(today).getDate() - 1)) }) +
    '<div class="cap" style="margin-top:8px">' + FN.esc(forecastTitle(ym)) + '</div>' +
    '<div class="cap">По прошлым и предстоящим операциям</div>' +
    '<div class="row" style="border:0;padding:8px 0 0"><span class="grow" style="font-weight:700">Потратите</span>' +
    '<span class="amount">' + FN.esc(FN.money(fc)) + '</span></div></div>';

  var header = pageHeader("Бюджет", { left: "back", menu: true });
  return screenWrap(header, body);
}

/* ---------- 5. Операции (все) ---------- */

function viewOperations() {
  var ym = overviewMonth;
  var totals = FN.monthTotals(ym);
  var list = sortedTransactionsDesc(state.transactions.filter(function (t) { return FN.monthKey(t.date) === ym; }));
  var net = FN.round2(totals.income - totals.expense);

  var body = '';
  body += '<div class="month-nav" style="margin-bottom:2px">' +
    '<button data-action="ov-month" data-delta="-1" aria-label="Предыдущий месяц">‹</button>' +
    '<span class="label">' + FN.esc(FN.monthLabel(ym)) + '</span>' +
    '<button data-action="ov-month" data-delta="1" aria-label="Следующий месяц">›</button></div>';

  body += '<div class="stats2">' +
    '<div class="box"><div class="lbl">Расходы</div><div class="val">' + FN.esc(FN.money(totals.expense)) + '</div></div>' +
    '<div class="box"><div class="lbl">Доходы</div><div class="val">' + FN.esc(FN.money(totals.income)) + '</div></div>' +
    '<div class="box"><div class="lbl">Итог</div><div class="val">' + FN.esc(FN.money(net)) + '</div></div></div>';

  if (!list.length) {
    body += '<div class="card"><div class="empty" style="padding:14px 4px"><div class="t" style="font-size:16px">В этом месяце операций нет</div>' +
      '<div class="m">Нажмите «+» на главном экране, чтобы добавить расход или доход.</div></div></div>';
  } else {
    var byDate = {};
    var dates = [];
    list.forEach(function (t) {
      if (!byDate[t.date]) { byDate[t.date] = []; dates.push(t.date); }
      byDate[t.date].push(t);
    });
    body += dates.map(function (d) {
      var items = byDate[d];
      var dayNet = items.reduce(function (s, t) { return s + (t.kind === "income" ? (Number(t.amount) || 0) : -(Number(t.amount) || 0)); }, 0);
      return '<div class="day-group"><div class="day-head"><span>' + FN.esc(FN.dateHuman(d)) + '</span><span>' +
        (dayNet >= 0 ? '+ ' : '− ') + FN.esc(FN.money(Math.abs(dayNet))) + '</span></div>' +
        '<div class="card" style="padding:4px 14px">' + items.map(opRowHtml).join('') + '</div></div>';
    }).join('');
  }

  var header = pageHeader("Операции", { left: "back", menu: true });
  return screenWrap(header, body);
}

/* ---------- 6. Настройки ---------- */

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
