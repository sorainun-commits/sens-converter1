// ===== ゲームデータ =====
var GAME_YAW = {
  valorant:   0.07,
  apex:       0.022,
  cs2:        0.022,
  overwatch2: 0.0066,
  fortnite:   0.5590,
  r6s:        0.00572957795,
  warzone:    0.0066
};

var GAME_NAMES = {
  valorant:   "Valorant",
  apex:       "Apex Legends",
  cs2:        "CS2",
  overwatch2: "Overwatch 2",
  fortnite:   "Fortnite",
  r6s:        "Rainbow Six Siege",
  warzone:    "CoD: Warzone"
};

var GAME_SENS_LABEL = {
  valorant:   { ja: ["感度"],           en: ["Sensitivity"] },
  apex:       { ja: ["マウス感度"],     en: ["Mouse Sensitivity"] },
  cs2:        { ja: ["感度"],           en: ["Sensitivity"] },
  overwatch2: { ja: ["感度"],           en: ["Sensitivity"] },
  fortnite:   { ja: ["X軸感度", "Y軸感度"], en: ["X-Axis", "Y-Axis"] },
  r6s:        { ja: ["マウス感度"],     en: ["Mouse Sensitivity"] },
  warzone:    { ja: ["マウス感度"],     en: ["Mouse Sensitivity"] }
};

var PRO_DATA = [
  // Valorant
  { name: "TenZ",        game: "Valorant",           cm360: 29.0 },
  { name: "Shroud",      game: "Valorant",           cm360: 32.5 },
  { name: "ScreaM",      game: "Valorant",           cm360: 24.8 },
  { name: "Aspas",       game: "Valorant",           cm360: 27.3 },
  { name: "yay",         game: "Valorant",           cm360: 38.1 },
  { name: "Derke",       game: "Valorant",           cm360: 22.4 },
  { name: "nAts",        game: "Valorant",           cm360: 44.2 },
  { name: "cNed",        game: "Valorant",           cm360: 19.8 },
  { name: "Zekken",      game: "Valorant",           cm360: 33.6 },
  { name: "Demon1",      game: "Valorant",           cm360: 25.1 },
  // Apex Legends
  { name: "Verhulst",    game: "Apex Legends",       cm360: 30.2 },
  { name: "Genburten",   game: "Apex Legends",       cm360: 18.5 },
  { name: "ImperialHal", game: "Apex Legends",       cm360: 42.0 },
  { name: "Aceu",        game: "Apex Legends",       cm360: 22.7 },
  { name: "Sweetdreams", game: "Apex Legends",       cm360: 35.4 },
  { name: "Reps",        game: "Apex Legends",       cm360: 28.9 },
  { name: "Dropped",     game: "Apex Legends",       cm360: 24.3 },
  // CS2
  { name: "s1mple",      game: "CS2",                cm360: 33.2 },
  { name: "ZywOo",       game: "CS2",                cm360: 50.8 },
  { name: "NiKo",        game: "CS2",                cm360: 38.7 },
  { name: "device",      game: "CS2",                cm360: 55.3 },
  { name: "sh1ro",       game: "CS2",                cm360: 47.1 },
  { name: "electronic",  game: "CS2",                cm360: 29.6 },
  { name: "ropz",        game: "CS2",                cm360: 44.8 },
  { name: "m0NESY",      game: "CS2",                cm360: 31.4 },
  // Overwatch 2
  { name: "Fleta",       game: "Overwatch 2",        cm360: 26.5 },
  { name: "Profit",      game: "Overwatch 2",        cm360: 31.0 },
  { name: "Carpe",       game: "Overwatch 2",        cm360: 22.1 },
  { name: "Gesture",     game: "Overwatch 2",        cm360: 48.3 },
  { name: "Smurf",       game: "Overwatch 2",        cm360: 35.7 },
  // Fortnite
  { name: "Bugha",       game: "Fortnite",           cm360: 27.8 },
  { name: "Mongraal",    game: "Fortnite",           cm360: 15.2 },
  { name: "Benjyfishy",  game: "Fortnite",           cm360: 20.4 },
  { name: "MrSavage",    game: "Fortnite",           cm360: 23.6 },
  { name: "Clix",        game: "Fortnite",           cm360: 18.9 },
  // Rainbow Six Siege
  { name: "Pengu",       game: "Rainbow Six Siege",  cm360: 25.4 },
  { name: "Beaulo",      game: "Rainbow Six Siege",  cm360: 19.2 },
  { name: "Canadian",    game: "Rainbow Six Siege",  cm360: 32.8 },
  { name: "Rampy",       game: "Rainbow Six Siege",  cm360: 28.1 },
  { name: "Fabian",      game: "Rainbow Six Siege",  cm360: 36.5 },
  // CoD: Warzone
  { name: "Scump",       game: "CoD: Warzone",       cm360: 30.5 },
  { name: "Crimsix",     game: "CoD: Warzone",       cm360: 24.7 },
  { name: "Clayster",    game: "CoD: Warzone",       cm360: 38.2 },
  { name: "Attach",      game: "CoD: Warzone",       cm360: 27.9 },
  { name: "Simp",        game: "CoD: Warzone",       cm360: 21.3 }
];

var MEMO_LIMIT = 30;

// ===== 現在の言語 =====
var currentLang = localStorage.getItem("lang") || "ja";

// ===== ユーティリティ =====
function calcCm360(game, sensitivity, dpi) {
  return (2.54 * 360) / (dpi * sensitivity * GAME_YAW[game]);
}

function findNearbyPros(cm360) {
  return PRO_DATA
    .map(function(pro) {
      return { name: pro.name, game: pro.game, cm360: pro.cm360, diff: Math.abs(pro.cm360 - cm360) };
    })
    .filter(function(pro) { return pro.diff <= 10; })
    .sort(function(a, b) { return a.diff - b.diff; })
    .slice(0, 8);
}

function loadMemos() {
  try { return JSON.parse(localStorage.getItem("sensMemos") || "[]"); }
  catch(e) { return []; }
}

function saveMemos(memos) {
  localStorage.setItem("sensMemos", JSON.stringify(memos));
}

// ===== メモ帳レンダリング =====
function renderMemos() {
  var memos    = loadMemos();
  var memoList = document.getElementById("memoList");
  memoList.innerHTML = "";

  // 全削除ボタン
  var clearWrap = document.getElementById("memoClearWrap");
  if (clearWrap) clearWrap.style.display = memos.length > 0 ? "flex" : "none";

  if (memos.length === 0) {
    memoList.innerHTML =
      '<p class="no-memo">' +
        (currentLang === "ja"
          ? "保存された感度はありません。<br>変換結果から「感度をメモ帳に保存」で追加できます。"
          : "No saved sensitivities yet.<br>Use \"Save to Notebook\" after converting.") +
      '</p>';
    return;
  }

  memos.forEach(function(memo, index) {
    var fromName = GAME_NAMES[memo.fromGame] || memo.fromGame;
    var toName   = GAME_NAMES[memo.toGame]   || memo.toGame;
    var card = document.createElement("div");
    card.className = "memo-card";
    card.innerHTML =
      '<div class="memo-info">' +
        '<span class="memo-title">' + fromName + ' → ' + toName + '</span>' +
        '<span class="memo-detail">' +
          (currentLang === "ja" ? "元: " : "From: ") + memo.sensitivity +
          ' / DPI: ' + memo.dpi +
          (currentLang === "ja" ? ' → 変換後: ' : ' → Result: ') + memo.toSens +
          ' / cm/360: ' + memo.cm360 + 'cm' +
        '</span>' +
        '<span class="memo-detail" style="color:#555;">' + memo.date + '</span>' +
      '</div>' +
      '<button class="memo-delete" data-index="' + index + '">' +
        (currentLang === "ja" ? "削除" : "Delete") +
      '</button>';
    memoList.appendChild(card);
  });

  memoList.querySelectorAll(".memo-delete").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var i     = parseInt(this.getAttribute("data-index"));
      var memos = loadMemos();
      memos.splice(i, 1);
      saveMemos(memos);
      renderMemos();
    });
  });
}

renderMemos();

// ===== 変換結果の感度表示を生成 =====
function buildSensDisplay(toGame, toSens) {
  var labels = GAME_SENS_LABEL[toGame][currentLang] || GAME_SENS_LABEL[toGame]["ja"];
  var sensStr = toSens.toFixed(4);
  var html = '<div class="sens-labels">';
  labels.forEach(function(label) {
    html +=
      '<div class="sens-label-row">' +
        '<span class="sens-item-label">' + label + '</span>' +
        '<span class="sens-item-value" id="resultSensValue">' + sensStr + '</span>' +
        '<button class="copy-sens-btn" data-value="' + sensStr + '" title="' +
          (currentLang === "ja" ? "コピー" : "Copy") + '">📋</button>' +
      '</div>';
  });
  html += '</div>';
  return html;
}

// ===== プロ一覧の表示を生成 =====
function buildProList(pros) {
  if (pros.length === 0) {
    return '<p class="no-pro">' +
      (currentLang === "ja"
        ? "±10cm以内に該当するプロ選手が見つかりませんでした。"
        : "No pros found within ±10cm of your sensitivity.") +
      '</p>';
  }

  var html = '';
  pros.forEach(function(pro) {
    var diffText   = pro.diff < 0.5
      ? (currentLang === "ja" ? "ほぼ同じ" : "Almost same")
      : (currentLang === "ja" ? "差 " : "Diff ") + pro.diff.toFixed(1) + "cm";
    var barWidth   = Math.max(0, Math.min(100, 100 - (pro.diff / 10) * 100));
    var matchClass = pro.diff < 1 ? "match-perfect" : pro.diff < 3 ? "match-close" : "match-near";

    html +=
      '<div class="pro-card2">' +
        '<div class="pro-card2-left">' +
          '<span class="pro-name2">' + pro.name + '</span>' +
          '<span class="pro-game2">' + pro.game + '</span>' +
        '</div>' +
        '<div class="pro-card2-center">' +
          '<div class="pro-bar-wrap">' +
            '<div class="pro-bar-fill" style="width:' + barWidth + '%"></div>' +
          '</div>' +
          '<span class="pro-bar-label">' + (currentLang === "ja" ? "一致度" : "Match") + '</span>' +
        '</div>' +
        '<div class="pro-card2-right">' +
          '<span class="pro-cm2">' + pro.cm360.toFixed(1) + ' cm</span>' +
          '<span class="pro-diff2 ' + matchClass + '">' + diffText + '</span>' +
        '</div>' +
      '</div>';
  });
  return html;
}

// ===== 感度変換 =====
document.getElementById("convertBtn").addEventListener("click", function() {
  var fromGame    = document.getElementById("fromGame").value;
  var toGame      = document.getElementById("toGame").value;
  var sensitivity = parseFloat(document.getElementById("sensitivity").value);
  var dpi         = parseFloat(document.getElementById("dpi").value);

  // ① 同じゲームへの変換を防ぐ
  if (fromGame === toGame) {
    alert(currentLang === "ja"
      ? "変換元と変換先に同じゲームは選べません。"
      : "Please select different games for From and To.");
    return;
  }

  if (!sensitivity || !dpi || sensitivity <= 0 || dpi <= 0) {
    alert(currentLang === "ja"
      ? "感度とDPIを正しく入力してください。"
      : "Please enter valid sensitivity and DPI values.");
    return;
  }

  var cm360  = calcCm360(fromGame, sensitivity, dpi);
  var toSens = (2.54 * 360) / (dpi * GAME_YAW[toGame] * cm360);

  document.getElementById("resultSens").innerHTML = buildSensDisplay(toGame, toSens);
  document.getElementById("resultCm").textContent = cm360.toFixed(1) + " cm";

  // コピーボタンのイベント登録
  document.querySelectorAll(".copy-sens-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var val = this.getAttribute("data-value");
      copyToClipboard(val, this);
    });
  });

  var pct = Math.min(Math.max((cm360 - 5) / 95, 0), 1);
  document.getElementById("cm360Indicator").style.left = (pct * 100) + "%";

  var pros = findNearbyPros(cm360);
  document.getElementById("proList").innerHTML = buildProList(pros);

  // URLに反映
  var params = new URLSearchParams();
  params.set("from", fromGame);
  params.set("to",   toGame);
  params.set("sens", sensitivity);
  params.set("dpi",  dpi);
  history.replaceState(null, "", "?" + params.toString());

  // 保存ボタン用データ
  var saveBtn = document.getElementById("saveBtn");
  saveBtn.setAttribute("data-from",   fromGame);
  saveBtn.setAttribute("data-to",     toGame);
  saveBtn.setAttribute("data-sens",   sensitivity);
  saveBtn.setAttribute("data-dpi",    dpi);
  saveBtn.setAttribute("data-tosens", toSens.toFixed(4));
  saveBtn.setAttribute("data-cm360",  cm360.toFixed(1));

  var resultSection = document.getElementById("resultSection");
  resultSection.style.display = "block";
  resultSection.scrollIntoView({ behavior: "smooth" });

  // ===== 逆引きセクションに自動反映 =====
  var reverseDpiEl = document.getElementById("reverseDpi");
  var reverseCmEl  = document.getElementById("reverseCm");
  // DPIが逆引き欄に未入力の場合は変換元のDPIをセット
  if (!reverseDpiEl.value || parseFloat(reverseDpiEl.value) <= 0) {
    reverseDpiEl.value = dpi;
  }
  reverseCmEl.value = cm360.toFixed(2);
  runReverseLookup(cm360, parseFloat(reverseDpiEl.value), true);
});

// ===== クリップボードコピー共通関数 =====
function copyToClipboard(text, triggerEl) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function() {
      if (triggerEl) {
        var orig = triggerEl.textContent;
        triggerEl.textContent = "✅";
        setTimeout(function() { triggerEl.textContent = orig; }, 1500);
      }
    });
  } else {
    prompt(currentLang === "ja" ? "コピーしてください:" : "Copy this:", text);
  }
}

// ===== ⑥ 変換元↔変換先 入れ替えボタン =====
document.getElementById("swapBtn").addEventListener("click", function() {
  var fromSel = document.getElementById("fromGame");
  var toSel   = document.getElementById("toGame");
  var tmp     = fromSel.value;
  fromSel.value = toSel.value;
  toSel.value   = tmp;
});

// ===== DPI プリセット =====
document.querySelectorAll(".dpi-preset").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.getElementById("dpi").value = this.getAttribute("data-dpi");
    document.querySelectorAll(".dpi-preset").forEach(function(b) { b.classList.remove("active"); });
    this.classList.add("active");
  });
});

document.querySelectorAll(".dpi-preset-rev").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.getElementById("reverseDpi").value = this.getAttribute("data-dpi");
    document.querySelectorAll(".dpi-preset-rev").forEach(function(b) { b.classList.remove("active"); });
    this.classList.add("active");
  });
});

// ===== メモ帳に保存 =====
document.getElementById("saveBtn").addEventListener("click", function() {
  var fromGame = this.getAttribute("data-from");
  if (!fromGame) {
    alert(currentLang === "ja" ? "先に変換を実行してください。" : "Please convert first.");
    return;
  }

  var memos = loadMemos();

  // ③ 上限チェック
  if (memos.length >= MEMO_LIMIT) {
    alert(currentLang === "ja"
      ? "メモ帳の上限（" + MEMO_LIMIT + "件）に達しました。古いメモを削除してください。"
      : "Notebook limit (" + MEMO_LIMIT + ") reached. Please delete some entries.");
    return;
  }

  var now  = new Date();
  var date = now.getFullYear() + "/" + (now.getMonth()+1) + "/" + now.getDate() +
             " " + now.getHours() + ":" + ("0"+now.getMinutes()).slice(-2);

  memos.unshift({
    fromGame:    fromGame,
    toGame:      this.getAttribute("data-to"),
    sensitivity: this.getAttribute("data-sens"),
    dpi:         this.getAttribute("data-dpi"),
    toSens:      this.getAttribute("data-tosens"),
    cm360:       this.getAttribute("data-cm360"),
    date:        date
  });

  saveMemos(memos);
  renderMemos();
  alert(currentLang === "ja" ? "感度をメモ帳に保存しました！" : "Saved to notebook!");
});

// ===== メモ帳 全削除 =====
document.getElementById("memoClearBtn").addEventListener("click", function() {
  var msg = currentLang === "ja"
    ? "保存した感度をすべて削除しますか？"
    : "Delete all saved sensitivities?";
  if (!confirm(msg)) return;
  saveMemos([]);
  renderMemos();
});

// ===== 共有リンクをコピー =====
document.getElementById("shareBtn").addEventListener("click", function() {
  var url = window.location.href;
  var self = this;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(function() {
      var msg = document.getElementById("shareMsg");
      msg.style.display = "block";
      setTimeout(function() { msg.style.display = "none"; }, 3000);
    });
  } else {
    prompt(currentLang === "ja" ? "このURLをコピーしてください:" : "Copy this URL:", url);
  }
});

// ===== cm/360 逆引き（共通処理） =====
function runReverseLookup(cm, dpi, isAuto) {
  var reverseList = document.getElementById("reverseList");
  reverseList.innerHTML = "";

  Object.keys(GAME_YAW).forEach(function(game) {
    var sens   = (2.54 * 360) / (dpi * GAME_YAW[game] * cm);
    var labels = GAME_SENS_LABEL[game][currentLang] || GAME_SENS_LABEL[game]["ja"];
    var card   = document.createElement("div");
    card.className = "reverse-card";

    var labelsHtml = '';
    labels.forEach(function(label) {
      var sensStr = sens.toFixed(4);
      labelsHtml +=
        '<div class="reverse-label-row">' +
          '<span class="reverse-label-name">' + label + '</span>' +
          '<span class="reverse-sens">' + sensStr + '</span>' +
          '<button class="copy-sens-btn" data-value="' + sensStr + '" title="' +
            (currentLang === "ja" ? "コピー" : "Copy") + '">📋</button>' +
        '</div>';
    });

    card.innerHTML =
      '<span class="reverse-game">' + GAME_NAMES[game] + '</span>' +
      '<div class="reverse-labels">' + labelsHtml + '</div>';

    reverseList.appendChild(card);
  });

  // コピーボタンのイベント登録
  reverseList.querySelectorAll(".copy-sens-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      copyToClipboard(this.getAttribute("data-value"), this);
    });
  });

  // 自動反映バッジの表示切り替え
  var badge = document.getElementById("autoBadge");
  if (badge) badge.style.display = isAuto ? "inline-flex" : "none";

  document.getElementById("reverseResult").style.display = "block";
}

// ===== cm/360 逆引き（手動ボタン） =====
document.getElementById("reverseBtn").addEventListener("click", function() {
  var cm  = parseFloat(document.getElementById("reverseCm").value);
  var dpi = parseFloat(document.getElementById("reverseDpi").value);

  if (!cm || !dpi || cm <= 0 || dpi <= 0) {
    alert(currentLang === "ja"
      ? "cm/360とDPIを正しく入力してください。"
      : "Please enter valid cm/360 and DPI values.");
    return;
  }

  runReverseLookup(cm, dpi, false);
});
(function() {
  var params = new URLSearchParams(window.location.search);
  var from = params.get("from");
  var to   = params.get("to");
  var sens = params.get("sens");
  var dpi  = params.get("dpi");

  if (from && to && sens && dpi) {
    var fromSel = document.getElementById("fromGame");
    var toSel   = document.getElementById("toGame");
    if (fromSel) fromSel.value = from;
    if (toSel)   toSel.value   = to;
    document.getElementById("sensitivity").value = sens;
    document.getElementById("dpi").value         = dpi;
    document.getElementById("convertBtn").click();
  }
})();

// ===== 言語切り替え =====
(function() {
  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("lang", lang);

    // ⑩ html[lang] 属性を更新
    document.documentElement.lang = lang === "ja" ? "ja" : "en";

    var btn = document.getElementById("langBtn");
    if (btn) btn.textContent = lang === "ja" ? "EN" : "JA";

    document.querySelectorAll("[data-ja][data-en]").forEach(function(el) {
      el.textContent = lang === "ja" ? el.getAttribute("data-ja") : el.getAttribute("data-en");
    });

    var placeholders = {
      ja: { sensitivity: "例: 0.4", dpi: "例: 800", reverseCm: "例: 30", reverseDpi: "例: 800" },
      en: { sensitivity: "e.g. 0.4", dpi: "e.g. 800", reverseCm: "e.g. 30", reverseDpi: "e.g. 800" }
    };
    var ph = placeholders[lang];
    var elSens    = document.getElementById("sensitivity");
    var elDpi     = document.getElementById("dpi");
    var elRevCm   = document.getElementById("reverseCm");
    var elRevDpi  = document.getElementById("reverseDpi");
    if (elSens)   elSens.placeholder   = ph.sensitivity;
    if (elDpi)    elDpi.placeholder    = ph.dpi;
    if (elRevCm)  elRevCm.placeholder  = ph.reverseCm;
    if (elRevDpi) elRevDpi.placeholder = ph.reverseDpi;

    // メモ帳再描画（言語反映）
    renderMemos();
  }

  applyLang(currentLang);

  var langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", function() {
      applyLang(currentLang === "ja" ? "en" : "ja");
    });
  }
})();

// ============================================================
// ===== ⚡ 全ゲーム一括変換 =====
// ============================================================
document.querySelectorAll(".dpi-preset-bulk").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.getElementById("bulkDpi").value = this.getAttribute("data-dpi");
    document.querySelectorAll(".dpi-preset-bulk").forEach(function(b) { b.classList.remove("active"); });
    this.classList.add("active");
  });
});

document.getElementById("bulkBtn").addEventListener("click", function() {
  var fromGame = document.getElementById("bulkGame").value;
  var sens     = parseFloat(document.getElementById("bulkSens").value);
  var dpi      = parseFloat(document.getElementById("bulkDpi").value);

  if (!sens || !dpi || sens <= 0 || dpi <= 0) {
    alert(currentLang === "ja" ? "感度とDPIを正しく入力してください。" : "Please enter valid sensitivity and DPI.");
    return;
  }

  var cm360   = calcCm360(fromGame, sens, dpi);
  var bulkList = document.getElementById("bulkList");
  bulkList.innerHTML = "";

  document.getElementById("bulkCmInfo").innerHTML =
    '<span class="bulk-cm-label">cm/360</span>' +
    '<span class="bulk-cm-value">' + cm360.toFixed(1) + ' cm</span>';

  Object.keys(GAME_YAW).forEach(function(game) {
    if (game === fromGame) return; // 変換元はスキップ
    var toSens  = (2.54 * 360) / (dpi * GAME_YAW[game] * cm360);
    var labels  = GAME_SENS_LABEL[game][currentLang] || GAME_SENS_LABEL[game]["ja"];
    var card    = document.createElement("div");
    card.className = "bulk-card";

    var labelsHtml = '';
    labels.forEach(function(label) {
      var sensStr = toSens.toFixed(4);
      labelsHtml +=
        '<div class="bulk-label-row">' +
          '<span class="bulk-label-name">' + label + '</span>' +
          '<span class="bulk-sens-val">' + sensStr + '</span>' +
          '<button class="copy-sens-btn" data-value="' + sensStr + '" title="Copy">📋</button>' +
        '</div>';
    });

    card.innerHTML =
      '<span class="bulk-game-name">' + GAME_NAMES[game] + '</span>' +
      '<div class="bulk-labels">' + labelsHtml + '</div>';
    bulkList.appendChild(card);
  });

  bulkList.querySelectorAll(".copy-sens-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      copyToClipboard(this.getAttribute("data-value"), this);
    });
  });

  document.getElementById("bulkResult").style.display = "block";
});

// ============================================================
// ===== 📊 eDPI + プロランク分布 =====
// ============================================================
document.querySelectorAll(".dpi-preset-edpi").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.getElementById("edpiDpi").value = this.getAttribute("data-dpi");
    document.querySelectorAll(".dpi-preset-edpi").forEach(function(b) { b.classList.remove("active"); });
    this.classList.add("active");
  });
});

document.getElementById("edpiBtn").addEventListener("click", function() {
  var game = document.getElementById("edpiGame").value;
  var sens = parseFloat(document.getElementById("edpiSens").value);
  var dpi  = parseFloat(document.getElementById("edpiDpi").value);

  if (!sens || !dpi || sens <= 0 || dpi <= 0) {
    alert(currentLang === "ja" ? "感度とDPIを正しく入力してください。" : "Please enter valid sensitivity and DPI.");
    return;
  }

  var edpi  = dpi * sens;
  var cm360 = calcCm360(game, sens, dpi);

  // プロのeDPIを計算（cm/360からeDPIを逆算: eDPI = 2.54*360 / (cm360 * yaw)）
  var proEdpis = PRO_DATA.map(function(pro) {
    // プロのcm/360からeDPIを逆算（yawはゲームごとに異なるが、cm/360は共通指標）
    // eDPI = 2.54 * 360 / (cm360 * 0.022) ← CS2/Apex基準で正規化
    return (2.54 * 360) / (pro.cm360 * 0.022);
  }).sort(function(a, b) { return a - b; });

  var userEdpiNorm = (2.54 * 360) / (cm360 * 0.022);
  var below = proEdpis.filter(function(e) { return e < userEdpiNorm; }).length;
  var percentile = Math.round((below / proEdpis.length) * 100);

  // ランク判定
  var rankInfo;
  if (percentile >= 80) {
    rankInfo = { label: currentLang === "ja" ? "低感度タイプ" : "Low Sens Type", color: "#7c4dff", emoji: "🐢" };
  } else if (percentile >= 60) {
    rankInfo = { label: currentLang === "ja" ? "やや低感度" : "Slightly Low", color: "#2196f3", emoji: "🎯" };
  } else if (percentile >= 40) {
    rankInfo = { label: currentLang === "ja" ? "標準感度" : "Standard", color: "#4caf50", emoji: "⚖️" };
  } else if (percentile >= 20) {
    rankInfo = { label: currentLang === "ja" ? "やや高感度" : "Slightly High", color: "#ff9800", emoji: "⚡" };
  } else {
    rankInfo = { label: currentLang === "ja" ? "高感度タイプ" : "High Sens Type", color: "#ff4655", emoji: "🔥" };
  }

  var minEdpi = Math.round(proEdpis[0]);
  var maxEdpi = Math.round(proEdpis[proEdpis.length - 1]);
  var medEdpi = Math.round(proEdpis[Math.floor(proEdpis.length / 2)]);

  document.getElementById("edpiValue").textContent = Math.round(edpi).toLocaleString();
  document.getElementById("edpiRank").innerHTML =
    '<span style="color:' + rankInfo.color + ';font-size:1.4rem;">' + rankInfo.emoji + ' ' + rankInfo.label + '</span>' +
    '<span style="color:#888;font-size:0.85rem;display:block;margin-top:4px;">' +
      (currentLang === "ja" ? "プロの上位 " : "Top ") + (100 - percentile) + "%" +
    '</span>';

  var pct = Math.min(Math.max((userEdpiNorm - minEdpi) / (maxEdpi - minEdpi), 0), 1);
  document.getElementById("edpiIndicator").style.left = (pct * 100) + "%";

  document.getElementById("edpiStats").innerHTML =
    '<div class="edpi-stat-row">' +
      '<span>' + (currentLang === "ja" ? "プロ最小eDPI" : "Pro min eDPI") + '</span><span>' + minEdpi.toLocaleString() + '</span>' +
    '</div>' +
    '<div class="edpi-stat-row">' +
      '<span>' + (currentLang === "ja" ? "プロ中央値eDPI" : "Pro median eDPI") + '</span><span>' + medEdpi.toLocaleString() + '</span>' +
    '</div>' +
    '<div class="edpi-stat-row">' +
      '<span>' + (currentLang === "ja" ? "プロ最大eDPI" : "Pro max eDPI") + '</span><span>' + maxEdpi.toLocaleString() + '</span>' +
    '</div>';

  document.getElementById("edpiResult").style.display = "block";
});

// ============================================================
// ===== 🎯 感度ブラインドテスト =====
// ============================================================
var blindState = { score: 0, total: 0, answered: false };

function blindNewQuestion() {
  blindState.answered = false;
  var idx = Math.floor(Math.random() * PRO_DATA.length);
  var pro = PRO_DATA[idx];

  document.getElementById("blindProName").textContent = pro.name;
  document.getElementById("blindProGame").textContent = pro.game;
  document.getElementById("blindResult").style.display = "none";

  // 選択肢：正解 + ランダム3つ（重複なし）
  var others = PRO_DATA.filter(function(p) { return p.name !== pro.name; });
  var shuffled = others.sort(function() { return Math.random() - 0.5; }).slice(0, 3);
  var options = [pro].concat(shuffled).sort(function() { return Math.random() - 0.5; });

  var optionsEl = document.getElementById("blindOptions");
  optionsEl.innerHTML = "";
  options.forEach(function(opt) {
    var btn = document.createElement("button");
    btn.className = "blind-option-btn";
    btn.textContent = opt.cm360.toFixed(1) + " cm";
    btn.setAttribute("data-correct", opt.name === pro.name ? "1" : "0");
    btn.setAttribute("data-answer", pro.cm360.toFixed(1));
    btn.addEventListener("click", function() {
      if (blindState.answered) return;
      blindState.answered = true;
      blindState.total++;

      var isCorrect = this.getAttribute("data-correct") === "1";
      if (isCorrect) blindState.score++;

      // 正解・不正解の色付け
      optionsEl.querySelectorAll(".blind-option-btn").forEach(function(b) {
        b.disabled = true;
        if (b.getAttribute("data-correct") === "1") {
          b.classList.add("correct");
        } else if (b === btn && !isCorrect) {
          b.classList.add("wrong");
        }
      });

      var resultEl = document.getElementById("blindResult");
      resultEl.style.display = "block";
      resultEl.innerHTML = isCorrect
        ? '<span class="blind-correct-msg">' + (currentLang === "ja" ? "✅ 正解！" : "✅ Correct!") + '</span>'
        : '<span class="blind-wrong-msg">' + (currentLang === "ja" ? "❌ 不正解。正解は " : "❌ Wrong. Answer: ") + pro.cm360.toFixed(1) + ' cm</span>';

      document.getElementById("blindScore").textContent = blindState.score + " / " + blindState.total;

      // 1.5秒後に次の問題
      setTimeout(function() { blindNewQuestion(); }, 1800);
    });
    optionsEl.appendChild(btn);
  });
}

document.getElementById("blindStartBtn").addEventListener("click", function() {
  blindState = { score: 0, total: 0, answered: false };
  document.getElementById("blindScore").textContent = "0 / 0";
  this.textContent = currentLang === "ja" ? "リセット" : "Reset";
  blindNewQuestion();
});

// ============================================================
// ===== 🧬 感度タイプ診断 =====
// ============================================================
var SENS_TYPES = [
  {
    id: "sniper",
    minCm: 50, maxCm: 999,
    emoji: "🔭",
    label:   { ja: "スナイパー型",       en: "Sniper Type" },
    desc:    { ja: "超低感度で精密なエイムが得意。長距離戦・スナイパーライフルで真価を発揮するタイプ。プロではdevice（CS2）が近い感度帯。", en: "Ultra-low sens for precision aiming. Excels at long-range and sniper play. Similar to device (CS2) among pros." },
    advice:  { ja: "フリックが難しい場合はマウスパッドを大きめにするとさらに安定します。", en: "Use a larger mousepad to improve flick shots at this sensitivity." },
    color: "#7c4dff"
  },
  {
    id: "tracker",
    minCm: 35, maxCm: 50,
    emoji: "🎯",
    label:   { ja: "トラッキング型",     en: "Tracking Type" },
    desc:    { ja: "低感度でターゲットを追い続けるトラッキングが得意。安定したエイムでヘッドショット率が高いタイプ。ZywOo・nAtsに近い感度帯。", en: "Low sens for consistent tracking. High headshot rate. Similar to ZywOo and nAts." },
    advice:  { ja: "感度が安定しているので、クロスヘア配置の練習に集中するとさらに上達できます。", en: "Focus on crosshair placement practice to maximize your stable aim." },
    color: "#2196f3"
  },
  {
    id: "balanced",
    minCm: 25, maxCm: 35,
    emoji: "⚖️",
    label:   { ja: "バランス型",         en: "Balanced Type" },
    desc:    { ja: "フリックとトラッキングのバランスが取れた感度帯。プロの中で最も多いゾーン。TenZ・s1mple・Shroudが近い感度帯。", en: "Balanced between flick and tracking. Most common among pros. Similar to TenZ, s1mple, Shroud." },
    advice:  { ja: "この感度帯はどのシチュエーションにも対応しやすいです。あとは練習量で差がつきます。", en: "This range handles all situations well. Consistent practice is the key differentiator." },
    color: "#4caf50"
  },
  {
    id: "flicker",
    minCm: 15, maxCm: 25,
    emoji: "⚡",
    label:   { ja: "フリックショット型", en: "Flick Shot Type" },
    desc:    { ja: "高感度で素早いフリックが得意。反応速度が高く近距離戦に強いタイプ。Mongraal・Beaulo・Simpが近い感度帯。", en: "High sens for fast flicks. Strong in close-range combat. Similar to Mongraal, Beaulo, Simp." },
    advice:  { ja: "高感度は微調整が難しいため、エイム練習ツール（Aimlabs等）でのトレーニングが特に効果的です。", en: "High sens requires fine motor control. Aim trainers like Aimlabs are especially effective." },
    color: "#ff9800"
  },
  {
    id: "ultra",
    minCm: 0, maxCm: 15,
    emoji: "🔥",
    label:   { ja: "超高感度型",         en: "Ultra High Sens" },
    desc:    { ja: "プロの中でも上位の超高感度。瞬間的な反応と独特の操作感が特徴。Genburten（Apex）が近い感度帯。", en: "Among the highest sens even among pros. Instant reactions and unique feel. Similar to Genburten (Apex)." },
    advice:  { ja: "マウスのリフトオフディスタンスを短く設定し、ローセンシのマウスパッドを使うと操作が安定します。", en: "Set a short lift-off distance and use a low-friction mousepad for better control." },
    color: "#ff4655"
  }
];

document.querySelectorAll(".dpi-preset-diag").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.getElementById("diagDpi").value = this.getAttribute("data-dpi");
    document.querySelectorAll(".dpi-preset-diag").forEach(function(b) { b.classList.remove("active"); });
    this.classList.add("active");
  });
});

document.getElementById("diagBtn").addEventListener("click", function() {
  var game = document.getElementById("diagGame").value;
  var sens = parseFloat(document.getElementById("diagSens").value);
  var dpi  = parseFloat(document.getElementById("diagDpi").value);

  if (!sens || !dpi || sens <= 0 || dpi <= 0) {
    alert(currentLang === "ja" ? "感度とDPIを正しく入力してください。" : "Please enter valid sensitivity and DPI.");
    return;
  }

  var cm360 = calcCm360(game, sens, dpi);
  var type  = SENS_TYPES.find(function(t) { return cm360 >= t.minCm && cm360 < t.maxCm; })
              || SENS_TYPES[0];

  var shareText = (currentLang === "ja")
    ? "私の感度タイプは「" + type.emoji + " " + type.label.ja + "」（cm/360: " + cm360.toFixed(1) + "cm）#SensConverter"
    : "My sensitivity type is \"" + type.emoji + " " + type.label.en + "\" (cm/360: " + cm360.toFixed(1) + "cm) #SensConverter";

  var resultEl = document.getElementById("diagResult");
  resultEl.style.display = "block";
  resultEl.innerHTML =
    '<div class="diag-card" style="border-color:' + type.color + ';">' +
      '<div class="diag-type-header">' +
        '<span class="diag-emoji">' + type.emoji + '</span>' +
        '<div>' +
          '<span class="diag-type-label" style="color:' + type.color + ';">' +
            (currentLang === "ja" ? type.label.ja : type.label.en) +
          '</span>' +
          '<span class="diag-cm">cm/360: ' + cm360.toFixed(1) + ' cm</span>' +
        '</div>' +
      '</div>' +
      '<p class="diag-desc">' + (currentLang === "ja" ? type.desc.ja : type.desc.en) + '</p>' +
      '<div class="diag-advice">' +
        '<span class="diag-advice-label">' + (currentLang === "ja" ? "💡 アドバイス" : "💡 Advice") + '</span>' +
        '<p>' + (currentLang === "ja" ? type.advice.ja : type.advice.en) + '</p>' +
      '</div>' +
      '<button class="btn-sub diag-share-btn" data-text="' + shareText.replace(/"/g, "&quot;") + '">' +
        (currentLang === "ja" ? "🐦 結果をシェア" : "🐦 Share Result") +
      '</button>' +
    '</div>';

  resultEl.querySelector(".diag-share-btn").addEventListener("click", function() {
    copyToClipboard(this.getAttribute("data-text"), this);
  });
});

// ============================================================
// ===== 🤖 AI感度アドバイザー =====
// ============================================================
document.getElementById("aiBtn").addEventListener("click", async function() {
  var game    = document.getElementById("aiGame").value;
  var sens    = parseFloat(document.getElementById("aiSens").value);
  var dpi     = parseFloat(document.getElementById("aiDpi").value);
  var style   = document.getElementById("aiStyle").value;
  var concern = document.getElementById("aiConcern").value.trim();

  if (!sens || !dpi || sens <= 0 || dpi <= 0) {
    alert(currentLang === "ja" ? "感度とDPIを正しく入力してください。" : "Please enter valid sensitivity and DPI.");
    return;
  }

  var cm360 = calcCm360(
    Object.keys(GAME_NAMES).find(function(k) { return GAME_NAMES[k] === game; }) || "valorant",
    sens, dpi
  );
  var edpi = dpi * sens;

  var resultEl = document.getElementById("aiResult");
  resultEl.style.display = "block";
  resultEl.innerHTML =
    '<div class="ai-loading">' +
      '<div class="ai-spinner"></div>' +
      '<span>' + (currentLang === "ja" ? "AIが分析中..." : "AI is analyzing...") + '</span>' +
    '</div>';

  try {
    var response = await fetch("/api/ai-advisor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        game: game,
        sensitivity: sens,
        dpi: dpi,
        edpi: Math.round(edpi),
        cm360: cm360.toFixed(1),
        style: style,
        concern: concern || (currentLang === "ja" ? "特になし" : "None"),
        lang: currentLang
      })
    });

    if (!response.ok) throw new Error("API error: " + response.status);
    var data = await response.json();

    resultEl.innerHTML =
      '<div class="ai-result-card">' +
        '<div class="ai-result-header">' +
          '<span class="ai-icon">🤖</span>' +
          '<span class="ai-title">' + (currentLang === "ja" ? "AIからのアドバイス" : "AI Advice") + '</span>' +
        '</div>' +
        '<div class="ai-result-body">' + data.advice.replace(/\n/g, "<br>") + '</div>' +
        '<div class="ai-result-meta">' +
          '<span>cm/360: ' + cm360.toFixed(1) + ' cm</span>' +
          '<span>eDPI: ' + Math.round(edpi).toLocaleString() + '</span>' +
        '</div>' +
      '</div>';
  } catch(e) {
    resultEl.innerHTML =
      '<div class="ai-error">' +
        (currentLang === "ja"
          ? "⚠️ AIアドバイザーはVercelにデプロイ後に利用できます。<br><small>ローカル環境では動作しません。</small>"
          : "⚠️ AI Advisor is available after deploying to Vercel.<br><small>Not available in local environment.</small>") +
      '</div>';
  }
});
