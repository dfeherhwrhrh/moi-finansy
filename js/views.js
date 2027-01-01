/* «Мои финансы» — views: HTML for the five tabs (uses globals tab, opsMonth, opsFilter, opsSearch, reportsMonth, ui from app.js). */
var ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/></svg>',
  ops: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v17l-3-2-2 2-2-2-2 2-2-2-3 2V4z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>',
  budgets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/></svg>',
  accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 9.5h19M6.5 15h4"/></svg>',
  reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  backspace: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7 6-7z"/><path d="M12 9l5 6M17 9l-5 6"/></svg>',
  comment: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l9-9h9v9l-9 9-9-9z"/><circle cx="16" cy="8" r="1.3"/></svg>',
  repeatSvg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13-6l3 3M20 12a8 8 0 0 1-13 6l-3-3"/><path d="M20 4v5h-5M4 20v-5h5"/></svg>'
};

function hero(label, sum, sub, id, extraClass) {
  return '<div class="hero' + (extraClass ? " " + extraClass : "") + '"><div class="label">' + FN.esc(label) + '</div>' +
    '<div class="sum"' + (id ? ' id="' + id + '"' : "") + '>' + FN.esc(sum) + '</div>' +
    '<div class="sub">' + FN.esc(sub) + '</div></div>';
}

function emptyState(icon, title, message, actionTitle, action, actionAttrs) {
  return '<div class="card"><div class="empty"><div class="circle">' + icon + '</div>' +
    '<div class="t">' + FN.esc(title) + '</div><div class="m">' + FN.esc(message) + '</div>' +
    (actionTitle ? '<button class="btn primary" style="width:auto;padding:11px 22px" data-action="' + action + '"' + (actionAttrs || "") + '>' + FN.esc(actionTitle) + '</button>' : "") +
    '</div></div>';
}

function tabBar() {
  var tabs = [
    ["home", "Главная", ICON.home], ["operations", "Операции", ICON.ops], ["budgets", "Бюджеты", ICON.budgets],
    ["accounts", "Счета", ICON.accounts], ["reports", "Отчёты", ICON.reports]
  ];
  return '<nav class="tabbar">' + tabs.map(function (t) {
    return '<button class="tab' + (tab === t[0] ? " active" : "") + '" data-action="tab" data-tab="' + t[0] + '">' + t[2] + '<span>' + t[1] + '</span></button>';
  }).join("") + '</nav>';
}

function categoryAvatar(cat, small) {
  var icon = cat ? cat.icon : "📦";
  var color = cat ? FN.colorFor(cat.colorIndex) : "#64748b";
  return '<span class="av' + (small ? " small" : "") + '" style="background:' + color + '22">' + icon + '</span>';
}

function transactionSortDesc(a, b) {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return String(b.createdAt || "") < String(a.createdAt || "") ? -1 : 1;
}

function opRowHtml(t) {
  var cat = FN.categoryById(t.categoryId);
  var acc = FN.accountById(t.accountId);
  var name = cat ? cat.name + (t.subcategory ? " · " + t.subcategory : "") : (t.kind === "income" ? "Доход" : "Расход");
  var title = name + (t.note ? " · " + t.note : "");
  var sign = t.kind === "income" ? "+ " : "− ";
  var colorClass = t.kind === "income" ? "pos" : "";
  return '<button class="op-row" data-action="edit-tx" data-id="' + t.id + '"><div class="row">' +
    categoryAvatar(cat, true) +
    '<span class="grow"><div class="title">' + FN.esc(title) + '</div><div class="sub">' + FN.esc(acc ? acc.name : "Счёт удалён") + '</div></span>' +
    '<span class="amount ' + colorClass + '">' + sign + FN.esc(FN.money(t.amount)) + '</span></div></button>';
}

/* ---------- Tab 1: Home ---------- */

function viewHome() {
  var s = FN.freeSummary();
  var html = '<div class="stack">';
  if (s.free < 0) {
    html += hero("Свободная сумма на сегодня", FN.money(s.free), "Платежей больше, чем денег: не хватает " + FN.money(s.shortfall), "home-free", "warn-hero");
  } else {
    html += hero(
      "Свободная сумма на сегодня",
      FN.money(s.free),
      "Остатки " + FN.money(s.total) + " − резерв " + FN.money(s.reserve) + " − платежи до дохода " + FN.money(s.planned),
      "home-free"
    );
  }

  var daysText = s.days + " " + FN.plural(s.days, "день", "дня", "дней");
  html += '<div class="card"><div class="card-head" style="margin-bottom:4px"><div><div class="h">Ориентир на день</div>' +
    '<div class="cap">До дохода ' + daysText + ' · ' + FN.dateShort(s.nextIncome) + '</div></div>' +
    '<span class="pill pill-green" id="home-daily">' + FN.esc(FN.money(s.daily)) + ' / день</span></div>';
  if (s.free > 0) {
    html += '<div class="hint">Чтобы спокойно дожить до следующего дохода, тратьте не больше этой суммы в день.</div>';
  } else if (s.free < 0) {
    html += '<div class="hint">Сначала закройте нехватку: пополните счёт, уменьшите резерв или уберите лишние плановые платежи.</div>';
  } else {
    html += '<div class="hint">Свободных денег нет — все остатки уходят на резерв и плановые платежи.</div>';
  }
  html += '</div>';

  html += '<div class="quick-row">' +
    '<button class="quick-btn expense" data-action="quick-add" data-kind="expense">' + ICON.minus + ' Расход</button>' +
    '<button class="quick-btn income" data-action="quick-add" data-kind="income">' + ICON.plus + ' Доход</button></div>';

  if (s.upcoming.length) {
    html += '<div class="card"><div class="card-head"><div><div class="h">Плановые платежи</div>' +
      '<div class="cap">До следующего дохода — ' + FN.esc(FN.money(s.planned)) + '</div></div>' +
      '<button class="btn small" data-action="go-budgets">Все</button></div>' + s.upcoming.slice(0, 4).map(plannedRowHtml).join('') + '</div>';
  }

  var recent = state.transactions.slice().sort(transactionSortDesc).slice(0, 5);
  if (recent.length) {
    html += '<div class="card"><div class="card-head"><div><div class="h">Последние операции</div>' +
      '<div class="cap">' + state.transactions.length + ' ' + FN.plural(state.transactions.length, "запись", "записи", "записей") + ' всего</div></div>' +
      '<button class="btn small" data-action="go-operations">Все</button></div>' + recent.map(opRowHtml).join('') + '</div>';
  } else {
    html += '<div class="card"><div class="empty" style="padding:12px 4px"><div class="t" style="font-size:16px">Пока нет операций</div>' +
      '<div class="m">Нажмите «Расход» или «Доход» — запись займёт пару секунд.</div></div></div>';
  }

  return html + '</div>';
}

function plannedRowHtml(x) {
  var p = x.p || x;
  var overdue = x.overdue !== undefined ? x.overdue : (p.nextDate < FN.todayISO());
  var cat = FN.categoryById(p.categoryId);
  return '<div class="row"><span class="av small" style="background:var(--field)">' + (cat ? cat.icon : "📅") + '</span>' +
    '<span class="grow"><div class="title">' + FN.esc(p.name) + '</div>' +
    '<div class="sub">' + (overdue ? 'Просрочен · ' : '') + FN.dateHuman(p.nextDate) + (p.repeat ? ' · ежемесячно' : ' · разово') + '</div></span>' +
    '<span class="amount">' + FN.esc(FN.money(p.amount)) + '</span>' +
    '<button class="btn small soft" data-action="pay-planned" data-id="' + p.id + '">Оплатить</button></div>';
}

/* ---------- Tab 2: Operations ---------- */

function operationsFiltered() {
  var list = state.transactions.filter(function (t) {
    if (FN.monthKey(t.date) !== opsMonth) return false;
    if (opsFilter !== "all" && t.kind !== opsFilter) return false;
    if (opsSearch) {
      var cat = FN.categoryById(t.categoryId);
      var hay = ((cat ? cat.name : "") + " " + (t.note || "")).toLowerCase();
      if (hay.indexOf(opsSearch.toLowerCase()) === -1) return false;
    }
    return true;
  });
  list.sort(transactionSortDesc);
  return list;
}

function operationsListHtml() {
  var list = operationsFiltered();
  if (!list.length) {
    return '<div class="card"><div class="empty" style="padding:14px 4px"><div class="t" style="font-size:16px">' +
      (state.transactions.length ? 'Ничего не найдено' : 'В этом месяце операций нет') + '</div>' +
      '<div class="m">' + (state.transactions.length ? 'Попробуйте изменить поиск или фильтр.' : 'Нажмите «+», чтобы добавить расход или доход.') + '</div></div></div>';
  }
  var byDate = {};
  var dates = [];
  list.forEach(function (t) {
    if (!byDate[t.date]) { byDate[t.date] = []; dates.push(t.date); }
    byDate[t.date].push(t);
  });
  dates.sort(function (a, b) { return a < b ? 1 : -1; });
  return dates.map(function (d) {
    var items = byDate[d];
    var dayNet = items.reduce(function (s, t) { return s + (t.kind === "income" ? (Number(t.amount) || 0) : -(Number(t.amount) || 0)); }, 0);
    return '<div class="day-group"><div class="day-head"><span>' + FN.esc(FN.dateHuman(d)) + '</span><span>' +
      (dayNet >= 0 ? '+ ' : '− ') + FN.esc(FN.money(Math.abs(dayNet))) + '</span></div>' +
      '<div class="card" style="padding:4px 14px">' + items.map(opRowHtml).join('') + '</div></div>';
  }).join('');
}

function viewOperations() {
  var totals = FN.monthTotals(opsMonth);
  var net = FN.round2(totals.income - totals.expense);
  var html = '<div class="stack">';
  html += '<div class="month-nav">' +
    '<button data-action="ops-month" data-delta="-1" aria-label="Предыдущий месяц">‹</button>' +
    '<span class="label">' + FN.esc(FN.monthLabel(opsMonth)) + '</span>' +
    '<button data-action="ops-month" data-delta="1" aria-label="Следующий месяц">›</button></div>';
  html += '<div class="totals-row">' +
    '<div class="t-box"><div class="t-cap">Расходы</div><div class="t-val neg">' + FN.esc(FN.money(totals.expense)) + '</div></div>' +
    '<div class="t-box"><div class="t-cap">Доходы</div><div class="t-val pos">' + FN.esc(FN.money(totals.income)) + '</div></div>' +
    '<div class="t-box"><div class="t-cap">Остаток</div><div class="t-val' + (net < 0 ? ' neg' : '') + '">' + FN.esc(FN.money(net)) + '</div></div></div>';
  html += '<div class="search">' + ICON.search + '<input id="ops-search" data-field="ops-search" autocomplete="off" placeholder="Поиск по операциям" value="' + FN.esc(opsSearch) + '"></div>';
  html += '<div class="chips">' + [["all", "Все"], ["expense", "Расходы"], ["income", "Доходы"]].map(function (f) {
    return '<button class="chip' + (opsFilter === f[0] ? " active" : "") + '" data-action="ops-filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
  }).join('') + '</div>';
  html += '<div id="ops-list">' + operationsListHtml() + '</div>';
  return html + '</div>';
}

/* ---------- Tab 3: Budgets ---------- */

function limitStatus(percent) {
  if (percent >= 100) return "red";
  if (percent >= 80) return "yellow";
  return "green";
}

function viewBudgets() {
  var ym = FN.monthKey(FN.todayISO());
  var spent = FN.spentByCategory(ym);
  var expenses = state.categories.filter(function (c) { return c.kind === "expense"; });
  var html = '<div class="stack">';

  var exceeded = expenses.filter(function (c) {
    var lim = Number(state.limits[c.id]) || 0;
    return lim > 0 && (spent[c.id] || 0) > lim;
  });

  html += '<div class="card"><div class="card-head"><div><div class="h">Лимиты на ' + FN.esc(FN.monthLabel(ym).toLowerCase()) + '</div>' +
    '<div class="cap">Сколько можно потратить по категориям</div></div></div>';
  if (exceeded.length) {
    html += '<div class="banner err">Превышен лимит: ' + exceeded.map(function (c) { return FN.esc(c.name); }).join(', ') + '</div>';
  }
  html += expenses.map(function (c) {
    var lim = Number(state.limits[c.id]) || 0;
    var sp = spent[c.id] || 0;
    var percent = lim > 0 ? Math.round(sp / lim * 1000) / 10 : 0;
    var st = lim > 0 ? limitStatus(percent) : "gray";
    var line = '<div class="row" style="align-items:flex-start">' + categoryAvatar(c, true) +
      '<span class="grow"><div class="title">' + FN.esc(c.name) + '</div>' +
      '<div class="sub">' + (lim > 0 ? 'Потрачено ' + FN.esc(FN.money(sp)) + ' из ' + FN.esc(FN.money(lim)) : 'Потрачено ' + FN.esc(FN.money(sp)) + ' · лимит не задан') + '</div>';
    if (lim > 0) {
      line += '<div class="progress"><div class="progress-fill fill-' + (st === "gray" ? "accent" : st) + '" style="width:' + Math.min(100, percent).toFixed(1) + '%"></div></div>' +
        (st === "red" ? '<div class="sub" style="color:var(--danger);font-weight:700">Перерасход ' + FN.esc(FN.money(sp - lim)) + '</div>' : '');
    }
    line += '</span>' +
      '<span style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><input class="input small" style="width:92px;text-align:right" data-field="limit" data-id="' + c.id + '" inputmode="decimal" autocomplete="off" placeholder="лимит" value="' + (lim > 0 ? limitDisplay(lim) : '') + '" aria-label="Лимит на ' + FN.esc(c.name) + '">' +
      (lim > 0 ? '<span class="pill pill-' + st + '">' + FN.pct(percent) + '%</span>' : '') + '</span></div>';
    return line;
  }).join('');
  html += '</div>';

  var planned = state.planned.slice().sort(function (a, b) { return a.nextDate < b.nextDate ? -1 : (a.nextDate > b.nextDate ? 1 : 0); });
  html += '<div class="card"><div class="card-head"><div><div class="h">Плановые платежи</div>' +
    '<div class="cap">Регулярные и разовые: аренда, подписки, кредит</div></div>' +
    '<button class="btn small" data-action="open-planned-new">' + ICON.plus + ' Добавить</button></div>';
  if (!planned.length) {
    html += '<div class="hint">Платежей пока нет. Добавьте, например, «Аренда — 30 000 ₽, 5-го числа» — они будут вычитаться из свободной суммы и попадут на «Главную».</div>';
  } else {
    var today = FN.todayISO();
    html += planned.map(function (p) { return plannedRowHtml({ p: p, overdue: p.nextDate < today }); }).join('');
  }
  html += '</div>';

  return html + '</div>';
}

function limitDisplay(v) {
  var r = FN.round2(v || 0);
  return Math.abs(r - Math.round(r)) < 0.0001 ? String(Math.round(r)) : r.toFixed(2).replace('.', ',');
}

/* ---------- Tab 4: Accounts & goals ---------- */

function accountIcon(type) {
  switch (type) {
    case "cash": return "💵";
    case "savings": return "🏦";
    case "other": return "💳";
    default: return "💳";
  }
}

function viewAccounts() {
  var total = FN.totalBalance();
  var html = '<div class="stack">';
  html += hero("Всего на счетах", FN.money(total), state.accounts.length + " " + FN.plural(state.accounts.length, "счёт", "счёта", "счетов"), "accounts-total");

  html += '<div class="card"><div class="card-head"><div><div class="h">Счета</div><div class="cap">Карта, наличные, накопления</div></div>' +
    '<button class="btn small" data-action="open-account-new">' + ICON.plus + ' Добавить</button></div>';
  if (!state.accounts.length) {
    html += '<div class="hint">Счетов нет. Добавьте карту или наличные, чтобы учитывать остатки.</div>';
  } else {
    html += state.accounts.map(function (a) {
      var t = FN.ACCOUNT_TYPES[a.type] || FN.ACCOUNT_TYPES.other;
      return '<button class="op-row" data-action="open-account" data-id="' + a.id + '"><div class="row">' +
        '<span class="av" style="background:' + FN.colorFor(a.colorIndex) + '22">' + accountIcon(a.type) + '</span>' +
        '<span class="grow"><div class="title">' + FN.esc(a.name) + '</div><div class="sub">' + FN.esc(t.title) + '</div></span>' +
        '<span class="amount">' + FN.esc(FN.money(a.balance)) + '</span><span class="muted">' + ICON.chev + '</span></div></button>';
    }).join('');
  }
  html += '</div>';

  html += '<div class="card"><div class="card-head"><div><div class="h">Цели накоплений</div><div class="cap">Копите на отпуск, технику, подушку</div></div>' +
    '<button class="btn small" data-action="open-goal-new">' + ICON.plus + ' Цель</button></div>';
  if (!state.goals.length) {
    html += '<div class="hint">Целей пока нет. Создайте цель — например, «Отпуск — 60 000 ₽» — и отмечайте, сколько уже отложено.</div>';
  } else {
    html += state.goals.map(function (g) {
      var target = Number(g.target) || 0;
      var saved = Number(g.saved) || 0;
      var percent = target > 0 ? Math.round(saved / target * 1000) / 10 : 0;
      var st = percent >= 100 ? "green" : (percent >= 50 ? "yellow" : "gray");
      return '<div class="row" style="align-items:flex-start"><span class="av" style="background:' + FN.colorFor(g.colorIndex) + '22">🎯</span>' +
        '<span class="grow"><div class="title">' + FN.esc(g.name) + '</div>' +
        '<div class="sub">Отложено ' + FN.esc(FN.money(saved)) + ' из ' + FN.esc(FN.money(target)) + '</div>' +
        '<div class="progress"><div class="progress-fill fill-' + (st === "gray" ? "accent" : st) + '" style="width:' + Math.min(100, percent).toFixed(1) + '%"></div></div>' +
        '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn small soft" data-action="goal-add-money" data-id="' + g.id + '">' + ICON.plus + ' Отложить</button>' +
        '<button class="btn small" data-action="open-goal" data-id="' + g.id + '">Изменить</button></div></span>' +
        '<span class="pill pill-' + st + '">' + FN.pct(percent) + '%</span></div>';
    }).join('');
  }
  html += '</div>';
  return html + '</div>';
}

/* ---------- Tab 5: Reports ---------- */

function recentMonths(count) {
  var out = [];
  var now = new Date();
  for (var i = 0; i < count; i++) {
    var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    out.push(d.getFullYear() + "-" + FN.pad2(d.getMonth() + 1));
  }
  return out;
}

function donutSvg(segments, total) {
  var C = 2 * Math.PI * 70;
  var acc = 0;
  var circles = "";
  segments.forEach(function (s) {
    var frac = total > 0 ? s.amount / total : 0;
    if (frac <= 0) return;
    var len = Math.max(0, frac * C - 3.5);
    circles += '<circle cx="100" cy="100" r="70" fill="none" stroke="' + s.color + '" stroke-width="26" ' +
      'stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-acc).toFixed(2) + '" ' +
      'transform="rotate(-90 100 100)"></circle>';
    acc += frac * C;
  });
  return '<svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Расходы по категориям">' + circles + '</svg>';
}

function viewReports() {
  var ym = reportsMonth;
  var totals = FN.monthTotals(ym);
  var net = FN.round2(totals.income - totals.expense);
  var spent = FN.spentByCategory(ym);
  var cats = state.categories.filter(function (c) { return c.kind === "expense"; });
  var segments = cats.map(function (c) {
    return { name: c.name, icon: c.icon, amount: spent[c.id] || 0, color: FN.colorFor(c.colorIndex) };
  }).filter(function (s) { return s.amount > 0; }).sort(function (a, b) { return b.amount - a.amount; });
  var expenseTotal = FN.round2(segments.reduce(function (s, x) { return s + x.amount; }, 0));

  var html = '<div class="stack">';
  html += '<div class="chips">' + recentMonths(6).map(function (m) {
    return '<button class="chip' + (reportsMonth === m ? " active" : "") + '" data-action="reports-month" data-month="' + m + '">' + FN.esc(FN.monthShort(m)) + '</button>';
  }).join('') + '</div>';

  html += '<div class="totals-row">' +
    '<div class="t-box"><div class="t-cap">Доходы</div><div class="t-val pos">' + FN.esc(FN.money(totals.income)) + '</div></div>' +
    '<div class="t-box"><div class="t-cap">Расходы</div><div class="t-val neg">' + FN.esc(FN.money(totals.expense)) + '</div></div>' +
    '<div class="t-box"><div class="t-cap">Остаток</div><div class="t-val' + (net < 0 ? ' neg' : '') + '">' + FN.esc(FN.money(net)) + '</div></div></div>';

  if (!state.transactions.length) {
    html += emptyState(ICON.reports, "Отчётов пока нет", "Добавьте расходы и доходы — здесь появятся диаграмма по категориям и динамика по месяцам.", "Добавить операцию", "quick-add", ' data-kind="expense"');
    return html + '</div>';
  }

  html += '<div class="card"><div class="card-head"><div><div class="h">Расходы по категориям</div>' +
    '<div class="cap">' + FN.esc(FN.monthLabel(ym)) + '</div></div></div>';
  if (!segments.length) {
    html += '<div class="hint">В этом месяце расходов нет.</div>';
  } else {
    html += '<div class="chart-wrap">' + donutSvg(segments, expenseTotal) +
      '<div class="chart-center"><div class="cap">Расходы</div><div class="big">' + FN.esc(FN.money(expenseTotal)) + '</div></div></div>';
    html += segments.map(function (s) {
      var share = expenseTotal > 0 ? s.amount / expenseTotal * 100 : 0;
      return '<div class="row"><span class="legend-bar" style="background:' + s.color + '"></span>' +
        '<span class="grow"><div class="title">' + s.icon + ' ' + FN.esc(s.name) + '</div>' +
        '<div class="sub">' + FN.pct(share) + '% от расходов</div></span>' +
        '<span class="amount">' + FN.esc(FN.money(s.amount)) + '</span></div>';
    }).join('');
  }
  html += '</div>';

  var dyn = recentMonths(6).reverse().map(function (m) {
    var t = FN.monthTotals(m);
    return { ym: m, income: t.income, expense: t.expense };
  });
  var maxVal = dyn.reduce(function (mx, d) { return Math.max(mx, d.income, d.expense); }, 0);
  html += '<div class="card"><div class="card-head"><div><div class="h">Динамика за 6 месяцев</div><div class="cap">Доходы и расходы по месяцам</div></div></div><div class="bars">' +
    dyn.map(function (d) {
      var ih = maxVal > 0 ? Math.max(2, Math.round(d.income / maxVal * 100)) : 2;
      var eh = maxVal > 0 ? Math.max(2, Math.round(d.expense / maxVal * 100)) : 2;
      return '<div class="bar-col"><div class="bar-pair"><div class="bar inc" style="height:' + ih + '%"></div><div class="bar exp" style="height:' + eh + '%"></div></div><div class="m">' + FN.esc(FN.monthShort(d.ym)) + '</div></div>';
    }).join('') + '</div>' +
    '<div class="bars-legend"><span><i style="background:var(--accent)"></i>Доходы</span><span><i style="background:var(--danger)"></i>Расходы</span></div></div>';

  return html + '</div>';
}
