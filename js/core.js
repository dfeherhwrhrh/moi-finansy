/* «Мои финансы» — core: state, storage, formatting, calculator and finance calculations. */
(function () {
  "use strict";

  var STORAGE_KEY = "moifinansy-web-v1";
  var CURRENCIES = [
    ["RUB", "Российский рубль"], ["USD", "Доллар США"], ["EUR", "Евро"],
    ["KZT", "Тенге"], ["BYN", "Белорусский рубль"], ["GBP", "Фунт стерлингов"]
  ];
  var PALETTE = ["#0a84ff", "#5ac8fa", "#30d158", "#ffd60a", "#ff9f0a", "#ff375f", "#bf5af2", "#8e8e93"];
  var ACCOUNT_TYPES = {
    card: { title: "Карта", icon: "card" },
    cash: { title: "Наличные", icon: "cash" },
    savings: { title: "Накопления", icon: "savings" },
    other: { title: "Другое", icon: "other" }
  };
  var EMOJI_SET = ["🛒", "🍽", "🚌", "🏠", "📱", "💊", "🛍", "🎬", "🎁", "📦", "💼", "💵", "💰", "☕", "⛽", "👕", "🎓", "✈️", "🏋️", "🐾", "🧾", "📚", "🎮", "🧸"];

  function defaultCategories() {
    return [
      { id: "c-food", name: "Продукты", kind: "expense", icon: "🛒", colorIndex: 0, subs: [] },
      { id: "c-cafe", name: "Еда вне дома", kind: "expense", icon: "🍽", colorIndex: 1, subs: ["Рестораны", "Кафе", "Фастфуд", "Доставка"] },
      { id: "c-transport", name: "Транспорт", kind: "expense", icon: "🚌", colorIndex: 2, subs: ["Проезд", "Такси", "Каршеринг", "Бензин"] },
      { id: "c-shopping", name: "Покупки", kind: "expense", icon: "🛍", colorIndex: 6, subs: ["Одежда и обувь", "Техника", "Дом и уют"] },
      { id: "c-home", name: "Дом", kind: "expense", icon: "🏠", colorIndex: 3, subs: ["Аренда и ипотека", "Коммунальные", "Ремонт", "Мебель", "Быт"] },
      { id: "c-comm", name: "Связь и подписки", kind: "expense", icon: "📱", colorIndex: 4, subs: ["Телефон", "Интернет", "Стриминги", "Приложения"] },
      { id: "c-health", name: "Здоровье", kind: "expense", icon: "💊", colorIndex: 5, subs: ["Аптека", "Врачи", "Спорт"] },
      { id: "c-beauty", name: "Красота и уход", kind: "expense", icon: "🧴", colorIndex: 2, subs: [] },
      { id: "c-fun", name: "Развлечения", kind: "expense", icon: "🎬", colorIndex: 7, subs: ["Кино", "Концерты и музеи", "Игры", "Хобби"] },
      { id: "c-travel", name: "Путешествия", kind: "expense", icon: "✈️", colorIndex: 1, subs: ["Авиабилеты", "Поезда и автобусы", "Отели", "Экскурсии"] },
      { id: "c-education", name: "Образование", kind: "expense", icon: "🎓", colorIndex: 3, subs: [] },
      { id: "c-kids", name: "Дети", kind: "expense", icon: "🧸", colorIndex: 5, subs: [] },
      { id: "c-pets", name: "Питомцы", kind: "expense", icon: "🐾", colorIndex: 6, subs: [] },
      { id: "c-gifts", name: "Подарки", kind: "expense", icon: "🎁", colorIndex: 1, subs: [] },
      { id: "c-finance", name: "Финансы", kind: "expense", icon: "🏦", colorIndex: 4, subs: ["Комиссии", "Кредиты", "Налоги", "Страховка"] },
      { id: "c-other", name: "Другое", kind: "expense", icon: "⋯", colorIndex: 7, subs: [] },
      { id: "i-salary", name: "Зарплата", kind: "income", icon: "💵", colorIndex: 0, subs: [] },
      { id: "i-advance", name: "Подработка", kind: "income", icon: "💼", colorIndex: 3, subs: [] },
      { id: "i-percent", name: "Проценты и дивиденды", kind: "income", icon: "📈", colorIndex: 1, subs: [] },
      { id: "i-cashback", name: "Возвраты и кэшбэк", kind: "income", icon: "↩️", colorIndex: 2, subs: [] },
      { id: "i-other", name: "Другое", kind: "income", icon: "⋯", colorIndex: 4, subs: [] }
    ];
  }

  var V1_DEFAULT_NAMES = {
    "expense|продукты": 1, "expense|кафе и рестораны": 1, "expense|транспорт": 1, "expense|жильё": 1,
    "expense|связь и интернет": 1, "expense|здоровье": 1, "expense|покупки": 1, "expense|развлечения": 1,
    "expense|подарки": 1, "expense|прочее": 1, "income|зарплата": 1, "income|аванс": 1,
    "income|подарок": 1, "income|прочее": 1
  };

  /* Upgrades stored data from the first version (flat categories) to the second version
     (categories with subcategories). Custom categories and operations are preserved. */
  function migrate(parsed) {
    var version = Number(parsed.schemaVersion) || 1;
    if (version < 2) {
      var defs = defaultCategories();
      var defKeys = {};
      defs.forEach(function (c) { defKeys[c.kind + "|" + c.name.toLowerCase()] = 1; });
      var oldCats = parsed.categories || [];
      oldCats.forEach(function (c) {
        var key = (c.kind || "expense") + "|" + String(c.name || "").toLowerCase();
        if (!V1_DEFAULT_NAMES[key] && !defKeys[key]) {
          defs.push({ id: c.id || uid(), name: c.name, kind: c.kind || "expense", icon: c.icon || "📦", colorIndex: c.colorIndex || 0, subs: [] });
          defKeys[key] = 1;
        }
      });
      parsed.categories = defs;
      var ids = {};
      defs.forEach(function (c) { ids[c.id] = 1; });
      (parsed.transactions || []).forEach(function (t) {
        if (!ids[t.categoryId]) t.categoryId = t.kind === "income" ? "i-other" : "c-other";
        if (t.subcategory === undefined) t.subcategory = "";
      });
      (parsed.planned || []).forEach(function (p) {
        if (!ids[p.categoryId]) p.categoryId = "c-other";
      });
      parsed.schemaVersion = 2;
    }
    if ((Number(parsed.schemaVersion) || 1) < 3) {
      var accSum = (parsed.accounts || []).reduce(function (s2, a) { return s2 + (Number(a.balance) || 0); }, 0);
      if (parsed.settings && parsed.settings.initialBalance === undefined) parsed.settings.initialBalance = round2(accSum);
      if (parsed.settings && parsed.settings.budgetLimit === undefined) parsed.settings.budgetLimit = 0;
      if (parsed.settings && parsed.settings.budgetPeriod === undefined) parsed.settings.budgetPeriod = "month";
      if (!Array.isArray(parsed.tags)) parsed.tags = [];
      (parsed.transactions || []).forEach(function (t) { if (!Array.isArray(t.tags)) t.tags = []; });
      parsed.schemaVersion = 3;
    }
    (parsed.categories || []).forEach(function (c) {
      if (!Array.isArray(c.subs)) c.subs = [];
    });
    return parsed;
  }

  function defaultState() {
    return {
      schemaVersion: 3,
      accounts: [],
      categories: defaultCategories(),
      transactions: [],
      planned: [],
      limits: {},
      goals: [],
      tags: [],
      settings: { currency: "RUB", reserve: 0, salaryDay: 10, onboardingSeen: false, initialBalance: 0, budgetLimit: 0, budgetPeriod: "month" }
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var base = defaultState();
        for (var k in base) if (parsed[k] === undefined) parsed[k] = base[k];
        if (!parsed.settings) parsed.settings = base.settings;
        if (parsed.settings.currency === undefined) parsed.settings.currency = "RUB";
        if (parsed.settings.reserve === undefined) parsed.settings.reserve = 0;
        if (parsed.settings.salaryDay === undefined) parsed.settings.salaryDay = 10;
        if (parsed.settings.initialBalance === undefined) parsed.settings.initialBalance = 0;
        if (parsed.settings.budgetLimit === undefined) parsed.settings.budgetLimit = 0;
        if (parsed.settings.budgetPeriod === undefined) parsed.settings.budgetPeriod = "month";
        if (!Array.isArray(parsed.tags)) parsed.tags = [];
        return migrate(parsed);
      }
    } catch (e) { /* corrupted storage: start fresh */ }
    return defaultState();
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function round2(v) { return Math.round((Number(v) + Number.EPSILON) * 100) / 100; }

  function money(v, currency) {
    var code = currency || (state.settings && state.settings.currency) || "RUB";
    try {
      return new Intl.NumberFormat("ru-RU", { style: "currency", currency: code, maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(round2(v || 0));
    } catch (e) { return round2(v || 0) + " " + code; }
  }

  function pct(v) {
    var r = Math.round((Number(v) || 0) * 10) / 10;
    return Math.abs(r - Math.round(r)) < 0.0001 ? String(Math.round(r)) : r.toFixed(1).replace(".", ",");
  }

  /* Currency symbol for the amount field: "₽", "$", "€" and so on. */
  function currencySymbol() {
    var code = (state.settings && state.settings.currency) || "RUB";
    try {
      var parts = new Intl.NumberFormat("ru-RU", { style: "currency", currency: code }).formatToParts(0);
      for (var i = 0; i < parts.length; i++) if (parts[i].type === "currency") return parts[i].value;
    } catch (e) {}
    return "₽";
  }

  function parseAmount(str) {
    if (str === null || str === undefined) return null;
    var s = String(str).replace(/[\s\u00A0\u202F]/g, "").replace(/,/g, ".").replace(/₽/g, "");
    if (s === "") return null;
    var n = Number(s);
    return isFinite(n) ? n : null;
  }

  /* Mini calculator for the amount field: supports + − * / and parentheses, comma decimals. */
  function calc(expr) {
    var s = String(expr === null || expr === undefined ? "" : expr).replace(/,/g, ".").replace(/\s+/g, "");
    if (!s) return null;
    if (!/^[0-9+\-*/().]+$/.test(s)) return null;
    var i = 0;
    function peek() { return s[i]; }
    function num() {
      var st = i;
      while (i < s.length && /[0-9.]/.test(s[i])) i++;
      if (st === i) return null;
      var v = parseFloat(s.slice(st, i));
      return isNaN(v) ? null : v;
    }
    function factor() {
      if (peek() === "-") { i++; var f = factor(); return f === null ? null : -f; }
      if (peek() === "+") { i++; return factor(); }
      if (peek() === "(") { i++; var e = exprRule(); if (e === null || peek() !== ")") return null; i++; return e; }
      return num();
    }
    function term() {
      var v = factor();
      if (v === null) return null;
      while (peek() === "*" || peek() === "/") {
        var op = s[i++]; var r = factor();
        if (r === null) return null;
        v = op === "*" ? v * r : v / r;
      }
      return v;
    }
    function exprRule() {
      var v = term();
      if (v === null) return null;
      while (peek() === "+" || peek() === "-") {
        var op = s[i++]; var r = term();
        if (r === null) return null;
        v = op === "+" ? v + r : v - r;
      }
      return v;
    }
    var out = exprRule();
    if (out === null || i !== s.length || !isFinite(out)) return null;
    return round2(out);
  }

  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  function colorFor(index) {
    var i = ((Number(index) || 0) % PALETTE.length + PALETTE.length) % PALETTE.length;
    return PALETTE[i];
  }

  /* ---------- Dates ---------- */

  function pad2(n) { return String(n).padStart(2, "0"); }

  function isoFromDate(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }

  function parseISODate(s) {
    var p = String(s || "").split("-");
    var d = new Date(Number(p[0]) || 1970, (Number(p[1]) || 1) - 1, Number(p[2]) || 1);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  function todayISO(ref) { return isoFromDate(ref || new Date()); }

  function daysInMonth(year, monthIndex0) { return new Date(year, monthIndex0 + 1, 0).getDate(); }

  function addMonthsISO(iso, n) {
    var d = parseISODate(iso);
    var day = d.getDate();
    var target = new Date(d.getFullYear(), d.getMonth() + n, 1);
    var last = daysInMonth(target.getFullYear(), target.getMonth());
    return isoFromDate(new Date(target.getFullYear(), target.getMonth(), Math.min(day, last)));
  }

  function daysUntil(iso, ref) {
    var a = parseISODate(iso);
    var r = ref ? new Date(ref.getFullYear(), ref.getMonth(), ref.getDate()) : (function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
    var t = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    var b = Date.UTC(r.getFullYear(), r.getMonth(), r.getDate());
    return Math.round((t - b) / 86400000);
  }

  function monthKey(iso) { return String(iso || "").slice(0, 7); }

  var MONTH_NAMES = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
  var MONTH_SHORT = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

  function monthLabel(ym) {
    var p = String(ym || "").split("-");
    var m = Number(p[1]) - 1;
    return (MONTH_NAMES[m] || "") + " " + (p[0] || "");
  }

  function monthShort(ym) {
    var p = String(ym || "").split("-");
    return (MONTH_SHORT[Number(p[1]) - 1] || "") + " " + String(p[0] || "").slice(2);
  }

  function dateShort(iso) {
    var d = parseISODate(iso);
    return pad2(d.getDate()) + "." + pad2(d.getMonth() + 1) + "." + d.getFullYear();
  }

  function dateHuman(iso) {
    var d = parseISODate(iso);
    var diff = daysUntil(iso);
    if (diff === 0) return "Сегодня";
    if (diff === 1) return "Завтра";
    if (diff === -1) return "Вчера";
    var months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
    return d.getDate() + " " + months[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : "");
  }

  /* ---------- Finance calculations ---------- */

  function categoryById(id) {
    for (var i = 0; i < state.categories.length; i++) if (state.categories[i].id === id) return state.categories[i];
    return null;
  }

  function accountById(id) {
    for (var i = 0; i < state.accounts.length; i++) if (state.accounts[i].id === id) return state.accounts[i];
    return null;
  }

  function initialBalance() {
    return round2(Number(state.settings && state.settings.initialBalance) || 0);
  }

  /* Balance = initial balance + all incomes − all expenses. */
  function totalBalance() {
    var sum = initialBalance();
    (state.transactions || []).forEach(function (t) {
      sum += t.kind === "income" ? (Number(t.amount) || 0) : -(Number(t.amount) || 0);
    });
    return round2(sum);
  }

  function transactionAmount(t) { return Number(t.amount) || 0; }

  function monthTotals(ym) {
    var income = 0, expense = 0;
    (state.transactions || []).forEach(function (t) {
      if (monthKey(t.date) !== ym) return;
      if (t.kind === "income") income += transactionAmount(t); else expense += transactionAmount(t);
    });
    return { income: round2(income), expense: round2(expense) };
  }

  function spentByCategory(ym, kind) {
    var want = kind || "expense";
    var map = {};
    (state.transactions || []).forEach(function (t) {
      if (t.kind !== want || monthKey(t.date) !== ym) return;
      map[t.categoryId] = round2((map[t.categoryId] || 0) + transactionAmount(t));
    });
    return map;
  }

  /* Next payday: the next date with settings.salaryDay (1..28 is safe) today or later. */
  function nextIncomeISO(ref) {
    var r = ref || new Date();
    var day = Math.min(28, Math.max(1, Number(state.settings.salaryDay) || 1));
    var today = new Date(r.getFullYear(), r.getMonth(), r.getDate());
    var cand = new Date(today.getFullYear(), today.getMonth(), Math.min(day, daysInMonth(today.getFullYear(), today.getMonth())));
    if (cand < today) {
      var next = new Date(today.getFullYear(), today.getMonth() + 1, 1);
      cand = new Date(next.getFullYear(), next.getMonth(), Math.min(day, daysInMonth(next.getFullYear(), next.getMonth())));
    }
    return isoFromDate(cand);
  }

  /* Planned payments that must be paid before (or on) the next income date. */
  function upcomingPlanned(untilISO, refISO) {
    var today = refISO || todayISO();
    var list = (state.planned || []).filter(function (p) {
      return p.nextDate <= untilISO;
    }).map(function (p) {
      return { p: p, overdue: p.nextDate < today };
    });
    list.sort(function (a, b) { return a.p.nextDate < b.p.nextDate ? -1 : (a.p.nextDate > b.p.nextDate ? 1 : 0); });
    return list;
  }

  /* The "free money today" summary:
     free = balances − reserve − planned payments until next income;
     daily = free / max(1, days until next income). */
  function freeSummary(refISO) {
    var today = refISO || todayISO();
    var nextIncome = nextIncomeISO(parseISODate(today));
    var days = Math.max(1, daysUntil(nextIncome, parseISODate(today)));
    var total = totalBalance();
    var reserve = Math.max(0, Number(state.settings.reserve) || 0);
    var upcoming = upcomingPlanned(nextIncome, today);
    var plannedSum = round2(upcoming.reduce(function (s, x) { return s + (Number(x.p.amount) || 0); }, 0));
    var free = round2(total - reserve - plannedSum);
    var daily = free > 0 ? round2(free / days) : 0;
    return {
      total: total, reserve: reserve, planned: plannedSum, free: free,
      shortfall: free < 0 ? round2(-free) : 0,
      nextIncome: nextIncome, days: days, daily: daily, upcoming: upcoming
    };
  }

  /* ---------- Period & analytics helpers ---------- */

  function daysInMonthYM(ym) {
    var p = String(ym).split("-");
    return daysInMonth(Number(p[0]), Number(p[1]) - 1);
  }

  function dayOfMonth(iso) { return parseISODate(iso).getDate(); }

  function timeHM(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }

  function dailySeries(ym, kind) {
    var n = daysInMonthYM(ym);
    var arr = [];
    for (var i = 0; i < n; i++) arr.push(0);
    (state.transactions || []).forEach(function (t) {
      if (monthKey(t.date) !== ym || t.kind !== kind) return;
      var d = dayOfMonth(t.date);
      if (d >= 1 && d <= n) arr[d - 1] = round2(arr[d - 1] + (Number(t.amount) || 0));
    });
    return arr;
  }

  function cumulative(series) {
    var s = 0;
    return series.map(function (v) { s = round2(s + v); return s; });
  }

  function spentOn(iso) {
    return round2((state.transactions || []).reduce(function (s, t) {
      return (t.kind === "expense" && t.date === iso) ? s + (Number(t.amount) || 0) : s;
    }, 0));
  }

  function daysElapsed(ym, refISO) {
    var today = refISO || todayISO();
    var cur = monthKey(today);
    if (ym < cur) return daysInMonthYM(ym);
    if (ym > cur) return 0;
    return dayOfMonth(today);
  }

  function avgPerDay(ym, kind) {
    var t = monthTotals(ym);
    var val = kind === "income" ? t.income : t.expense;
    if (val <= 0) return 0;
    return round2(val / Math.max(1, daysElapsed(ym)));
  }

  function topCategory(ym, kind) {
    var map = {};
    (state.transactions || []).forEach(function (t) {
      if (t.kind !== kind || monthKey(t.date) !== ym) return;
      map[t.categoryId] = (map[t.categoryId] || 0) + (Number(t.amount) || 0);
    });
    var best = null, bestAmt = 0;
    for (var id in map) if (map[id] > bestAmt) { bestAmt = map[id]; best = id; }
    var cat = best ? categoryById(best) : null;
    return cat ? { category: cat, amount: round2(bestAmt) } : null;
  }

  /* Balance at the end of every day of the month (initial balance + operations up to that day). */
  function balanceSeries(ym) {
    var n = daysInMonthYM(ym);
    var arr = [];
    var before = initialBalance();
    (state.transactions || []).forEach(function (t) {
      var sign = t.kind === "income" ? 1 : -1;
      if (monthKey(t.date) < ym) before += sign * (Number(t.amount) || 0);
    });
    var cur = before;
    for (var d = 1; d <= n; d++) {
      (state.transactions || []).forEach(function (t) {
        if (t.date === ym + "-" + pad2(d)) cur += (t.kind === "income" ? 1 : -1) * (Number(t.amount) || 0);
      });
      arr.push(round2(cur));
    }
    return arr;
  }

  /* Forecast of month expenses by the average daily pace. */
  function forecastExpense(ym, refISO) {
    var t = monthTotals(ym).expense;
    if (ym !== monthKey(refISO || todayISO())) return round2(t);
    var el = Math.max(1, daysElapsed(ym, refISO));
    return round2(Math.max(t, t / el * daysInMonthYM(ym)));
  }

  /* Budget: limit, spent in the active period (month or week), spent today, daily allowance. */
  function budgetInfo(refISO) {
    var today = refISO || todayISO();
    var limit = Math.max(0, Number(state.settings.budgetLimit) || 0);
    var period = state.settings.budgetPeriod === "week" ? "week" : "month";
    var td = parseISODate(today);
    var start, end;
    if (period === "week") {
      var dow = (td.getDay() + 6) % 7;
      var s = new Date(td.getFullYear(), td.getMonth(), td.getDate() - dow);
      var e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
      start = isoFromDate(s);
      end = isoFromDate(e);
    } else {
      var p = today.split("-");
      start = p[0] + "-" + p[1] + "-01";
      end = p[0] + "-" + p[1] + "-" + pad2(daysInMonth(Number(p[0]), Number(p[1]) - 1));
    }
    var spentPeriod = 0;
    (state.transactions || []).forEach(function (t) {
      if (t.kind === "expense" && t.date >= start && t.date <= end) spentPeriod += (Number(t.amount) || 0);
    });
    spentPeriod = round2(spentPeriod);
    var daysLeft = Math.max(1, daysUntil(end, td) + 1);
    var remaining = limit > 0 ? round2(limit - spentPeriod) : 0;
    var daysTotal = period === "week" ? 7 : daysInMonth(Number(today.split("-")[0]), Number(today.split("-")[1]) - 1);
    var perDay = limit > 0 ? round2(limit / daysTotal) : 0;
    var leftToday = limit > 0 ? round2(Math.max(0, perDay - spentOn(today))) : 0;
    return {
      limit: limit, period: period, start: start, end: end,
      spentPeriod: spentPeriod, spentToday: spentOn(today),
      remaining: remaining, daysLeft: daysLeft, perDay: perDay,
      daysTotal: daysTotal, leftToday: leftToday
    };
  }

  function goalsTotal() {
    return round2((state.goals || []).reduce(function (s, g) { return s + (Number(g.amount) || 0); }, 0));
  }

  function freeBalance() {
    return round2(totalBalance() - goalsTotal());
  }

  window.FN = {
    STORAGE_KEY: STORAGE_KEY, CURRENCIES: CURRENCIES, PALETTE: PALETTE,
    ACCOUNT_TYPES: ACCOUNT_TYPES, EMOJI_SET: EMOJI_SET, MONTH_NAMES: MONTH_NAMES,
    state: loadState(), saveState: saveState, uid: uid, round2: round2, money: money, pct: pct,
    currencySymbol: currencySymbol,
    parseAmount: parseAmount, calc: calc, esc: esc, plural: plural, colorFor: colorFor,
    isoFromDate: isoFromDate, parseISODate: parseISODate, todayISO: todayISO, addMonthsISO: addMonthsISO,
    daysUntil: daysUntil, monthKey: monthKey, monthLabel: monthLabel, monthShort: monthShort,
    dateShort: dateShort, dateHuman: dateHuman,
    categoryById: categoryById, accountById: accountById, totalBalance: totalBalance, initialBalance: initialBalance,
    monthTotals: monthTotals, spentByCategory: spentByCategory, nextIncomeISO: nextIncomeISO,
    upcomingPlanned: upcomingPlanned, freeSummary: freeSummary, pad2: pad2,
    daysInMonthYM: daysInMonthYM, timeHM: timeHM, dailySeries: dailySeries, cumulative: cumulative,
    spentOn: spentOn, daysElapsed: daysElapsed, avgPerDay: avgPerDay, topCategory: topCategory,
    balanceSeries: balanceSeries, forecastExpense: forecastExpense, budgetInfo: budgetInfo,
    goalsTotal: goalsTotal, freeBalance: freeBalance
  };
})();
