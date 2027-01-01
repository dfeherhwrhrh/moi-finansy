/* «Мои финансы» — app: state glue, modals, event handlers and init. */
var state = FN.state;
var tab = "home";
var opsMonth = FN.monthKey(FN.todayISO());
var opsFilter = "all";
var opsSearch = "";
var reportsMonth = FN.monthKey(FN.todayISO());
var ui = { modal: null, tx: null, account: null, planned: null, goal: null, goalMoney: null, catDraft: null };

var TITLES = { home: "Главная", operations: "Операции", budgets: "Бюджеты", accounts: "Счета", reports: "Отчёты" };

function render() {
  var content = "";
  if (tab === "home") content = viewHome();
  else if (tab === "operations") content = viewOperations();
  else if (tab === "budgets") content = viewBudgets();
  else if (tab === "accounts") content = viewAccounts();
  else content = viewReports();
  var gear = tab === "home" ? '<button class="gear" data-action="open-settings" aria-label="Настройки">⚙︎</button>' : "";
  document.getElementById("app").innerHTML =
    '<header class="topbar"><h1>' + TITLES[tab] + '</h1>' + gear + '</header>' +
    '<main>' + content + '</main>' + tabBar();
  renderModal();
}

function setText(id, text) { var n = document.getElementById(id); if (n) n.textContent = text; }

function modalError(msg) { var n = document.getElementById("modal-error"); if (n) n.textContent = msg; }

function openModal(m) { ui.modal = m; renderModal(); }
function closeModal() { ui.modal = null; render(); }

function findById(arr, id) {
  for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
  return null;
}

/* ---------- Modal rendering ---------- */

function renderModal() {
  var root = document.getElementById("modal-root");
  if (!state.settings.onboardingSeen) { root.innerHTML = onboardingHTML(); return; }
  var m = ui.modal;
  if (!m) { root.innerHTML = ""; return; }
  var inner = "";
  if (m.type === "tx") inner = txSheet();
  else if (m.type === "account") inner = accountSheet();
  else if (m.type === "planned") inner = plannedSheet();
  else if (m.type === "goal") inner = goalSheet();
  else if (m.type === "goalMoney") inner = goalMoneySheet();
  else if (m.type === "settings") inner = settingsSheet();
  else if (m.type === "categories") inner = categoriesSheet();
  else if (m.type === "confirm") inner = confirmSheet(m);
  else if (m.type === "info") inner = infoSheet(m);
  root.innerHTML = '<div class="modal-backdrop">' + inner + '</div>';
}

function onboardingHTML() {
  function feat(icon, title, text) {
    return '<div class="onb-feature"><div class="fi">' + icon + '</div><div><div class="ft">' + title + '</div><div class="fm">' + text + '</div></div></div>';
  }
  return '<div class="onboarding"><div class="onb-head"><div class="onb-icon">₽</div>' +
    '<div class="onb-title">Мои финансы</div><div class="onb-sub">Личный и семейный бюджет</div></div>' +
    '<div class="onb-body">' +
    feat(ICON.home, "Свободная сумма на сегодня", "Приложение считает: остатки на счетах минус резерв и все плановые платежи до следующего дохода. И показывает, сколько можно тратить в день.") +
    feat(ICON.ops, "Расходы и доходы за секунды", "Быстрый ввод суммы, калькулятор прямо в поле (например, 100+250), категории, счета, поиск и фильтры по месяцам.") +
    feat(ICON.budgets, "Лимиты и плановые платежи", "Задайте месячные лимиты по категориям и регулярные платежи — приложение предупредит о перерасходе и нехватке денег.") +
    '<button class="btn primary" data-action="onboarding-start">Начать</button>' +
    '<div class="onb-note">Все данные хранятся только на этом устройстве. Бесплатно, без подписок.</div></div></div>';
}

/* ---------- Transaction sheet ---------- */

function defaultTx(kind) {
  var firstCat = state.categories.filter(function (c) { return c.kind === kind; })[0];
  var firstAcc = state.accounts[0];
  return {
    editingId: null, kind: kind, amountText: "", note: "", date: FN.todayISO(),
    categoryId: firstCat ? firstCat.id : "", accountId: firstAcc ? firstAcc.id : ""
  };
}

function txSheet() {
  var d = ui.tx;
  var cats = state.categories.filter(function (c) { return c.kind === d.kind; });
  var catCells = cats.map(function (c) {
    return '<button class="cat-cell' + (c.id === d.categoryId ? " active" : "") + '" data-action="tx-cat" data-id="' + c.id + '">' +
      '<span class="ic">' + c.icon + '</span><span class="nm">' + FN.esc(c.name) + '</span></button>';
  }).join("");
  var accOpts = state.accounts.map(function (a) {
    return '<option value="' + a.id + '"' + (a.id === d.accountId ? " selected" : "") + '>' + FN.esc(a.name) + '</option>';
  }).join("");
  var calcPreview = "";
  var val = FN.calc(d.amountText);
  if (d.amountText && /[+\-*/()]/.test(d.amountText) && val !== null) calcPreview = "= " + FN.money(val);
  return '<div class="sheet"><h2>' + (d.editingId ? "Редактирование операции" : (d.kind === "income" ? "Новый доход" : "Новый расход")) + '</h2>' +
    '<div class="seg ' + d.kind + '"><button data-action="tx-kind" data-kind="expense" class="' + (d.kind === "expense" ? "active" : "") + '">Расход</button>' +
    '<button data-action="tx-kind" data-kind="income" class="' + (d.kind === "income" ? "active" : "") + '">Доход</button></div>' +
    '<input id="tx-amount" class="input amount-input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + FN.esc(d.amountText) + '" aria-label="Сумма">' +
    '<div class="calc-hint" id="tx-calc">' + FN.esc(calcPreview) + '</div>' +
    '<div class="field"><label>Категория</label>' +
    (cats.length ? '<div class="cat-grid">' + catCells + '</div>' : '<div class="hint">Нет категорий для этого типа. Добавьте их в настройках.</div>') + '</div>' +
    (state.accounts.length
      ? '<div class="field"><label for="tx-account">Счёт</label><select id="tx-account" class="input">' + accOpts + '</select></div>'
      : '<div class="banner err">Нет счетов. Добавьте счёт на вкладке «Счета».</div>') +
    '<div class="two"><div class="field"><label for="tx-date">Дата</label><input id="tx-date" type="date" class="input" value="' + FN.esc(d.date) + '"></div>' +
    '<div class="field"><label for="tx-note">Заметка</label><input id="tx-note" class="input" autocomplete="off" placeholder="Необязательно" value="' + FN.esc(d.note) + '"></div></div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-tx">Сохранить</button></div>' +
    (d.editingId ? '<button class="btn danger full" data-action="ask-delete-tx">Удалить операцию</button>' : '') + '</div>';
}

function syncTxFromDom() {
  var d = ui.tx;
  if (!d) return;
  var amount = document.getElementById("tx-amount");
  if (amount) d.amountText = amount.value;
  var acc = document.getElementById("tx-account");
  if (acc) d.accountId = acc.value;
  var date = document.getElementById("tx-date");
  if (date) d.date = date.value;
  var note = document.getElementById("tx-note");
  if (note) d.note = note.value;
}

function updateTxCalc() {
  var node = document.getElementById("tx-calc");
  if (!node || !ui.tx) return;
  var text = ui.tx.amountText || "";
  var val = FN.calc(text);
  if (text && /[+\-*/()]/.test(text)) {
    node.textContent = val !== null ? "= " + FN.money(val) : "Проверьте выражение";
  } else {
    node.textContent = "";
  }
}

function applyTxToBalance(tx, sign) {
  var acc = FN.accountById(tx.accountId);
  if (!acc) return;
  var delta = tx.kind === "income" ? tx.amount : -tx.amount;
  acc.balance = FN.round2((Number(acc.balance) || 0) + sign * delta);
}

function saveTx() {
  var d = ui.tx;
  if (!d) return;
  syncTxFromDom();
  var amount = FN.calc(d.amountText);
  if (amount === null || amount <= 0) return modalError("Введите сумму больше нуля");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) return modalError("Укажите дату операции");
  var cat = FN.categoryById(d.categoryId);
  if (!cat || cat.kind !== d.kind) {
    cat = state.categories.filter(function (c) { return c.kind === d.kind; })[0];
    if (!cat) return modalError("Добавьте хотя бы одну категорию в настройках");
    d.categoryId = cat.id;
  }
  var acc = FN.accountById(d.accountId);
  if (!acc) return modalError("Сначала добавьте счёт на вкладке «Счета»");
  var rounded = FN.round2(amount);
  var note = String(d.note || "").trim();

  if (d.editingId) {
    var old = findById(state.transactions, d.editingId);
    if (old) {
      applyTxToBalance(old, -1);
      old.kind = d.kind; old.amount = rounded; old.categoryId = d.categoryId;
      old.accountId = d.accountId; old.date = d.date; old.note = note;
      applyTxToBalance(old, 1);
    }
  } else {
    var tx = {
      id: FN.uid(), kind: d.kind, amount: rounded, categoryId: d.categoryId,
      accountId: d.accountId, date: d.date, note: note, createdAt: new Date().toISOString()
    };
    state.transactions.push(tx);
    applyTxToBalance(tx, 1);
  }
  FN.saveState();
  closeModal();
}

function deleteTx() {
  var d = ui.tx;
  if (!d || !d.editingId) return;
  var old = findById(state.transactions, d.editingId);
  if (old) {
    applyTxToBalance(old, -1);
    state.transactions = state.transactions.filter(function (t) { return t.id !== old.id; });
    FN.saveState();
  }
  closeModal();
}

/* ---------- Account sheet ---------- */

function accountSheet() {
  var d = ui.account;
  var types = Object.keys(FN.ACCOUNT_TYPES).map(function (k) {
    return '<option value="' + k + '"' + (d.type === k ? " selected" : "") + '>' + FN.ACCOUNT_TYPES[k].title + '</option>';
  }).join("");
  return '<div class="sheet"><h2>' + (d.editingId ? "Редактирование счёта" : "Новый счёт") + '</h2>' +
    '<div class="field"><label for="acc-name">Название</label><input id="acc-name" class="input" autocomplete="off" placeholder="Например, «Зарплатная карта»" value="' + FN.esc(d.name) + '"></div>' +
    '<div class="field"><label for="acc-type">Тип счёта</label><select id="acc-type" class="input">' + types + '</select></div>' +
    '<div class="field"><label for="acc-balance">Остаток на счёте</label><input id="acc-balance" class="input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + FN.esc(d.balanceText) + '"></div>' +
    '<div class="hint">Остаток можно в любой момент поправить здесь — например, после сверки с банком.</div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-account">Сохранить</button></div>' +
    (d.editingId ? '<button class="btn danger full" data-action="ask-delete-account">Удалить счёт</button>' : '') + '</div>';
}

function saveAccount() {
  var d = ui.account;
  if (!d) return;
  var name = (document.getElementById("acc-name").value || "").trim();
  var type = document.getElementById("acc-type").value;
  var balText = document.getElementById("acc-balance").value || "";
  if (!name) return modalError("Введите название счёта");
  var bal = balText.trim() === "" ? 0 : FN.parseAmount(balText);
  if (bal === null) return modalError("Введите остаток числом, например 15000");
  if (!FN.ACCOUNT_TYPES[type]) type = "other";
  if (d.editingId) {
    var acc = FN.accountById(d.editingId);
    if (acc) { acc.name = name; acc.type = type; acc.balance = FN.round2(bal); }
  } else {
    state.accounts.push({ id: FN.uid(), name: name, type: type, balance: FN.round2(bal), colorIndex: state.accounts.length });
  }
  FN.saveState();
  closeModal();
}

function deleteAccount() {
  var d = ui.account;
  if (!d || !d.editingId) return;
  state.accounts = state.accounts.filter(function (a) { return a.id !== d.editingId; });
  FN.saveState();
  closeModal();
}

/* ---------- Planned payment sheet ---------- */

function plannedSheet() {
  var d = ui.planned;
  var expCats = state.categories.filter(function (c) { return c.kind === "expense"; });
  var catOpts = expCats.map(function (c) {
    return '<option value="' + c.id + '"' + (c.id === d.categoryId ? " selected" : "") + '>' + c.icon + ' ' + FN.esc(c.name) + '</option>';
  }).join("");
  var accOpts = state.accounts.map(function (a) {
    return '<option value="' + a.id + '"' + (a.id === d.accountId ? " selected" : "") + '>' + FN.esc(a.name) + '</option>';
  }).join("");
  return '<div class="sheet"><h2>' + (d.editingId ? "Редактирование платежа" : "Новый плановый платёж") + '</h2>' +
    '<div class="field"><label for="pl-name">Название</label><input id="pl-name" class="input" autocomplete="off" placeholder="Например, «Аренда»" value="' + FN.esc(d.name) + '"></div>' +
    '<div class="field"><label for="pl-amount">Сумма</label><input id="pl-amount" class="input" inputmode="decimal" autocomplete="off" placeholder="Например, 30000" value="' + FN.esc(d.amountText) + '"></div>' +
    '<div class="field"><label for="pl-date">Ближайшая дата платежа</label><input id="pl-date" type="date" class="input" value="' + FN.esc(d.date) + '"></div>' +
    '<div class="field"><label class="check"><input type="checkbox" id="pl-repeat"' + (d.repeat ? " checked" : "") + '> Повторять ежемесячно</label></div>' +
    '<div class="two"><div class="field"><label for="pl-cat">Категория</label><select id="pl-cat" class="input">' + catOpts + '</select></div>' +
    '<div class="field"><label for="pl-acc">Счёт</label><select id="pl-acc" class="input">' + accOpts + '</select></div></div>' +
    '<div class="hint">Платёж до следующего дохода вычитается из свободной суммы на «Главной». Кнопка «Оплатить» создаст расход и спишет деньги со счёта.</div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-planned">Сохранить</button></div>' +
    (d.editingId ? '<button class="btn danger full" data-action="ask-delete-planned">Удалить платёж</button>' : '') + '</div>';
}

function savePlanned() {
  var d = ui.planned;
  if (!d) return;
  var name = (document.getElementById("pl-name").value || "").trim();
  var amount = FN.calc(document.getElementById("pl-amount").value);
  var date = document.getElementById("pl-date").value || "";
  var repeat = !!document.getElementById("pl-repeat").checked;
  var catEl = document.getElementById("pl-cat");
  var accEl = document.getElementById("pl-acc");
  if (!name) return modalError("Введите название платежа");
  if (amount === null || amount <= 0) return modalError("Введите сумму больше нуля");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return modalError("Укажите дату платежа");
  var data = { name: name, amount: FN.round2(amount), nextDate: date, repeat: repeat, categoryId: catEl ? catEl.value : "", accountId: accEl ? accEl.value : "" };
  if (d.editingId) {
    var p = findById(state.planned, d.editingId);
    if (p) for (var k in data) p[k] = data[k];
  } else {
    state.planned.push(Object.assign({ id: FN.uid(), createdAt: new Date().toISOString() }, data));
  }
  FN.saveState();
  closeModal();
}

function payPlanned(id) {
  var p = findById(state.planned, id);
  if (!p) return;
  var acc = FN.accountById(p.accountId) || state.accounts[0];
  if (!acc) { openModal({ type: "info", title: "Нет счёта", text: "Добавьте счёт на вкладке «Счета», чтобы оплачивать плановые платежи." }); return; }
  var cat = FN.categoryById(p.categoryId);
  if (!cat || cat.kind !== "expense") cat = state.categories.filter(function (c) { return c.kind === "expense"; })[0];
  var today = FN.todayISO();
  var tx = {
    id: FN.uid(), kind: "expense", amount: FN.round2(p.amount),
    categoryId: cat ? cat.id : "", accountId: acc.id, date: today, note: p.name, createdAt: new Date().toISOString()
  };
  state.transactions.push(tx);
  acc.balance = FN.round2((Number(acc.balance) || 0) - p.amount);
  if (p.repeat) {
    p.nextDate = FN.addMonthsISO(p.nextDate, 1);
    var guard = 0;
    while (p.nextDate < today && guard < 36) { p.nextDate = FN.addMonthsISO(p.nextDate, 1); guard++; }
  } else {
    state.planned = state.planned.filter(function (x) { return x.id !== p.id; });
  }
  FN.saveState();
  render();
}

/* ---------- Goals ---------- */

function goalSheet() {
  var d = ui.goal;
  return '<div class="sheet"><h2>' + (d.editingId ? "Редактирование цели" : "Новая цель") + '</h2>' +
    '<div class="field"><label for="goal-name">Название</label><input id="goal-name" class="input" autocomplete="off" placeholder="Например, «Отпуск»" value="' + FN.esc(d.name) + '"></div>' +
    '<div class="field"><label for="goal-target">Нужная сумма</label><input id="goal-target" class="input" inputmode="decimal" autocomplete="off" placeholder="Например, 60000" value="' + FN.esc(d.targetText) + '"></div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-goal">Сохранить</button></div>' +
    (d.editingId ? '<button class="btn danger full" data-action="ask-delete-goal">Удалить цель</button>' : '') + '</div>';
}

function saveGoal() {
  var d = ui.goal;
  if (!d) return;
  var name = (document.getElementById("goal-name").value || "").trim();
  var target = FN.parseAmount(document.getElementById("goal-target").value);
  if (!name) return modalError("Введите название цели");
  if (target === null || target <= 0) return modalError("Введите нужную сумму больше нуля");
  if (d.editingId) {
    var g = findById(state.goals, d.editingId);
    if (g) { g.name = name; g.target = FN.round2(target); }
  } else {
    state.goals.push({ id: FN.uid(), name: name, target: FN.round2(target), saved: 0, colorIndex: state.goals.length });
  }
  FN.saveState();
  closeModal();
}

function goalMoneySheet() {
  var d = ui.goalMoney;
  var g = findById(state.goals, d.id);
  return '<div class="sheet"><h2>Отложить на «' + FN.esc(g ? g.name : "цель") + '»</h2>' +
    '<div class="field"><label for="gm-amount">Сколько откладываем</label><input id="gm-amount" class="input amount-input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + FN.esc(d.amountText) + '"></div>' +
    '<div class="hint">Сумма добавится к накопленному по цели. Остатки на счетах при этом не меняются.</div>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn primary" data-action="save-goal-money">Отложить</button></div></div>';
}

function saveGoalMoney() {
  var d = ui.goalMoney;
  if (!d) return;
  var amount = FN.calc(document.getElementById("gm-amount").value);
  if (amount === null || amount <= 0) return modalError("Введите сумму больше нуля");
  var g = findById(state.goals, d.id);
  if (g) g.saved = FN.round2((Number(g.saved) || 0) + amount);
  FN.saveState();
  closeModal();
}

/* ---------- Settings & categories ---------- */

function settingsSheet() {
  var s = state.settings;
  var currencyOpts = FN.CURRENCIES.map(function (c) {
    return '<option value="' + c[0] + '"' + (c[0] === s.currency ? " selected" : "") + '>' + c[1] + ' (' + c[0] + ')</option>';
  }).join("");
  var day = Math.min(28, Math.max(1, Number(s.salaryDay) || 1));
  return '<div class="sheet"><h2>Настройки</h2>' +
    '<div class="field"><label for="set-currency">Валюта</label><select id="set-currency" class="input">' + currencyOpts + '</select></div>' +
    '<div class="field"><label for="set-reserve">Резерв (неприкосновенный запас)</label><input id="set-reserve" class="input" inputmode="decimal" autocomplete="off" placeholder="0" value="' + (Number(s.reserve) > 0 ? limitDisplay(s.reserve) : '') + '"></div>' +
    '<div class="field"><label for="set-salary">День следующего дохода (зарплаты), число месяца 1–28</label><input id="set-salary" class="input" inputmode="numeric" autocomplete="off" value="' + day + '"></div>' +
    '<div class="hint">Резерв и плановые платежи до следующего дохода вычитаются из остатков — так считается «Свободная сумма на сегодня».</div>' +
    '<button class="btn wide" style="margin-top:12px" data-action="open-categories">Категории расходов и доходов</button>' +
    '<div class="hint" style="margin-top:10px">Все данные хранятся только на этом устройстве. «Мои финансы», веб-версия 1.0.0.</div>' +
    '<div class="sheet-actions"><button class="btn primary" data-action="close-modal">Готово</button></div></div>';
}

function categoriesSheet() {
  var d = ui.catDraft;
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
    '<div class="h"><span style="font-size:15px">Расходы</span></div>' + list("expense") +
    '<div class="divider"></div><div class="h"><span style="font-size:15px">Доходы</span></div>' + list("income") +
    '<div class="divider"></div>' +
    '<div class="field"><label>Новая категория</label><input id="cat-name" data-field="cat-name" class="input" autocomplete="off" placeholder="Название" value="' + FN.esc(d.name) + '"></div>' +
    '<div class="field"><label for="cat-kind">Тип</label><select id="cat-kind" class="input"><option value="expense"' + (d.kind === "expense" ? " selected" : "") + '>Расход</option><option value="income"' + (d.kind === "income" ? " selected" : "") + '>Доход</option></select></div>' +
    '<div class="field"><label>Значок</label><div class="cat-grid" style="grid-template-columns:repeat(6,1fr)">' + emojiCells + '</div></div>' +
    '<button class="btn wide" data-action="add-category">' + ICON.plus + ' Добавить категорию</button>' +
    '<div class="modal-error" id="modal-error"></div>' +
    '<div class="sheet-actions"><button class="btn primary" data-action="open-settings">Назад</button></div></div>';
}

function confirmSheet(m) {
  return '<div class="sheet"><h2>' + FN.esc(m.title) + '</h2><p class="hint" style="font-size:15px">' + FN.esc(m.text || "") + '</p>' +
    '<div class="sheet-actions"><button class="btn" data-action="close-modal">Отмена</button><button class="btn danger" data-action="confirm-yes">' + FN.esc(m.yes || "Удалить") + '</button></div></div>';
}

function infoSheet(m) {
  return '<div class="sheet"><h2>' + FN.esc(m.title) + '</h2><p class="hint" style="font-size:15px">' + FN.esc(m.text || "") + '</p>' +
    '<div class="sheet-actions"><button class="btn primary" data-action="close-modal">Понятно</button></div></div>';
}

/* ---------- Actions ---------- */

var actions = {
  "tab": function (el) { tab = el.dataset.tab; render(); },
  "go-budgets": function () { tab = "budgets"; render(); },
  "go-operations": function () { tab = "operations"; render(); },
  "close-modal": closeModal,
  "confirm-yes": function () { var m = ui.modal; if (m && typeof m.action === "function") m.action(); },
  "onboarding-start": function () { state.settings.onboardingSeen = true; FN.saveState(); render(); },

  "quick-add": function (el) {
    ui.tx = defaultTx(el.dataset.kind === "income" ? "income" : "expense");
    openModal({ type: "tx" });
  },
  "edit-tx": function (el) {
    var t = findById(state.transactions, el.dataset.id);
    if (!t) return;
    ui.tx = {
      editingId: t.id, kind: t.kind, amountText: limitDisplay(t.amount), note: t.note || "",
      date: t.date, categoryId: t.categoryId, accountId: t.accountId
    };
    openModal({ type: "tx" });
  },
  "tx-kind": function (el) {
    if (!ui.tx) return;
    syncTxFromDom();
    var kind = el.dataset.kind === "income" ? "income" : "expense";
    if (ui.tx.kind !== kind) {
      ui.tx.kind = kind;
      var first = state.categories.filter(function (c) { return c.kind === kind; })[0];
      ui.tx.categoryId = first ? first.id : "";
    }
    renderModal();
  },
  "tx-cat": function (el) {
    if (!ui.tx) return;
    syncTxFromDom();
    ui.tx.categoryId = el.dataset.id;
    renderModal();
  },
  "save-tx": saveTx,
  "ask-delete-tx": function () {
    openModal({
      type: "confirm", title: "Удалить операцию?", text: "Остаток на счёте будет пересчитан.", yes: "Удалить",
      action: deleteTx
    });
  },

  "ops-month": function (el) {
    opsMonth = FN.addMonthsISO(opsMonth + "-01", Number(el.dataset.delta) || 0).slice(0, 7);
    render();
  },
  "ops-filter": function (el) { opsFilter = el.dataset.filter || "all"; render(); },
  "reports-month": function (el) { reportsMonth = el.dataset.month; render(); },

  "open-account-new": function () {
    ui.account = { editingId: null, name: "", type: "card", balanceText: "" };
    openModal({ type: "account" });
  },
  "open-account": function (el) {
    var a = FN.accountById(el.dataset.id);
    if (!a) return;
    ui.account = { editingId: a.id, name: a.name, type: a.type || "card", balanceText: limitDisplay(a.balance) };
    openModal({ type: "account" });
  },
  "save-account": saveAccount,
  "ask-delete-account": function () {
    openModal({
      type: "confirm", title: "Удалить счёт?", text: "Операции этого счёта останутся в истории, но перестанут учитываться в остатках.", yes: "Удалить",
      action: deleteAccount
    });
  },

  "open-planned-new": function () {
    var firstCat = state.categories.filter(function (c) { return c.kind === "expense"; })[0];
    var firstAcc = state.accounts[0];
    ui.planned = {
      editingId: null, name: "", amountText: "", date: FN.todayISO(), repeat: true,
      categoryId: firstCat ? firstCat.id : "", accountId: firstAcc ? firstAcc.id : ""
    };
    openModal({ type: "planned" });
  },
  "open-planned": function (el) {
    var p = findById(state.planned, el.dataset.id);
    if (!p) return;
    ui.planned = {
      editingId: p.id, name: p.name, amountText: limitDisplay(p.amount), date: p.nextDate,
      repeat: !!p.repeat, categoryId: p.categoryId || "", accountId: p.accountId || ""
    };
    openModal({ type: "planned" });
  },
  "save-planned": savePlanned,
  "ask-delete-planned": function () {
    openModal({
      type: "confirm", title: "Удалить платёж?", text: "Он больше не будет учитываться в свободной сумме.", yes: "Удалить",
      action: function () {
        var d = ui.planned;
        if (d && d.editingId) state.planned = state.planned.filter(function (p) { return p.id !== d.editingId; });
        FN.saveState();
        closeModal();
      }
    });
  },
  "pay-planned": function (el) { payPlanned(el.dataset.id); },

  "open-goal-new": function () { ui.goal = { editingId: null, name: "", targetText: "" }; openModal({ type: "goal" }); },
  "open-goal": function (el) {
    var g = findById(state.goals, el.dataset.id);
    if (!g) return;
    ui.goal = { editingId: g.id, name: g.name, targetText: limitDisplay(g.target) };
    openModal({ type: "goal" });
  },
  "save-goal": saveGoal,
  "ask-delete-goal": function () {
    openModal({
      type: "confirm", title: "Удалить цель?", text: "Отметки о накоплениях по цели будут удалены.", yes: "Удалить",
      action: function () {
        var d = ui.goal;
        if (d && d.editingId) state.goals = state.goals.filter(function (g) { return g.id !== d.editingId; });
        FN.saveState();
        closeModal();
      }
    });
  },
  "goal-add-money": function (el) {
    ui.goalMoney = { id: el.dataset.id, amountText: "" };
    openModal({ type: "goalMoney" });
  },
  "save-goal-money": saveGoalMoney,

  "open-settings": function () { openModal({ type: "settings" }); },
  "open-categories": function () { ui.catDraft = { name: "", kind: "expense", emoji: "🛒" }; openModal({ type: "categories" }); },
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
    state.categories.push({ id: FN.uid(), name: name, kind: kind, icon: ui.catDraft.emoji || "📦", colorIndex: maxColor + 1 });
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
        ui.modal = null;
        render();
        ui.modal = { type: "categories" };
        ui.catDraft = ui.catDraft || { name: "", kind: "expense", emoji: "🛒" };
        renderModal();
      }
    });
  }
};

/* ---------- Event listeners ---------- */

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (t && t.classList && t.classList.contains("modal-backdrop")) {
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
  if (t.id === "tx-amount" && ui.tx) {
    ui.tx.amountText = t.value;
    updateTxCalc();
    return;
  }
  if (t.id === "cat-name" && ui.catDraft) {
    ui.catDraft.name = t.value;
    return;
  }
  if (!t.dataset) return;
  var field = t.dataset.field;
  if (field === "ops-search") {
    opsSearch = t.value;
    var list = document.getElementById("ops-list");
    if (list) list.innerHTML = operationsListHtml();
    return;
  }
  if (field === "limit") {
    var id = t.dataset.id;
    var v = FN.parseAmount(t.value);
    if (t.value.trim() === "") { delete state.limits[id]; FN.saveState(); return; }
    if (v === null) return;
    if (v <= 0) { delete state.limits[id]; } else { state.limits[id] = FN.round2(v); }
    FN.saveState();
    return;
  }
});

document.addEventListener("change", function (ev) {
  var t = ev.target;
  if (!t) return;
  if (t.id === "set-currency") {
    state.settings.currency = t.value;
    FN.saveState();
    render();
    return;
  }
  if (t.id === "set-reserve") {
    var v = FN.parseAmount(t.value);
    state.settings.reserve = v === null || v < 0 ? 0 : FN.round2(v);
    FN.saveState();
    return;
  }
  if (t.id === "set-salary") {
    var d = parseInt(t.value, 10);
    if (isNaN(d)) d = 10;
    d = Math.min(28, Math.max(1, d));
    t.value = String(d);
    state.settings.salaryDay = d;
    FN.saveState();
    return;
  }
  if (t.dataset && t.dataset.field === "limit") {
    render();
    return;
  }
});

/* ---------- Init ---------- */

function init() {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      try { navigator.serviceWorker.register("./sw.js").catch(function () {}); } catch (e) {}
    });
  }
  render();
}

init();
