/* «Мои финансы» — app: navigation, operation screens, modals, actions and init. */
var state = FN.state;
var screen = "overview";
var overviewMonth = FN.monthKey(FN.todayISO());
var analyticsMonth = FN.monthKey(FN.todayISO());
var ui = { modal: null, tx: null, menu: null, catDraft: null, catReturnTx: false, pick: { sort: "freq", incomeFirst: true }, limitPeriod: "month", limitDraft: "", limitExpr: "", catId: null, catMonth: null, opsSearch: "", opsPeriod: "month", opsFrom: "", opsTo: "", goalDraft: null };

var INFO = {
  space: { title: "Личное", text: "Пространство «Личное» — ваш личный бюджет: операции, баланс, лимит трат и аналитика. Всё хранится только на этом устройстве." },
  add: { title: "Добавление операций", text: "Нажмите синюю кнопку «+» внизу экрана «Обзор» — откроется «Новая операция»: сумма набирается на клавиатуре-калькуляторе (например, 100+250), затем выбирается «Назначение» и нажимается «Готово»." },
  recognition: { title: "Распознавание", text: "Распознавание операций со скриншотов банка в этой версии не подключено — операции добавляются вручную." },
  automation: { title: "Автоматизации", text: "Повторяющиеся платежи включаются кнопкой ⟳ на экране операции: она создаёт предстоящий платёж, который появится в «Операциях» и его можно провести одним нажатием." },
  appearance: { title: "Оформление", text: "Приложение оформлено в тёмной теме с синими акцентами." },
  language: { title: "Язык приложения", text: "Язык интерфейса — русский." },
  notifications: { title: "Уведомления", text: "Напоминания о лимите и предстоящих платежах в этой версии не отправляются." },
  privacy: { title: "Конфиденциальность", text: "Все данные хранятся только в памяти браузера на этом устройстве и никуда не отправляются." },
  about: { title: "О приложении", text: "«Мои финансы» — бесплатный учёт расходов и бюджета: обзор за месяц, баланс, лимит трат, аналитика и категории с подкатегориями. Версия 1.1.0." },
  pro: { title: "Без ограничений", text: "В приложении нет платных функций и подписок — все возможности открыты бесплатно." }
};

function findById(arr, id) {
  for (var i = 0; i < (arr || []).length; i++) if (arr[i].id === id) return arr[i];
  return null;
}

function limitDisplay(v) {
  var r = FN.round2(v || 0);
  return Math.abs(r - Math.round(r)) < 0.0001 ? String(Math.round(r)) : r.toFixed(2).replace(".", ",");
}

/* ---------- Rendering ---------- */

function currentView() {
  if (screen === "analytics") return viewAnalytics();
  if (screen === "category") return viewCategory();
  if (screen === "catops") return viewCategoryOps();
  if (screen === "balance") return viewBalance();
  if (screen === "budget") return viewBudget();
  if (screen === "operations") return viewOperations();
  if (screen === "settings") return viewSettings();
  return viewOverview();
}

function render() {
  document.getElementById("app").innerHTML = currentView() + mainMenuHtml();
  renderModal();
}

function menuItem(icon, title, attrs, sub, chev) {
  return '<button class="menu-item" ' + attrs + '><span class="mi">' + icon + '</span>' +
    '<span class="mtxt">' + title + (sub ? '<span class="msub">' + FN.esc(sub) + '</span>' : '') + '</span>' +
    (chev ? '<span class="mchev">›</span>' : '') + '</button>';
}

function mainMenuHtml() {
  if (ui.menu !== "main") return "";
  return '<div class="menu-backdrop" data-action="close-menu"></div><div class="menu-panel">' +
    menuItem("📊", "Аналитика", 'data-action="open-screen" data-screen="analytics"') +
    menuItem("💼", "Баланс", 'data-action="open-screen" data-screen="balance"') +
    menuItem("🎯", "Бюджет", 'data-action="open-screen" data-screen="budget"') +
    menuItem("🧾", "Операции", 'data-action="open-screen" data-screen="operations"') +
    '<div class="menu-sep"></div>' +
    menuItem("⚙️", "Настройки", 'data-action="open-screen" data-screen="settings"') +
    '<div class="menu-sep"></div>' +
    menuItem("ℹ️", "О приложении", 'data-action="open-info" data-topic="about"') +
    '</div>';
}

function pickMenuHtml() {
  if (ui.menu !== "pick") return "";
  var orderSub = ui.pick.incomeFirst ? "Сначала доходы" : "Сначала расходы";
  var sortSub = ui.pick.sort === "freq" ? "По частоте" : "По алфавиту";
  return '<div class="menu-backdrop" data-action="close-menu"></div><div class="menu-panel">' +
    menuItem("＋", "Добавить категорию", 'data-action="open-categories"') +
    menuItem("☰", "Доходы и расходы", 'data-action="toggle-pick-order"', orderSub, true) +
    menuItem("⇅", "Сортировка", 'data-action="toggle-pick-sort"', sortSub, true) +
    menuItem("ⓘ", "Справка", 'data-action="pick-help"') +
    '</div>';
}

function openModal(m) {
  ui.modal = m;
  renderModal();
  if (m && m.type === "goal") {
    var el = document.getElementById("goal-name");
    if (el) { try { el.focus(); } catch (e) {} }
  }
  if (m && m.type === "sub") {
    var elSub = document.getElementById("sub-name");
    if (elSub) { try { elSub.focus(); } catch (e) {} }
  }
}
function closeModal() { ui.modal = null; ui.menu = null; render(); }

function modalError(msg) {
  var n = document.getElementById("modal-error");
  if (n) n.textContent = msg;
}

function renderModal() {
  var root = document.getElementById("modal-root");
  if (!state.settings.onboardingSeen) { root.innerHTML = onboardingHTML(); return; }
  var m = ui.modal;
  if (!m) { root.innerHTML = ""; return; }
  if (m.type === "tx") {
    root.innerHTML = txScreenHtml() + (ui.menu === "pick" ? pickMenuHtml() : "");
    return;
  }
  if (m.type === "budget") { root.innerHTML = budgetScreenHtml(); return; }
  if (m.type === "goal") { root.innerHTML = goalScreenHtml(); return; }
  if (m.type === "sub") { root.innerHTML = '<div class="modal-backdrop">' + subSheet(m) + '</div>'; return; }
  if (m.type === "opsrange") { root.innerHTML = '<div class="modal-backdrop">' + opsRangeSheet() + '</div>'; return; }
  if (m.type === "anperiod") { root.innerHTML = '<div class="modal-backdrop">' + anPeriodSheet() + '</div>'; return; }
  var inner = "";
  if (m.type === "info") inner = infoSheet(m);
  else if (m.type === "confirm") inner = confirmSheet(m);
  else if (m.type === "initial") inner = initialSheet();
  else if (m.type === "limit") inner = limitSheet();
  else if (m.type === "goal-edit") inner = goalEditSheet(m);
  else if (m.type === "categories") inner = categoriesSheet();
  else if (m.type === "tag") inner = tagSheet();
  else if (m.type === "backup") inner = backupSheet();
  root.innerHTML = '<div class="modal-backdrop">' + inner + '</div>';
}

function onboardingHTML() {
  function feat(iconSvg, title, text) {
    return '<div class="onb-feature"><div class="fi">' + iconSvg + '</div><div><div class="ft">' + title + '</div><div class="fm">' + text + '</div></div></div>';
  }
  return '<div class="onboarding"><div class="onb-head"><div class="onb-icon">₽</div>' +
    '<div class="onb-title">Мои финансы</div><div class="onb-sub">Личный и семейный бюджет</div></div>' +
    '<div class="onb-body">' +
    feat(ICON.chart, "Обзор за месяц", "Доход и расход за месяц, баланс и бюджет — на одном экране. Кнопка «+» внизу открывает новую операцию.") +
    feat(ICON.target, "Лимит трат и прогноз", "Задайте лимит на месяц или неделю — приложение покажет, сколько можно тратить в день, и спрогнозирует траты до конца месяца.") +
    feat(ICON.wallet, "Баланс и аналитика", "Начальный баланс плюс все операции — баланс и графики по дням. Распределение расходов по категориям и подкатегориям.") +
    '<button class="btn primary" data-action="onboarding-start">Начать</button>' +
    '<div class="onb-note">Все данные хранятся только на этом устройстве. Бесплатно, без подписок.</div></div></div>';
}

/* ---------- Operation screens ---------- */

function defaultTx() {
  return {
    editingId: null, expr: "", note: "", noteDraft: "", date: FN.todayISO(), categoryId: "", subcategory: "",
    repeat: false, tags: [], screen: "amount", catSearch: "", error: "", tip: "", pickHelp: false
  };
}

function txScreenHtml() {
  if (ui.tx.screen === "category") return txCategoryScreen();
  if (ui.tx.screen === "note") return txNoteScreen();
  if (ui.tx.screen === "tags") return txTagsScreen();
  return txAmountScreen();
}

function opAmountText(expr) {
  if (!expr) return "0";
  if (/^[0-9.]+$/.test(expr)) {
    var parts = expr.split(".");
    var intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return intPart + (parts.length > 1 ? "." + parts[1] : "");
  }
  return expr.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");
}

function txDateLabel(d) {
  if (d.date === FN.todayISO()) {
    var now = new Date();
    return "Сегодня в " + FN.pad2(now.getHours()) + ":" + FN.pad2(now.getMinutes());
  }
  return FN.dateShort(d.date);
}

function txAmountScreen() {
  var d = ui.tx;
  var cat = FN.categoryById(d.categoryId);
  var symbol = FN.currencySymbol();
  var amountText = opAmountText(d.expr);
  var hasOp = /[+\-*/()]/.test(d.expr || "");
  var preview = "";
  if (hasOp) {
    var v = FN.calc(d.expr);
    preview = v !== null ? "= " + FN.money(v) : "Проверьте выражение";
  }
  if (!preview && d.tip) preview = d.tip;
  var destTitle = cat ? cat.name : "Назначение";
  var destSub = cat ? ((d.subcategory ? d.subcategory + " · " : "") + (cat.kind === "income" ? "Доход" : "Расход")) : "Не выбрано";
  var destIcon = cat ? cat.icon : "🏷";
  var keys = [["1", "1"], ["2", "2"], ["3", "3"], ["+", "+"], ["4", "4"], ["5", "5"], ["6", "6"], ["-", "−"], ["7", "7"], ["8", "8"], ["9", "9"], ["*", "×"], [".", "."], ["0", "0"], ["back", "⌫"], ["/", "÷"]];
  var keypad = keys.map(function (k) {
    var isOp = "+−×÷".indexOf(k[1]) !== -1;
    var cls = "kp" + (isOp ? " op" : "") + (k[0] === "back" ? " back" : "");
    var label = k[0] === "back" ? ICON.backspace : k[1];
    var aria = k[0] === "back" ? "Стереть" : k[1];
    return '<button class="' + cls + '" data-action="kp" data-key="' + k[0] + '" aria-label="' + aria + '">' + label + '</button>';
  }).join("");
  var hasNote = !!(d.note && d.note.trim());
  var hasTags = (d.tags || []).length > 0;
  return '<div class="op-screen">' +
    '<div class="op-head">' +
      '<button class="round-btn" data-action="close-modal" aria-label="Закрыть">' + ICON.x + '</button>' +
      '<div class="op-title"><h2>' + (d.editingId ? "Изменить операцию" : "Новая операция") + '</h2>' +
        '<label class="op-date">' + ICON.calendar + ' <span>' + FN.esc(txDateLabel(d)) + '</span>' +
        '<input id="tx-date" type="date" value="' + FN.esc(d.date) + '" aria-label="Дата операции"></label></div>' +
      '<button class="round-btn dots" data-action="tx-more" aria-label="Ещё">•••</button>' +
    '</div>' +
    '<div class="op-amount-wrap">' +
      '<div class="op-amount' + (d.expr ? "" : " zero") + '"><span class="op-num">' + FN.esc(amountText) + '</span><span class="op-cur">' + FN.esc(symbol) + '</span></div>' +
      '<div class="op-preview" id="tx-calc">' + FN.esc(preview) + '</div>' +
      '<div class="op-error" id="tx-error">' + FN.esc(d.error || "") + '</div>' +
    '</div>' +
    '<div class="op-panel">' +
      '<button class="op-dest" data-action="tx-open-category">' +
        '<span class="op-dest-icon">' + destIcon + '</span>' +
        '<span class="grow"><span class="op-dest-title">' + FN.esc(destTitle) + '</span><span class="op-dest-sub">' + FN.esc(destSub) + '</span></span>' +
        '<span class="op-chev">›</span>' +
      '</button>' +
      '<div class="op-tools">' +
        '<button class="tool-btn' + (hasNote ? " active" : "") + '" data-action="tx-open-note" aria-label="Заметка">' + ICON.comment + '</button>' +
        '<button class="tool-btn' + (hasTags ? " active" : "") + '" data-action="tx-open-tags" aria-label="Теги">' + ICON.tag + '</button>' +
        '<button class="tool-btn' + (d.repeat ? " active" : "") + '" data-action="tx-toggle-repeat" aria-label="Повторять ежемесячно">' + ICON.repeatSvg + '</button>' +
        '<button class="tool-done" data-action="save-tx">Готово</button>' +
      '</div>' +
      '<div class="keypad">' + keypad + '</div>' +
    '</div>' +
  '</div>';
}

function pickListHtml() {
  var q = String(ui.tx.catSearch || "").trim().toLowerCase();
  var freq = {};
  (state.transactions || []).forEach(function (t) { freq[t.categoryId] = (freq[t.categoryId] || 0) + 1; });
  function card(c) {
    var subs = c.subs || [];
    var hit = !q || c.name.toLowerCase().indexOf(q) !== -1 || subs.some(function (s) { return s.toLowerCase().indexOf(q) !== -1; });
    if (!hit) return "";
    var selected = ui.tx.categoryId === c.id && !ui.tx.subcategory;
    var chips = subs.map(function (s) {
      var active = ui.tx.categoryId === c.id && ui.tx.subcategory === s;
      return '<button class="sub-chip' + (active ? " active" : "") + '" data-action="pick-cat" data-id="' + c.id + '" data-sub="' + FN.esc(s) + '">' + FN.esc(s) + '</button>';
    }).join("") +
      '<button class="sub-chip add" data-action="open-sub-new" data-id="' + c.id + '" aria-label="Добавить подкатегорию">＋ Подкатегория</button>';
    return '<div class="cat-card' + (selected ? " selected" : "") + '">' +
      '<button class="cat-main" data-action="pick-cat" data-id="' + c.id + '" data-sub="">' +
        '<span class="cat-ic">' + c.icon + '</span>' +
        '<span class="grow"><span class="cat-name">' + FN.esc(c.name) + '</span><span class="cat-sub">' + (subs.length ? "Подкатегории: " + subs.length : "Без подкатегорий") + '</span></span>' +
        '<span class="pick-pill ' + c.kind + '">Выбрать</span>' +
      '</button>' +
      '<div class="sub-row"><span class="sub-arrow">↳</span><div class="sub-chips">' + chips + '</div></div>' +
    '</div>';
  }
  function build(kind) {
    var list = state.categories.filter(function (c) { return c.kind === kind; });
    if (ui.pick.sort === "freq") {
      list = list.slice().sort(function (a, b) { return (freq[b.id] || 0) - (freq[a.id] || 0) || a.name.localeCompare(b.name, "ru"); });
    } else {
      list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "ru"); });
    }
    return list.map(card).join("");
  }
  var inc = build("income");
  var exp = build("expense");
  if (!inc && !exp) return '<div class="hint center" style="padding:24px">Ничего не найдено</div>';
  var incBlock = inc ? '<div class="pick-head">Доход</div>' + inc : "";
  var expBlock = exp ? '<div class="pick-head">Расход</div>' + exp : "";
  return ui.pick.incomeFirst ? incBlock + expBlock : expBlock + incBlock;
}

function txCategoryScreen() {
  var help = ui.tx.pickHelp
    ? '<div class="pick-help-banner"><span>Нажмите «Выбрать», чтобы взять категорию без подкатегории, или выберите чипс подкатегории. Поиск ищет по названию категории и подкатегории.</span></div>'
    : "";
  return '<div class="op-screen pick-screen">' +
    '<div class="op-head">' +
      '<button class="round-btn" data-action="tx-back-to-amount" aria-label="Назад">' + ICON.back + '</button>' +
      '<div class="op-title"><h2>Назначение</h2></div>' +
      '<button class="round-btn dots" data-action="toggle-pick-menu" aria-label="Меню">•••</button>' +
    '</div>' + help +
    '<div class="pick-list" id="pick-list">' + pickListHtml() + '</div>' +
    '<div class="pick-search">' + ICON.search + '<input id="cat-search" autocomplete="off" placeholder="Поиск" value="' + FN.esc(ui.tx.catSearch || "") + '"></div>' +
  '</div>';
}

function txNoteScreen() {
  return '<div class="op-screen note-screen">' +
    '<div class="op-head">' +
      '<button class="round-btn" data-action="tx-note-back" aria-label="Закрыть">' + ICON.x + '</button>' +
      '<div class="op-title"><h2>Заметка</h2></div>' +
      '<span style="width:44px;flex:0 0 auto"></span>' +
    '</div>' +
    '<div class="note-body"><textarea id="tx-note-area" class="note-area" placeholder="Текст заметки">' + FN.esc(ui.tx.noteDraft || "") + '</textarea></div>' +
    '<div class="note-foot"><button class="done-pill" data-action="save-note">' + ICON.check + ' Сохранить</button></div>' +
  '</div>';
}

function txTagsScreen() {
  var tags = state.tags || [];
  var body;
  if (!tags.length) {
    body = '<div class="tags-empty"><div class="tic">' + ICON.tag + '</div>' +
      '<div class="t">Тегов пока нет</div>' +
      '<div class="m">Тег собирает операции из разных категорий, например все расходы в отпуске</div>' +
      '<button class="pill-blue" data-action="open-tag-new">Добавить тег</button></div>';
  } else {
    body = '<div class="tag-list">' + tags.map(function (t) {
      var active = (ui.tx.tags || []).indexOf(t.id) !== -1;
      return '<button class="tag-chip' + (active ? " active" : "") + '" data-action="toggle-tag" data-id="' + t.id + '">' + FN.esc(t.name) + '</button>';
    }).join("") + '</div>' +
    '<button class="pill-blue" data-action="open-tag-new" style="margin-top:4px">Добавить тег</button>';
  }
  return '<div class="op-screen tags-screen">' +
    '<div class="op-head">' +
      '<button class="round-btn" data-action="tx-tags-back" aria-label="Назад">' + ICON.x + '</button>' +
      '<div class="op-title"><h2>Теги</h2></div>' +
      '<button class="round-btn dots" data-action="tx-tags-more" aria-label="Ещё">•••</button>' +
    '</div>' +
    '<div class="tags-body">' + body + '</div>' +
    '<div class="note-foot"><button class="done-pill" data-action="save-tags">' + ICON.check + ' Сохранить</button>' +
    '<div class="footnote">Можно выбрать несколько</div></div>' +
  '</div>';
}

function keypadPress(key) {
  var d = ui.tx;
  if (!d) return;
  var e = d.expr || "";
  var isOp = function (ch) { return "+-*/".indexOf(ch) !== -1; };
  if (key === "back") {
    e = e.slice(0, -1);
  } else if (key === ".") {
    var lastDot = e.split(/[+\-*/]/).pop();
    if (lastDot.indexOf(".") === -1) e += lastDot === "" ? "0." : ".";
  } else if (isOp(key)) {
    if (e === "") { if (key === "-") e = "-"; }
    else if (isOp(e.slice(-1))) e = e.slice(0, -1) + key;
    else e += key;
  } else {
    var last = e.split(/[+\-*/]/).pop();
    if (last === "0" && e.length > 0) e = e.slice(0, -1) + key;
    else if (e.length < 18) e += key;
  }
  d.expr = e;
  d.error = "";
  d.tip = "";
  renderModal();
}

function saveTx() {
  var d = ui.tx;
  if (!d) return;
  var amount = FN.calc(d.expr);
  if (amount === null || amount <= 0) { d.error = "Введите сумму больше нуля"; renderModal(); return; }
  var cat = FN.categoryById(d.categoryId);
  if (!cat) { d.error = ""; d.screen = "category"; renderModal(); return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) d.date = FN.todayISO();
  var rounded = FN.round2(amount);
  var note = String(d.note || "").trim();
  var kind = cat.kind === "income" ? "income" : "expense";
  var sub = d.subcategory || "";
  var tagIds = (state.tags || []).filter(function (t) { return (d.tags || []).indexOf(t.id) !== -1; }).map(function (t) { return t.id; });

  if (d.editingId) {
    var old = findById(state.transactions, d.editingId);
    if (old) {
      old.kind = kind; old.amount = rounded; old.categoryId = cat.id; old.subcategory = sub;
      old.date = d.date; old.note = note; old.tags = tagIds;
    }
  } else {
    state.transactions.push({
      id: FN.uid(), kind: kind, amount: rounded, categoryId: cat.id, subcategory: sub,
      date: d.date, note: note, tags: tagIds, createdAt: new Date().toISOString()
    });
    if (d.repeat) {
      state.planned.push({
        id: FN.uid(), name: note || cat.name + (sub ? " · " + sub : ""), amount: rounded,
        nextDate: FN.addMonthsISO(d.date, 1), repeat: true, categoryId: cat.id,
        createdAt: new Date().toISOString()
      });
    }
  }
  FN.saveState();
  closeModal();
}

function deleteTx() {
  var d = ui.tx;
  if (!d || !d.editingId) return;
  state.transactions = state.transactions.filter(function (t) { return t.id !== d.editingId; });
  FN.saveState();
  closeModal();
}

function payPlannedNow(id) {
  var p = findById(state.planned || [], id);
  if (!p) { closeModal(); return; }
  var cat = FN.categoryById(p.categoryId);
  if (!cat || cat.kind !== "expense") cat = state.categories.filter(function (c) { return c.kind === "expense"; })[0];
  state.transactions.push({
    id: FN.uid(), kind: "expense", amount: FN.round2(p.amount), categoryId: cat ? cat.id : "",
    subcategory: "", date: FN.todayISO(), note: p.name, tags: [], createdAt: new Date().toISOString()
  });
  var today = FN.todayISO();
  if (p.repeat) {
    p.nextDate = FN.addMonthsISO(p.nextDate, 1);
    var guard = 0;
    while (p.nextDate < today && guard < 36) { p.nextDate = FN.addMonthsISO(p.nextDate, 1); guard++; }
  } else {
    state.planned = state.planned.filter(function (x) { return x.id !== p.id; });
  }
  FN.saveState();
  closeModal();
}

/* ---------- Simple sheets ---------- */

function infoSheet(m) {
  return '<div class="sheet"><h2>' + FN.esc(m.title) + '</h2><p class="hint" style="font-size:15px">' + FN.esc(m.text || "") + '</p>' +
    '<div class="sheet-actions"><button class="btn primary" data-action="close-modal">Понятно</button></div></div>';
}

function confirmSheet(m) {
  return '<div class="sheet"><h2>' + FN.esc(m.title) + '</h2><p class="hint" style="font-size:15px">' + FN.esc(m.text || "") + '</p>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn danger" data-action="confirm-yes">' + FN.esc(m.yes || "Удалить") + '</button></div></div>';
}

function initialSheet() {
  var v = Number(state.settings.initialBalance) || 0;
  return '<div class="sheet"><h2>Начальный баланс</h2>' +
    '<div class="hint" style="margin-bottom:10px">Сколько денег у вас есть сейчас? От этой суммы считается баланс: начальный баланс плюс доходы минус расходы.</div>' +
    '<div class="field"><label for="init-bal">Сумма</label><input id="init-bal" class="input amount-input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + (v !== 0 ? limitDisplay(v) : "") + '"></div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-initial">Сохранить</button></div></div>';
}

function limitSheet() {
  var period = ui.limitPeriod === "week" ? "week" : "month";
  return '<div class="sheet"><h2>Лимит трат</h2>' +
    '<div class="seg" style="margin-bottom:10px"><button data-action="limit-period" data-period="month" class="' + (period === "month" ? "active" : "") + '">На месяц</button>' +
    '<button data-action="limit-period" data-period="week" class="' + (period === "week" ? "active" : "") + '">На неделю</button></div>' +
    '<div class="field"><label for="limit-amount">Сумма лимита</label><input id="limit-amount" class="input amount-input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + FN.esc(ui.limitDraft || "") + '"></div>' +
    '<div class="hint">С лимитом видно, сколько можно тратить в день. Оставьте поле пустым или введите 0, чтобы убрать лимит.</div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-limit">Сохранить</button></div></div>';
}

function goalEmoji(name) {
  var n = String(name || "").toLowerCase();
  if (/отпуск|путеше|поезд|море|отдых/.test(n)) return "💼";
  if (/ремонт|дом|квартир/.test(n)) return "🏠";
  if (/авто|машин/.test(n)) return "🚗";
  if (/техник|телефон|ноут|комп/.test(n)) return "💻";
  if (/подар|праздник/.test(n)) return "🎁";
  if (/образован|учёб|учеб|курс/.test(n)) return "🎓";
  if (/здоров|лечен|стомат/.test(n)) return "💊";
  return "💰";
}

function goalScreenHtml() {
  var name = (ui.goalDraft && ui.goalDraft.name) || "";
  var iconHtml = name.trim() ? goalEmoji(name) : ICON.banknote;
  return '<div class="op-screen goal-screen">' +
    '<div class="op-head">' +
      '<button class="round-btn" data-action="close-modal" aria-label="Закрыть">' + ICON.x + '</button>' +
      '<div class="op-title"><h2>Новое накопление</h2></div>' +
      '<span style="width:44px;flex:0 0 auto"></span>' +
    '</div>' +
    '<div class="goal-body">' +
      '<div class="goal-big">' + iconHtml + '</div>' +
      '<input id="goal-name" class="goal-name" autocomplete="off" placeholder="Название" value="' + FN.esc(name) + '">' +
      '<div class="goal-hint">Например, <span>копилка</span> или <span>отпуск</span><br>Можно настроить валюту, пополнение и цель</div>' +
    '</div>' +
    '<div class="goal-tools">' +
      '<span class="goal-cur">' + FN.esc((state.settings && state.settings.currency) || "RUB") + '</span>' +
      '<span class="tool-btn" aria-hidden="true">' + ICON.repeatSvg + '</span>' +
      '<span class="tool-btn" aria-hidden="true">' + ICON.target + '</span>' +
      '<button class="tool-done" data-action="save-goal">Готово</button>' +
    '</div>' +
  '</div>';
}

function goalEditSheet(m) {
  var g = findById(state.goals || [], m.id);
  if (!g) return "";
  return '<div class="sheet"><h2>' + FN.esc(g.name) + '</h2>' +
    '<div class="field"><label for="goal-edit-amount">Накоплено</label><input id="goal-edit-amount" class="input amount-input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + (Number(g.amount) ? limitDisplay(g.amount) : "") + '"></div>' +
    '<div class="hint">Сумма отложена из свободных средств.</div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn danger" data-action="ask-delete-goal">Удалить</button><button class="btn primary" data-action="save-goal-edit">Сохранить</button></div></div>';
}

function budgetScreenHtml() {
  var d = ui.limitExpr || "";
  var amountText = opAmountText(d) || "0";
  var symbol = FN.currencySymbol();
  var period = ui.limitPeriod === "week" ? "week" : "month";
  var today = FN.todayISO();
  var td = FN.parseISODate(today);
  var start, end;
  if (period === "week") {
    var dow = (td.getDay() + 6) % 7;
    var s = new Date(td.getFullYear(), td.getMonth(), td.getDate() - dow);
    var e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
    start = FN.isoFromDate(s); end = FN.isoFromDate(e);
  } else {
    var p = today.split("-");
    start = p[0] + "-" + p[1] + "-01";
    end = p[0] + "-" + p[1] + "-" + FN.pad2(FN.daysInMonthYM(FN.monthKey(today)));
  }
  var ms1 = FN.monthShort(FN.monthKey(start)).split(" ")[0];
  var range = period === "week" ? (FN.parseISODate(start).getDate() + " " + ms1 + " – " + FN.parseISODate(end).getDate() + " " + ms1) : (FN.parseISODate(start).getDate() + " " + ms1 + " – " + FN.parseISODate(end).getDate() + " " + ms1);
  var keys = [["1", "1"], ["2", "2"], ["3", "3"], ["+", "+"], ["4", "4"], ["5", "5"], ["6", "6"], ["-", "−"], ["7", "7"], ["8", "8"], ["9", "9"], ["*", "×"], [".", "."], ["0", "0"], ["back", "⌫"], ["/", "÷"]];
  var keypad = keys.map(function (k) {
    var isOp = "+−×÷".indexOf(k[1]) !== -1;
    var cls = "kp" + (isOp ? " op" : "") + (k[0] === "back" ? " back" : "");
    var label = k[0] === "back" ? ICON.backspace : k[1];
    var aria = k[0] === "back" ? "Стереть" : k[1];
    return '<button class="' + cls + '" data-action="bkp" data-key="' + k[0] + '" aria-label="' + aria + '">' + label + '</button>';
  }).join("");
  return '<div class="op-screen budget-screen">' +
    '<div class="op-head">' +
      '<button class="round-btn" data-action="close-modal" aria-label="Закрыть">' + ICON.x + '</button>' +
      '<div class="op-title"><h2>Настроить бюджет</h2><div class="page-sub" style="color:var(--muted)">' + FN.esc(range) + '</div></div>' +
      '<span style="width:44px;flex:0 0 auto"></span>' +
    '</div>' +
    '<div class="op-amount-wrap">' +
      '<div class="bud-label">Лимит на ' + (period === "week" ? "неделю" : "месяц") + '</div>' +
      '<div class="op-amount' + (d ? "" : " zero") + '"><span class="op-num">' + FN.esc(amountText) + '</span><span class="op-cur">' + FN.esc(symbol) + '</span></div>' +
      '<div class="op-preview">Можно настроить период, что считать и перенос</div>' +
      '<div class="op-error" id="tx-error">' + FN.esc(ui.limitError || "") + '</div>' +
    '</div>' +
    '<div class="op-panel">' +
      '<div class="op-tools">' +
        '<button class="tool-btn" data-action="limit-period" data-period="month" aria-label="На месяц" style="' + (period === "month" ? "color:var(--blue);background:var(--blue-soft)" : "") + '">' + ICON.calendar + '</button>' +
        '<button class="tool-btn" data-action="limit-period" data-period="week" aria-label="На неделю" style="' + (period === "week" ? "color:var(--blue);background:var(--blue-soft)" : "") + '">' + ICON.wallet + '</button>' +
        '<span class="tool-btn" aria-hidden="true">' + ICON.repeatSvg + '</span>' +
        '<button class="tool-done" data-action="save-budget">Готово</button>' +
      '</div>' +
      '<div class="keypad">' + keypad + '</div>' +
    '</div>' +
  '</div>';
}

function anPeriodSheet() {
  var nowYM = FN.monthKey(FN.todayISO());
  var cur = analyticsMonth || nowYM;
  var curY = Number(cur.slice(0, 4)), curM = Number(cur.slice(5, 7));
  var nowY = Number(nowYM.slice(0, 4));
  var y = (ui.anYear !== undefined && ui.anYear !== null) ? Number(ui.anYear) : curY;
  var names = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];
  var months = names.map(function (n, i) {
    var m = i + 1;
    var ym = y + "-" + FN.pad2(m);
    var isFuture = ym > nowYM;
    var active = y === curY && m === curM;
    return '<button class="an-m' + (active ? " active" : "") + '"' + (isFuture ? ' disabled' : '') + ' data-action="an-pick" data-ym="' + ym + '">' + n + '</button>';
  }).join("");
  return '<div class="sheet an-period-sheet"><h2>Выбрать месяц</h2>' +
    '<div class="an-years">' +
      '<button class="round-btn sm" data-action="an-year" data-delta="-1" aria-label="Предыдущий год">‹</button>' +
      '<span class="an-year-val">' + y + '</span>' +
      '<button class="round-btn sm" data-action="an-year" data-delta="1" aria-label="Следующий год"' + (y >= nowY ? ' disabled' : '') + '>›</button>' +
    '</div>' +
    '<div class="an-months">' + months + '</div>' +
    '<div class="sheet-actions"><button class="btn" data-action="an-now">Текущий месяц</button><button class="btn primary" data-action="close-modal">Закрыть</button></div></div>';
}

function opsRangeSheet() {
  var today = FN.todayISO();
  var from = ui.opsFrom || (FN.monthKey(today) + "-01");
  var to = ui.opsTo || today;
  return '<div class="sheet"><h2>Выбрать период</h2>' +
    '<div class="field"><label for="ops-from">С</label><input id="ops-from" type="date" class="input" value="' + FN.esc(from) + '"></div>' +
    '<div class="field"><label for="ops-to">По</label><input id="ops-to" type="date" class="input" value="' + FN.esc(to) + '"></div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-opsrange">Применить</button></div></div>';
}

function subSheet(m) {
  var c = FN.categoryById(m.catId);
  return '<div class="sheet"><h2>Новая подкатегория</h2>' +
    (c ? '<div class="hint" style="margin:-4px 0 10px">' + FN.esc(c.icon + " " + c.name) + '</div>' : '') +
    '<div class="field"><label for="sub-name">Название</label><input id="sub-name" class="input" autocomplete="off" placeholder="Например, «Кафе»"></div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-sub">Отмена</button><button class="btn primary" data-action="save-sub">Добавить</button></div></div>';
}

function tagSheet() {
  return '<div class="sheet"><h2>Новый тег</h2>' +
    '<div class="field"><label for="tag-name">Название</label><input id="tag-name" class="input" autocomplete="off" placeholder="Например, «Отпуск»"></div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-tag-sheet">Отмена</button><button class="btn primary" data-action="save-tag">Сохранить</button></div></div>';
}

function backupSheet() {
  return '<div class="sheet"><h2>Резервная копия</h2>' +
    '<div class="hint" style="margin-bottom:12px">Копия — это файл со всеми операциями, категориями, тегами и настройками. Его можно сохранить и восстановить из файла на этом же устройстве.</div>' +
    '<button class="btn wide" data-action="backup-export">Скачать резервную копию</button>' +
    '<label class="btn wide" style="margin-top:10px">Восстановить из файла<input id="backup-file" type="file" accept="application/json,.json" style="display:none"></label>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn primary" data-action="close-modal">Готово</button></div></div>';
}

function categoriesSheet() {
  var d = ui.catDraft || { name: "", kind: "expense", emoji: "🛒" };
  function list(kind) {
    var cats = state.categories.filter(function (c) { return c.kind === kind; });
    if (!cats.length) return '<div class="hint">Категорий нет.</div>';
    return cats.map(function (c) {
      return '<div class="row"><span class="av small" style="background:var(--field)">' + c.icon + '</span><span class="grow title">' + FN.esc(c.name) + '</span>' +
        '<button class="icon-btn" data-action="ask-delete-category" data-id="' + c.id + '" aria-label="Удалить категорию">' + ICON.trash + '</button></div>';
    }).join("");
  }
  var emojiCells = FN.EMOJI_SET.map(function (e) {
    return '<button class="cat-cell' + (d.emoji === e ? " active" : "") + '" style="padding:6px 2px" data-action="cat-emoji" data-emoji="' + e + '"><span class="ic">' + e + '</span></button>';
  }).join("");
  return '<div class="sheet"><h2>Категории</h2>' +
    '<div class="h" style="font-size:15px">Расходы</div>' + list("expense") +
    '<div class="divider"></div><div class="h" style="font-size:15px">Доходы</div>' + list("income") +
    '<div class="divider"></div>' +
    '<div class="field"><label>Новая категория</label><input id="cat-name" data-field="cat-name" class="input" autocomplete="off" placeholder="Название" value="' + FN.esc(d.name) + '"></div>' +
    '<div class="field"><label for="cat-kind">Тип</label><select id="cat-kind" class="input"><option value="expense"' + (d.kind === "expense" ? " selected" : "") + '>Расход</option><option value="income"' + (d.kind === "income" ? " selected" : "") + '>Доход</option></select></div>' +
    '<div class="field"><label>Значок</label><div class="cat-grid" style="grid-template-columns:repeat(6,1fr)">' + emojiCells + '</div></div>' +
    '<button class="btn wide" data-action="add-category">' + ICON.plus + ' Добавить категорию</button>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn primary" data-action="categories-back">Назад</button></div></div>';
}

/* ---------- Actions ---------- */

var actions = {
  "onboarding-start": function () { state.settings.onboardingSeen = true; FN.saveState(); render(); },
  "open-info": function (el) {
    var topic = INFO[el.dataset.topic] || { title: "Справка", text: "" };
    openModal({ type: "info", title: topic.title, text: topic.text });
  },
  "nav-back": function () {
    if (screen === "catops") screen = "category";
    else if (screen === "category") screen = "analytics";
    else screen = "overview";
    ui.menu = null;
    render();
  },
  "open-screen": function (el) {
    screen = el.dataset.screen || "overview";
    ui.menu = null;
    try { window.scrollTo(0, 0); } catch (e) {}
    render();
  },
  "open-category": function (el) {
    ui.catId = el.dataset.id;
    ui.catMonth = screen === "analytics" ? analyticsMonth : FN.monthKey(FN.todayISO());
    screen = "category";
    ui.menu = null;
    try { window.scrollTo(0, 0); } catch (e) {}
    render();
  },
  "open-catops": function () {
    screen = "catops";
    ui.menu = null;
    try { window.scrollTo(0, 0); } catch (e) {}
    render();
  },
  "toggle-menu": function () { ui.menu = ui.menu === "main" ? null : "main"; render(); },
  "close-menu": function () {
    ui.menu = null;
    if (ui.modal && ui.modal.type === "tx") renderModal(); else render();
  },
  "ov-month": function (el) {
    var nowYM = FN.monthKey(FN.todayISO());
    var next = FN.addMonthsISO(analyticsMonth + "-01", Number(el.dataset.delta) || 0).slice(0, 7);
    if (next > nowYM) next = nowYM;
    analyticsMonth = next;
    render();
  },
  "open-an-period": function () {
    ui.anYear = Number(String(analyticsMonth || FN.monthKey(FN.todayISO())).slice(0, 4));
    openModal({ type: "anperiod" });
  },
  "an-year": function (el) {
    var nowY = Number(FN.monthKey(FN.todayISO()).slice(0, 4));
    var cur = Number(ui.anYear) || nowY;
    var next = cur + (Number(el.dataset.delta) || 0);
    if (next > nowY) next = nowY;
    if (next < 2000) next = 2000;
    ui.anYear = next;
    renderModal();
  },
  "an-pick": function (el) {
    var ym = el.dataset.ym;
    if (!ym) return;
    analyticsMonth = ym;
    ui.anYear = null;
    closeModal();
  },
  "an-now": function () {
    analyticsMonth = FN.monthKey(FN.todayISO());
    ui.anYear = null;
    closeModal();
  },
  "quick-add": function () { ui.tx = defaultTx(); ui.menu = null; openModal({ type: "tx" }); },
  "edit-tx": function (el) {
    var t = findById(state.transactions, el.dataset.id);
    if (!t) return;
    ui.tx = {
      editingId: t.id, expr: limitDisplay(t.amount), note: t.note || "", noteDraft: t.note || "", date: t.date,
      categoryId: t.categoryId, subcategory: t.subcategory || "", repeat: false,
      tags: (t.tags || []).slice(), screen: "amount", catSearch: "", error: "", tip: "", pickHelp: false
    };
    openModal({ type: "tx" });
  },
  "kp": function (el) { keypadPress(el.dataset.key); },
  "tx-open-category": function () { if (!ui.tx) return; ui.menu = null; ui.tx.screen = "category"; ui.tx.error = ""; renderModal(); },
  "tx-back-to-amount": function () { if (!ui.tx) return; ui.menu = null; ui.tx.screen = "amount"; renderModal(); },
  "pick-cat": function (el) {
    if (!ui.tx) return;
    ui.tx.categoryId = el.dataset.id;
    ui.tx.subcategory = el.dataset.sub || "";
    ui.tx.screen = "amount";
    ui.tx.error = "";
    ui.menu = null;
    renderModal();
  },
  "toggle-pick-menu": function () { ui.menu = ui.menu === "pick" ? null : "pick"; renderModal(); },
  "toggle-pick-order": function () { ui.pick.incomeFirst = !ui.pick.incomeFirst; ui.menu = null; renderModal(); },
  "toggle-pick-sort": function () { ui.pick.sort = ui.pick.sort === "freq" ? "alpha" : "freq"; ui.menu = null; renderModal(); },
  "pick-help": function () { if (ui.tx) ui.tx.pickHelp = !ui.tx.pickHelp; ui.menu = null; renderModal(); },
  "open-categories": function () {
    ui.menu = null;
    ui.catReturnTx = !!(ui.modal && ui.modal.type === "tx");
    ui.catDraft = { name: "", kind: "expense", emoji: "🛒" };
    openModal({ type: "categories" });
  },
  "categories-back": function () {
    if (ui.catReturnTx) {
      ui.catReturnTx = false;
      ui.modal = { type: "tx" };
      if (ui.tx) { ui.tx.screen = "category"; ui.tx.catSearch = ""; }
      renderModal();
    } else {
      closeModal();
    }
  },
  "ops-period": function (el) {
    var p = el.dataset.period;
    if (p === "range") {
      if (!ui.opsFrom || !ui.opsTo) {
        var today = FN.todayISO();
        ui.opsFrom = FN.monthKey(today) + "-01";
        ui.opsTo = today;
      }
      openModal({ type: "opsrange" });
      return;
    }
    ui.opsPeriod = p === "week" ? "week" : "month";
    render();
  },
  "open-opsrange": function () { openModal({ type: "opsrange" }); },
  "save-opsrange": function () {
    var fromEl = document.getElementById("ops-from");
    var toEl = document.getElementById("ops-to");
    var from = fromEl ? fromEl.value : "";
    var to = toEl ? toEl.value : "";
    if (!from || !to) return modalError("Выберите обе даты");
    if (from > to) return modalError("Дата начала не может быть позже даты окончания");
    ui.opsFrom = from;
    ui.opsTo = to;
    ui.opsPeriod = "range";
    closeModal();
  },
  "open-sub-new": function (el) {
    if (!ui.tx) return;
    ui.menu = null;
    openModal({ type: "sub", catId: el.dataset.id });
  },
  "close-sub": function () {
    if (!ui.tx) { closeModal(); return; }
    ui.modal = { type: "tx" };
    ui.tx.screen = "category";
    renderModal();
  },
  "save-sub": function () {
    var m = ui.modal;
    if (!m || m.type !== "sub") return;
    var c = FN.categoryById(m.catId);
    if (!c) { actions["close-sub"](); return; }
    var el = document.getElementById("sub-name");
    var name = (el ? el.value : "").trim().slice(0, 40);
    if (!name) return modalError("Введите название подкатегории");
    c.subs = Array.isArray(c.subs) ? c.subs : [];
    var dup = c.subs.some(function (s) { return String(s).toLowerCase() === name.toLowerCase(); });
    if (dup) return modalError("Такая подкатегория уже есть");
    c.subs.push(name);
    if (ui.tx) {
      ui.tx.categoryId = c.id;
      ui.tx.subcategory = name;
      ui.tx.screen = "amount";
      ui.tx.error = "";
      ui.menu = null;
    }
    FN.saveState();
    ui.modal = { type: "tx" };
    renderModal();
  },
  "cat-emoji": function (el) {
    if (!ui.catDraft) return;
    var nameEl = document.getElementById("cat-name");
    var kindEl = document.getElementById("cat-kind");
    if (nameEl) ui.catDraft.name = nameEl.value;
    if (kindEl) ui.catDraft.kind = kindEl.value;
    ui.catDraft.emoji = el.dataset.emoji;
    renderModal();
  },
  "add-category": function () {
    if (!ui.catDraft) return;
    var nameEl = document.getElementById("cat-name");
    var kindEl = document.getElementById("cat-kind");
    var name = (nameEl ? nameEl.value : "").trim();
    var kind = kindEl && kindEl.value === "income" ? "income" : "expense";
    if (!name) return modalError("Введите название категории");
    var dup = state.categories.some(function (c) { return c.kind === kind && c.name.toLowerCase() === name.toLowerCase(); });
    if (dup) return modalError("Такая категория уже есть");
    var maxColor = state.categories.reduce(function (m, c) { return Math.max(m, Number(c.colorIndex) || 0); }, -1);
    state.categories.push({ id: FN.uid(), name: name, kind: kind, icon: ui.catDraft.emoji || "📦", colorIndex: maxColor + 1, subs: [] });
    FN.saveState();
    ui.catDraft = { name: "", kind: kind, emoji: ui.catDraft.emoji };
    render();
  },
  "ask-delete-category": function (el) {
    var c = FN.categoryById(el.dataset.id);
    if (!c) return;
    openModal({
      type: "confirm", title: "Удалить категорию «" + c.name + "»?", text: "Старые операции останутся, но получат подпись «Расход»/«Доход».", yes: "Удалить",
      action: function () {
        state.categories = state.categories.filter(function (x) { return x.id !== c.id; });
        if (state.limits[c.id] !== undefined) delete state.limits[c.id];
        FN.saveState();
        ui.modal = { type: ui.catReturnTx ? "tx" : "categories" };
        if (ui.catReturnTx) { if (ui.tx) ui.tx.screen = "category"; } else { ui.catDraft = ui.catDraft || { name: "", kind: "expense", emoji: "🛒" }; }
        renderModal();
        if (!ui.catReturnTx) render();
      }
    });
  },
  "tx-toggle-repeat": function () { if (!ui.tx) return; ui.tx.repeat = !ui.tx.repeat; renderModal(); },
  "tx-open-note": function () { if (!ui.tx) return; ui.tx.noteDraft = ui.tx.note || ""; ui.tx.screen = "note"; renderModal(); },
  "tx-note-back": function () { if (!ui.tx) return; ui.tx.screen = "amount"; renderModal(); },
  "save-note": function () {
    if (!ui.tx) return;
    ui.tx.note = String(ui.tx.noteDraft || "").trim().slice(0, 300);
    ui.tx.screen = "amount";
    renderModal();
  },
  "tx-open-tags": function () { if (!ui.tx) return; ui.tx.screen = "tags"; renderModal(); },
  "tx-tags-back": function () { if (!ui.tx) return; ui.tx.screen = "amount"; renderModal(); },
  "save-tags": function () { if (!ui.tx) return; ui.tx.screen = "amount"; renderModal(); },
  "toggle-tag": function (el) {
    if (!ui.tx) return;
    var id = el.dataset.id;
    var idx = ui.tx.tags.indexOf(id);
    if (idx === -1) ui.tx.tags.push(id); else ui.tx.tags.splice(idx, 1);
    renderModal();
  },
  "open-tag-new": function () { openModal({ type: "tag" }); },
  "close-tag-sheet": function () { ui.modal = { type: "tx" }; renderModal(); },
  "save-tag": function () {
    var el = document.getElementById("tag-name");
    var name = (el ? el.value : "").trim();
    if (!name) return modalError("Введите название тега");
    var dup = (state.tags || []).some(function (t) { return t.name.toLowerCase() === name.toLowerCase(); });
    if (dup) return modalError("Такой тег уже есть");
    if (!Array.isArray(state.tags)) state.tags = [];
    var tag = { id: FN.uid(), name: name };
    state.tags.push(tag);
    if (ui.tx && ui.tx.tags.indexOf(tag.id) === -1) ui.tx.tags.push(tag.id);
    FN.saveState();
    ui.modal = { type: "tx" };
    renderModal();
  },
  "tx-tags-more": function () {
    if (!(state.tags || []).length) return;
    openModal({
      type: "confirm", title: "Удалить все теги?", text: "Теги будут убраны из всех операций.", yes: "Удалить",
      action: function () {
        state.tags = [];
        (state.transactions || []).forEach(function (t) { t.tags = []; });
        if (ui.tx) ui.tx.tags = [];
        FN.saveState();
        ui.modal = { type: "tx" };
        if (ui.tx) ui.tx.screen = "tags";
        renderModal();
      }
    });
  },
  "tx-more": function () {
    var d = ui.tx;
    if (!d) return;
    if (d.editingId) {
      openModal({ type: "confirm", title: "Удалить операцию?", text: "Операция будет удалена, баланс пересчитается.", yes: "Удалить", action: deleteTx });
    } else {
      d.tip = "Совет: считайте прямо на клавиатуре — например 100+250, затем «Готово».";
      renderModal();
    }
  },
  "save-tx": saveTx,
  "ask-delete-tx": function () {
    openModal({ type: "confirm", title: "Удалить операцию?", text: "Операция будет удалена, баланс пересчитается.", yes: "Удалить", action: deleteTx });
  },
  "confirm-yes": function () { var m = ui.modal; if (m && typeof m.action === "function") m.action(); },
  "close-modal": closeModal,
  "pay-planned": function (el) {
    var p = findById(state.planned || [], el.dataset.id);
    if (!p) return;
    openModal({
      type: "confirm", title: "Провести платёж «" + p.name + "»?", text: "Будет создан расход на " + FN.money(p.amount) + " сегодняшней датой.", yes: "Провести",
      action: (function (pid) { return function () { payPlannedNow(pid); }; })(p.id)
    });
  },
  "open-initial": function () { openModal({ type: "initial" }); },
  "save-initial": function () {
    var el = document.getElementById("init-bal");
    var txt = el ? el.value : "";
    var v = txt.trim() === "" ? 0 : FN.parseAmount(txt);
    if (v === null) return modalError("Введите сумму числом, например 50000");
    state.settings.initialBalance = FN.round2(v);
    FN.saveState();
    closeModal();
  },
  "open-limit": function () {
    var lim = Number(state.settings.budgetLimit) || 0;
    ui.limitPeriod = state.settings.budgetPeriod === "week" ? "week" : "month";
    ui.limitDraft = lim > 0 ? limitDisplay(lim) : "";
    ui.limitExpr = lim > 0 ? limitDisplay(lim) : "";
    ui.limitError = "";
    openModal({ type: "budget" });
  },
  "bkp": function (el) {
    var key = el.dataset.key;
    var e = ui.limitExpr || "";
    var isOp = function (ch) { return "+-*/".indexOf(ch) !== -1; };
    if (key === "back") e = e.slice(0, -1);
    else if (key === ".") {
      var lastDot = e.split(/[+\-*/]/).pop();
      if (lastDot.indexOf(".") === -1) e += lastDot === "" ? "0." : ".";
    } else if (isOp(key)) {
      if (e === "") { if (key === "-") e = "-"; }
      else if (isOp(e.slice(-1))) e = e.slice(0, -1) + key;
      else e += key;
    } else {
      var last = e.split(/[+\-*/]/).pop();
      if (last === "0" && e.length > 0) e = e.slice(0, -1) + key;
      else if (e.length < 18) e += key;
    }
    ui.limitExpr = e;
    ui.limitError = "";
    renderModal();
  },
  "limit-period": function (el) {
    ui.limitPeriod = el.dataset.period === "week" ? "week" : "month";
    ui.limitError = "";
    renderModal();
  },
  "save-limit": function () {
    var v = ui.limitExpr ? FN.calc(ui.limitExpr) : 0;
    if (v === null || v < 0) { ui.limitError = "Введите сумму лимита числом"; renderModal(); return; }
    state.settings.budgetLimit = FN.round2(v);
    state.settings.budgetPeriod = ui.limitPeriod === "week" ? "week" : "month";
    FN.saveState();
    closeModal();
  },
  "open-goal-new": function () {
    ui.goalDraft = { name: "" };
    openModal({ type: "goal" });
  },
  "save-goal": function () {
    var el = document.getElementById("goal-name");
    var name = (el ? el.value : "").trim().slice(0, 60);
    if (!name) { try { if (el) el.focus(); } catch (e) {} return; }
    if (!Array.isArray(state.goals)) state.goals = [];
    state.goals.push({ id: FN.uid(), name: name, emoji: goalEmoji(name), amount: 0 });
    FN.saveState();
    closeModal();
  },
  "open-goal": function (el) { openModal({ type: "goal-edit", id: el.dataset.id }); },
  "save-goal-edit": function () {
    var m = ui.modal; if (!m || m.type !== "goal-edit") return;
    var g = findById(state.goals || [], m.id);
    if (!g) { closeModal(); return; }
    var el = document.getElementById("goal-edit-amount");
    var txt = el ? el.value : "";
    var v = txt.trim() === "" ? 0 : FN.parseAmount(txt);
    if (v === null || v < 0) return modalError("Введите сумму числом");
    g.amount = FN.round2(v);
    FN.saveState();
    closeModal();
  },
  "ask-delete-goal": function () {
    var m = ui.modal; if (!m || m.type !== "goal-edit") return;
    var g = findById(state.goals || [], m.id);
    if (!g) { closeModal(); return; }
    openModal({
      type: "confirm", title: "Удалить накопление «" + g.name + "»?", text: "Цель будет удалена, отложенная сумма вернётся в свободные средства.", yes: "Удалить",
      action: function () {
        state.goals = (state.goals || []).filter(function (x) { return x.id !== g.id; });
        FN.saveState();
        closeModal();
      }
    });
  },
  "open-backup": function () { openModal({ type: "backup" }); },
  "backup-export": function () {
    try {
      var data = JSON.stringify(state, null, 2);
      var blob = new Blob([data], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "moi-finansy-backup-" + FN.todayISO() + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    } catch (e) {
      modalError("Не удалось сохранить файл");
    }
  }
};

/* ---------- Event listeners ---------- */

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (t && t.classList && t.classList.contains("modal-backdrop")) {
    if (ui.modal && ui.modal.type === "sub") { actions["close-sub"](); return; }
    if (ui.modal) closeModal();
    return;
  }
  var el = t && t.closest ? t.closest("[data-action]") : null;
  if (!el) return;
  var fn = actions[el.dataset.action];
  if (fn) { ev.preventDefault(); fn(el, ev); }
});

document.addEventListener("input", function (ev) {
  var t = ev.target;
  if (!t) return;
  if (t.id === "tx-note-area" && ui.tx) { ui.tx.noteDraft = t.value; return; }
  if (t.id === "cat-search" && ui.tx) {
    ui.tx.catSearch = t.value;
    var pl = document.getElementById("pick-list");
    if (pl) pl.innerHTML = pickListHtml();
    return;
  }
  if (t.id === "limit-amount") { ui.limitDraft = t.value; return; }
  if (t.id === "goal-name") {
    if (!ui.goalDraft) ui.goalDraft = { name: "" };
    ui.goalDraft.name = t.value;
    var big = document.querySelector(".goal-big");
    if (big) big.innerHTML = t.value.trim() ? goalEmoji(t.value) : ICON.banknote;
    return;
  }
  if (t.id === "ops-search") {
    ui.opsSearch = t.value;
    render();
    var el2 = document.getElementById("ops-search");
    if (el2) { try { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); } catch (e) {} }
    return;
  }
});

document.addEventListener("change", function (ev) {
  var t = ev.target;
  if (!t) return;
  if (t.id === "tx-date" && ui.tx) { ui.tx.date = t.value || FN.todayISO(); renderModal(); return; }
  if (t.id === "backup-file") {
    var file = t.files && t.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) {
          return modalError("Файл не похож на резервную копию");
        }
        state.categories = parsed.categories;
        state.transactions = parsed.transactions;
        state.tags = Array.isArray(parsed.tags) ? parsed.tags : [];
        state.planned = Array.isArray(parsed.planned) ? parsed.planned : [];
        if (parsed.settings) state.settings = Object.assign({}, state.settings, parsed.settings);
        state.settings.onboardingSeen = true;
        (state.transactions || []).forEach(function (x) { if (!Array.isArray(x.tags)) x.tags = []; });
        FN.saveState();
        closeModal();
      } catch (e) {
        modalError("Не удалось прочитать файл");
      }
    };
    reader.readAsText(file);
    return;
  }
});

/* ---------- Init ---------- */

function init() {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      try {
        navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(function (reg) {
          try { reg.update(); } catch (e) {}
        }).catch(function () {});
      } catch (e) {}
    });
  }
  render();
}

init();
