// DSS10149 Introduction to Social Work — Main Application Engine
(function () {
  "use strict";

  const STORAGE_KEY = "ISW_FINAL_PROGRESS_LOCKED";
  const LEGACY_STORAGE_KEYS = ["DSS10149_ISW_REVISION_V1"];
  const ALL_UNITS = [...(window.UNITS_1_4 || []), ...(window.UNITS_5_8 || [])];

  const DEFAULT_STATE = {
    view: "dashboard",
    currentUnit: "C1",
    unitMode: "guided",
    theme: "dragon-glass",
    glassAlpha: 78,
    font: "md",
    wallpaper: "kid-goku-collage",
    showZh: true,
    onlyMust: false,
    examMode: false,
    completedCheckpoints: {},
    stage1Done: {},
    stage2Done: {},
    stage3SentencesDone: {}, // `${recallId}__s${idx}` -> true
    masteredRecall: {}, // id -> "pure" | "assisted"
    ethicalPassed: {},
    vocabMcDone: {},
    vocabSpellDone: {},
    vocabMistakes: [], // array of vocab ids
    vocabLoop: {
      chain: { mastered: {}, rounds: {} },
      cloze: { mastered: {}, rounds: {} }
    },
    verbMcDone: {},
    mistakes: [], // { id, unit, source, title, detail, resolved }
    cheerBag: { order: [], cursor: 0 },
    ecomapCaseIdx: 0,
    ecomapStepIdx: 0,
    ecomapLabIdx: 0,
    ecomapLabDrafts: {},
    ecoLabShowZh: true,
    interventionLabIdx: 0,
    interventionDrafts: {},
    vocabMode: "en2zh", // en2zh | chain | cloze
    vocabFilter: "ALL", // ALL | MUST | MISTAKES | C1..C8
    vocabIdx: 0,
    verbFilter: "all", // all | basic | scope
    verbIdx: 0
  };

  let migratedFromLegacyKey = null;

  // Ephemeral quiz UI state (never wiped when PDF drawer toggles)
  const runtime = {
    stage1Selections: {},      // recallId -> array of picked strings
    stage1Feedback: {},        // recallId -> html
    stage2Feedback: {},        // recallId -> { statusClass, summary, perBlank }
    stage3SentencesState: {},  // `${recallId}__s${idx}` -> { text, hintShown, diffResult }
    stage3State: {},           // recallId -> { hintLevel, usedZh, submitted, viewMode, text }
    checkpointChoice: {},      // cpId -> { picked, correct }
    ethicalChoice: {},         // scenId -> { picked, correct }
    vocabCurrentQ: null,       // current vocab MC question cache
    vocabFeedback: null,
    vocabSpellValue: "",
    vocabClozeValue: "",
    vocabActiveCard: null,     // persistent card view state for 2-hit loop modes until clicking next
    verbFeedback: null,
    ecoLabInitialized: false,
    ecoLayerFeedback: null,    // { labId, ok, msg, perLayer }
    ecoQFeedback: {},          // `${labId}__${qKey}` -> { ok, msg, ref }
    backupRestoreOpen: false,
    backupRestoreText: "",
    backupStatusMsg: null      // { ok, msg }
  };

  let state = loadState();
  let cheerTimer = null;

  // PDF.js Drawer State
  const pdfState = {
    doc: null,
    totalPages: 81,
    currentPage: 1,
    scale: 1.0,
    renderedPages: new Set(),
    renderingQueue: new Set(),
    observer: null,
    sourceMode: "auto", // auto | file | iframe
    isOpen: false
  };

  function isPlainObject(val) {
    return Boolean(val) && typeof val === "object" && !Array.isArray(val);
  }

  function deepMerge(target, source) {
    const out = structuredCloneCompat(target);
    if (!isPlainObject(source)) return out;
    Object.keys(source).forEach((k) => {
      const srcVal = source[k];
      if (srcVal === undefined) return;
      if (isPlainObject(srcVal) && isPlainObject(out[k])) {
        out[k] = deepMerge(out[k], srcVal);
      } else if (Array.isArray(srcVal)) {
        out[k] = structuredCloneCompat(srcVal);
      } else {
        out[k] = srcVal;
      }
    });
    return out;
  }

  function normalizeLoadedState(merged) {
    if (merged.vocabMode === "zh2en") merged.vocabMode = "chain";
    if (!["en2zh", "chain", "cloze"].includes(merged.vocabMode)) merged.vocabMode = "en2zh";
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return normalizeLoadedState(deepMerge(DEFAULT_STATE, parsed));
      }

      // Migrate seamlessly from legacy key(s) without destroying them
      const candidateKeys = [...LEGACY_STORAGE_KEYS];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k !== STORAGE_KEY && k.toLowerCase().includes("isw") && !candidateKeys.includes(k)) {
            candidateKeys.push(k);
          }
        }
      } catch (e) {}

      for (const oldKey of candidateKeys) {
        const oldRaw = localStorage.getItem(oldKey);
        if (!oldRaw) continue;
        try {
          const oldParsed = JSON.parse(oldRaw);
          if (isPlainObject(oldParsed)) {
            const migrated = normalizeLoadedState(deepMerge(DEFAULT_STATE, oldParsed));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
            migratedFromLegacyKey = oldKey;
            return migrated;
          }
        } catch (e) {}
      }

      return structuredCloneCompat(DEFAULT_STATE);
    } catch (e) {
      return structuredCloneCompat(DEFAULT_STATE);
    }
  }

  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota issues cleanly
    }
  }

  function encodeProgressCode(stateObj) {
    const payload = JSON.stringify({
      format: "ISW_PROGRESS_V1",
      savedAt: new Date().toISOString(),
      data: stateObj
    });
    if (typeof TextEncoder !== "undefined") {
      const bytes = new TextEncoder().encode(payload);
      let bin = "";
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return "ISW1:" + btoa(bin);
    }
    return "ISW1:" + btoa(unescape(encodeURIComponent(payload)));
  }

  function decodeProgressCode(rawText) {
    const trimmed = String(rawText || "").trim();
    if (!trimmed) throw new Error("請先貼上進度碼或 JSON 備份內容！");
    let jsonStr = trimmed;
    if (trimmed.startsWith("ISW1:")) {
      const b64 = trimmed.slice(5).trim();
      const bin = atob(b64);
      if (typeof TextDecoder !== "undefined") {
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        jsonStr = new TextDecoder().decode(bytes);
      } else {
        jsonStr = decodeURIComponent(escape(bin));
      }
    }
    const parsed = JSON.parse(jsonStr);
    if (!isPlainObject(parsed)) throw new Error("格式錯誤：進度資料必須為有效 JSON 物件。");
    const candidate = isPlainObject(parsed.data) ? parsed.data : parsed;
    if (!("view" in candidate || "completedCheckpoints" in candidate || "vocabMcDone" in candidate || "vocabLoop" in candidate || "stage1Done" in candidate)) {
      throw new Error("內容並非有效的 DSS10149 溫習進度備份。");
    }
    return candidate;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function nl2br(str) {
    return escapeHtml(str).replace(/\n/g, "<br>");
  }

  // =========================================================================
  // 1. LOCAL IMAGE RESOLVER & THEME / GLASS / FONT / ART MODE CONTROLS
  // =========================================================================
  function resolveBackgroundImage(wallpaperObj) {
    const bgLayer = document.getElementById("bg-layer");
    if (!bgLayer || !wallpaperObj) return;

    const testImg = new Image();
    testImg.onload = function () {
      bgLayer.style.backgroundImage = `url("${wallpaperObj.file}")`;
    };
    testImg.onerror = function () {
      const fbImg = new Image();
      fbImg.onload = function () {
        bgLayer.style.backgroundImage = `url("${wallpaperObj.fallbackFile}")`;
      };
      fbImg.onerror = function () {
        // Pure CSS radial Dragon Ball gradient stays intact as fallback
        bgLayer.style.backgroundImage = "";
      };
      fbImg.src = wallpaperObj.fallbackFile;
    };
    testImg.src = wallpaperObj.file;
  }

  function applyThemeAndVisuals() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-font", state.font);
    document.documentElement.style.setProperty("--glass-alpha", (state.glassAlpha / 100).toFixed(2));
    document.body.classList.toggle("hide-zh", !state.showZh);

    // Sync header buttons
    document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themePick === state.theme);
    });
    document.querySelectorAll("[data-font-pick]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fontPick === state.font);
    });

    const slider = document.getElementById("glass-opacity-slider");
    const sliderVal = document.getElementById("glass-opacity-val");
    const sliderWrap = document.getElementById("glass-slider-wrap");
    if (slider) slider.value = String(state.glassAlpha);
    if (sliderVal) sliderVal.textContent = state.glassAlpha + "%";
    if (sliderWrap) {
      sliderWrap.style.opacity = (state.theme === "dragon-glass" || state.theme === "dark-glass") ? "1" : "0.45";
    }

    const zhBtn = document.getElementById("toggle-zh-global");
    if (zhBtn) {
      zhBtn.classList.toggle("active", state.showZh);
      zhBtn.textContent = state.showZh ? "🀄 中文翻譯：顯示" : "🀄 中文翻譯：隱藏";
    }

    const wallpapers = (window.LOCAL_IMAGES && window.LOCAL_IMAGES.wallpapers) || [];
    const chosen = wallpapers.find((w) => w.id === state.wallpaper) || wallpapers[0];
    if (chosen) resolveBackgroundImage(chosen);
  }

  function populateWallpapers() {
    const sel = document.getElementById("wallpaper-select");
    if (!sel || !window.LOCAL_IMAGES) return;
    sel.innerHTML = window.LOCAL_IMAGES.wallpapers
      .map((w) => `<option value="${escapeHtml(w.id)}">${escapeHtml(w.name)}</option>`)
      .join("");
    sel.value = state.wallpaper;
    sel.addEventListener("change", () => {
      state.wallpaper = sel.value;
      saveState();
      applyThemeAndVisuals();
    });
  }

  function toggleArtMode(forceOff) {
    const enable = forceOff === false ? false : !document.body.classList.contains("art-mode");
    document.body.classList.toggle("art-mode", enable);
    const overlay = document.getElementById("art-restore-overlay");
    if (overlay) overlay.classList.toggle("hidden", !enable);
    const btn = document.getElementById("btn-art-mode");
    if (btn) btn.textContent = enable ? "🔙 恢復溫習" : "👁️ 賞圖模式";
  }

  // =========================================================================
  // 2. 75-ITEM FISHER-YATES CANTONESE CHEERS SYSTEM (ZERO REPEATS)
  // =========================================================================
  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function drawNextCheer() {
    const list = window.CANTONESE_CHEERS || [];
    if (!list.length) return "做得好！繼續加油！";

    if (
      !state.cheerBag ||
      !Array.isArray(state.cheerBag.order) ||
      state.cheerBag.order.length !== list.length ||
      state.cheerBag.cursor >= list.length
    ) {
      const prevLast =
        state.cheerBag && Array.isArray(state.cheerBag.order) && state.cheerBag.order.length
          ? state.cheerBag.order[state.cheerBag.order.length - 1]
          : -1;
      const indices = Array.from({ length: list.length }, (_, idx) => idx);
      const nextOrder = shuffleArray(indices);
      if (nextOrder.length > 1 && nextOrder[0] === prevLast) {
        const tmp = nextOrder[0];
        nextOrder[0] = nextOrder[1];
        nextOrder[1] = tmp;
      }
      state.cheerBag = { order: nextOrder, cursor: 0 };
    }

    const idx = state.cheerBag.order[state.cheerBag.cursor];
    state.cheerBag.cursor += 1;
    saveState();
    return {
      text: list[idx],
      remainingInCycle: list.length - state.cheerBag.cursor,
      total: list.length
    };
  }

  function renderMascotFallbackSvg() {
    return `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#F97316" stroke="#FFFBEB" stroke-width="3"/>
      <polygon points="32,12 36,24 49,24 38,32 42,45 32,37 22,45 26,32 15,24 28,24" fill="#FACC15"/>
    </svg>`;
  }

  function showCheerToast(options = {}) {
    const { isPureEnglish = false, customSubtitle = "" } = options;
    const cheer = drawNextCheer();
    const toast = document.getElementById("cheer-toast");
    const avatarWrap = document.getElementById("cheer-avatar-wrap");
    const badgesEl = document.getElementById("cheer-badges");
    const msgEl = document.getElementById("cheer-message");
    if (!toast || !msgEl) return;

    if (avatarWrap && window.LOCAL_IMAGES) {
      const img = document.createElement("img");
      img.alt = "Dragon Ball Cheer";
      img.src = window.LOCAL_IMAGES.mascotThumbsUp;
      img.onerror = function () {
        if (!img.dataset.triedFallback) {
          img.dataset.triedFallback = "1";
          img.src = window.LOCAL_IMAGES.mascotThumbsUpFallback;
        } else {
          avatarWrap.innerHTML = renderMascotFallbackSvg();
        }
      };
      avatarWrap.innerHTML = "";
      avatarWrap.appendChild(img);
    }

    const badgeHtml = [];
    if (isPureEnglish) {
      badgeHtml.push(`<span class="pure-en-badge">🔥 純英神級通關！</span>`);
    }
    badgeHtml.push(`<span class="badge-tag">🐉 潮語庫不重複 (${cheer.total - cheer.remainingInCycle}/${cheer.total})</span>`);
    if (customSubtitle) {
      badgeHtml.push(`<span class="badge-tag">${escapeHtml(customSubtitle)}</span>`);
    }

    if (badgesEl) badgesEl.innerHTML = badgeHtml.join("");
    msgEl.textContent = cheer.text;
    toast.classList.remove("hidden");

    if (cheerTimer) clearTimeout(cheerTimer);
    cheerTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 5200);
  }

  // =========================================================================
  // 3. MISTAKE NOTEBOOK & DRAGON BALL KI PROGRESS
  // =========================================================================
  function addMistake(item) {
    if (!item || !item.id) return;
    const existing = state.mistakes.find((m) => m.id === item.id);
    if (existing) {
      existing.resolved = false;
      existing.detail = item.detail || existing.detail;
      existing.updatedAt = Date.now();
    } else {
      state.mistakes.unshift({
        id: item.id,
        unit: item.unit || "General",
        source: item.source || "練習",
        title: item.title || item.id,
        detail: item.detail || "",
        resolved: false,
        updatedAt: Date.now()
      });
    }
    saveState();
    updateProgressHeader();
  }

  function resolveMistake(id) {
    const m = state.mistakes.find((x) => x.id === id);
    if (m) {
      m.resolved = true;
      saveState();
      updateProgressHeader();
    }
  }

  function getUnitProgress(unit) {
    let total = 0;
    let done = 0;
    unit.sections.forEach((sec) => {
      (sec.checkpoints || []).forEach((cp) => {
        total += 1;
        if (state.completedCheckpoints[cp.id]) done += 1;
      });
    });
    if (unit.recall) {
      (unit.recall.stage1 || []).forEach((r) => {
        total += 1;
        if (state.stage1Done[r.id]) done += 1;
      });
      (unit.recall.stage2 || []).forEach((r) => {
        total += 1;
        if (state.stage2Done[r.id]) done += 1;
      });
      (unit.recall.stage3 || []).forEach((r) => {
        (r.modelEnSentences || []).forEach((_, idx) => {
          total += 1;
          if (state.stage3SentencesDone && state.stage3SentencesDone[r.id + "__s" + idx]) done += 1;
        });
        total += 1;
        if (state.masteredRecall[r.id] === "pure") done += 1;
      });
    }
    if (unit.id === "C7" && unit.ethicalScenarios) {
      unit.ethicalScenarios.forEach((s) => {
        total += 1;
        if (state.ethicalPassed[s.id]) done += 1;
      });
    }
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function updateProgressHeader() {
    // 7 Dragon Balls represent progress milestones across C1-C7 + overall mastery
    const ballsRow = document.getElementById("dragon-balls-row");
    let totalAll = 0;
    let doneAll = 0;
    const unitStatuses = ALL_UNITS.map((u) => {
      const p = getUnitProgress(u);
      totalAll += p.total;
      doneAll += p.done;
      return { id: u.id, pct: p.pct };
    });

    const vocabCount = (window.VOCAB_BANK || []).length;
    const chainMastered = (state.vocabLoop && state.vocabLoop.chain && state.vocabLoop.chain.mastered) || {};
    const clozeMastered = (state.vocabLoop && state.vocabLoop.cloze && state.vocabLoop.cloze.mastered) || {};
    const spellOrChainCount = new Set([
      ...Object.keys(state.vocabSpellDone || {}),
      ...Object.keys(chainMastered)
    ]).size;
    const vocabDone = Object.keys(state.vocabMcDone || {}).length + Math.max(spellOrChainCount, Object.keys(clozeMastered).length);
    totalAll += vocabCount;
    doneAll += Math.min(vocabCount, Math.round(vocabDone / 2));

    const verbTotal = (window.VERB_MC_QUESTIONS || []).length;
    const verbDone = Object.keys(state.verbMcDone).length;
    totalAll += verbTotal;
    doneAll += verbDone;

    const overallPct = totalAll ? Math.min(100, Math.round((doneAll / totalAll) * 100)) : 0;
    const litBalls = Math.min(7, Math.floor((overallPct / 100) * 7) + (unitStatuses.filter((u) => u.pct >= 60).length >= 7 ? 1 : 0));

    if (ballsRow) {
      let html = "";
      for (let i = 1; i <= 7; i++) {
        const isLit = i <= litBalls || (unitStatuses[i - 1] && unitStatuses[i - 1].pct >= 50);
        html += `<span class="db-orb ${isLit ? "lit" : ""}" title="${i}星龍珠（C${i}／綜合進度）">${i}★</span>`;
      }
      ballsRow.innerHTML = html;
    }

    const kiBar = document.getElementById("ki-bar-fill");
    const kiText = document.getElementById("ki-percent-text");
    if (kiBar) kiBar.style.width = overallPct + "%";
    if (kiText) kiText.textContent = overallPct + "%";

    const unresolvedCount = state.mistakes.filter((m) => !m.resolved).length;
    const mbadge = document.getElementById("mistake-badge");
    if (mbadge) {
      mbadge.textContent = String(unresolvedCount);
      mbadge.classList.toggle("hidden", unresolvedCount === 0);
    }

    // Update quick unit pills
    const strip = document.getElementById("unit-quick-strip");
    if (strip) {
      strip.innerHTML = ALL_UNITS.map((u) => {
        const p = getUnitProgress(u);
        const active = state.view === "units" && state.currentUnit === u.id;
        return `<button class="unit-pill ${active ? "active" : ""} ${p.pct === 100 ? "done-unit" : ""}" data-jump-unit="${u.id}" type="button">
          ${u.icon} ${u.id} <small>(${p.pct}%)</small>
        </button>`;
      }).join("");
    }
  }

  // =========================================================================
  // 4. FLOATING SLIDE-OVER PDF DRAWER (PDF.js + Manual File + Iframe Fallback)
  // =========================================================================
  function openPdfDrawer(targetPage) {
    const drawer = document.getElementById("pdf-drawer");
    if (!drawer) return;
    pdfState.isOpen = true;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");

    if (!pdfState.doc && pdfState.sourceMode === "auto") {
      initPdfAutoLoad(targetPage);
    } else if (targetPage) {
      jumpPdfToPage(targetPage);
    }
  }

  function closePdfDrawer() {
    const drawer = document.getElementById("pdf-drawer");
    if (!drawer) return;
    pdfState.isOpen = false;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  function showPdfBanner(htmlMsg) {
    const banner = document.getElementById("pdf-status-banner");
    if (!banner) return;
    banner.innerHTML = htmlMsg;
    banner.classList.remove("hidden");
  }

  function hidePdfBanner() {
    const banner = document.getElementById("pdf-status-banner");
    if (banner) banner.classList.add("hidden");
  }

  function setActivePdfBookmark(pageNum) {
    document.querySelectorAll(".bm-btn").forEach((btn) => {
      const p = Number(btn.dataset.page);
      btn.classList.toggle("active", p === pageNum);
    });
  }

  async function initPdfAutoLoad(initialPage) {
    if (!window.pdfjsLib) {
      loadIframeFallback(initialPage || 1, "未能連線載入 PDF.js CDN，已切換為瀏覽器原生 PDF 預覽模式（亦可使用「📂 手動選擇本機 PDF」）。");
      return;
    }

    try {
      const isFileProto = window.location.protocol === "file:";
      if (!isFileProto && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      }

      const loadingTask = window.pdfjsLib.getDocument({
        url: "./revision.pdf",
        disableWorker: isFileProto
      });
      pdfState.doc = await loadingTask.promise;
      pdfState.totalPages = pdfState.doc.numPages;
      hidePdfBanner();
      buildPdfPageSlots();
      if (initialPage) jumpPdfToPage(initialPage);
    } catch (err) {
      showPdfBanner(
        `⚠️ 瀏覽器安全限制暫時阻止自動讀取本地 <code>./revision.pdf</code>（常見於直接雙擊開啟 <code>file://</code>）。請點上方藍色「📂 手動選擇本機 PDF」揀選 <code>revision.pdf</code> 即可順暢縮放及用 8 個書籤跳頁！
        <button id="pdf-try-iframe-btn" class="mini-btn" type="button" style="margin-left:8px;">嘗試內嵌預覽</button>`
      );
      const tryBtn = document.getElementById("pdf-try-iframe-btn");
      if (tryBtn) {
        tryBtn.addEventListener("click", () => loadIframeFallback(initialPage || 1));
      }
    }
  }

  async function loadPdfFromFile(file) {
    if (!file) return;
    if (!window.pdfjsLib) {
      const url = URL.createObjectURL(file);
      loadIframeFallback(1, "已載入本機 PDF 檔案。", url);
      return;
    }
    try {
      const buf = await file.arrayBuffer();
      const isFileProto = window.location.protocol === "file:";
      if (!isFileProto && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      }
      pdfState.doc = await window.pdfjsLib.getDocument({
        data: buf,
        disableWorker: isFileProto
      }).promise;
      pdfState.sourceMode = "file";
      pdfState.totalPages = pdfState.doc.numPages;
      hidePdfBanner();
      buildPdfPageSlots();
      const unitObj = ALL_UNITS.find((u) => u.id === state.currentUnit);
      jumpPdfToPage(unitObj ? unitObj.pdfPage : 1);
    } catch (e) {
      showPdfBanner("❌ 無法解析此 PDF 檔案，請確認選擇的是 Lecture 14 `revision.pdf`。");
    }
  }

  function loadIframeFallback(pageNum, bannerMsg, customUrl) {
    pdfState.sourceMode = "iframe";
    if (bannerMsg) showPdfBanner(bannerMsg);
    const container = document.getElementById("pdf-pages-container");
    if (!container) return;
    const src = customUrl || "./revision.pdf";
    container.innerHTML = `<iframe id="pdf-fallback-iframe" src="${src}#page=${pageNum || 1}" style="width:100%;height:100%;min-height:75vh;border:none;border-radius:10px;background:#fff;"></iframe>`;
  }

  function buildPdfPageSlots() {
    const container = document.getElementById("pdf-pages-container");
    const totalEl = document.getElementById("pdf-total-pages");
    if (!container || !pdfState.doc) return;
    if (totalEl) totalEl.textContent = String(pdfState.totalPages);

    pdfState.renderedPages.clear();
    pdfState.renderingQueue.clear();
    container.innerHTML = "";

    if (pdfState.observer) pdfState.observer.disconnect();
    pdfState.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const p = Number(entry.target.dataset.page);
            renderPdfPage(p);
          }
        });
      },
      { root: container, rootMargin: "400px 0px" }
    );

    const frag = document.createDocumentFragment();
    for (let p = 1; p <= pdfState.totalPages; p++) {
      const slot = document.createElement("div");
      slot.className = "pdf-page-slot";
      slot.dataset.page = String(p);
      slot.id = "pdf-slot-" + p;
      slot.innerHTML = `<div class="pdf-loading-msg">載入第 ${p} 頁中…</div><div class="pdf-page-num-tag">Slide ${p}</div>`;
      frag.appendChild(slot);
      pdfState.observer.observe(slot);
    }
    container.appendChild(frag);
    updatePdfZoomLabel();
  }

  async function renderPdfPage(pageNum) {
    if (!pdfState.doc || pdfState.renderedPages.has(pageNum) || pdfState.renderingQueue.has(pageNum)) return;
    pdfState.renderingQueue.add(pageNum);
    try {
      const page = await pdfState.doc.getPage(pageNum);
      const slot = document.getElementById("pdf-slot-" + pageNum);
      const container = document.getElementById("pdf-pages-container");
      if (!slot || !container) return;

      const baseVp = page.getViewport({ scale: 1 });
      const fitWidth = Math.max(280, container.clientWidth - 40);
      const effectiveScale = (fitWidth / baseVp.width) * pdfState.scale;
      const vp = page.getViewport({ scale: effectiveScale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(vp.width * dpr);
      canvas.height = Math.floor(vp.height * dpr);
      canvas.style.width = Math.floor(vp.width) + "px";
      canvas.style.height = Math.floor(vp.height) + "px";

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;

      slot.innerHTML = "";
      slot.appendChild(canvas);
      const tag = document.createElement("div");
      tag.className = "pdf-page-num-tag";
      tag.textContent = `Slide ${pageNum} / ${pdfState.totalPages}`;
      slot.appendChild(tag);
      pdfState.renderedPages.add(pageNum);
    } catch (e) {
      // Ignore transient cancellation
    } finally {
      pdfState.renderingQueue.delete(pageNum);
    }
  }

  function jumpPdfToPage(pageNum) {
    const p = Math.max(1, Math.min(pdfState.totalPages || 81, Number(pageNum) || 1));
    pdfState.currentPage = p;
    const input = document.getElementById("pdf-page-input");
    if (input) input.value = String(p);
    setActivePdfBookmark(p);

    if (pdfState.sourceMode === "iframe") {
      const iframe = document.getElementById("pdf-fallback-iframe");
      if (iframe) {
        const base = iframe.src.split("#")[0];
        iframe.src = `${base}#page=${p}`;
      }
      return;
    }

    const slot = document.getElementById("pdf-slot-" + p);
    if (slot) {
      slot.scrollIntoView({ behavior: "smooth", block: "start" });
      renderPdfPage(p);
      if (p + 1 <= pdfState.totalPages) renderPdfPage(p + 1);
    }
  }

  function updatePdfZoomLabel() {
    const lbl = document.getElementById("pdf-zoom-label");
    if (lbl) lbl.textContent = Math.round(pdfState.scale * 100) + "%";
  }

  function changePdfScale(nextScale) {
    pdfState.scale = Math.max(0.6, Math.min(2.2, Number(nextScale.toFixed(2))));
    updatePdfZoomLabel();
    if (pdfState.doc) {
      const target = pdfState.currentPage;
      buildPdfPageSlots();
      jumpPdfToPage(target);
    }
  }

  // =========================================================================
  // 5. ECOMAP SVG GENERATOR (REAL-TIME CONCENTRIC RINGS!)
  // =========================================================================
  function wrapEcomapLines(items, maxChars) {
    const lines = [];
    (items || []).slice(0, 7).forEach((rawTxt) => {
      const clean = String(rawTxt || "").trim();
      if (!clean) return;
      if (clean.length <= maxChars) {
        lines.push({ bullet: true, text: clean });
        return;
      }
      const words = clean.split(/\s+/);
      let cur = "";
      let first = true;
      words.forEach((w) => {
        if (!cur) {
          cur = w;
        } else if (cur.length + 1 + w.length <= maxChars) {
          cur += " " + w;
        } else {
          lines.push({ bullet: first, text: cur });
          first = false;
          cur = w;
        }
      });
      if (cur) lines.push({ bullet: first, text: cur.length > maxChars ? cur.slice(0, maxChars - 1) + "…" : cur });
    });
    return lines;
  }

  function buildEcomapSvgHtml(data) {
    const microTitle = data.microTitle || "Focal System (Client)";
    const microTitleClipped = microTitle.length > 26 ? microTitle.slice(0, 24) + "…" : microTitle;
    const maxLineChars = 44;
    const macroLines = wrapEcomapLines(data.macroItems || [], maxLineChars);
    const mezzoLines = wrapEcomapLines(data.mezzoItems || [], maxLineChars);
    const microLines = wrapEcomapLines(data.microItems || [], maxLineChars);

    const lineStep = 16.5;
    const macroH = Math.max(96, 30 + Math.max(1, macroLines.length) * lineStep);
    const mezzoH = Math.max(106, 30 + Math.max(1, mezzoLines.length) * lineStep);
    const microH = Math.max(100, 30 + Math.max(1, microLines.length) * lineStep);
    const gap = 12;
    const topY = 18;
    const yMacro = topY;
    const yMezzo = yMacro + macroH + gap;
    const yMicro = yMezzo + mezzoH + gap;
    const totalH = Math.max(376, Math.round(yMicro + microH + 18));
    const cy = Math.round(totalH / 2);

    const renderWrappedSvg = (lines, x, bandY, bandH, fill, fontSize) => {
      if (!lines.length) {
        return `<text x="${x}" y="${bandY + 38}" font-size="${fontSize}" fill="#64748b" font-style="italic">(尚未輸入項目 — 可於上方輸入逗號分隔內容)</text>`;
      }
      const blockH = lines.length * lineStep;
      const startY = Math.max(bandY + 24, Math.round(bandY + (bandH - blockH) / 2 + 11));
      return lines
        .map((ln, i) => {
          const prefix = ln.bullet ? "• " : "  ";
          return `<text x="${x}" y="${startY + i * lineStep}" font-size="${fontSize}" fill="${fill}" font-weight="${ln.bullet ? 600 : 500}">${prefix}${escapeHtml(ln.text)}</text>`;
        })
        .join("");
    };

    return `<svg viewBox="0 0 820 ${totalH}" class="ecomap-svg" role="img" aria-label="同心圓 Ecomap 生態圖">
      <defs>
        <filter id="softShadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.16" />
        </filter>
      </defs>
      <!-- Concentric Semicircles matching Slide 42 -->
      <circle cx="165" cy="${cy}" r="154" fill="#9333ea" opacity="0.88" filter="url(#softShadow)" />
      <circle cx="165" cy="${cy}" r="108" fill="#1d4ed8" opacity="0.92" />
      <circle cx="165" cy="${cy}" r="62" fill="#16a34a" stroke="#ffffff" stroke-width="2.5" />

      <!-- Horizontal System Bands (zero overlap two-column layout inside each band) -->
      <rect x="165" y="${yMacro}" width="640" height="${macroH}" rx="10" fill="#ffffff" fill-opacity="0.95" stroke="#9333ea" stroke-width="2.5" />
      <rect x="165" y="${yMezzo}" width="640" height="${mezzoH}" rx="10" fill="#ffffff" fill-opacity="0.95" stroke="#1d4ed8" stroke-width="2.5" />
      <rect x="165" y="${yMicro}" width="640" height="${microH}" rx="10" fill="#ffffff" fill-opacity="0.95" stroke="#16a34a" stroke-width="2.5" />

      <!-- Subtle vertical column dividers inside bands -->
      <line x1="364" y1="${yMacro + 10}" x2="364" y2="${yMacro + macroH - 10}" stroke="#e9d5ff" stroke-width="1.5" />
      <line x1="364" y1="${yMezzo + 10}" x2="364" y2="${yMezzo + mezzoH - 10}" stroke="#bfdbfe" stroke-width="1.5" />
      <line x1="364" y1="${yMicro + 10}" x2="364" y2="${yMicro + microH - 10}" stroke="#bbf7d0" stroke-width="1.5" />

      <!-- Ring Labels on Left -->
      <text x="58" y="${cy - 82}" font-size="13" font-weight="800" fill="#ffffff" text-anchor="middle">MACRO</text>
      <text x="90" y="${cy - 34}" font-size="13" font-weight="800" fill="#ffffff" text-anchor="middle">MEZZO</text>
      <text x="128" y="${cy + 5}" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">MICRO</text>

      <!-- Band Titles & Wrapped Right Lists -->
      <text x="180" y="${yMacro + 34}" font-size="15" font-weight="800" fill="#7e22ce">Macro Level 宏觀系統</text>
      <text x="180" y="${yMacro + 54}" font-size="11" fill="#64748b">(較遠但影響資源／政策制度)</text>
      ${renderWrappedSvg(macroLines, 376, yMacro, macroH, "#3b0764", 11.5)}

      <text x="180" y="${yMezzo + 36}" font-size="15" font-weight="800" fill="#1d4ed8">Mezzo Level 中觀系統</text>
      <text x="180" y="${yMezzo + 56}" font-size="11" fill="#64748b">(身邊直接互動群體／機構)</text>
      ${renderWrappedSvg(mezzoLines, 376, yMezzo, mezzoH, "#1e3a8a", 11.5)}

      <text x="180" y="${yMicro + 34}" font-size="15" font-weight="800" fill="#15803d">Micro Level 微觀系統</text>
      <text x="180" y="${yMicro + 54}" font-size="11" fill="#475569">Focal: ${escapeHtml(microTitleClipped)}</text>
      ${renderWrappedSvg(microLines, 376, yMicro, microH, "#14532d", 11.2)}
    </svg>`;
  }

  // =========================================================================
  // 6. VIEW RENDERING: DASHBOARD (5-DAY SPRINT + MISTAKE NOTEBOOK)
  // =========================================================================
  function renderDashboard() {
    const sprintPlan = [
      {
        day: 1,
        title: "Day 1：基礎定義、註冊守則與個案七大原則",
        units: ["C1", "C2", "C3"],
        goalZh: "掌握 SWRB (2021) 三大定義拆解、SWRB 主要目標／裁決用途／7 大基本價值＋實務例子，以及 Biestek 7 大原則與限制（4 vs 5 切忌撈亂）。"
      },
      {
        day: 2,
        title: "Day 2：生態系統理論與 Ecomap 評估實戰",
        units: ["C4", "C5"],
        goalZh: "分清「環境組 2 項 vs 人本組 5 項」7 大概念、Biopsychosocial 5 維度，並親手用 Five-Point Schema 與同心圓 Ecomap 拆解案例。"
      },
      {
        day: 3,
        title: "Day 3：優勢、充權與 6 欄介入框架表",
        units: ["C6"],
        goalZh: "熟背 Strengths Perspective 語言轉向、Empowerment 三維度及 3 大策略，並以 Marsha 及 2 個實務個案操熟 6 欄具體介入表（杜絕空泛答案）。"
      },
      {
        day: 4,
        title: "Day 4：倫理決策模式、EPS 7 級與助人過程",
        units: ["C7", "C8"],
        goalZh: "絕對背準 EPS 7 級次序並通關 Jolie 5 關倫理實戰；掌握助人過程 4 階段、3 類求助者、5 資料／3 來源、3 類問題定義及 5 大角色。"
      },
      {
        day: 5,
        title: "Day 5：全閉卷總複習（Exam Mode）＋單詞審題通關",
        units: ["VOCAB", "VERBS"],
        goalZh: "開啟「純英文無提示 Exam Mode」衝刺全單元 Stage 3 默寫，並掃清 80 個核心單詞（中寫英）與 13 個考題動詞審題 MC！"
      }
    ];

    const dayCardsHtml = sprintPlan
      .map((d) => {
        let pct = 0;
        let linksHtml = "";
        if (d.day <= 4) {
          const ps = d.units.map((uid) => {
            const u = ALL_UNITS.find((x) => x.id === uid);
            return { u, p: getUnitProgress(u) };
          });
          pct = Math.round(ps.reduce((sum, x) => sum + x.p.pct, 0) / ps.length);
          linksHtml = ps
            .map(
              ({ u, p }) =>
                `<button class="secondary-btn" data-jump-unit="${u.id}" type="button">${u.icon} ${u.id} ${escapeHtml(u.titleZh)} (${p.pct}%)</button>`
            )
            .join("");
        } else {
          const vocabChainTotal = new Set([
            ...Object.keys(state.vocabSpellDone || {}),
            ...Object.keys((state.vocabLoop && state.vocabLoop.chain && state.vocabLoop.chain.mastered) || {})
          ]).size;
          const vocabPct = Math.round(
            (vocabChainTotal / Math.max(1, (window.VOCAB_BANK || []).length)) * 100
          );
          const verbPct = Math.round(
            (Object.keys(state.verbMcDone).length / Math.max(1, (window.VERB_MC_QUESTIONS || []).length)) * 100
          );
          pct = Math.round((vocabPct + verbPct) / 2);
          linksHtml = `
            <button class="secondary-btn" data-nav="vocab" type="button">🔤 單詞默寫訓練 (${vocabPct}%)</button>
            <button class="secondary-btn" data-nav="verbs" type="button">🎯 考題動詞審題 MC (${verbPct}%)</button>
            <button class="primary-btn" id="btn-start-exam-day5" type="button">🔥 開啟閉卷 Exam Mode 衝刺</button>
          `;
        }
        return `<div class="day-card ${d.day === 1 ? "today-focus" : ""}">
          <div class="day-header">
            <span class="day-title">${escapeHtml(d.title)}</span>
            <span class="badge-tag">${pct}% 完成</span>
          </div>
          <p class="zh-text" style="margin:0;">${escapeHtml(d.goalZh)}</p>
          <div class="unit-progress-track"><div class="unit-progress-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">${linksHtml}</div>
        </div>`;
      })
      .join("");

    const unresolvedMistakes = state.mistakes.filter((m) => !m.resolved);
    const resolvedCount = state.mistakes.length - unresolvedMistakes.length;

    const totalVocab = (window.VOCAB_BANK || []).length;
    const vocabMcCount = Object.keys(state.vocabMcDone || {}).length;
    const chainMasteredCount = new Set([
      ...Object.keys(state.vocabSpellDone || {}),
      ...Object.keys((state.vocabLoop && state.vocabLoop.chain && state.vocabLoop.chain.mastered) || {})
    ]).size;
    const clozeMasteredCount = Object.keys((state.vocabLoop && state.vocabLoop.cloze && state.vocabLoop.cloze.mastered) || {}).length;
    const cpCount = Object.keys(state.completedCheckpoints || {}).length;
    const s1Count = Object.keys(state.stage1Done || {}).length;
    const s2Count = Object.keys(state.stage2Done || {}).length;
    const s3SentCount = Object.keys(state.stage3SentencesDone || {}).length;
    const s4PureCount = Object.values(state.masteredRecall || {}).filter((v) => v === "pure").length;
    const verbDoneCount = Object.keys(state.verbMcDone || {}).length;

    const mistakesHtml = unresolvedMistakes.length
      ? unresolvedMistakes
          .map(
            (m) => `<div class="teaching-box" style="border-left:4px solid #dc2626;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div>
                  <span class="badge-tag">${escapeHtml(m.unit)} · ${escapeHtml(m.source)}</span>
                  <strong style="margin-left:6px;">${escapeHtml(m.title)}</strong>
                </div>
                <div style="display:flex;gap:6px;">
                  ${m.unit && m.unit.startsWith("C") ? `<button class="secondary-btn" data-jump-unit="${escapeHtml(m.unit)}" type="button">🔁 返回該單元重溫</button>` : ""}
                  <button class="primary-btn" data-resolve-mistake="${escapeHtml(m.id)}" type="button">✅ 已掌握移除</button>
                </div>
              </div>
              <p class="zh-text" style="margin:6px 0 0;">${escapeHtml(m.detail)}</p>
            </div>`
          )
          .join("")
      : `<div class="status-banner status-correct">🟢 目前錯題本清零！所有答錯或次序出錯的題目都會自動收錄於此方便重溫。</div>`;

    return `
      <section class="panel-card glass-surface">
        <div class="section-heading">
          <h2>🏠 5 日衝刺總覽（Introduction to Social Work · DSS10149）</h2>
          <button class="copy-btn" id="btn-reset-demo-confirm" type="button" style="background:#475569;">🔄 重設學習進度</button>
        </div>
        <p class="zh-text">嚴格根據 <code>revision.pdf</code>（Lecture 14 共 81 頁）與 <code>vocabulary.pdf</code>（共 7 頁）打造。點擊右下角「🐉 查閱原版 Revision PDF」隨時側邊對照原版投影片，絕不打斷你正在輸入的答案！</p>

        <!-- Permanent Non-Wiping Storage & Code Backup / JSON Export-Import -->
        <div class="backup-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="badge-tag">🛡️ 防洗零永久存檔鎖定中：<code>${STORAGE_KEY}</code></span>
              ${migratedFromLegacyKey ? `<span class="badge-tag" style="background:rgba(22,163,74,0.18);border-color:#16a34a;margin-left:6px;">✅ 已自動無痛遷移舊存檔：<code>${escapeHtml(migratedFromLegacyKey)}</code></span>` : ""}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button class="primary-btn" id="btn-copy-progress-code" type="button">📋 複製進度碼</button>
              <button class="secondary-btn" id="btn-toggle-restore-box" type="button">📥 貼上進度碼還原</button>
              <button class="secondary-btn" id="btn-export-progress-json" type="button">💾 匯出 JSON 備份</button>
              <label class="secondary-btn" style="cursor:pointer;">
                📂 匯入 JSON 備份
                <input type="file" id="input-import-progress-json" accept=".json,application/json" hidden />
              </label>
            </div>
          </div>

          ${
            runtime.backupRestoreOpen
              ? `<div style="margin-top:10px;padding:10px;border-radius:8px;background:var(--input-bg);border:1.5px solid var(--kame-blue-bright);">
                  <label for="restore-progress-input" style="font-weight:800;font-size:0.88rem;display:block;margin-bottom:6px;">
                    📥 貼上 <code>ISW1:...</code> 進度碼或備份 JSON 內容（安全合併，不會誤刪新結構欄位）：
                  </label>
                  <textarea id="restore-progress-input" class="form-textarea" rows="3" placeholder="在此貼上剛才複製的 ISW1:... 進度碼或完整 JSON 內容...">${escapeHtml(runtime.backupRestoreText || "")}</textarea>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                    <button class="primary-btn" id="btn-apply-progress-restore" type="button">✅ 確認還原並覆寫載入</button>
                    <button class="redo-btn" id="btn-clear-restore-box" type="button">🔄 清空貼上欄</button>
                  </div>
                </div>`
              : ""
          }

          ${
            runtime.backupStatusMsg
              ? `<div class="inline-feedback-box ${runtime.backupStatusMsg.ok ? "is-correct" : "is-wrong"}">${escapeHtml(runtime.backupStatusMsg.msg)}</div>`
              : ""
          }

          <div class="backup-stats-grid">
            <div class="backup-stat-pill">📖 Checkpoints：<strong id="stat-cp-count">${cpCount}</strong> 關</div>
            <div class="backup-stat-pill">🥇🥈 Stage 1/2：<strong>${s1Count}</strong> / <strong>${s2Count}</strong></div>
            <div class="backup-stat-pill">✍️ Stage 3 逐句：<strong>${s3SentCount}</strong> 句</div>
            <div class="backup-stat-pill">🏆 Stage 4 純英：<strong>${s4PureCount}</strong> 題</div>
            <div class="backup-stat-pill">🔤 單詞 MC / 2階 / 純例句：<strong>${vocabMcCount}</strong> / <strong>${chainMasteredCount}</strong> / <strong>${clozeMasteredCount}</strong> <small>(/${totalVocab})</small></div>
            <div class="backup-stat-pill">🎯 審題 MC：<strong>${verbDoneCount}</strong> · ❌ 未解決錯題：<strong>${unresolvedMistakes.length}</strong></div>
          </div>
        </div>

        <div class="grid-2" style="margin-top:14px;">${dayCardsHtml}</div>
      </section>

      <section class="panel-card glass-surface">
        <div class="section-heading">
          <h2>📕 我的錯題本（自動收錄未過關概念／次序錯誤／單詞）</h2>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="badge-tag">待複習：${unresolvedMistakes.length} · 已解決：${resolvedCount}</span>
            ${resolvedCount > 0 ? `<button id="btn-clear-resolved" class="secondary-btn" type="button">🧹 清除已解決</button>` : ""}
          </div>
        </div>
        ${mistakesHtml}
      </section>
    `;
  }

  // =========================================================================
  // 7. VIEW RENDERING: UNIT LEARNING ROOM (GUIDED + RECALL)
  // =========================================================================
  function renderUnitView() {
    const unit = ALL_UNITS.find((u) => u.id === state.currentUnit) || ALL_UNITS[0];
    const progress = getUnitProgress(unit);

    const modeTabs = `
      <div class="mode-tabs">
        <button class="mode-tab-btn ${state.unitMode === "guided" ? "active" : ""}" data-unit-mode="guided" type="button">
          📖 板塊一：由淺入深中英對照學習 ＋ 互動問答推進
        </button>
        <button class="mode-tab-btn ${state.unitMode === "recall" ? "active" : ""}" data-unit-mode="recall" type="button">
          🧠 板塊二：分階精準背誦模式（Stage 1 → 2 → 3 → 4）
        </button>
      </div>
    `;

    const bodyHtml = state.unitMode === "guided" ? renderUnitGuided(unit) : renderUnitRecall(unit);

    return `
      <section class="panel-card glass-surface">
        <div class="section-heading">
          <div>
            <span class="badge-tag">Day ${unit.day} · 原版 PDF 第 ${unit.pdfPage} 頁起</span>
            <h2 style="margin-top:6px;">${unit.icon} ${unit.id}: ${escapeHtml(unit.titleEn)} <span class="zh-text" style="font-size:0.95rem;font-weight:700;">（${escapeHtml(unit.titleZh)}）</span></h2>
            <p class="zh-text" style="margin:2px 0 0;">${escapeHtml(unit.subtitleEn)} — ${escapeHtml(unit.subtitleZh)}</p>
          </div>
          <button class="primary-btn" id="btn-open-unit-pdf" data-open-pdf-page="${unit.pdfPage}" type="button">
            📄 打開 PDF 第 ${unit.pdfPage} 頁對照
          </button>
        </div>

        <div class="unit-progress-wrap">
          <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.88rem;">
            <span>單元學習＋背誦進度（${progress.done} / ${progress.total} 項完成）</span>
            <span>${progress.pct}%</span>
          </div>
          <div class="unit-progress-track">
            <div class="unit-progress-fill" style="width:${progress.pct}%"></div>
          </div>
        </div>

        ${modeTabs}
        ${bodyHtml}
      </section>
    `;
  }

  function renderUnitGuided(unit) {
    return unit.sections
      .map((sec) => {
        const blocksHtml = sec.blocks.map((b) => renderGuidedBlock(unit, b)).join("");
        const cpsHtml = (sec.checkpoints || []).map((cp) => renderCheckpoint(unit, cp)).join("");
        return `
          <article class="panel-card" style="background:var(--surface-sub);border:1.5px solid var(--surface-border);border-radius:var(--radius-md);padding:16px;margin-bottom:16px;">
            <div class="section-heading" style="margin-bottom:10px;">
              <h3 style="margin:0;font-size:1.12rem;">${escapeHtml(sec.titleEn)} <span class="zh-text">｜ ${escapeHtml(sec.titleZh)}</span></h3>
              <span class="badge-tag">${escapeHtml(sec.slideRef)}</span>
            </div>
            ${blocksHtml}
            ${cpsHtml}
          </article>
        `;
      })
      .join("");
  }

  function renderGuidedBlock(unit, b) {
    if (b.type === "definition") {
      return `<div class="teaching-box">
        <h4><span class="must-badge">${escapeHtml(b.badge || "⭐ 必背")}</span> ${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div class="en-quote">${b.htmlEn}</div>
        <div class="zh-text">${b.zh}</div>
        <div class="practice-box">
          <div class="practice-setting">💡 Exam Focus</div>
          <div>${escapeHtml(b.noteEn)}</div>
          <div class="zh-text">${escapeHtml(b.noteZh)}</div>
        </div>
      </div>`;
    }

    if (b.type === "breakdown") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        ${b.items
          .map(
            (item) => `<div style="padding:10px 12px;margin-bottom:10px;border-radius:10px;background:var(--input-bg);border:1px solid var(--surface-border);">
              <div style="font-weight:800;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                ${item.isMust ? `<span class="must-badge">⭐ 必背</span>` : ""}
                <span>${item.termEn}</span>
                <span class="zh-text" style="margin:0;">— ${escapeHtml(item.termZh)}</span>
              </div>
              <ul style="margin:8px 0 6px;padding-left:20px;">
                ${item.points
                  .map(
                    (pt) => `<li style="margin-bottom:6px;">
                      <div>${pt.en}</div>
                      <div class="zh-text" style="margin:2px 0 0;">${pt.zh}</div>
                    </li>`
                  )
                  .join("")}
              </ul>
              ${
                item.practiceExample
                  ? `<div class="practice-box">
                      <div class="practice-setting">🏥 真實社工實務例子｜${escapeHtml(item.practiceExample.setting)}</div>
                      <div>${escapeHtml(item.practiceExample.en)}</div>
                      <div class="zh-text">${escapeHtml(item.practiceExample.zh)}</div>
                    </div>`
                  : ""
              }
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (b.type === "swrb-items") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        ${b.items
          .map(
            (item) => `<div style="padding:12px;margin-bottom:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid var(--chip-border);">
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-weight:800;">
                <span class="must-badge">${escapeHtml(item.badge)}</span>
                <span>${item.titleEn}</span>
                <span class="zh-text" style="margin:0;">（${escapeHtml(item.titleZh)}）</span>
              </div>
              ${
                item.fullQuoteEn
                  ? `<div style="margin-top:6px;font-size:0.9rem;font-style:italic;">"${escapeHtml(item.fullQuoteEn)}"</div>
                     <div class="zh-text" style="font-size:0.86rem;">「${escapeHtml(item.fullQuoteZh)}」</div>`
                  : ""
              }
              <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(37,99,235,0.08);">
                <strong>📘 簡明解釋 Simple Explanation：</strong>${escapeHtml(item.simpleExpEn)}
                <div class="zh-text" style="margin:2px 0 0;">${escapeHtml(item.simpleExpZh)}</div>
              </div>
              <div class="practice-box">
                <div class="practice-setting">🏥 具體社工實務例子｜${escapeHtml(item.practiceExample.setting)}</div>
                <div>${escapeHtml(item.practiceExample.en)}</div>
                <div class="zh-text">${escapeHtml(item.practiceExample.zh)}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (b.type === "biestek-items") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        ${b.items
          .map(
            (item) => `<div style="padding:12px;margin-bottom:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid var(--chip-border);">
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-weight:800;font-size:1.02rem;">
                <span class="must-badge">原則 ${item.num} ⭐ 必背</span>
                <span>${item.nameEn}</span>
                <span class="zh-text" style="margin:0;">（${escapeHtml(item.nameZh)}）</span>
              </div>
              <div style="margin-top:6px;"><strong>Concept：</strong>${item.conceptEn}</div>
              <div class="zh-text">${item.conceptZh}</div>
              <div style="margin-top:6px;"><strong>Explanation：</strong>${escapeHtml(item.simpleExpEn)} <span class="zh-text">（${escapeHtml(item.simpleExpZh)}）</span></div>
              <div class="limitation-box">
                <strong>⚠️ 關鍵限制 / Key Limitation：</strong>${item.limitationsEn}
                <div class="zh-text" style="margin:2px 0 0;">${escapeHtml(item.limitationsZh)}</div>
              </div>
              <div class="practice-box">
                <div class="practice-setting">🏥 社工實務例子｜${escapeHtml(item.practiceExample.setting)}</div>
                <div>${escapeHtml(item.practiceExample.en)}</div>
                <div class="zh-text">${escapeHtml(item.practiceExample.zh)}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (b.type === "comparison") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        ${b.pairs
          .map(
            (p) => `<div style="margin-bottom:12px;padding:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid var(--goku-orange);">
              <div style="font-weight:800;margin-bottom:8px;color:var(--goku-orange-deep);">⚡ ${escapeHtml(p.pairTitle)}</div>
              <div class="grid-2">
                <div style="padding:10px;border-radius:8px;background:rgba(37,99,235,0.08);">
                  <strong>${escapeHtml(p.leftTitle)}</strong>
                  <ul style="margin:6px 0;padding-left:18px;">${p.leftPointsEn.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
                  <div class="zh-text">${escapeHtml(p.leftPointsZh)}</div>
                </div>
                <div style="padding:10px;border-radius:8px;background:rgba(249,115,22,0.08);">
                  <strong>${escapeHtml(p.rightTitle)}</strong>
                  <ul style="margin:6px 0;padding-left:18px;">${p.rightPointsEn.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
                  <div class="zh-text">${escapeHtml(p.rightPointsZh)}</div>
                </div>
              </div>
              <div class="zh-text" style="margin-top:8px;font-weight:700;">💡 ${escapeHtml(p.distinctionTip)}</div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (b.type === "systems-views-diagram") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div class="grid-2">
          <div style="padding:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid #0284c7;">
            <strong>🏛️ Structural View（靜態結構視角）</strong>
            ${b.structural
              .map(
                (s) => `<div style="margin-top:8px;">
                  <strong>${escapeHtml(s.termEn)}</strong> <span class="zh-text">(${escapeHtml(s.termZh)})</span>: ${escapeHtml(s.descEn)}
                  <div class="zh-text">${escapeHtml(s.descZh)}</div>
                </div>`
              )
              .join("")}
          </div>
          <div style="padding:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid #16a34a;">
            <strong>🔄 Interactional View（動態互動視角）</strong>
            ${b.interactional
              .map(
                (s) => `<div style="margin-top:8px;">
                  <strong>${escapeHtml(s.termEn)}</strong> <span class="zh-text">(${escapeHtml(s.termZh)})</span>: ${escapeHtml(s.descEn)}
                  <div class="zh-text">${escapeHtml(s.descZh)}</div>
                </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="ecomap-svg-wrap" style="margin-top:12px;">
          <svg viewBox="0 0 700 230" style="width:100%;max-width:680px;height:auto;" role="img" aria-label="Slide 30 Structural vs Interactional diagram">
            <text x="150" y="20" font-size="14" font-weight="800" fill="#0f4c81" text-anchor="middle">Structural View (Slide 30)</text>
            <polygon points="35,34 265,34 235,70 65,70" fill="#0f5c7a" stroke="#fff" stroke-width="1.5"/>
            <text x="150" y="57" font-size="12" fill="#fff" font-weight="700" text-anchor="middle">Environment</text>
            <polygon points="65,70 235,70 210,106 90,106" fill="#0f5c7a" stroke="#fff" stroke-width="1.5"/>
            <text x="150" y="93" font-size="12" fill="#fff" font-weight="700" text-anchor="middle">System</text>
            <polygon points="90,106 210,106 185,142 115,142" fill="#0f5c7a" stroke="#fff" stroke-width="1.5"/>
            <text x="150" y="129" font-size="12" fill="#fff" font-weight="700" text-anchor="middle">Subsystem</text>
            <polygon points="115,142 185,142 168,178 132,178" fill="#0f5c7a" stroke="#fff" stroke-width="1.5"/>
            <text x="150" y="164" font-size="10.5" fill="#fff" font-weight="700" text-anchor="middle">Boundaries</text>
            <polygon points="132,178 168,178 150,214" fill="#0f5c7a" stroke="#fff" stroke-width="1.5"/>
            <text x="150" y="226" font-size="10.5" fill="#0f4c81" font-weight="700" text-anchor="middle">Hierarchy (power)</text>

            <text x="480" y="20" font-size="14" font-weight="800" fill="#15803d" text-anchor="middle">Interactional View (Slide 30)</text>
            <circle cx="430" cy="125" r="88" fill="#4d9e2a" stroke="#fff" stroke-width="1.5"/>
            <circle cx="430" cy="125" r="70" fill="#2d9e6b" stroke="#fff" stroke-width="1.5"/>
            <circle cx="430" cy="125" r="52" fill="#2563a8" stroke="#fff" stroke-width="1.5"/>
            <circle cx="430" cy="125" r="34" fill="#5b21b6" stroke="#fff" stroke-width="1.5"/>
            <circle cx="430" cy="125" r="16" fill="#9d174d" stroke="#fff" stroke-width="1.5"/>
            <text x="540" y="58" font-size="11.5" font-weight="700" fill="#1e293b">• A person (核心)</text>
            <text x="540" y="88" font-size="11.5" font-weight="700" fill="#1e293b">• Family, peer group</text>
            <text x="540" y="118" font-size="11.5" font-weight="700" fill="#1e293b">• School, living env.</text>
            <text x="540" y="148" font-size="11.5" font-weight="700" fill="#1e293b">• Society</text>
            <text x="540" y="178" font-size="11.5" font-weight="700" fill="#1e293b">• International societies</text>
          </svg>
        </div>
      </div>`;
    }

    if (b.type === "ecosystems-grouped") {
      const renderConceptCards = (arr, color) =>
        arr
          .map(
            (c) => `<div style="padding:12px;margin-bottom:10px;border-radius:10px;background:var(--input-bg);border-left:4px solid ${color};">
              <div style="font-weight:800;font-size:1rem;">${c.nameEn} <span class="zh-text">— ${escapeHtml(c.nameZh)}</span></div>
              <div style="margin-top:5px;"><strong>Vocab 必背核心：</strong>${c.vocabSummaryEn}</div>
              <div class="zh-text">${escapeHtml(c.vocabSummaryZh)}</div>
              <div style="margin-top:4px;font-size:0.9rem;">${c.slideDetailsEn}</div>
              <div class="zh-text" style="font-size:0.88rem;">${escapeHtml(c.slideDetailsZh)}</div>
              <div class="zh-text" style="margin-top:6px;padding:6px 10px;border-radius:6px;background:rgba(250,204,21,0.18);font-weight:700;">💡 ${escapeHtml(c.analogyZh)}</div>
              <div class="practice-box">
                <div class="practice-setting">🏥 社工實務例子｜${escapeHtml(c.practiceExample.setting)}</div>
                <div>${escapeHtml(c.practiceExample.en)}</div>
                <div class="zh-text">${escapeHtml(c.practiceExample.zh)}</div>
              </div>
            </div>`
          )
          .join("");

      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div style="padding:10px;border-radius:8px;background:var(--input-bg);margin-bottom:12px;">
          <div>${escapeHtml(b.overviewEn)}</div>
          <div class="zh-text">${escapeHtml(b.overviewZh)}</div>
        </div>
        <div class="grid-2">
          <div>
            <div class="badge-tag" style="margin-bottom:8px;background:rgba(22,163,74,0.16);color:#15803d;border-color:#16a34a;">🌿 Group A: Related to environment（環境相關 · 2 項）</div>
            ${renderConceptCards(b.environmentGroup, "#16a34a")}
          </div>
          <div>
            <div class="badge-tag" style="margin-bottom:8px;background:rgba(37,99,235,0.16);color:#1d4ed8;border-color:#2563eb;">👥 Group B: Related to people（人本相關 · 5 項）</div>
            ${renderConceptCards(b.peopleGroup, "#2563eb")}
          </div>
        </div>
      </div>`;
    }

    if (b.type === "ecomap-walkthrough") {
      return renderEcomapWalkthrough(unit);
    }

    if (b.type === "ecomap-lab") {
      return renderEcomapLab(unit);
    }

    if (b.type === "color-formula") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div class="grid-2" style="margin-bottom:10px;">
          <div style="padding:10px;border-radius:8px;background:var(--input-bg);">
            <strong>3 Intervention Strategies (Vocab §5)：</strong>
            <ul style="margin:6px 0;padding-left:18px;">
              ${b.strategies.map((s) => `<li><strong>${escapeHtml(s.en)}</strong> <span class="zh-text">（${escapeHtml(s.zh)}）</span></li>`).join("")}
            </ul>
          </div>
          <div style="padding:10px;border-radius:8px;background:var(--input-bg);">
            <strong>Levels &amp; Methods：</strong>
            <ul style="margin:6px 0;padding-left:18px;">
              ${b.levelsMethods.map((m) => `<li>${m.en} <div class="zh-text">${escapeHtml(m.zh)}</div></li>`).join("")}
            </ul>
          </div>
        </div>
        <div style="padding:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid var(--goku-orange);line-height:1.9;">
          <strong>🎨 Slide 55 彩色組合公式示範：</strong><br>
          <span style="background:#4ade80;color:#052e16;padding:2px 7px;border-radius:5px;font-weight:800;">strength-based as intervention strategy</span> on
          <span style="background:#38bdf8;color:#082f49;padding:2px 7px;border-radius:5px;font-weight:800;">mezzo level</span> by providing
          <span style="background:#f87171;color:#fff;padding:2px 7px;border-radius:5px;font-weight:800;">a developmental group</span> with
          <span style="background:#e879f9;color:#3b0764;padding:2px 7px;border-radius:5px;font-weight:800;">an aim of increasing self-esteem</span> of Marsha (tutorial case).
          <div class="zh-text" style="margin-top:6px;">考場寫介入計劃句子，只要用「策略 ＋ 層面 ＋ 方法 ＋ 目標 ＋ 對象」呢條彩色公式就實中得分點！</div>
        </div>
      </div>`;
    }

    if (b.type === "intervention-lab") {
      return renderInterventionLab(unit);
    }

    if (b.type === "eps-ladder") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        ${b.tiers
          .map(
            (t) => `<div class="eps-tier">
              <span class="eps-rank">${t.rank}</span>
              <div>
                <div style="font-weight:800;font-size:1.02rem;">${t.en} <span class="zh-text">— ${escapeHtml(t.zh)}</span></div>
                <div style="font-size:0.9rem;">${escapeHtml(t.descEn)} <span class="zh-text">（${escapeHtml(t.descZh)}）</span></div>
              </div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (b.type === "jolie-table") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div class="table-scroll">
          <table class="sw-table">
            <thead>
              <tr>
                <th class="jolie-th">1a. Dilemmas</th>
                <th class="jolie-th">1b. Potential issues of different parties</th>
                <th class="jolie-th">2. Laws and Code of Ethics</th>
                <th class="jolie-th">3. EPS</th>
                <th class="jolie-th">4. Possible actions and consequences</th>
                <th class="jolie-th">5. Decision (course of actions)</th>
              </tr>
            </thead>
            <tbody>
              ${unit.jolieTable
                .map(
                  (r) => `<tr>
                    <td><strong>${escapeHtml(r.dilemma)}</strong><div class="zh-text">${escapeHtml(r.dilemmaZh)}</div></td>
                    <td>${nl2br(r.issues)}<div class="zh-text">${escapeHtml(r.issuesZh)}</div></td>
                    <td>${nl2br(r.lawsCode)}<div class="zh-text">${escapeHtml(r.lawsCodeZh)}</div></td>
                    <td><mark class="must-hl">${escapeHtml(r.eps)}</mark><div class="zh-text">${escapeHtml(r.epsZh)}</div></td>
                    <td>${nl2br(r.actions)}<div class="zh-text">${escapeHtml(r.actionsZh)}</div></td>
                    <td>${nl2br(r.decision)}<div class="zh-text">${escapeHtml(r.decisionZh)}</div></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`;
    }

    if (b.type === "ethical-gauntlet") {
      return renderEthicalGauntlet(unit);
    }

    if (b.type === "helping-flowchart") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div class="phase-grid">
          ${b.phases
            .map(
              (ph) => `<div class="phase-col phase-${ph.color}">
                <div class="phase-head">${escapeHtml(ph.nameEn)}<div class="zh-text" style="color:#fff;font-size:0.8rem;margin:0;">${escapeHtml(ph.nameZh)}</div></div>
                <div class="phase-body">
                  ${ph.steps
                    .map(
                      (st) => `<div class="phase-step-box">
                        <div style="font-weight:700;">${st.en}</div>
                        <div class="zh-text" style="margin:2px 0 0;font-size:0.82rem;">${escapeHtml(st.zh)}</div>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>`
            )
            .join("")}
        </div>
      </div>`;
    }

    if (b.type === "roles-table") {
      return `<div class="teaching-box">
        <h4>${escapeHtml(b.titleEn)} <span class="zh-text">（${escapeHtml(b.titleZh)}）</span></h4>
        <div class="limitation-box" style="border-color:var(--kame-blue);background:rgba(37,99,235,0.08);margin-bottom:12px;">
          <strong>⚠️ Important (Slide 79)：</strong>${escapeHtml(b.remarkEn)}
          <div class="zh-text">${escapeHtml(b.remarkZh)}</div>
        </div>
        ${b.roles
          .map(
            (r) => `<div style="padding:12px;margin-bottom:10px;border-radius:10px;background:var(--input-bg);border:1.5px solid var(--chip-border);">
              <div style="font-weight:800;font-size:1.04rem;">${r.num}. ${r.nameEn} <span class="zh-text">（${escapeHtml(r.nameZh)}）</span></div>
              <ul style="margin:6px 0;padding-left:20px;">
                ${r.tasksEn.map((t, idx) => `<li>${escapeHtml(t)} <div class="zh-text" style="margin:0;">${escapeHtml(r.tasksZh[idx] || "")}</div></li>`).join("")}
              </ul>
              <div class="practice-box">
                <div class="practice-setting">🏥 社工實務例子｜${escapeHtml(r.practiceExample.setting)}</div>
                <div>${escapeHtml(r.practiceExample.en)}</div>
                <div class="zh-text">${escapeHtml(r.practiceExample.zh)}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    return "";
  }

  // ---- C5 Walkthrough Sub-renderer ----
  function renderEcomapWalkthrough(unit) {
    const cases = unit.walkthroughCases || [];
    const cIdx = Math.min(state.ecomapCaseIdx, cases.length - 1);
    const activeCase = cases[cIdx];
    const sIdx = Math.min(state.ecomapStepIdx, activeCase.steps.length - 1);
    const activeStep = activeCase.steps[sIdx];

    return `<div class="teaching-box">
      <h4>🗺️ 5 步引導教學（3 個社工案例示範＋同心圓 SVG Ecomap）</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        ${cases
          .map(
            (c, idx) => `<button class="chip-btn ${idx === cIdx ? "active" : ""}" data-eco-case="${idx}" type="button">${escapeHtml(c.tabLabel)}</button>`
          )
          .join("")}
      </div>
      <div style="padding:10px;border-radius:8px;background:var(--input-bg);margin-bottom:12px;">
        <span class="badge-tag">${escapeHtml(activeCase.sourceTag)}</span>
        <span class="zh-text" style="margin-left:8px;">${escapeHtml(activeCase.summaryZh)}</span>
      </div>

      <div class="ecomap-svg-wrap" style="margin-bottom:12px;">
        ${buildEcomapSvgHtml(activeCase.ecomap)}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
        ${activeCase.steps
          .map(
            (st, idx) => `<button class="chip-btn ${idx === sIdx ? "active" : ""}" data-eco-step="${idx}" type="button">Step ${idx + 1}</button>`
          )
          .join("")}
      </div>
      <div style="padding:13px;border-radius:10px;background:var(--input-bg);border:1.5px solid var(--goku-orange);">
        <div style="font-weight:800;font-size:1rem;color:var(--goku-orange-deep);margin-bottom:6px;">${escapeHtml(activeStep.step)}</div>
        <div>${nl2br(activeStep.en)}</div>
        <div class="zh-text" style="margin-top:8px;">${nl2br(activeStep.zh)}</div>
      </div>
    </div>`;
  }

  // ---- C5 Live Practice Lab Sub-renderer (5 Bilingual Cases + Random + Inline Feedback) ----
  const ECO_SCHEMA_FIELDS = [
    {
      key: "q1",
      noteKey: "focal",
      type: "input",
      titleEn: "1st. Identify the focal system",
      hintZh: "誰是焦點系統？必須指明層面（Micro level）與案主身分",
      placeholder: "e.g., Individual — S2 student Ah Ho (Micro level)..."
    },
    {
      key: "q2",
      noteKey: "inside",
      type: "textarea",
      rows: 2,
      titleEn: "2nd. What’s happening inside the system?",
      hintZh: "必含 Biological / Psychological（Cognitive + Emotion）/ Social / Cultural（如適用加 Spiritual）",
      placeholder: "Biological: ... Psychological (Cognition & Emotion): ... Social: ... Cultural: ..."
    },
    {
      key: "q3",
      noteKey: "outside",
      type: "textarea",
      rows: 3,
      titleEn: "3rd. What’s happening outside the system?",
      hintZh: "⚠️ 每項 Mezzo/Macro 必須同時寫 Current situation（現況）＋ Resources（可用資源），並指出 Closed systems",
      placeholder: "For each Mezzo & Macro system write Current situation + Resources, and highlight closed systems..."
    },
    {
      key: "q4",
      noteKey: "connect",
      type: "textarea",
      rows: 2,
      titleEn: "4th. How do the inside and outside connect?",
      hintZh: "運用 Generalist practice（通才實務）打通封閉系統與連結資源",
      placeholder: "Using generalist practice, how does the social worker bridge micro, mezzo, and macro systems?"
    },
    {
      key: "q5",
      noteKey: "kpi",
      type: "textarea",
      rows: 2,
      titleEn: "5th. How does the system move through time?",
      hintZh: "訂立具體 Key Performance Indicators (KPIs) 與跨系統檢討機制（Review）",
      placeholder: "List measurable KPIs and periodic review schedule..."
    }
  ];

  function splitEcoTokens(txt) {
    return String(txt || "")
      .split(/[\n,;，；]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function evaluateEcoSchemaField(lab, fieldKey, rawValue) {
    const val = String(rawValue || "").trim();
    const norm = canonicalizeText(normalizeText(val));
    const missingHints = [];

    if (!val) {
      missingHints.push("尚未填寫此題答案");
    } else if (fieldKey === "q1") {
      const hasMicro = norm.includes("micro") || norm.includes("individual") || val.includes("微觀") || val.includes("焦點");
      if (!hasMicro || val.length < 8) {
        missingHints.push("請指明案主身分及所屬層面（例如 Micro level / Individual）");
      }
    } else if (fieldKey === "q2") {
      const hasBio = norm.includes("bio") || val.includes("生理");
      const hasPsy = norm.includes("psycho") || norm.includes("cog") || norm.includes("emo") || val.includes("心理") || val.includes("認知") || val.includes("情緒");
      const hasSoc = norm.includes("social") || val.includes("社") || val.includes("朋");
      const hasCult = norm.includes("cultur") || val.includes("文化") || val.includes("習");
      if (!hasBio) missingHints.push("補回 Biological（生理）");
      if (!hasPsy) missingHints.push("補回 Psychological（必須拆開 Cognition 認知＋Emotion 情緒）");
      if (!hasSoc) missingHints.push("補回 Social（社交／家庭／能力）");
      if (!hasCult) missingHints.push("考慮補充 Cultural / Spiritual（文化／習俗／信仰因素）");
    } else if (fieldKey === "q3") {
      const hasSit = containsKeywordConcept(norm, "current situation") || val.includes("現況") || val.includes("情況");
      const hasRes = containsKeywordConcept(norm, "resources") || val.includes("資源");
      const hasClosed = containsKeywordConcept(norm, "closed systems") || containsKeywordConcept(norm, "closed") || val.includes("封閉");
      if (!hasSit) missingHints.push("每個外圍系統須寫明 Current situation（現況）");
      if (!hasRes) missingHints.push("須寫明可用 Resources（資源）");
      if (!hasClosed) missingHints.push("須指出系統之間欠缺互動回饋的 Closed systems（封閉系統）");
    } else if (fieldKey === "q4") {
      const hasGen = containsKeywordConcept(norm, "generalist practice") || norm.includes("generalist") || norm.includes("connect") || norm.includes("bridge") || val.includes("通才");
      if (!hasGen || val.length < 15) missingHints.push("請寫出如何以 Generalist practice 連結微觀與中宏觀系統");
    } else if (fieldKey === "q5") {
      const hasKpi = containsKeywordConcept(norm, "Key Performance Indicators") || norm.includes("review") || norm.includes("evaluate") || val.includes("指標") || val.includes("檢討");
      if (!hasKpi || val.length < 12) missingHints.push("請列出具體可量度 Key Performance Indicators (KPIs) 與 Review 機制");
    }

    const fieldMeta = ECO_SCHEMA_FIELDS.find((f) => f.key === fieldKey) || {};
    const refText = (lab.modelNotes && lab.modelNotes[fieldMeta.noteKey]) || "";
    return {
      ok: missingHints.length === 0,
      missingHints,
      refText
    };
  }

  function renderEcomapLab(unit) {
    const labs = unit.practiceLabs || [];
    if (!labs.length) return "";

    if (!runtime.ecoLabInitialized) {
      state.ecomapLabIdx = Math.floor(Math.random() * labs.length);
      runtime.ecoLabInitialized = true;
      saveState();
    }

    const lIdx = Math.max(0, Math.min(state.ecomapLabIdx, labs.length - 1));
    const lab = labs[lIdx];
    const draft = state.ecomapLabDrafts[lab.id] || {
      micro: lab.defaultMicro.join(", "),
      mezzo: lab.defaultMezzo.join(", "),
      macro: lab.defaultMacro.join(", "),
      q1: "",
      q2: "",
      q3: "",
      q4: "",
      q5: "",
      submitted: false
    };

    const previewData = {
      microTitle: lab.titleEn.split(":")[1] ? lab.titleEn.split(":")[1].trim().slice(0, 26) : "Client (Micro)",
      microItems: splitEcoTokens(draft.micro),
      mezzoItems: splitEcoTokens(draft.mezzo),
      macroItems: splitEcoTokens(draft.macro)
    };

    const showCaseZh = Boolean(state.ecoLabShowZh) && !state.examMode;
    const layerFb = runtime.ecoLayerFeedback && runtime.ecoLayerFeedback.labId === lab.id ? runtime.ecoLayerFeedback : null;

    return `<div class="teaching-box" id="ecomap-lab-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;">✏️ Ecomap 實戰練習室（5 大港產案例隨機抽考＋即時同心圓圖＋Five-Point Schema）</h4>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="primary-btn" id="btn-eco-random-next" type="button">🎲 隨機抽下一個案例（不連抽重複）</button>
          <button class="secondary-btn" id="btn-eco-toggle-zh" type="button">${state.ecoLabShowZh ? "🌐 隱藏中文翻譯" : "🌐 顯示中文翻譯"}</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        ${labs
          .map((l, idx) => `<button class="chip-btn ${idx === lIdx ? "active" : ""}" data-eco-lab="${idx}" type="button">${showCaseZh ? escapeHtml(l.titleZh) : escapeHtml(l.titleEn)}</button>`)
          .join("")}
      </div>

      <div class="practice-box" style="margin-bottom:12px;">
        <div class="practice-setting">📋 Case ${lIdx + 1} / ${labs.length} · ${escapeHtml(lab.titleEn)}</div>
        <div style="font-weight:600;line-height:1.65;">${escapeHtml(lab.scenarioEn || "")}</div>
        ${
          showCaseZh
            ? `<div class="zh-text" style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(148,163,184,0.45);">🀄 中文情境翻譯：${escapeHtml(lab.scenarioZh)}</div>`
            : ""
        }
      </div>

      <div class="grid-3" style="margin-bottom:8px;">
        <div>
          <label for="eco-${lab.id}-micro" style="font-weight:800;font-size:0.86rem;">🟢 Micro Level（逗號／換行分隔，含 Bio/Psycho/Social/Cultural）</label>
          <textarea id="eco-${lab.id}-micro" class="form-textarea eco-live-input" data-lab-id="${lab.id}" data-field="micro" rows="3" placeholder="e.g., Adolescence, worried, isolated...">${escapeHtml(draft.micro)}</textarea>
        </div>
        <div>
          <label for="eco-${lab.id}-mezzo" style="font-weight:800;font-size:0.86rem;">🔵 Mezzo Level（逗號／換行分隔身邊群體／社工）</label>
          <textarea id="eco-${lab.id}-mezzo" class="form-textarea eco-live-input" data-lab-id="${lab.id}" data-field="mezzo" rows="3" placeholder="e.g., Parents, Classmates, School Social Worker...">${escapeHtml(draft.mezzo)}</textarea>
        </div>
        <div>
          <label for="eco-${lab.id}-macro" style="font-weight:800;font-size:0.86rem;">🟣 Macro Level（逗號／換行分隔制度／政策）</label>
          <textarea id="eco-${lab.id}-macro" class="form-textarea eco-live-input" data-lab-id="${lab.id}" data-field="macro" rows="3" placeholder="e.g., Education Bureau, Social Welfare Department...">${escapeHtml(draft.macro)}</textarea>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <button class="secondary-btn" data-eco-check-layers="${lab.id}" type="button">✅ 核對三層分類參考</button>
        <button class="redo-btn" data-eco-redo-layers="${lab.id}" type="button">🔄 再做一次（清空三層自己填）</button>
      </div>

      ${
        layerFb
          ? `<div class="inline-feedback-box ${layerFb.ok ? "is-correct" : "is-missing"}" style="margin-bottom:12px;">
              <div><strong>${layerFb.ok ? "🟢 三層結構已齊全！" : "🟠 請補齊以下三層系統分類："}</strong> ${escapeHtml(layerFb.msg)}</div>
              <div style="margin-top:6px;font-size:0.86rem;">
                <div><strong>🟢 Micro 參考：</strong>${escapeHtml(lab.defaultMicro.join(" / "))}</div>
                <div><strong>🔵 Mezzo 參考：</strong>${escapeHtml(lab.defaultMezzo.join(" / "))}</div>
                <div><strong>🟣 Macro 參考：</strong>${escapeHtml(lab.defaultMacro.join(" / "))}</div>
              </div>
            </div>`
          : ""
      }

      <div class="ecomap-svg-wrap" id="eco-live-svg-wrap">${buildEcomapSvgHtml(previewData)}</div>

      <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;">
        ${ECO_SCHEMA_FIELDS.map((f) => {
          const val = draft[f.key] || "";
          const fb = runtime.ecoQFeedback[lab.id + "__" + f.key];
          const inputBorderCls = fb ? (fb.ok ? "field-ok-border" : "field-error-border") : "";
          const inputId = `eco-${lab.id}-${f.key}`;
          const inputEl =
            f.type === "input"
              ? `<input id="${inputId}" class="form-input eco-schema-input ${inputBorderCls}" data-lab-id="${lab.id}" data-field="${f.key}" value="${escapeHtml(val)}" placeholder="${escapeHtml(f.placeholder)}" />`
              : `<textarea id="${inputId}" class="form-textarea eco-schema-input ${inputBorderCls}" data-lab-id="${lab.id}" data-field="${f.key}" rows="${f.rows}" placeholder="${escapeHtml(f.placeholder)}">${escapeHtml(val)}</textarea>`;

          return `<div class="eco-q-card">
            <div class="eco-q-head">
              <label for="${inputId}" style="font-weight:800;font-size:0.92rem;">
                ${escapeHtml(f.titleEn)}
                ${showCaseZh ? `<span class="zh-text" style="margin-left:6px;font-weight:600;">（${escapeHtml(f.hintZh)}）</span>` : ""}
              </label>
            </div>
            ${inputEl}
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
              <button class="secondary-btn" data-eco-check-q="${f.key}" data-lab-id="${lab.id}" type="button">✅ 核對該案例參考答案</button>
              <button class="redo-btn" data-eco-redo-q="${f.key}" data-lab-id="${lab.id}" type="button">🔄 再做一次</button>
            </div>
            ${
              fb
                ? `<div class="inline-feedback-box ${fb.ok ? "is-correct" : "is-missing"}">
                    <div><strong>${fb.ok ? "🟢 核心得分點齊全！" : "🟠 尚有遺漏關鍵點："}</strong> ${fb.ok ? "作答切合 Five-Point Schema 要求。" : escapeHtml(fb.missingHints.join("；"))}</div>
                    <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(148,163,184,0.4);">
                      <strong>⭐ 本案例參考答案：</strong>${escapeHtml(fb.refText)}
                    </div>
                  </div>`
                : ""
            }
          </div>`;
        }).join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
        <button class="primary-btn" id="btn-submit-eco-lab" data-lab-id="${lab.id}" type="button">✅ 全部 5 題一次核對總結</button>
        <button class="redo-btn" id="btn-redo-eco-lab-all" data-lab-id="${lab.id}" type="button">🔄 清空本案例全部重做</button>
        <button class="copy-btn" id="btn-copy-eco-ai" data-lab-id="${lab.id}" type="button">📋 一鍵複製給 AI 批改</button>
      </div>

      ${draft.submitted ? renderEcoLabFeedback(lab, draft) : ""}
    </div>`;
  }

  function renderEcoLabFeedback(lab, draft) {
    const q1Eval = evaluateEcoSchemaField(lab, "q1", draft.q1);
    const q2Eval = evaluateEcoSchemaField(lab, "q2", draft.q2);
    const q3Eval = evaluateEcoSchemaField(lab, "q3", draft.q3);
    const q4Eval = evaluateEcoSchemaField(lab, "q4", draft.q4);
    const q5Eval = evaluateEcoSchemaField(lab, "q5", draft.q5);

    const checks = [
      { ok: Boolean(String(draft.micro || "").trim() && String(draft.mezzo || "").trim() && String(draft.macro || "").trim()), label: "同心圓 Ecomap 已填寫 Micro / Mezzo / Macro 三層系統" },
      { ok: q1Eval.ok, label: "第 1 題已鎖定焦點系統（Focal System & Micro Level）" },
      { ok: q2Eval.ok, label: "第 2 題拆解系統內部（Bio / Psycho 認知＋情緒 / Social / Cultural）" },
      { ok: q3Eval.ok, label: "第 3 題包含「現況 (Current situation)」＋「資源 (Resources)」＋「Closed systems」" },
      { ok: q4Eval.ok, label: "第 4 題運用 Generalist practice 連結內外" },
      { ok: q5Eval.ok, label: "第 5 題訂立具體 KPI 與檢討機制" }
    ];

    return `<div style="margin-top:14px;padding:14px;border-radius:10px;background:var(--input-bg);border:2px solid var(--kame-blue);">
      <h4 style="margin:0 0 8px;">📊 得分點自我檢核 Checklist &amp; Model Reference</h4>
      <ul style="margin:0 0 12px;padding-left:20px;">
        ${checks.map((c) => `<li>${c.ok ? "🟢" : "🟠"} ${escapeHtml(c.label)}</li>`).join("")}
      </ul>
      <div class="practice-box">
        <div class="practice-setting">⭐ 示範答案對照（Model Ecomap &amp; 5-Point Schema）</div>
        <div><strong>1st:</strong> ${escapeHtml(lab.modelNotes.focal)}</div>
        <div><strong>2nd:</strong> ${escapeHtml(lab.modelNotes.inside)}</div>
        <div><strong>3rd:</strong> ${escapeHtml(lab.modelNotes.outside)}</div>
        <div><strong>4th:</strong> ${escapeHtml(lab.modelNotes.connect)}</div>
        <div><strong>5th:</strong> ${escapeHtml(lab.modelNotes.kpi)}</div>
      </div>
    </div>`;
  }

  // ---- C6 Intervention Lab Sub-renderer (6-Column + Inline Feedback + Redo + Vagueness Detector) ----
  function renderInterventionLab(unit) {
    const ex = unit.marshaExampleTable;
    const cases = unit.interventionPracticeCases || [];
    const cIdx = Math.min(state.interventionLabIdx, cases.length - 1);
    const activeCase = cases[cIdx];
    const draft = state.interventionDrafts[activeCase.id] || {
      level: "",
      target: "",
      method: "",
      aim: "",
      strategy: "",
      action: "",
      feedbackHtml: "",
      showModel: false,
      fieldFeedback: {}
    };
    const fieldFb = draft.fieldFeedback || {};

    const intFields = [
      { key: "level", type: "input", label: "1. Intervention level (micro, mezzo, macro)", placeholder: "e.g., Micro and Mezzo" },
      { key: "target", type: "input", label: "2. Target", placeholder: "e.g., S1 student; Parents & Teachers" },
      { key: "method", type: "input", label: "3. Intervention method (case, group, program...)", placeholder: "e.g., Case counseling, Developmental group, Program" },
      { key: "aim", type: "textarea", rows: 2, label: "4. Aim (請按 Bio / Psycho / Social 分類！)", placeholder: "Biological – ... / Psychological – ... / Social – ..." },
      { key: "strategy", type: "textarea", rows: 3, label: "5. Intervention strategy (Strength-based / Empowerment / Ecosystems)", placeholder: "State which strategy + how it applies..." },
      { key: "action", type: "textarea", rows: 3, label: "6. Action plan (⚠️ 必須具體：頻率、節數、主題、活動內容！)", placeholder: "Avoid writing only 'give counselling'! Specify weekly frequency, workshop theme, etc." }
    ];

    return `<div class="teaching-box">
      <h4>📊 Slide 56 Marsha 標準 6 欄介入框架示範表</h4>
      <div class="table-scroll" style="margin-bottom:16px;">
        <table class="sw-table">
          <thead>
            <tr>
              ${ex.columns.map((col) => `<th class="${col.colorClass}">${escapeHtml(col.label)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-orange">${nl2br(ex.row.level)}<div class="zh-text" style="color:#1f140e;margin-top:4px;">${nl2br(ex.rowZh.level)}</div></td>
              <td class="col-white">${nl2br(ex.row.target)}<div class="zh-text" style="color:#57453a;margin-top:4px;">${nl2br(ex.rowZh.target)}</div></td>
              <td class="col-blue">${nl2br(ex.row.method)}<div class="zh-text" style="color:#e0f2fe;margin-top:4px;">${nl2br(ex.rowZh.method)}</div></td>
              <td class="col-green">${nl2br(ex.row.aim)}<div class="zh-text" style="color:#1f140e;margin-top:4px;">${nl2br(ex.rowZh.aim)}</div></td>
              <td class="col-purple">${nl2br(ex.row.strategy)}<div class="zh-text" style="color:#3b0764;margin-top:4px;">${nl2br(ex.rowZh.strategy)}</div></td>
              <td class="col-peach">${nl2br(ex.row.action)}<div class="zh-text" style="color:#431407;margin-top:4px;">${nl2br(ex.rowZh.action)}</div></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>✍️ 實戰填表練習（逐欄緊貼回饋 ＋ 內建防空泛偵測器）</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        ${cases
          .map((c, idx) => `<button class="chip-btn ${idx === cIdx ? "active" : ""}" data-int-case="${idx}" type="button">${escapeHtml(c.titleZh)}</button>`)
          .join("")}
      </div>
      <div class="practice-box" style="margin-bottom:12px;">
        <div class="practice-setting">📋 ${escapeHtml(activeCase.titleEn)}</div>
        <div>${escapeHtml(activeCase.briefZh)}</div>
      </div>

      <div class="grid-2" style="margin-bottom:10px;">
        ${intFields
          .map((f) => {
            const val = draft[f.key] || "";
            const fb = fieldFb[f.key];
            const borderCls = fb ? (fb.ok ? "field-ok-border" : "field-error-border") : "";
            const inputId = `int-${activeCase.id}-${f.key}`;
            const fieldControl =
              f.type === "input"
                ? `<input id="${inputId}" class="form-input int-input ${borderCls}" data-case-id="${activeCase.id}" data-field="${f.key}" value="${escapeHtml(val)}" placeholder="${escapeHtml(f.placeholder)}" />`
                : `<textarea id="${inputId}" class="form-textarea int-input ${borderCls}" data-case-id="${activeCase.id}" data-field="${f.key}" rows="${f.rows}" placeholder="${escapeHtml(f.placeholder)}">${escapeHtml(val)}</textarea>`;

            return `<div class="eco-q-card">
              <div class="eco-q-head">
                <label for="${inputId}" style="font-weight:800;font-size:0.86rem;">${escapeHtml(f.label)}</label>
                <button class="redo-btn" style="min-height:30px;padding:3px 9px;font-size:0.78rem;" data-int-redo-field="${f.key}" data-case-id="${activeCase.id}" type="button">🔄 再做一次</button>
              </div>
              ${fieldControl}
              ${
                fb
                  ? `<div class="inline-feedback-box ${fb.ok ? "is-correct" : fb.status === "wrong" ? "is-wrong" : "is-missing"}">
                      <div>${escapeHtml(fb.msg)}</div>
                      ${
                        !fb.ok && activeCase.modelRow && activeCase.modelRow[f.key]
                          ? `<div style="margin-top:5px;padding-top:5px;border-top:1px dashed rgba(148,163,184,0.4);"><strong>⭐ 參考寫法：</strong>${nl2br(activeCase.modelRow[f.key])}</div>`
                          : ""
                      }
                    </div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button class="primary-btn" id="btn-check-int-plan" data-case-id="${activeCase.id}" type="button">🔍 檢查具體度並核對架構</button>
        <button class="redo-btn" id="btn-redo-int-all" data-case-id="${activeCase.id}" type="button">🔄 再做一次（清空此個案 6 欄）</button>
        <button class="secondary-btn" id="btn-toggle-int-model" data-case-id="${activeCase.id}" type="button">${draft.showModel ? "🙈 隱藏參考答案" : "👀 查看標準 6 欄參考答案"}</button>
        <button class="copy-btn" id="btn-copy-int-ai" data-case-id="${activeCase.id}" type="button">📋 一鍵複製給 AI 批改</button>
      </div>

      ${draft.feedbackHtml || ""}
      ${
        draft.showModel
          ? `<div class="table-scroll" style="margin-top:12px;">
              <table class="sw-table">
                <thead>
                  <tr>
                    <th class="col-orange">Level</th>
                    <th class="col-white">Target</th>
                    <th class="col-blue">Method</th>
                    <th class="col-green">Aim</th>
                    <th class="col-purple">Strategy</th>
                    <th class="col-peach">Action plan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="col-orange">${nl2br(activeCase.modelRow.level)}</td>
                    <td class="col-white">${nl2br(activeCase.modelRow.target)}</td>
                    <td class="col-blue">${nl2br(activeCase.modelRow.method)}</td>
                    <td class="col-green">${nl2br(activeCase.modelRow.aim)}</td>
                    <td class="col-purple">${nl2br(activeCase.modelRow.strategy)}</td>
                    <td class="col-peach">${nl2br(activeCase.modelRow.action)}</td>
                  </tr>
                </tbody>
              </table>
            </div>`
          : ""
      }
    </div>`;
  }

  function detectVagueIntervention(actionText, strategyText) {
    const combined = (actionText || "").trim();
    const lower = combined.toLowerCase();
    const vaguePatterns = [
      "give counselling",
      "give counseling",
      "provide counselling",
      "provide counseling",
      "provide support",
      "give support",
      "help client",
      "help him",
      "help her",
      "talk to client",
      "give advice",
      "do group",
      "提供輔導",
      "給輔導",
      "提供支援",
      "幫佢",
      "同佢傾計"
    ];
    const hasSpecifics =
      /\d+|weekly|once a week|bi-weekly|every|hour|min|session|workshop|pilates|yoga|bilingual|cantonese|putonghua|respite|contest|每週|每晚|小時|節|工作坊|小組|暫託|餐單|雙語/i.test(
        combined
      ) && combined.length >= 40;

    const matchedVague = vaguePatterns.find((p) => lower.includes(p));
    if (combined.length < 25 || (matchedVague && !hasSpecifics)) {
      return {
        isVague: true,
        reason: matchedVague
          ? `偵測到空泛字眼「${matchedVague}」而欠缺具體細節！`
          : "Action plan 內容過短或未寫明具體執行細節！"
      };
    }
    return { isVague: false };
  }

  // ---- C7 Ethical Gauntlet Sub-renderer ----
  function renderEthicalGauntlet(unit) {
    const scens = unit.ethicalScenarios || [];
    const passedCount = scens.filter((s) => state.ethicalPassed[s.id]).length;
    const allPassed = passedCount === scens.length;

    return `<div class="teaching-box" style="border:2px solid var(--goku-orange);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h4 style="margin:0;">⚔️ 「測試係咪真係識」倫理實戰闖關（${passedCount} / ${scens.length} 關已通關）</h4>
        ${
          allPassed
            ? `<span class="status-banner status-correct" style="margin:0;padding:4px 12px;">🏆 全部 5 關通關！真理解達成！</span>`
            : `<span class="badge-tag">全部答通先算真掌握！</span>`
        }
      </div>

      ${scens
        .map((sc) => {
          const pickedInfo = runtime.ethicalChoice[sc.id];
          const passed = Boolean(state.ethicalPassed[sc.id]);
          return `<div style="padding:12px;margin-bottom:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid ${passed ? "#16a34a" : "var(--chip-border)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="badge-tag">${escapeHtml(sc.tag)}</span>
              ${passed ? `<span style="color:#16a34a;font-weight:800;">🟢 已通過</span>` : ""}
            </div>
            <p style="font-weight:700;margin:8px 0 4px;">${escapeHtml(sc.scenarioEn)}</p>
            <p class="zh-text" style="margin:0 0 8px;">${escapeHtml(sc.scenarioZh)}</p>
            <div class="mc-options">
              ${sc.options
                .map((opt, idx) => {
                  let cls = "mc-option-btn";
                  if (pickedInfo && pickedInfo.picked === idx) {
                    cls += idx === sc.correctIndex ? " selected-correct" : " selected-wrong";
                  } else if (passed && idx === sc.correctIndex) {
                    cls += " selected-correct";
                  }
                  return `<button class="${cls}" data-eth-id="${sc.id}" data-eth-opt="${idx}" type="button">
                    <div>${escapeHtml(opt.labelEn)}</div>
                    <div class="zh-text" style="margin:2px 0 0;font-size:0.84rem;">${escapeHtml(opt.labelZh)}</div>
                  </button>`;
                })
                .join("")}
            </div>
            ${
              pickedInfo || passed
                ? `<div class="status-banner ${passed || (pickedInfo && pickedInfo.correct) ? "status-correct" : "status-wrong"}">
                    ${passed || (pickedInfo && pickedInfo.correct) ? "🟢 正確掌握！" : "🔴 呢關未啱，睇下解析再揀過："}
                    <div style="font-weight:500;margin-top:4px;">${escapeHtml(sc.explanationEn)}</div>
                    <div class="zh-text" style="margin:3px 0 0;">${escapeHtml(sc.explanationZh)}</div>
                  </div>`
                : ""
            }
          </div>`;
        })
        .join("")}
    </div>`;
  }

  // ---- Guided Learning Checkpoint Renderer ----
  function renderCheckpoint(unit, cp) {
    const done = Boolean(state.completedCheckpoints[cp.id]);
    const pickedInfo = runtime.checkpointChoice[cp.id];
    return `<div class="checkpoint-card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <span class="badge-tag">🎯 理解檢查站（答啱推進進度）</span>
        ${done ? `<span style="color:#16a34a;font-weight:800;">🟢 已過關</span>` : ""}
      </div>
      <p style="font-weight:700;margin:8px 0 4px;">${escapeHtml(cp.questionEn)}</p>
      <p class="zh-text" style="margin:0 0 8px;">${escapeHtml(cp.questionZh)}</p>
      <div class="mc-options">
        ${cp.options
          .map((opt, idx) => {
            let cls = "mc-option-btn";
            if (pickedInfo && pickedInfo.picked === idx) {
              cls += idx === cp.correctIndex ? " selected-correct" : " selected-wrong";
            } else if (done && idx === cp.correctIndex) {
              cls += " selected-correct";
            }
            return `<button class="${cls}" data-cp-unit="${unit.id}" data-cp-id="${cp.id}" data-cp-opt="${idx}" type="button">
              <div>${escapeHtml(opt.labelEn)}</div>
              <div class="zh-text" style="margin:2px 0 0;font-size:0.84rem;">${escapeHtml(opt.labelZh)}</div>
            </button>`;
          })
          .join("")}
      </div>
      ${
        pickedInfo || done
          ? `<div class="status-banner ${done || (pickedInfo && pickedInfo.correct) ? "status-correct" : "status-wrong"}">
              ${done || (pickedInfo && pickedInfo.correct) ? "🟢 正確！" : "🔴 再諗下！"} ${escapeHtml(cp.explanationEn)}
              <div class="zh-text" style="margin:3px 0 0;">${escapeHtml(cp.explanationZh)}</div>
            </div>`
          : ""
      }
    </div>`;
  }

  // =========================================================================
  // 8. MULTI-STAGE RECALL ENGINE (STAGE 1 -> STAGE 2 -> STAGE 3 -> STAGE 4)
  // =========================================================================
  function buildFirstLetterSkeleton(txt) {
    return String(txt || "")
      .split(/(\s+)/)
      .map((chunk) => {
        if (/^\s+$/.test(chunk)) return chunk;
        const m = chunk.match(/^([^A-Za-z0-9]*)([A-Za-z0-9])([A-Za-z0-9\-']*)([^A-Za-z0-9]*)$/);
        if (!m) return chunk;
        return m[1] + m[2] + m[3].replace(/[A-Za-z0-9]/g, "_") + m[4];
      })
      .join("");
  }

  function tokenizeSentenceForDiff(str) {
    const rawParts = String(str || "").trim().replace(/[—–]/g, " ").split(/\s+/).filter(Boolean);
    const out = [];
    rawParts.forEach((part) => {
      const subParts = part.includes("-") ? part.split("-").filter(Boolean) : [part];
      subParts.forEach((sp) => {
        const norm = canonicalizeText(normalizeText(sp)).replace(/\s+/g, "");
        if (norm) out.push({ raw: sp, norm });
      });
    });
    return out;
  }

  function compareSentenceWords(userText, targetEn) {
    const uToks = tokenizeSentenceForDiff(userText);
    const tToks = tokenizeSentenceForDiff(targetEn);
    const m = uToks.length;
    const n = tToks.length;

    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (uToks[i - 1].norm === tToks[j - 1].norm) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = dp[i - 1][j] >= dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
        }
      }
    }

    const ops = [];
    let i = m;
    let j = n;
    let matchedCount = 0;
    let extraCount = 0;

    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && uToks[i - 1].norm === tToks[j - 1].norm) {
        ops.push({ type: "ok", text: tToks[j - 1].raw });
        matchedCount++;
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        ops.push({ type: "miss", text: tToks[j - 1].raw });
        j--;
      } else {
        ops.push({ type: "extra", text: uToks[i - 1].raw });
        extraCount++;
        i--;
      }
    }
    ops.reverse();

    const passed = n > 0 && matchedCount === n && extraCount === 0;
    return {
      passed,
      matchedCount,
      totalTarget: n,
      extraCount,
      ops
    };
  }

  function renderUnitRecall(unit) {
    const r = unit.recall || { stage1: [], stage2: [], stage3: [] };
    const filterFn = (item) => (!state.onlyMust ? true : Boolean(item.isMust));
    const s1Items = r.stage1.filter(filterFn);
    const s2Items = r.stage2.filter(filterFn);
    const s3Items = r.stage3.filter(filterFn);

    return `
      <div class="teaching-box" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <button class="chip-btn ${state.onlyMust ? "active" : ""}" id="btn-toggle-only-must" type="button">
            ⭐ 只操黃色必背核心：${state.onlyMust ? "開啟" : "關閉"}
          </button>
          <button class="chip-btn ${state.examMode ? "active" : ""}" id="btn-toggle-exam-mode" type="button" style="${state.examMode ? "background:#dc2626;border-color:#dc2626;color:#fff;" : ""}">
            🎓 Exam Mode（純英文無提示）：${state.examMode ? "開啟" : "關閉"}
          </button>
        </div>
        <span class="zh-text" style="margin:0;font-size:0.84rem;">狀態標示：🟢 正確 ｜ 🟠 遺漏關鍵字 ｜ 🟣 次序錯誤</span>
      </div>

      <!-- Stage 1 -->
      <div class="teaching-box">
        <h4>🥇 Stage 1：名稱、數量與次序精準重組（錯次序即時紫色標示＋入錯題本）</h4>
        ${s1Items.map((q) => renderStage1Item(unit, q)).join("")}
      </div>

      <!-- Stage 2 -->
      <div class="teaching-box">
        <h4>🥈 Stage 2：必背英文關鍵字精準填空（逐空緊貼正解＋綠色正確／橙色遺漏／紫色次序錯）</h4>
        ${s2Items.map((q) => renderStage2Item(unit, q)).join("")}
      </div>

      <!-- Stage 3 (NEW: Sentence-by-sentence typing & word-by-word diff) -->
      <div class="teaching-box">
        <h4>🥉 Stage 3：逐句完整輸入與分開核對（逐詞綠紅標色＋首字母提示＋單句重練）</h4>
        ${renderStage3SentenceSection(unit, s3Items)}
      </div>

      <!-- Stage 4 (Renamed from original Stage 3) -->
      <div class="teaching-box">
        <h4>🏆 Stage 4：完整英文考題輸出與自我核對（3 級提示 ＋ 中文支援標記 ＋ AI 批改複製）</h4>
        ${s3Items.map((q) => renderStage3Item(unit, q)).join("")}
      </div>
    `;
  }

  function renderStage3SentenceSection(unit, s3Items) {
    const cards = [];
    s3Items.forEach((q) => {
      const sents = q.modelEnSentences || [];
      sents.forEach((pair, sIdx) => {
        const sentKey = `${q.id}__s${sIdx}`;
        const st = runtime.stage3SentencesState[sentKey] || { text: "", hintShown: false, diff: null };
        const done = Boolean(state.stage3SentencesDone && state.stage3SentencesDone[sentKey]);
        const diff = st.diff;
        const borderCls = diff ? (diff.passed ? "field-ok-border" : "field-error-border") : "";

        const diffHtml = diff
          ? `<div class="inline-feedback-box ${diff.passed ? "is-correct" : "is-missing"}">
              <div><strong>${diff.passed ? `🟢 完美吻合！全句 ${diff.totalTarget} 詞 100% 精準輸出！` : `🟠 命中 ${diff.matchedCount} / ${diff.totalTarget} 詞（請檢查紅橙色遺漏／誤寫位置）：`}</strong></div>
              <div class="word-diff-row">
                ${diff.ops
                  .map((op) => {
                    if (op.type === "ok") return `<span class="word-tok-ok">${escapeHtml(op.text)}</span>`;
                    if (op.type === "miss") return `<span class="word-tok-miss">漏/錯：${escapeHtml(op.text)}</span>`;
                    return `<span class="word-tok-extra">${escapeHtml(op.text)}</span>`;
                  })
                  .join("")}
              </div>
              <div style="margin-top:8px;padding-top:6px;border-top:1px dashed rgba(148,163,184,0.45);">
                <strong>📘 準確英文句子：</strong><span style="font-weight:700;">${escapeHtml(pair.en)}</span>
              </div>
            </div>`
          : "";

        cards.push(`<div class="sentence-card ${done ? "is-done" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <div>
              <span class="badge-tag">第 ${sIdx + 1} / ${sents.length} 句 · ${escapeHtml(q.category)}</span>
              ${q.isMust ? ` <span class="must-badge">⭐ 必背</span>` : ""}
            </div>
            ${done ? `<span style="color:#16a34a;font-weight:800;">🟢 本句已掌握</span>` : ""}
          </div>

          <div style="font-weight:800;margin-bottom:8px;">🀄 句子意思：${escapeHtml(pair.zh)}</div>

          ${
            st.hintShown
              ? `<div class="practice-box" style="margin-bottom:8px;">
                  <strong>💡 首字母骨架提示：</strong><code style="word-break:break-word;">${escapeHtml(buildFirstLetterSkeleton(pair.en))}</code>
                </div>`
              : ""
          }

          <textarea id="s3s-input-${sentKey}" class="form-textarea s3s-input ${borderCls}" data-s3s-input="${sentKey}" rows="3" placeholder="Type the exact English sentence here (case & punctuation ignored)..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${escapeHtml(st.text || "")}</textarea>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            <button class="primary-btn" data-s3s-check="${sentKey}" data-unit="${unit.id}" data-qid="${q.id}" data-sidx="${sIdx}" type="button">✅ 核對呢句</button>
            <button class="secondary-btn" data-s3s-hint="${sentKey}" type="button">💡 首字母提示</button>
            <button class="redo-btn" data-s3s-redo="${sentKey}" type="button">🔄 再做一次</button>
          </div>
          ${diffHtml}
        </div>`);
      });
    });
    return cards.length ? cards.join("") : `<div class="zh-text">此條件下暫無對應逐句練習。</div>`;
  }

  function renderStage1Item(unit, q) {
    const done = Boolean(state.stage1Done[q.id]);
    if (q.type === "count") {
      return `<div style="padding:12px;margin-bottom:10px;border-radius:10px;background:var(--input-bg);border:1.5px solid ${done ? "#16a34a" : "var(--chip-border)"};">
        <div style="font-weight:700;">${q.isMust ? `<span class="must-badge">⭐ 必背</span> ` : ""}${escapeHtml(q.promptEn)}</div>
        ${!state.examMode ? `<div class="zh-text">${escapeHtml(q.promptZh)}</div>` : ""}
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap;">
          <input type="number" class="form-input s1-count-input" id="s1-count-${q.id}" data-s1-count-input="${q.id}" value="${escapeHtml(runtime["s1count_" + q.id] || "")}" style="width:120px;" placeholder="輸入數量" />
          <button class="primary-btn" data-s1-check-count="${q.id}" data-unit="${unit.id}" type="button">✅ 核對數量</button>
          <button class="redo-btn" data-s1-redo-count="${q.id}" type="button">🔄 再做一次</button>
          ${done ? `<span style="color:#16a34a;font-weight:800;">🟢 已過關</span>` : ""}
        </div>
        ${runtime.stage1Feedback[q.id] || ""}
      </div>`;
    }

    // Order question
    if (!runtime.stage1Selections[q.id]) {
      runtime.stage1Selections[q.id] = [];
    }
    const picked = runtime.stage1Selections[q.id];
    if (!runtime["s1pool_" + q.id]) {
      runtime["s1pool_" + q.id] = shuffleArray(q.items);
    }
    const pool = runtime["s1pool_" + q.id];

    return `<div style="padding:12px;margin-bottom:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid ${done ? "#16a34a" : "var(--chip-border)"};">
      <div style="font-weight:700;">${q.isMust ? `<span class="must-badge">⭐ 必背</span> ` : ""}${escapeHtml(q.promptEn)}</div>
      ${!state.examMode ? `<div class="zh-text">${escapeHtml(q.promptZh)}</div>` : ""}

      <div style="font-size:0.82rem;font-weight:800;margin-top:8px;">👉 點擊下方選項卡按次序排入答案區（點已選卡可撤回）：</div>
      <div class="order-slots">
        ${
          picked.length
            ? picked
                .map((txt, idx) => {
                  const isWrongPos = runtime.stage1Feedback[q.id] && q.items[idx] !== txt;
                  return `<button class="order-chip slot-chip ${isWrongPos ? "wrong-pos" : ""}" data-s1-remove="${q.id}" data-idx="${idx}" type="button">${idx + 1}. ${escapeHtml(txt)}</button>`;
                })
                .join("")
            : `<span style="color:var(--text-muted);font-size:0.86rem;">尚未選擇項目…</span>`
        }
      </div>

      <div class="order-pool">
        ${pool
          .map((txt) => {
            const used = picked.includes(txt);
            return `<button class="order-chip ${used ? "picked" : ""}" data-s1-pick="${q.id}" data-val="${escapeHtml(txt)}" type="button">${escapeHtml(txt)}</button>`;
          })
          .join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
        <button class="primary-btn" data-s1-check-order="${q.id}" data-unit="${unit.id}" type="button">✅ 核對次序</button>
        <button class="redo-btn" data-s1-reset="${q.id}" type="button">🔄 再做一次</button>
        ${!state.examMode ? `<button class="secondary-btn" data-s1-hint="${q.id}" type="button">💡 口訣提示</button>` : ""}
      </div>
      ${runtime.stage1Feedback[q.id] || ""}
    </div>`;
  }

  function renderStage2Item(unit, q) {
    const done = Boolean(state.stage2Done[q.id]);
    const fb = runtime.stage2Feedback[q.id];
    let renderedTemplate = escapeHtml(q.template);

    q.blanks.forEach((b, idx) => {
      const val = (runtime["s2val_" + q.id + "_" + idx] || "");
      let statusCls = "";
      let inlineChip = "";
      if (fb && fb.perBlank && fb.perBlank[idx]) {
        statusCls = fb.perBlank[idx];
        if (statusCls === "is-missing") {
          inlineChip = `<span class="inline-blank-chip is-missing">🟠 正解：${escapeHtml(b.answer)}</span>`;
        } else if (statusCls === "is-order") {
          inlineChip = `<span class="inline-blank-chip is-order">🟣 位置錯｜正解：${escapeHtml(b.answer)}</span>`;
        } else if (statusCls === "is-correct") {
          inlineChip = `<span class="inline-blank-chip is-correct">🟢 正確</span>`;
        }
      }
      const placeholder = state.examMode ? `Blank ${idx + 1}` : b.label;
      const inputHtml = `<span class="inline-blank-unit"><input type="text" id="s2-inp-${q.id}-${idx}" class="blank-input ${statusCls}" data-s2-input="${q.id}" data-bidx="${idx}" value="${escapeHtml(val)}" placeholder="${escapeHtml(placeholder)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />${inlineChip}</span>`;
      renderedTemplate = renderedTemplate.replace(`___${idx}___`, inputHtml);
    });

    renderedTemplate = renderedTemplate.replace(/\n/g, "<br>");

    return `<div style="padding:12px;margin-bottom:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid ${done ? "#16a34a" : "var(--chip-border)"};">
      <div style="font-weight:800;margin-bottom:6px;">
        ${q.isMust ? `<span class="must-badge">⭐ 必背</span> ` : ""}
        ${escapeHtml(q.titleEn)}
        ${!state.examMode ? `<span class="zh-text" style="margin-left:6px;">（${escapeHtml(q.titleZh)}）</span>` : ""}
      </div>
      <div style="line-height:2.25;font-size:0.96rem;">${renderedTemplate}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
        <button class="primary-btn" data-s2-check="${q.id}" data-unit="${unit.id}" type="button">✅ 核對關鍵字</button>
        <button class="secondary-btn" data-s2-reveal="${q.id}" type="button">👀 顯示參考答案</button>
        <button class="redo-btn" data-s2-redo="${q.id}" type="button">🔄 再做一次</button>
      </div>
      ${fb ? `<div class="inline-feedback-box ${fb.statusClass === "status-correct" ? "is-correct" : fb.statusClass === "status-order" ? "is-order" : "is-missing"}">${fb.summary}</div>` : ""}
    </div>`;
  }

  function renderStage3Item(unit, q) {
    if (!runtime.stage3State[q.id]) {
      runtime.stage3State[q.id] = {
        hintLevel: 0,
        usedZh: false,
        submitted: false,
        viewMode: "en", // en | bilingual | keywords | structure
        text: ""
      };
    }
    const st = runtime.stage3State[q.id];
    const mastery = state.masteredRecall[q.id]; // "pure" | "assisted" | undefined

    let masteryPill = "";
    if (mastery === "pure") {
      masteryPill = `<span class="status-banner status-correct" style="margin:0;padding:3px 10px;">🔥 純英完全掌握</span>`;
    } else if (mastery === "assisted") {
      masteryPill = `<span class="status-banner status-missing" style="margin:0;padding:3px 10px;">🟠 曾用中文支援（未完全掌握，請純英文重做）</span>`;
    }

    const hintBlocks = [];
    if (!state.examMode && st.hintLevel >= 1) {
      hintBlocks.push(`<div><strong>Hint 1（類別）：</strong>${escapeHtml(q.hints.category)}</div>`);
    }
    if (!state.examMode && st.hintLevel >= 2) {
      hintBlocks.push(`<div><strong>Hint 2（結構）：</strong>${escapeHtml(q.hints.structure)}</div>`);
    }
    if (!state.examMode && st.hintLevel >= 3) {
      hintBlocks.push(`<div><strong>Hint 3（首字母）：</strong><code>${escapeHtml(q.hints.firstLetters)}</code></div>`);
    }

    // Keyword auto-scan if submitted (shown inline right beneath textarea!)
    let evalHtml = "";
    if (st.submitted) {
      const hits = [];
      const misses = [];
      q.keywords.forEach((kw) => {
        if (containsKeywordConcept(st.text || "", kw)) hits.push(kw);
        else misses.push(kw);
      });
      const allHit = misses.length === 0;

      let modelBody = "";
      if (st.viewMode === "en") {
        modelBody = `<div style="line-height:1.7;">${escapeHtml(q.modelEn)}</div>`;
      } else if (st.viewMode === "bilingual") {
        modelBody = q.modelEnSentences
          .map(
            (pair) => `<div style="margin-bottom:8px;padding-bottom:6px;border-bottom:1px dashed rgba(148,163,184,0.35);">
              <div>${escapeHtml(pair.en)}</div>
              <div style="color:var(--text-muted);font-size:0.9rem;">${escapeHtml(pair.zh)}</div>
            </div>`
          )
          .join("");
      } else if (st.viewMode === "structure") {
        modelBody = `<div>
          <div style="margin-bottom:6px;"><strong>🧭 結構框架：</strong>${escapeHtml(q.hints.structure)}</div>
          <div><strong>📌 題型類別：</strong>${escapeHtml(q.hints.category)}</div>
        </div>`;
      } else {
        modelBody = `<div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${q.keywords.map((kw) => `<mark class="must-hl">${escapeHtml(kw)}</mark>`).join(" ")}
        </div>`;
      }

      evalHtml = `<div class="inline-feedback-box ${allHit ? "is-correct" : "is-missing"}">
        <div style="margin-bottom:8px;font-weight:800;">
          關鍵字自動偵測：${allHit ? "🟢 全中！" : "🟠 部分遺漏"}（命中 ${hits.length} / ${q.keywords.length}）
          ${misses.length ? `<div style="margin-top:4px;font-weight:600;">🟠 建議補回遺漏關鍵詞：${misses.map((m) => `<span class="badge-tag">${escapeHtml(m)}</span>`).join(" ")}</div>` : ""}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <button class="chip-btn ${st.viewMode === "en" ? "active" : ""}" data-s3-view="${q.id}" data-vmode="en" type="button">English Only</button>
          <button class="chip-btn ${st.viewMode === "bilingual" ? "active" : ""}" data-s3-view="${q.id}" data-vmode="bilingual" type="button">中英逐句對照</button>
          <button class="chip-btn ${st.viewMode === "keywords" ? "active" : ""}" data-s3-view="${q.id}" data-vmode="keywords" type="button">Keywords Only</button>
          <button class="chip-btn ${st.viewMode === "structure" ? "active" : ""}" data-s3-view="${q.id}" data-vmode="structure" type="button">Answer Structure Only</button>
        </div>

        <div style="padding:10px;border-radius:8px;background:var(--input-bg);color:var(--text-main);margin-bottom:10px;">${modelBody}</div>

        <div style="margin-bottom:10px;color:var(--text-main);">
          <strong>✅ 得分檢查清單 Rubric：</strong>
          <ul style="margin:4px 0;padding-left:20px;">
            ${q.rubricChecklist.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
          </ul>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="primary-btn" data-s3-master="${q.id}" data-unit="${unit.id}" type="button">
            ${st.usedZh ? "🟠 暫記為已用中文支援（建議純英重做）" : "🔥 確認已背熟（純英神級通關）"}
          </button>
          <button class="redo-btn" data-s3-pure-retry="${q.id}" type="button">🔄 再做一次（清空純英重寫）</button>
          <button class="copy-btn" data-s3-copy-ai="${q.id}" type="button">📋 一鍵複製給 AI 批改</button>
        </div>
      </div>`;
    }

    return `<div style="padding:12px;margin-bottom:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid ${mastery === "pure" ? "#16a34a" : "var(--chip-border)"};">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
        <div>
          ${q.isMust ? `<span class="must-badge">⭐ 必背</span> ` : ""}
          <span class="badge-tag">${escapeHtml(q.category)}</span>
        </div>
        ${masteryPill}
      </div>

      <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(q.promptEn)}</div>
      ${
        !state.examMode && st.usedZh
          ? `<div style="padding:8px 10px;border-radius:8px;background:rgba(249,115,22,0.12);margin:6px 0;font-weight:700;">
              🀄 中文支援：${escapeHtml(q.promptZh)}（⚠️ 已開啟中文支援，提交後將標記為未完全掌握，請純英文重做！）
            </div>`
          : ""
      }

      ${
        !state.examMode
          ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;">
              <button class="secondary-btn" data-s3-hint="${q.id}" type="button">💡 提示 (${st.hintLevel}/3：類別→結構→首字母)</button>
              <button class="secondary-btn" data-s3-zh="${q.id}" type="button" style="border-color:#ea580c;">
                🆘 中文支援按鈕 ${st.usedZh ? "(已使用)" : ""}
              </button>
            </div>`
          : `<div class="badge-tag" style="margin:6px 0;">🎓 Exam Mode 已開啟：所有中文與提示已停用！</div>`
      }

      ${hintBlocks.length ? `<div class="practice-box" style="margin-bottom:8px;">${hintBlocks.join("")}</div>` : ""}

      <textarea class="recall-textarea ${st.submitted ? (q.keywords.every((kw) => containsKeywordConcept(st.text || "", kw)) ? "field-ok-border" : "field-error-border") : ""}" id="s3-text-${q.id}" data-s3-input="${q.id}" rows="5" placeholder="Write your full English answer here (include social work practice example where required)...">${escapeHtml(st.text)}</textarea>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
        <button class="primary-btn" data-s3-submit="${q.id}" type="button">📝 提交並核對 Model Answer</button>
        <button class="redo-btn" data-s3-pure-retry="${q.id}" type="button">🔄 再做一次</button>
      </div>
      ${evalHtml}
    </div>`;
  }

  // =========================================================================
  // 9. VOCABULARY TRAINER VIEW (80 TERMS: MC | 2-STAGE CHAIN | PURE CLOZE + 2-HIT KILL LOOP)
  // =========================================================================
  function getFilteredVocabList() {
    const bank = window.VOCAB_BANK || [];
    if (state.vocabFilter === "MUST") return bank.filter((v) => v.isMust);
    if (state.vocabFilter === "MISTAKES") return bank.filter((v) => state.vocabMistakes.includes(v.id));
    if (state.vocabFilter !== "ALL") return bank.filter((v) => v.unit === state.vocabFilter);
    return bank;
  }

  function getVocabRound(mode, filterKey, filteredItems) {
    if (!state.vocabLoop) state.vocabLoop = { chain: { mastered: {}, rounds: {} }, cloze: { mastered: {}, rounds: {} } };
    if (!state.vocabLoop[mode]) state.vocabLoop[mode] = { mastered: {}, rounds: {} };
    if (!state.vocabLoop[mode].rounds) state.vocabLoop[mode].rounds = {};

    const validIds = new Set(filteredItems.map((v) => v.id));
    let round = state.vocabLoop[mode].rounds[filterKey];
    if (!round || !Array.isArray(round.queue)) {
      round = {
        queue: filteredItems.map((v) => v.id),
        scores: {},
        misses: {},
        completed: filteredItems.length === 0,
        total: filteredItems.length
      };
      state.vocabLoop[mode].rounds[filterKey] = round;
      saveState();
      return round;
    }

    // Keep queue sanitized to items present in VOCAB_BANK (if MISTAKES grew from empty, populate when empty & completed isn't locked)
    const cleanQueue = round.queue.filter((id) => validIds.has(id));
    if (cleanQueue.length !== round.queue.length) {
      round.queue = cleanQueue;
      if (cleanQueue.length === 0) round.completed = true;
      saveState();
    }
    return round;
  }

  function restartVocabRound(mode, filterKey, filteredItems, missedOnly) {
    const prevRound = state.vocabLoop && state.vocabLoop[mode] && state.vocabLoop[mode].rounds && state.vocabLoop[mode].rounds[filterKey];
    let targetIds = filteredItems.map((v) => v.id);
    if (missedOnly && prevRound && prevRound.misses) {
      const missedSet = new Set(Object.keys(prevRound.misses).filter((id) => (prevRound.misses[id] || 0) > 0));
      targetIds = targetIds.filter((id) => missedSet.has(id));
    }
    state.vocabLoop[mode].rounds[filterKey] = {
      queue: targetIds,
      scores: {},
      misses: {},
      completed: targetIds.length === 0,
      total: targetIds.length
    };
    runtime.vocabActiveCard = null;
    runtime.vocabSpellValue = "";
    runtime.vocabClozeValue = "";
    saveState();
  }

  function renderKillPill(score) {
    const s = Math.min(2, Math.max(0, Number(score || 0)));
    if (s >= 2) return `<span class="kill-pill kill-pill-2">2/2 ✅ 本輪斬殺</span>`;
    if (s === 1) return `<span class="kill-pill kill-pill-1">1/2 ⭐ 再對 1 次過關</span>`;
    return `<span class="kill-pill kill-pill-0">0/2 🎯 待斬殺</span>`;
  }

  function highlightSentenceTerm(sentence, answer, enTerm) {
    const raw = String(sentence || "");
    const candidates = [answer, enTerm].filter(Boolean).sort((a, b) => b.length - a.length);
    for (const term of candidates) {
      const escRegex = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(`(${escRegex})`, "i");
      const m = raw.match(rx);
      if (m && m.index !== undefined) {
        const before = raw.slice(0, m.index);
        const matchTxt = m[0];
        const after = raw.slice(m.index + matchTxt.length);
        return `${escapeHtml(before)}<mark class="vocab-hl-word">${escapeHtml(matchTxt)}</mark>${escapeHtml(after)}`;
      }
    }
    return escapeHtml(raw);
  }

  function formatClozeBlankedSentence(sentenceBlanked) {
    const escaped = escapeHtml(sentenceBlanked || "");
    return escaped.replace(/_{3,}/g, `<span class="cloze-gap">______</span>`);
  }

  function renderVocabBreakdownHtml(item, passed, failHeading) {
    const pdfPage = Number(item.pdfPage) || 1;
    const cls = passed ? "is-correct" : "is-wrong";
    const statusHeader = passed
      ? `🟢 <strong>例句完全答中！</strong> ${escapeHtml(item.en)}（${escapeHtml(item.zh)}）`
      : `🔴 <strong>${escapeHtml(failHeading || "未答中！")}</strong> 正確答案：<strong>${escapeHtml(item.sentenceAnswer || item.en)}</strong>（${escapeHtml(item.zh)}）`;

    return `<div class="inline-feedback-box ${cls}">
      <div>${statusHeader}</div>
      <div class="vocab-breakdown">
        <div class="vocab-breakdown-row">
          <div style="font-size:0.78rem;font-weight:800;color:var(--text-muted);margin-bottom:3px;">① 完整例句高亮</div>
          <div style="font-weight:700;">${highlightSentenceTerm(item.exampleSentence, item.sentenceAnswer, item.en)}</div>
        </div>
        <div class="vocab-breakdown-row">
          <div style="font-size:0.78rem;font-weight:800;color:var(--text-muted);margin-bottom:3px;">② 🌐 中文翻譯</div>
          <div>${escapeHtml(item.sentenceZh || "")}</div>
        </div>
        <div class="vocab-breakdown-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <span style="font-size:0.78rem;font-weight:800;color:var(--text-muted);">③ 📍 例句出處：</span>
            <span>${escapeHtml(item.sourceRef || `原版 PDF 第 ${pdfPage} 頁`)}</span>
          </div>
          <button class="pdf-jump-pill-btn" data-open-pdf-page="${pdfPage}" type="button">📖 開啟原版 PDF 第 ${pdfPage} 頁</button>
        </div>
        <div class="vocab-breakdown-row">
          <div style="font-size:0.78rem;font-weight:800;color:var(--text-muted);margin-bottom:3px;">④ 📘 中英定義</div>
          <div><strong>EN:</strong> ${escapeHtml(item.definitionEn || item.contextEn || "")}</div>
          <div style="margin-top:3px;"><strong>ZH:</strong> ${escapeHtml(item.definitionZh || item.zh || "")}</div>
        </div>
      </div>
    </div>`;
  }

  function renderVocabRoundSummary(mode, round, filteredItems) {
    const bank = window.VOCAB_BANK || [];
    const byId = new Map(bank.map((x) => [x.id, x]));
    const missEntries = Object.entries(round.misses || {})
      .filter(([, cnt]) => cnt > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const totalCleared = Object.values(round.scores || {}).filter((s) => s >= 2).length;
    const modeLabel = mode === "chain" ? "② 2 階段拼寫＋例句（循環）" : "③ 純例句模式（Pure Cloze）";

    return `<div class="teaching-box" style="text-align:center;">
      <div style="font-size:2rem;margin-bottom:6px;">🏆</div>
      <h3 style="margin:0 0 6px;">本輪「2 次斬殺循環」全部清關！</h3>
      <p class="zh-text" style="margin:0 0 12px;">${escapeHtml(modeLabel)} · 本輪共斬殺 <strong>${totalCleared}</strong> 個核心單詞（全部達 2/2 ✅）</p>

      ${
        missEntries.length
          ? `<div style="max-width:560px;margin:0 auto 14px;text-align:left;padding:12px;border-radius:10px;background:var(--input-bg);border:1.5px solid #ea580c;">
              <div style="font-weight:800;margin-bottom:8px;">🔥 本輪 Top ${missEntries.length} 最多失誤單詞（建議優先重練）：</div>
              ${missEntries
                .map(([id, cnt], i) => {
                  const v = byId.get(id);
                  if (!v) return "";
                  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px dashed rgba(148,163,184,0.3);gap:8px;">
                    <span>${i + 1}. <span class="badge-tag">${escapeHtml(v.unit)}</span> <strong>${escapeHtml(v.en)}</strong> — ${escapeHtml(v.zh)}</span>
                    <span class="badge-tag" style="border-color:#dc2626;color:#dc2626;">錯 ${cnt} 次</span>
                  </div>`;
                })
                .join("")}
            </div>`
          : `<div class="status-banner status-correct" style="max-width:480px;margin:0 auto 14px;">✨ 太猛啦！本輪零失誤一次斬殺全部單詞！</div>`
      }

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
        <button class="primary-btn" data-vocab-restart="all" data-vmode="${mode}" type="button">🔁 開始新一輪（全部 ${filteredItems.length} 詞）</button>
        ${
          missEntries.length
            ? `<button class="secondary-btn" data-vocab-restart="missed" data-vmode="${mode}" type="button" style="border-color:#ea580c;">🔥 只重練剛才錯過的單詞 (${Object.values(round.misses || {}).filter((c) => c > 0).length} 詞)</button>`
            : ""
        }
      </div>
    </div>`;
  }

  function renderVocabView() {
    const list = getFilteredVocabList();
    const allBank = window.VOCAB_BANK || [];
    const byId = new Map(allBank.map((x) => [x.id, x]));
    const mode = state.vocabMode === "en2zh" || state.vocabMode === "chain" || state.vocabMode === "cloze" ? state.vocabMode : "en2zh";

    let trainerBody = "";
    if (!list.length) {
      trainerBody = `<div class="status-banner status-correct">🟢 呢個篩選分類（例如單詞錯題庫）目前全部清零！</div>`;
    } else if (mode === "en2zh") {
      const safeIdx = state.vocabIdx % list.length;
      const item = list[safeIdx];
      if (!runtime.vocabCurrentQ || runtime.vocabCurrentQ.id !== item.id) {
        const distractors = shuffleArray(allBank.filter((x) => x.id !== item.id)).slice(0, 3);
        const options = shuffleArray([item, ...distractors]);
        runtime.vocabCurrentQ = { id: item.id, options };
      }
      trainerBody = `
        <div class="teaching-box" style="text-align:center;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <span class="badge-tag">${item.unit} · 第 ${safeIdx + 1} / ${list.length} 詞</span>
            ${item.isMust ? `<span class="must-badge">⭐ 必背核心詞</span>` : ""}
          </div>
          <div style="font-size:1.7rem;font-weight:900;margin:10px 0;">${escapeHtml(item.en)}</div>
          <div style="color:var(--text-muted);font-size:0.9rem;margin-bottom:14px;">${escapeHtml(item.contextEn)}</div>
          <div class="mc-options" style="max-width:560px;margin:0 auto;text-align:left;">
            ${runtime.vocabCurrentQ.options
              .map((opt) => {
                let cls = "mc-option-btn";
                if (runtime.vocabFeedback && runtime.vocabFeedback.pickedId === opt.id) {
                  cls += opt.id === item.id ? " selected-correct" : " selected-wrong";
                } else if (runtime.vocabFeedback && opt.id === item.id) {
                  cls += " selected-correct";
                }
                return `<button class="${cls}" data-vocab-mc-pick="${opt.id}" data-vocab-target="${item.id}" type="button">${escapeHtml(opt.zh)}</button>`;
              })
              .join("")}
          </div>
          ${
            runtime.vocabFeedback
              ? `<div class="inline-feedback-box ${runtime.vocabFeedback.correct ? "is-correct" : "is-wrong"}" style="max-width:560px;margin:12px auto 0;">
                  <div>${runtime.vocabFeedback.msg}</div>
                  <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span class="zh-text" style="margin:0;">${escapeHtml(item.definitionZh || "")}</span>
                    <button class="pdf-jump-pill-btn" data-open-pdf-page="${Number(item.pdfPage) || 1}" type="button">📖 開啟原版 PDF 第 ${Number(item.pdfPage) || 1} 頁</button>
                  </div>
                </div>`
              : ""
          }
          <div style="margin-top:14px;display:flex;justify-content:center;flex-wrap:wrap;gap:10px;">
            <button class="secondary-btn" id="btn-vocab-prev" type="button">◀ 上一詞</button>
            <button class="redo-btn" id="btn-vocab-mc-redo" type="button">🔄 再做一次</button>
            <button class="primary-btn" id="btn-vocab-next" type="button">下一詞 ▶</button>
          </div>
        </div>
      `;
    } else if (mode === "chain") {
      const round = getVocabRound("chain", state.vocabFilter, list);
      if (
        !runtime.vocabActiveCard ||
        runtime.vocabActiveCard.mode !== "chain" ||
        runtime.vocabActiveCard.filter !== state.vocabFilter
      ) {
        if (!round.completed && round.queue.length) {
          runtime.vocabActiveCard = {
            mode: "chain",
            filter: state.vocabFilter,
            itemId: round.queue[0],
            stage1Passed: false,
            stage1Fb: null,
            stage2Fb: null,
            hintS1: false,
            hintS2: false,
            graded: false
          };
          runtime.vocabSpellValue = "";
          runtime.vocabClozeValue = "";
        } else {
          runtime.vocabActiveCard = null;
        }
      }

      const card = runtime.vocabActiveCard;
      const item = card ? byId.get(card.itemId) : null;
      if (!item || (round.completed && !card)) {
        trainerBody = renderVocabRoundSummary("chain", round, list);
      } else {
        const curScore = (round.scores && round.scores[item.id]) || 0;
        const roundTotal = round.total || list.length;
        const killedInRound = Object.values(round.scores || {}).filter((s) => s >= 2).length;
        const s1HintStr = buildFirstLetterSkeleton(item.en);
        const s2HintStr = buildFirstLetterSkeleton(item.sentenceAnswer || item.en);

        trainerBody = `
          <div class="teaching-box" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span class="badge-tag">${escapeHtml(item.unit)} · 本輪剩餘 ${round.queue.length} 詞（已斬殺 ${killedInRound}/${roundTotal}）</span>
                ${item.isMust ? `<span class="must-badge">⭐ 必背核心詞</span>` : ""}
              </div>
              ${renderKillPill(curScore)}
            </div>

            <div style="font-size:1.55rem;font-weight:900;margin:10px 0 4px;">${escapeHtml(item.zh)}</div>
            <div class="zh-text" style="margin-bottom:10px;">Stage 1 / 2：先寫出英文拼寫，答對自動展開 Stage 2 例句填空（兩階段均對才 +1，滿 2/2 斬殺！）</div>

            <div style="max-width:560px;margin:0 auto;">
              <input type="text" id="vocab-spell-input" class="form-input ${card.stage1Fb ? (card.stage1Fb.passed ? "field-ok-border" : "field-error-border") : ""}" style="text-align:center;font-size:1.08rem;font-weight:700;" value="${escapeHtml(runtime.vocabSpellValue || "")}" placeholder="Stage 1：輸入英文專有名詞…" ${card.stage1Passed ? "readonly" : ""} autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
              ${
                card.hintS1
                  ? `<div class="zh-text" style="margin-top:6px;">💡 首字母提示：<code>${escapeHtml(s1HintStr)}</code></div>`
                  : ""
              }
              <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px;">
                ${
                  !card.stage1Passed
                    ? `<button class="primary-btn" id="btn-vocab-spell-check" data-vocab-id="${item.id}" type="button">✅ 核對 Stage 1 拼寫</button>
                       <button class="secondary-btn" id="btn-vocab-spell-hint" type="button">💡 首字母提示</button>`
                    : ""
                }
                <button class="redo-btn" id="btn-vocab-chain-redo-s1" type="button">🔄 再做一次</button>
                <button class="secondary-btn" id="btn-vocab-restart-top" data-vocab-restart="all" data-vmode="chain" type="button">🔁 重開本輪</button>
              </div>

              ${
                card.stage1Fb
                  ? `<div class="inline-feedback-box ${card.stage1Fb.passed ? "is-correct" : "is-wrong"}">
                      <div>${card.stage1Fb.html}</div>
                      ${
                        !card.stage1Fb.passed
                          ? `<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
                              <button class="primary-btn" id="btn-vocab-loop-continue" type="button">➡️ 繼續下一詞 ▶</button>
                            </div>`
                          : ""
                      }
                    </div>`
                  : ""
              }

              ${
                card.stage1Passed
                  ? `<div class="stage2-chain-box">
                      <div style="font-weight:900;font-size:0.96rem;margin-bottom:6px;text-align:left;">⚔️ Stage 2 / 2：真實例句填空驗收</div>
                      <div class="cloze-sentence-box">${formatClozeBlankedSentence(item.sentenceBlanked)}</div>
                      <input type="text" id="vocab-cloze-input" class="form-input ${card.stage2Fb ? (card.stage2Fb.passed ? "field-ok-border" : "field-error-border") : ""}" style="text-align:center;font-size:1.05rem;font-weight:700;" value="${escapeHtml(runtime.vocabClozeValue || "")}" placeholder="Stage 2：填入例句中缺漏的英文詞…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
                      ${
                        card.hintS2
                          ? `<div class="zh-text" style="margin-top:6px;">💡 例句填空首字母提示：<code>${escapeHtml(s2HintStr)}</code></div>`
                          : ""
                      }
                      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px;">
                        <button class="primary-btn" id="btn-vocab-cloze-check" data-vocab-id="${item.id}" type="button">✅ 提交 Stage 2 例句</button>
                        <button class="secondary-btn" id="btn-vocab-cloze-hint" type="button">💡 首字母提示</button>
                        <button class="redo-btn" id="btn-vocab-chain-redo-s2" type="button">🔄 再做一次</button>
                      </div>
                      ${
                        card.stage2Fb
                          ? `${renderVocabBreakdownHtml(item, card.stage2Fb.passed, "Stage 2 例句填空有誤！本輪計數歸零 (0/2)，將於 2–3 題後重考")}
                             <div style="margin-top:10px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                               <button class="primary-btn" id="btn-vocab-loop-continue" type="button">➡️ 繼續下一詞 ▶</button>
                             </div>`
                          : ""
                      }
                    </div>`
                  : ""
              }
            </div>
          </div>
        `;
      }
    } else {
      // mode === "cloze": Pure Cloze Mode (hides all Chinese before submit!)
      const round = getVocabRound("cloze", state.vocabFilter, list);
      if (
        !runtime.vocabActiveCard ||
        runtime.vocabActiveCard.mode !== "cloze" ||
        runtime.vocabActiveCard.filter !== state.vocabFilter
      ) {
        if (!round.completed && round.queue.length) {
          runtime.vocabActiveCard = {
            mode: "cloze",
            filter: state.vocabFilter,
            itemId: round.queue[0],
            hintS2: false,
            stage2Fb: null,
            graded: false
          };
          runtime.vocabClozeValue = "";
        } else {
          runtime.vocabActiveCard = null;
        }
      }

      const card = runtime.vocabActiveCard;
      const item = card ? byId.get(card.itemId) : null;
      if (!item || (round.completed && !card)) {
        trainerBody = renderVocabRoundSummary("cloze", round, list);
      } else {
        const curScore = (round.scores && round.scores[item.id]) || 0;
        const roundTotal = round.total || list.length;
        const killedInRound = Object.values(round.scores || {}).filter((s) => s >= 2).length;
        const clozeHintStr = buildFirstLetterSkeleton(item.sentenceAnswer || item.en);

        trainerBody = `
          <div class="teaching-box" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span class="badge-tag">${escapeHtml(item.unit)} · Pure Cloze 剩餘 ${round.queue.length} 詞（已斬殺 ${killedInRound}/${roundTotal}）</span>
                ${item.isMust ? `<span class="must-badge">⭐ Key Term</span>` : ""}
              </div>
              ${renderKillPill(curScore)}
            </div>

            <div style="max-width:600px;margin:0 auto;">
              <div style="font-size:0.86rem;font-weight:700;color:var(--text-muted);margin-bottom:4px;">Pure English Sentence Cloze（作答前已隱藏中文翻譯，提交後展開 4 重解析）</div>
              <div class="cloze-sentence-box">${formatClozeBlankedSentence(item.sentenceBlanked)}</div>

              <input type="text" id="vocab-cloze-input" class="form-input ${card.stage2Fb ? (card.stage2Fb.passed ? "field-ok-border" : "field-error-border") : ""}" style="text-align:center;font-size:1.08rem;font-weight:700;" value="${escapeHtml(runtime.vocabClozeValue || "")}" placeholder="Type the missing English term from context..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
              ${
                card.hintS2
                  ? `<div style="margin-top:6px;font-size:0.9rem;font-weight:700;">💡 First-letter hint: <code>${escapeHtml(clozeHintStr)}</code></div>`
                  : ""
              }

              <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px;">
                <button class="primary-btn" id="btn-vocab-cloze-check" data-vocab-id="${item.id}" type="button">✅ 提交純例句答案</button>
                <button class="secondary-btn" id="btn-vocab-cloze-hint" type="button">💡 首字母提示</button>
                <button class="redo-btn" id="btn-vocab-cloze-redo" type="button">🔄 再做一次</button>
                <button class="secondary-btn" id="btn-vocab-restart-top" data-vocab-restart="all" data-vmode="cloze" type="button">🔁 重開本輪</button>
              </div>

              ${
                card.stage2Fb
                  ? `${renderVocabBreakdownHtml(item, card.stage2Fb.passed, "未答中！本輪計數歸零 (0/2)，將於 2–3 題後重考")}
                     <div style="margin-top:10px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                       <button class="primary-btn" id="btn-vocab-loop-continue" type="button">➡️ 繼續下一詞 ▶</button>
                     </div>`
                  : ""
              }
            </div>
          </div>
        `;
      }
    }

    const chainMasteredCount = new Set([
      ...Object.keys(state.vocabSpellDone || {}),
      ...Object.keys((state.vocabLoop && state.vocabLoop.chain && state.vocabLoop.chain.mastered) || {})
    ]).size;
    const clozeMasteredCount = Object.keys((state.vocabLoop && state.vocabLoop.cloze && state.vocabLoop.cloze.mastered) || {}).length;

    return `
      <section class="panel-card glass-surface">
        <div class="section-heading">
          <h2>🔤 社工核心單詞背誦訓練場（共 ${allBank.length} 個必考詞）</h2>
          <span class="badge-tag">錯題庫：${state.vocabMistakes.length} 詞 ｜ 2 階段斬殺：${chainMasteredCount} ｜ 純例句斬殺：${clozeMasteredCount}</span>
        </div>

        <div class="mode-tabs">
          <button class="mode-tab-btn ${mode === "en2zh" ? "active" : ""}" data-vocab-mode="en2zh" type="button">① 英揀中（MC）</button>
          <button class="mode-tab-btn ${mode === "chain" ? "active" : ""}" data-vocab-mode="chain" type="button">② 2 階段拼寫＋例句（循環）</button>
          <button class="mode-tab-btn ${mode === "cloze" ? "active" : ""}" data-vocab-mode="cloze" type="button">③ 純例句模式（Pure Cloze）</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
          <button class="chip-btn ${state.vocabFilter === "ALL" ? "active" : ""}" data-vocab-filter="ALL" type="button">全部 (${allBank.length})</button>
          <button class="chip-btn ${state.vocabFilter === "MUST" ? "active" : ""}" data-vocab-filter="MUST" type="button">⭐ 只操必背核心</button>
          <button class="chip-btn ${state.vocabFilter === "MISTAKES" ? "active" : ""}" data-vocab-filter="MISTAKES" type="button">❌ 單詞錯題庫 (${state.vocabMistakes.length})</button>
          ${["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"]
            .map((u) => `<button class="chip-btn ${state.vocabFilter === u ? "active" : ""}" data-vocab-filter="${u}" type="button">${u}</button>`)
            .join("")}
        </div>

        ${trainerBody}

        <details style="margin-top:14px;">
          <summary style="cursor:pointer;font-weight:800;padding:8px 0;">📑 展開查看當前分類完整單詞總表（${list.length} 詞${mode === "cloze" ? " · 練習時請先保持收合" : ""}）</summary>
          <div class="table-scroll" style="margin-top:8px;">
            <table class="sw-table">
              <thead><tr><th>單元</th><th>英文詞彙</th><th>繁體中文</th><th>語境與出處</th></tr></thead>
              <tbody>
                ${list
                  .map(
                    (v) => `<tr>
                      <td>${v.unit} ${v.isMust ? "⭐" : ""}</td>
                      <td><strong>${escapeHtml(v.en)}</strong></td>
                      <td>${escapeHtml(v.zh)}</td>
                      <td>${escapeHtml(v.exampleSentence || v.contextEn)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </details>
      </section>
    `;
  }

  // =========================================================================
  // 10. QUESTION VERBS & EXAM SCOPE TRAINER VIEW (13 VERBS + 26 MC)
  // =========================================================================
  function getFilteredVerbQuestions() {
    const qs = window.VERB_MC_QUESTIONS || [];
    if (state.verbFilter === "basic") return qs.filter((q) => q.category === "basic");
    if (state.verbFilter === "scope") return qs.filter((q) => q.category === "scope");
    return qs;
  }

  function renderVerbsView() {
    const verbs = window.QUESTION_VERBS || [];
    const qs = getFilteredVerbQuestions();
    const idx = qs.length ? state.verbIdx % qs.length : 0;
    const q = qs[idx];
    const doneCount = Object.keys(state.verbMcDone).length;

    return `
      <section class="panel-card glass-surface">
        <div class="section-heading">
          <h2>🎯 考題常見 13 個動詞審題 MC（Vocabulary §8）</h2>
          <span class="badge-tag">已通關：${doneCount} / ${(window.VERB_MC_QUESTIONS || []).length} 題</span>
        </div>

        <details open style="margin-bottom:16px;">
          <summary style="cursor:pointer;font-weight:800;margin-bottom:8px;">📋 13 個考試提問動詞速查表（點此收合／展開）</summary>
          <div class="table-scroll">
            <table class="sw-table">
              <thead><tr><th>#</th><th>題目常見動詞</th><th>中文意思</th><th>考場作答範圍攻略</th></tr></thead>
              <tbody>
                ${verbs
                  .map(
                    (v) => `<tr>
                      <td>${v.num}</td>
                      <td><mark class="must-hl">${escapeHtml(v.verb)}</mark></td>
                      <td><strong>${escapeHtml(v.zh)}</strong></td>
                      <td>${escapeHtml(v.tip)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </details>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="chip-btn ${state.verbFilter === "all" ? "active" : ""}" data-verb-filter="all" type="button">全部 26 題</button>
          <button class="chip-btn ${state.verbFilter === "basic" ? "active" : ""}" data-verb-filter="basic" type="button">📘 基礎審題 MC (13 題)</button>
          <button class="chip-btn ${state.verbFilter === "scope" ? "active" : ""}" data-verb-filter="scope" type="button">⚔️ 實戰範圍判斷 MC (13 題)</button>
        </div>

        ${
          q
            ? `<div class="teaching-box">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <span class="badge-tag">第 ${idx + 1} / ${qs.length} 題 · ${escapeHtml(q.verbRef)}</span>
                  ${state.verbMcDone[q.id] ? `<span style="color:#16a34a;font-weight:800;">🟢 已掌握</span>` : ""}
                </div>
                <p style="font-weight:800;font-size:1.04rem;margin:10px 0 4px;">${escapeHtml(q.questionEn)}</p>
                <p class="zh-text" style="margin:0 0 10px;">${escapeHtml(q.questionZh)}</p>

                <div class="mc-options">
                  ${q.options
                    .map((opt, optIdx) => {
                      let cls = "mc-option-btn";
                      if (runtime.verbFeedback && runtime.verbFeedback.qId === q.id) {
                        if (optIdx === q.correctIndex) cls += " selected-correct";
                        else if (runtime.verbFeedback.picked === optIdx) cls += " selected-wrong";
                      }
                      return `<button class="${cls}" data-verb-mc-pick="${optIdx}" data-verb-qid="${q.id}" type="button">
                        <div>${escapeHtml(opt.labelEn)}</div>
                        <div class="zh-text" style="margin:2px 0 0;font-size:0.84rem;">${escapeHtml(opt.labelZh)}</div>
                      </button>`;
                    })
                    .join("")}
                </div>

                ${
                  runtime.verbFeedback && runtime.verbFeedback.qId === q.id
                    ? `<div class="status-banner ${runtime.verbFeedback.correct ? "status-correct" : "status-wrong"}">
                        ${runtime.verbFeedback.correct ? "🟢 審題精準！" : "🔴 小心審題陷阱！"}
                        <div style="font-weight:500;margin-top:4px;">${escapeHtml(q.explanationEn)}</div>
                        <div class="zh-text" style="margin:3px 0 0;">${escapeHtml(q.explanationZh)}</div>
                      </div>`
                    : ""
                }

                <div style="display:flex;justify-content:space-between;margin-top:14px;">
                  <button class="secondary-btn" id="btn-verb-prev" type="button">◀ 上一題</button>
                  <button class="primary-btn" id="btn-verb-next" type="button">下一題 ▶</button>
                </div>
              </div>`
            : ""
        }
      </section>
    `;
  }

  // =========================================================================
  // 11. MAIN RENDER & EVENT DELEGATION
  // =========================================================================
  function renderApp() {
    const main = document.getElementById("main-content");
    if (!main) return;

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    if (state.view === "dashboard") main.innerHTML = renderDashboard();
    else if (state.view === "units") main.innerHTML = renderUnitView();
    else if (state.view === "vocab") main.innerHTML = renderVocabView();
    else if (state.view === "verbs") main.innerHTML = renderVerbsView();

    updateProgressHeader();
  }

  function copyTextToClipboard(text, btnEl) {
    const doneVisual = () => {
      if (!btnEl) return;
      const old = btnEl.textContent;
      btnEl.textContent = "✅ 已複製！直接貼上給 AI 即可";
      setTimeout(() => {
        btnEl.textContent = old;
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(doneVisual).catch(() => fallbackCopy(text, doneVisual));
    } else {
      fallbackCopy(text, doneVisual);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      cb();
    } catch (e) {}
    ta.remove();
  }

  const SPELLING_CANONICAL_MAP = {
    behaviour: "behavior",
    behaviours: "behaviors",
    judgement: "judgment",
    judgements: "judgments",
    nonjudgemental: "nonjudgmental",
    counselling: "counseling",
    counsellor: "counselor",
    counsellors: "counselors",
    individualisation: "individualization",
    personalisation: "personalization",
    organisation: "organization",
    organisations: "organizations",
    organisational: "organizational",
    recognise: "recognize",
    recognised: "recognized",
    analyse: "analyze",
    analysed: "analyzed",
    realise: "realize",
    mobilise: "mobilize",
    prioritise: "prioritize",
    maximise: "maximize",
    specialised: "specialized",
    categorise: "categorize",
    conceptualise: "conceptualize",
    emphasise: "emphasize",
    programme: "program",
    programmes: "programs",
    centred: "centered",
    practise: "practice",
    fulfil: "fulfill",
    favour: "favor",
    colour: "color",
    defence: "defense",
    offence: "offense",
    licence: "license",
    meso: "mezzo",
    "1": "one",
    "2": "two",
    "3": "three",
    "4": "four",
    "5": "five",
    "6": "six",
    "7": "seven"
  };

  // Domain synonym groups across Stage 2, Stage 3, Vocab, and Ecomap Lab
  const SYNONYM_GROUPS = [
    ["practice-based profession", "practice-oriented profession", "applied profession", "practical profession"],
    ["practice-based", "practice-oriented", "applied", "practical"],
    ["social change and development", "social change", "social transformation", "societal change", "social reform and development", "social progress and development"],
    ["social cohesion", "social unity", "social solidarity", "social integration", "community cohesion", "social harmony"],
    ["empowerment", "empowering", "empower", "capacity building"],
    ["liberation", "emancipation", "freedom", "freeing", "liberate", "liberating"],
    ["social justice", "justice", "societal justice", "social equity", "equity", "social fairness", "fairness", "equity and justice"],
    ["public trust and confidence", "public trust", "public confidence", "trust and confidence", "social trust"],
    ["ethical behaviours", "ethical behaviour", "ethical conduct", "ethical standards", "ethical actions", "moral behavior", "moral conduct", "ethical"],
    ["indigenous knowledge", "local knowledge", "native knowledge", "traditional knowledge"],
    ["knowledge", "professional knowledge", "expertise"],
    ["abilities", "capability", "capabilities", "competency", "competencies"],
    ["values and beliefs", "social work values", "beliefs and values", "values"],
    ["primary objective", "main objective", "primary goal", "main goal", "core objective", "primary aim", "main aim", "major objective"],
    ["protection of life", "life protection", "protecting life", "preserve life", "preserving life", "safety of life"],
    ["protection", "protecting", "safeguarding", "safety"],
    ["adjudication", "disciplinary adjudication", "ruling", "judgment", "arbitration", "disciplinary decision"],
    ["people in need", "those in need", "needy people", "clients in need", "vulnerable people"],
    ["unique value and dignity", "unique value", "value and dignity", "dignity and worth", "inherent dignity", "human dignity", "individual dignity", "worth and dignity", "dignity"],
    ["potential to develop", "potential for development", "capacity to develop", "ability to develop", "developmental potential", "potential to grow", "potential"],
    ["maximum benefits", "maximum benefit", "greatest benefits", "maximum welfare", "greatest welfare", "optimum benefits", "optimal benefits"],
    ["professional knowledge and skills", "knowledge and skills", "professional expertise", "expertise and skills", "professional competence", "professional capabilities"],
    ["human relationships", "central importance of human relationships", "people relationship", "people relationships", "interpersonal relationships", "social relationships", "relationships among people", "human relations", "relationships"],
    ["individualization", "individualized approach", "personalization"],
    ["individual", "unique individual", "individual person", "unique person"],
    ["specific", "unique", "distinct", "particular", "special"],
    ["purposeful expression of feelings", "purposeful expression", "expression of feelings", "expressing feelings purposefully", "intentional expression of feelings", "free expression of feelings"],
    ["negative feelings", "his negative feelings", "bad feelings", "unpleasant feelings", "negative emotions"],
    ["controlled emotional involvement", "controlled emotional engagement", "regulated emotional involvement", "disciplined emotional involvement"],
    ["change", "needs for change", "need for change", "client change", "needs to change"],
    ["assessment", "workers assessment", "worker assessment", "professional assessment", "evaluation"],
    ["acceptance", "accepting", "accepting the client", "unconditional acceptance"],
    ["deviancy", "deviance", "deviant behavior", "deviant conduct", "misbehavior"],
    ["approval", "agreeing with or approval", "agree with or approval", "agreeing", "agreement", "endorsement", "condoning", "approving"],
    ["nonjudgemental attitude", "nonjudgemental", "unbiased attitude", "non judgmental attitude", "not judging"],
    ["judging the guilt", "judging guilt", "judging", "condemning", "finding guilt", "blaming"],
    ["objective assessment", "impartial assessment", "neutral assessment", "unbiased assessment", "objective evaluation"],
    ["objective", "impartial", "unbiased", "neutral", "fair"],
    ["self-determination", "client self-determination", "self-direction", "freedom of choice", "autonomy", "independence"],
    ["mental and physical capacity", "physical and mental capacity", "mental and physical ability", "cognitive and physical capacity", "mental and physical capabilities", "capacity", "ability"],
    ["laws", "legislation", "legal rules", "statutes"],
    ["morals", "morality", "ethics", "ethical standards"],
    ["agency function", "agency role", "organizational function", "agency mandate", "agency policy"],
    ["a higher duty of himself", "higher duty of himself", "higher duty to himself", "higher duty to oneself", "higher duty to self", "higher duty", "duty of himself", "duty to self", "duty of care"],
    ["others", "other people", "other persons", "third parties"],
    ["social worker", "worker", "practitioner", "social workers"],
    ["social agency", "agency", "organization", "social welfare agency"],
    ["community", "society", "public"],
    ["confidentiality", "privacy", "keeping secrets", "confidential", "secrecy"],
    ["person-in-environment", "pie", "person-environment", "individual in environment"],
    ["environment", "surrounding", "surroundings", "social environment"],
    ["interdependent", "interdependence", "mutually dependent", "interconnected", "interrelated"],
    ["boundaries", "limits", "borders"],
    ["hierarchy", "power structure", "power hierarchy", "ranking", "power distribution"],
    ["equilibrium", "balance", "homeostasis", "stability", "steady state"],
    ["feedback", "information flow", "response", "feedback loop"],
    ["circular causality", "reciprocal causality", "mutual causation", "bidirectional causality", "mutual influence"],
    ["wholeness", "holism", "holistic", "totality", "unity"],
    ["human in context", "person in context", "people in context", "individual in context", "human being in context"],
    ["multidimensional", "multiple dimensions", "multi-faceted", "multifaceted"],
    ["development as evolutionary change", "evolutionary change", "development as evolution", "evolutionary development"],
    ["evolutionary", "evolving", "progressive", "gradual"],
    ["focus on strengths", "strength-focused", "focus on strength", "emphasis on strengths", "build on strengths"],
    ["strengths and competencies", "strengths", "strength and competence", "strengths and abilities", "competencies", "assets"],
    ["multiple possibilities for change", "multiple possibilities of change", "various possibilities for change", "many possibilities for change", "cycle of change"],
    ["one positive change", "positive change", "small positive change"],
    ["focus on context", "focus on environment", "context-focused", "environment-focused"],
    ["goodness of fit", "person-environment fit", "adaptive match", "best fit"],
    ["contributors", "active contributors", "participating members"],
    ["development in context", "contextual development", "development within context", "development in environment"],
    ["act on and respond to", "act on and respond", "influence and respond to", "interact with", "affect and respond to"],
    ["adaptive fit", "adaptation", "mutual adaptation"],
    ["resources and demands", "demands and resources", "needs and resources"],
    ["blame", "blaming", "guilt", "fault"],
    ["focal system", "target system", "central system", "client system", "focus system"],
    ["biopsychosocial", "bio-psycho-social", "biological psychological social"],
    ["cognitive", "cognition", "thoughts", "thinking"],
    ["emotional", "emotion", "emotions", "feelings", "affective"],
    ["cultural influence", "cultural", "culture", "cultural factors", "cultural background"],
    ["ecomap", "eco-map", "ecological map"],
    ["five-point schema", "five-point framework", "5-point schema", "5-point framework"],
    ["closed systems", "closed", "isolated systems", "isolated"],
    ["generalist practice", "generalist social work", "generalist approach", "generalist intervention", "generalist"],
    ["current situation", "situation", "present situation", "current condition", "present condition", "current status", "present status", "status quo"],
    ["resources", "available resources", "support", "assets"],
    ["mezzo", "mezzo level"],
    ["macro", "macro level", "societal"],
    ["key performance indicators", "kpi", "performance indicators"],
    ["strength-oriented", "strengths-oriented", "strengths-focused", "positive-oriented", "asset-oriented"],
    ["strength-promoting", "strengths-promoting", "empowering language"],
    ["competence", "competency", "capability", "efficacy", "self-efficacy"],
    ["strength-based", "strengths perspective", "strength perspective", "strength-based approach", "strengths-based approach", "asset-based"],
    ["empowerment approach", "strength-based empowerment", "empowerment perspective", "empowerment strategy", "empowerment"],
    ["ecosystems perspective", "ecosystem perspective", "ecosystems theory", "ecosystem theory", "ecological perspective", "ecological systems"],
    ["intervention level", "level of intervention", "levels of intervention"],
    ["intervention method", "method of intervention", "methods of intervention"],
    ["case", "casework", "case work", "individual counseling", "case counseling"],
    ["group or programs", "group", "groups or programs", "group and program", "groups and programs", "groupwork", "group work", "programs"],
    ["community/ societal programs/ policy", "community", "policy", "community work", "societal programs", "social policy", "community and policy", "community or policy"],
    ["ethical dilemma", "dilemmas", "dilemma", "moral dilemma", "ethical conflict"],
    ["ethical principles screen", "eps", "ethical principles scan", "ethical principle screen", "ethical principles screening"],
    ["truthfulness", "honesty", "truth", "veracity", "being truthful"],
    ["fidelity", "faithfulness", "loyalty", "keeping promises", "trustworthiness", "keeping commitments"],
    ["beneficence", "doing good", "welfare", "well-being", "wellbeing", "acting in best interest"],
    ["rights", "entitlements"],
    ["rights, responsibilities", "rights and responsibilities"],
    ["discuss", "discussion", "talk", "consult", "communicate", "negotiate"],
    ["supervisor", "supervisors", "manager", "senior", "colleague", "supervision"],
    ["approval", "permission", "consent", "authorization"],
    ["documentation", "document", "recording", "case recording", "record keeping", "written records", "case notes", "documenting", "records"],
    ["engagement", "engaging", "building rapport", "initial contact", "reaching out", "establishing relationship"],
    ["voluntary", "voluntary client", "voluntary applicant", "willing"],
    ["non-voluntary", "nonvoluntary", "reluctant"],
    ["involuntary", "mandated", "compulsory", "forced", "court-ordered", "legally mandated"],
    ["feelings", "emotions", "emotion"],
    ["facts, feelings", "facts and feelings"],
    ["circumstances", "situations", "situation", "context", "conditions"],
    ["the significant people", "significant people", "important people", "informants", "significant others"],
    ["records and documents", "records and files", "documents and records", "files and records", "written records", "case records"],
    ["immediate or presenting problems", "presenting problems", "immediate", "presenting", "immediate problem", "presenting problem", "immediate problems", "surface problem", "apparent problem"],
    ["underlying problems", "underlying", "underlying problem", "root problem", "root cause", "latent problem", "deep-seated problem"],
    ["contributory factors", "contributory", "contributing", "causal", "working problems", "working problem", "contributing factors", "causal factors", "working"],
    ["maximum feasibility", "highest feasibility", "most feasible", "practicality", "feasibility"],
    ["counselling", "casework", "case counseling", "individual counseling", "therapy"],
    ["skills training group", "skill training group", "skills training", "training group", "skills group"],
    ["referral", "referrals", "service referral", "referring"],
    ["inter-disciplinary teamwork", "interdisciplinary teamwork", "inter-disciplinary collaboration", "interdisciplinary collaboration", "multidisciplinary teamwork", "multi-disciplinary teamwork", "cross-disciplinary teamwork", "teamwork"],
    ["social policies", "social policy", "policy", "policies"],
    ["social broker", "broker", "resource broker", "service broker"],
    ["facilitator", "enabler", "group facilitator"],
    ["teacher", "educator", "instructor", "trainer", "coach"],
    ["mediator", "negotiator", "conciliator", "arbitrator", "conflict resolver"],
    ["advocate", "advocator", "champion", "rights defender"]
  ];

  function normalizeText(s) {
    let str = String(s || "");
    if (typeof str.normalize === "function") {
      str = str.normalize("NFKC");
    }
    return str
      .toLowerCase()
      .replace(/\u3000/g, " ")
      .replace(/[&+]/g, " and ")
      .replace(/['’‘`]/g, "")
      .replace(/[.,;:!?()[\]{}<>"“”\-–—_/\\|~@#$%^*=，。；：！？（）「」『』【】《》、…·～]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function canonicalizeText(norm) {
    if (!norm) return "";
    return norm
      .split(" ")
      .map((tok) => SPELLING_CANONICAL_MAP[tok] || tok)
      .join(" ");
  }

  function stripLeadingArticles(norm) {
    return norm.replace(/^(a|an|the)\s+/, "");
  }

  function singularizeToken(w) {
    if (!w || w.length < 4) return w;
    if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
    if (/(ss|us|is|ics)$/.test(w)) return w;
    if (/(ches|shes|xes|sses|zes)$/.test(w)) return w.slice(0, -2);
    if (w.endsWith("s")) return w.slice(0, -1);
    return w;
  }

  function singularizeText(norm) {
    if (!norm) return "";
    return norm.split(" ").map(singularizeToken).join(" ");
  }

  function compactText(norm) {
    return norm.replace(/\s+/g, "");
  }

  function buildTextSignatures(raw) {
    const base = canonicalizeText(normalizeText(raw));
    if (!base) return [];
    const noArt = stripLeadingArticles(base);
    const sing = singularizeText(noArt);
    const sigs = new Set([
      base,
      noArt,
      sing,
      compactText(base),
      compactText(noArt),
      compactText(sing)
    ]);
    sigs.delete("");
    return Array.from(sigs);
  }

  // Pre-build O(1) lookup from any signature to all equivalent canonical variants
  const SYNONYM_LOOKUP = (() => {
    const map = new Map();
    SYNONYM_GROUPS.forEach((group) => {
      const normalizedGroup = Array.from(new Set(group.map((item) => canonicalizeText(normalizeText(item))).filter(Boolean)));
      normalizedGroup.forEach((term) => {
        buildTextSignatures(term).forEach((sig) => {
          if (!map.has(sig)) map.set(sig, new Set());
          const bucket = map.get(sig);
          normalizedGroup.forEach((g) => bucket.add(g));
        });
      });
    });
    return map;
  })();

  function expandAcceptedVariants(acceptedList) {
    const expanded = new Set();
    (acceptedList || []).forEach((item) => {
      const canon = canonicalizeText(normalizeText(item));
      if (!canon) return;
      expanded.add(canon);
      buildTextSignatures(canon).forEach((sig) => {
        const synSet = SYNONYM_LOOKUP.get(sig);
        if (synSet) {
          synSet.forEach((syn) => expanded.add(syn));
        }
      });
    });
    return Array.from(expanded);
  }

  function isAnswerMatch(userInput, acceptedList) {
    const userSigs = buildTextSignatures(userInput);
    if (!userSigs.length) return false;
    const expanded = expandAcceptedVariants(acceptedList);
    const acceptedSigs = new Set();
    expanded.forEach((acc) => {
      buildTextSignatures(acc).forEach((sig) => acceptedSigs.add(sig));
    });
    return userSigs.some((uSig) => acceptedSigs.has(uSig));
  }

  function containsKeywordConcept(userText, keyword) {
    const normUser = canonicalizeText(normalizeText(userText));
    if (!normUser) return false;
    const singUser = singularizeText(normUser);
    const userTokens = new Set(normUser.split(" "));
    const singUserTokens = new Set(singUser.split(" "));
    const paddedNorm = " " + normUser + " ";
    const paddedSing = " " + singUser + " ";

    const variants = expandAcceptedVariants([keyword]);
    return variants.some((v) => {
      const noArt = stripLeadingArticles(v);
      const singV = singularizeText(noArt);
      const compactV = compactText(noArt);
      const compactSingV = compactText(singV);
      return (
        paddedNorm.includes(" " + v + " ") ||
        paddedNorm.includes(" " + noArt + " ") ||
        paddedSing.includes(" " + singV + " ") ||
        (compactV.length >= 5 && (userTokens.has(compactV) || singUserTokens.has(compactSingV)))
      );
    });
  }

  function handleMainClick(e) {
    const t = e.target.closest("button");
    if (!t) return;

    // Navigation & unit jump
    if (t.dataset.nav) {
      state.view = t.dataset.nav;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.jumpUnit) {
      state.view = "units";
      state.currentUnit = t.dataset.jumpUnit;
      saveState();
      renderApp();
      const follow = document.getElementById("pdf-auto-follow");
      if (pdfState.isOpen && follow && follow.checked) {
        const u = ALL_UNITS.find((x) => x.id === state.currentUnit);
        if (u) jumpPdfToPage(u.pdfPage);
      }
      return;
    }
    if (t.dataset.unitMode) {
      state.unitMode = t.dataset.unitMode;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.openPdfPage) {
      openPdfDrawer(Number(t.dataset.openPdfPage));
      return;
    }
    if (t.id === "btn-start-exam-day5") {
      state.view = "units";
      state.unitMode = "recall";
      state.examMode = true;
      state.currentUnit = "C1";
      saveState();
      renderApp();
      return;
    }
    if (t.id === "btn-reset-demo-confirm") {
      if (confirm("確定要重設所有單元進度、錯題本與測驗紀錄嗎？此動作會清空儲存進度（建議先按「複製進度碼」備份）。")) {
        localStorage.removeItem(STORAGE_KEY);
        state = structuredCloneCompat(DEFAULT_STATE);
        Object.keys(runtime).forEach((k) => delete runtime[k]);
        runtime.stage1Selections = {};
        runtime.stage1Feedback = {};
        runtime.stage2Feedback = {};
        runtime.stage3SentencesState = {};
        runtime.stage3State = {};
        runtime.checkpointChoice = {};
        runtime.ethicalChoice = {};
        runtime.vocabCurrentQ = null;
        runtime.vocabFeedback = null;
        runtime.vocabSpellValue = "";
        runtime.vocabClozeValue = "";
        runtime.vocabActiveCard = null;
        runtime.verbFeedback = null;
        runtime.ecoLabInitialized = false;
        runtime.ecoLayerFeedback = null;
        runtime.ecoQFeedback = {};
        runtime.backupRestoreOpen = false;
        runtime.backupRestoreText = "";
        runtime.backupStatusMsg = null;
        applyThemeAndVisuals();
        renderApp();
      }
      return;
    }

    // Dashboard Code Backup & Restore Actions
    if (t.id === "btn-copy-progress-code") {
      const code = encodeProgressCode(state);
      runtime.backupStatusMsg = {
        ok: true,
        msg: "✅ 已產生並複製永久進度碼（ISW1:...）！建議貼至記事本或雲端筆記備份。"
      };
      renderApp();
      const freshBtn = document.getElementById("btn-copy-progress-code");
      copyTextToClipboard(code, freshBtn);
      return;
    }
    if (t.id === "btn-toggle-restore-box") {
      runtime.backupRestoreOpen = !runtime.backupRestoreOpen;
      runtime.backupStatusMsg = null;
      renderApp();
      if (runtime.backupRestoreOpen) focusInputById("restore-progress-input");
      return;
    }
    if (t.id === "btn-clear-restore-box") {
      runtime.backupRestoreText = "";
      runtime.backupStatusMsg = null;
      renderApp();
      focusInputById("restore-progress-input");
      return;
    }
    if (t.id === "btn-apply-progress-restore") {
      const ta = document.getElementById("restore-progress-input");
      const rawText = ta ? ta.value : runtime.backupRestoreText || "";
      runtime.backupRestoreText = rawText;
      try {
        const candidate = decodeProgressCode(rawText);
        state = normalizeLoadedState(deepMerge(DEFAULT_STATE, candidate));
        saveState();
        runtime.backupStatusMsg = {
          ok: true,
          msg: `✅ 進度碼還原成功！已安全寫入永久 Key（${STORAGE_KEY}）並更新全部統計。`
        };
        runtime.backupRestoreOpen = false;
        runtime.backupRestoreText = "";
        runtime.vocabActiveCard = null;
        runtime.vocabCurrentQ = null;
        runtime.ecoQFeedback = {};
        runtime.ecoLayerFeedback = null;
        applyThemeAndVisuals();
        renderApp();
      } catch (err) {
        runtime.backupStatusMsg = {
          ok: false,
          msg: "🔴 還原失敗：" + (err && err.message ? err.message : "無法解析進度碼")
        };
        renderApp();
        focusInputById("restore-progress-input");
      }
      return;
    }
    if (t.id === "btn-export-progress-json") {
      try {
        const jsonPayload = JSON.stringify(
          { format: "ISW_PROGRESS_V1", savedAt: new Date().toISOString(), data: state },
          null,
          2
        );
        const blob = new Blob([jsonPayload], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `DSS10149_ISW_progress_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        runtime.backupStatusMsg = { ok: true, msg: "✅ 已下載 JSON 進度備份檔！" };
      } catch (err) {
        runtime.backupStatusMsg = { ok: false, msg: "🔴 JSON 匯出失敗：" + (err && err.message ? err.message : "") };
      }
      renderApp();
      return;
    }

    if (t.dataset.resolveMistake) {
      resolveMistake(t.dataset.resolveMistake);
      renderApp();
      return;
    }
    if (t.id === "btn-clear-resolved") {
      state.mistakes = state.mistakes.filter((m) => !m.resolved);
      saveState();
      renderApp();
      return;
    }

    // Guided Checkpoints
    if (t.dataset.cpId) {
      const unitId = t.dataset.cpUnit;
      const cpId = t.dataset.cpId;
      const optIdx = Number(t.dataset.cpOpt);
      const unit = ALL_UNITS.find((u) => u.id === unitId);
      let cp = null;
      unit.sections.forEach((s) => (s.checkpoints || []).forEach((c) => { if (c.id === cpId) cp = c; }));
      if (!cp) return;
      const correct = optIdx === cp.correctIndex;
      runtime.checkpointChoice[cpId] = { picked: optIdx, correct };
      if (correct) {
        state.completedCheckpoints[cpId] = true;
        resolveMistake(cpId);
        saveState();
        showCheerToast({ customSubtitle: `${unitId} 理解檢查站過關` });
      } else {
        addMistake({
          id: cpId,
          unit: unitId,
          source: "理解檢查站",
          title: cp.questionZh || cp.questionEn,
          detail: cp.explanationZh || cp.explanationEn
        });
      }
      renderApp();
      return;
    }

    // C5 Walkthrough & Lab controls
    if (t.dataset.ecoCase !== undefined) {
      state.ecomapCaseIdx = Number(t.dataset.ecoCase);
      state.ecomapStepIdx = 0;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.ecoStep !== undefined) {
      state.ecomapStepIdx = Number(t.dataset.ecoStep);
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.ecoLab !== undefined) {
      state.ecomapLabIdx = Number(t.dataset.ecoLab);
      runtime.ecoLayerFeedback = null;
      saveState();
      renderApp();
      return;
    }
    if (t.id === "btn-eco-random-next") {
      const c5 = ALL_UNITS.find((u) => u.id === "C5");
      const labs = (c5 && c5.practiceLabs) || [];
      if (labs.length > 1) {
        const candidates = [];
        for (let i = 0; i < labs.length; i++) {
          if (i !== state.ecomapLabIdx) candidates.push(i);
        }
        state.ecomapLabIdx = candidates[Math.floor(Math.random() * candidates.length)];
      }
      runtime.ecoLayerFeedback = null;
      saveState();
      renderApp();
      return;
    }
    if (t.id === "btn-eco-toggle-zh") {
      state.ecoLabShowZh = !state.ecoLabShowZh;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.ecoCheckLayers) {
      const labId = t.dataset.ecoCheckLayers;
      const c5 = ALL_UNITS.find((u) => u.id === "C5");
      const lab = c5.practiceLabs.find((l) => l.id === labId);
      const d = state.ecomapLabDrafts[labId] || {
        micro: lab.defaultMicro.join(", "),
        mezzo: lab.defaultMezzo.join(", "),
        macro: lab.defaultMacro.join(", ")
      };
      const missing = [];
      if (!splitEcoTokens(d.micro).length) missing.push("Micro");
      if (!splitEcoTokens(d.mezzo).length) missing.push("Mezzo");
      if (!splitEcoTokens(d.macro).length) missing.push("Macro");
      runtime.ecoLayerFeedback = {
        labId,
        ok: missing.length === 0,
        msg: missing.length === 0 ? "已列出 Micro / Mezzo / Macro 項目，請對照下方參考重點確認 Bio-Psycho-Social 與制度細節。" : `缺少：${missing.join("、")}`
      };
      renderApp();
      return;
    }
    if (t.dataset.ecoRedoLayers) {
      const labId = t.dataset.ecoRedoLayers;
      if (!state.ecomapLabDrafts[labId]) state.ecomapLabDrafts[labId] = { q1: "", q2: "", q3: "", q4: "", q5: "", submitted: false };
      state.ecomapLabDrafts[labId].micro = "";
      state.ecomapLabDrafts[labId].mezzo = "";
      state.ecomapLabDrafts[labId].macro = "";
      runtime.ecoLayerFeedback = null;
      renderApp();
      focusInputById(`eco-${labId}-micro`);
      return;
    }
    if (t.dataset.ecoCheckQ) {
      const qKey = t.dataset.ecoCheckQ;
      const labId = t.dataset.labId;
      const c5 = ALL_UNITS.find((u) => u.id === "C5");
      const lab = c5.practiceLabs.find((l) => l.id === labId);
      if (!state.ecomapLabDrafts[labId]) {
        state.ecomapLabDrafts[labId] = {
          micro: lab.defaultMicro.join(", "),
          mezzo: lab.defaultMezzo.join(", "),
          macro: lab.defaultMacro.join(", "),
          q1: "", q2: "", q3: "", q4: "", q5: "", submitted: false
        };
      }
      const inp = document.getElementById(`eco-${labId}-${qKey}`);
      if (inp) state.ecomapLabDrafts[labId][qKey] = inp.value;
      saveState();
      const res = evaluateEcoSchemaField(lab, qKey, state.ecomapLabDrafts[labId][qKey]);
      runtime.ecoQFeedback[labId + "__" + qKey] = res;
      if (res.ok) showCheerToast({ customSubtitle: `C5 Ecomap · ${qKey.toUpperCase()} 得分點過關` });
      renderApp();
      return;
    }
    if (t.dataset.ecoRedoQ) {
      const qKey = t.dataset.ecoRedoQ;
      const labId = t.dataset.labId;
      if (state.ecomapLabDrafts[labId]) {
        state.ecomapLabDrafts[labId][qKey] = "";
        state.ecomapLabDrafts[labId].submitted = false;
      }
      delete runtime.ecoQFeedback[labId + "__" + qKey];
      renderApp();
      focusInputById(`eco-${labId}-${qKey}`);
      return;
    }
    if (t.id === "btn-redo-eco-lab-all") {
      const labId = t.dataset.labId;
      const existing = state.ecomapLabDrafts[labId] || {};
      state.ecomapLabDrafts[labId] = {
        micro: existing.micro !== undefined ? existing.micro : "",
        mezzo: existing.mezzo !== undefined ? existing.mezzo : "",
        macro: existing.macro !== undefined ? existing.macro : "",
        q1: "", q2: "", q3: "", q4: "", q5: "",
        submitted: false
      };
      ECO_SCHEMA_FIELDS.forEach((f) => delete runtime.ecoQFeedback[labId + "__" + f.key]);
      renderApp();
      focusInputById(`eco-${labId}-q1`);
      return;
    }
    if (t.id === "btn-submit-eco-lab") {
      const labId = t.dataset.labId;
      const c5 = ALL_UNITS.find((u) => u.id === "C5");
      const lab = c5.practiceLabs.find((l) => l.id === labId);
      if (!state.ecomapLabDrafts[labId]) {
        state.ecomapLabDrafts[labId] = {};
      }
      const d = state.ecomapLabDrafts[labId];
      if (d.micro === undefined) d.micro = lab.defaultMicro.join(", ");
      if (d.mezzo === undefined) d.mezzo = lab.defaultMezzo.join(", ");
      if (d.macro === undefined) d.macro = lab.defaultMacro.join(", ");
      ECO_SCHEMA_FIELDS.forEach((f) => {
        const el = document.getElementById(`eco-${labId}-${f.key}`);
        if (el) d[f.key] = el.value;
        runtime.ecoQFeedback[labId + "__" + f.key] = evaluateEcoSchemaField(lab, f.key, d[f.key]);
      });
      d.submitted = true;
      saveState();
      showCheerToast({ customSubtitle: "Ecomap 五點框架完成" });
      renderApp();
      return;
    }
    if (t.id === "btn-copy-eco-ai") {
      const labId = t.dataset.labId;
      const c5 = ALL_UNITS.find((u) => u.id === "C5");
      const lab = c5.practiceLabs.find((l) => l.id === labId);
      const d = state.ecomapLabDrafts[labId] || {};
      const prompt = `請以 DSS10149 Introduction to Social Work（Ecosystems Theory, Ecomap & Five-Point Schema）標準批改我的個案評估：\n個案：${lab.titleEn}\nEcomap - Micro: ${d.micro || ""}\nMezzo: ${d.mezzo || ""}\nMacro: ${d.macro || ""}\n1st Focal system: ${d.q1 || ""}\n2nd Inside (Bio/Psycho/Social/Cultural): ${d.q2 || ""}\n3rd Outside (Current situation + Resources + Closed systems): ${d.q3 || ""}\n4th Connect (Generalist practice): ${d.q4 || ""}\n5th Move through time (KPIs): ${d.q5 || ""}`;
      copyTextToClipboard(prompt, t);
      return;
    }

    // C6 Intervention Practice Lab
    if (t.dataset.intCase !== undefined) {
      state.interventionLabIdx = Number(t.dataset.intCase);
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.intRedoField) {
      const cid = t.dataset.caseId;
      const field = t.dataset.intRedoField;
      if (state.interventionDrafts[cid]) {
        state.interventionDrafts[cid][field] = "";
        if (state.interventionDrafts[cid].fieldFeedback) {
          delete state.interventionDrafts[cid].fieldFeedback[field];
        }
        state.interventionDrafts[cid].feedbackHtml = "";
      }
      renderApp();
      focusInputById(`int-${cid}-${field}`);
      return;
    }
    if (t.id === "btn-redo-int-all") {
      const cid = t.dataset.caseId;
      const keepShow = Boolean(state.interventionDrafts[cid] && state.interventionDrafts[cid].showModel);
      state.interventionDrafts[cid] = {
        level: "", target: "", method: "", aim: "", strategy: "", action: "",
        feedbackHtml: "", showModel: keepShow, fieldFeedback: {}
      };
      renderApp();
      focusInputById(`int-${cid}-level`);
      return;
    }
    if (t.id === "btn-check-int-plan") {
      const cid = t.dataset.caseId;
      const d = state.interventionDrafts[cid] || { level: "", target: "", method: "", aim: "", strategy: "", action: "" };
      ["level", "target", "method", "aim", "strategy", "action"].forEach((fk) => {
        const el = document.getElementById(`int-${cid}-${fk}`);
        if (el) d[fk] = el.value;
      });
      const vagueCheck = detectVagueIntervention(d.action, d.strategy);
      const missingCols = [];
      const fieldFeedback = {};

      if (!String(d.level || "").trim()) {
        missingCols.push("Intervention level");
        fieldFeedback.level = { ok: false, status: "missing", msg: "🟠 未填寫 Intervention level（請寫明 Micro / Mezzo / Macro）" };
      } else {
        fieldFeedback.level = { ok: true, msg: "🟢 已指明介入層面！" };
      }
      if (!String(d.target || "").trim()) {
        missingCols.push("Target");
        fieldFeedback.target = { ok: false, status: "missing", msg: "🟠 未填寫 Target（請具體指明各系統對應對象）" };
      } else {
        fieldFeedback.target = { ok: true, msg: "🟢 Target 對象明確！" };
      }
      if (!String(d.method || "").trim()) {
        missingCols.push("Intervention method");
        fieldFeedback.method = { ok: false, status: "missing", msg: "🟠 未填寫 Method（Case / Group / Program / Community / Policy）" };
      } else {
        fieldFeedback.method = { ok: true, msg: "🟢 介入方法清晰！" };
      }

      const aimRaw = String(d.aim || "").trim();
      const aimLower = aimRaw.toLowerCase();
      if (!aimRaw) {
        missingCols.push("Aim (Bio/Psycho/Social)");
        fieldFeedback.aim = { ok: false, status: "missing", msg: "🟠 未填寫 Aim！" };
      } else if (!(aimLower.includes("bio") && aimLower.includes("psycho") && aimLower.includes("social"))) {
        fieldFeedback.aim = { ok: false, status: "missing", msg: "🟠 請同時分列 Biological / Psychological / Social 三維度 Aim！" };
      } else {
        fieldFeedback.aim = { ok: true, msg: "🟢 Aim 已涵蓋 Bio / Psycho / Social！" };
      }

      if (!String(d.strategy || "").trim()) {
        missingCols.push("Intervention strategy");
        fieldFeedback.strategy = { ok: false, status: "missing", msg: "🟠 未填寫 Strategy（Strength-based / Empowerment / Ecosystems 等）" };
      } else {
        fieldFeedback.strategy = { ok: true, msg: "🟢 策略理論運用合理！" };
      }

      if (vagueCheck.isVague) {
        fieldFeedback.action = {
          ok: false,
          status: "wrong",
          msg: `🔴 ${vagueCheck.reason} 請寫清楚每週幾次／分鐘、教授咩具體技巧／活動主題！`
        };
      } else {
        fieldFeedback.action = { ok: true, msg: "🟢 Action plan 具體可行，無空泛字眼！" };
      }

      d.fieldFeedback = fieldFeedback;

      if (vagueCheck.isVague) {
        d.feedbackHtml = `<div class="status-banner status-missing">🟠 防空泛警告：${escapeHtml(vagueCheck.reason)}<br>👉 請參考上方 Action plan 欄位正下方之具體細節提示修正！</div>`;
      } else if (missingCols.length) {
        d.feedbackHtml = `<div class="status-banner status-missing">🟠 尚欠欄位：${escapeHtml(missingCols.join("、"))}（請查看各欄正下方提示）</div>`;
      } else {
        d.feedbackHtml = `<div class="status-banner status-correct">🟢 6 欄齊全且行動計劃具體清晰！無空泛字眼，符合 Slide 56 評分準則！</div>`;
        showCheerToast({ customSubtitle: "C6 六欄介入計劃具體通關" });
      }
      state.interventionDrafts[cid] = d;
      saveState();
      renderApp();
      return;
    }
    if (t.id === "btn-toggle-int-model") {
      const cid = t.dataset.caseId;
      if (!state.interventionDrafts[cid]) state.interventionDrafts[cid] = {};
      state.interventionDrafts[cid].showModel = !state.interventionDrafts[cid].showModel;
      saveState();
      renderApp();
      return;
    }
    if (t.id === "btn-copy-int-ai") {
      const cid = t.dataset.caseId;
      const c6 = ALL_UNITS.find((u) => u.id === "C6");
      const activeCase = c6.interventionPracticeCases.find((c) => c.id === cid);
      const d = state.interventionDrafts[cid] || {};
      const prompt = `請按 DSS10149 Slide 56 六欄介入框架批改我的答案：\n個案：${activeCase.titleEn}\n1. Level: ${d.level || ""}\n2. Target: ${d.target || ""}\n3. Method: ${d.method || ""}\n4. Aim: ${d.aim || ""}\n5. Strategy: ${d.strategy || ""}\n6. Action plan: ${d.action || ""}`;
      copyTextToClipboard(prompt, t);
      return;
    }

    // C7 Ethical Gauntlet
    if (t.dataset.ethId) {
      const scId = t.dataset.ethId;
      const optIdx = Number(t.dataset.ethOpt);
      const c7 = ALL_UNITS.find((u) => u.id === "C7");
      const sc = c7.ethicalScenarios.find((s) => s.id === scId);
      if (!sc) return;
      const correct = optIdx === sc.correctIndex;
      runtime.ethicalChoice[scId] = { picked: optIdx, correct };
      if (correct) {
        state.ethicalPassed[scId] = true;
        resolveMistake(scId);
        saveState();
        showCheerToast({ customSubtitle: "C7 倫理實戰闖關成功" });
      } else {
        addMistake({
          id: scId,
          unit: "C7",
          source: "倫理實戰闖關",
          title: sc.tag,
          detail: sc.explanationZh
        });
      }
      renderApp();
      return;
    }

    // Recall Mode Toggles
    if (t.id === "btn-toggle-only-must") {
      state.onlyMust = !state.onlyMust;
      saveState();
      renderApp();
      return;
    }
    if (t.id === "btn-toggle-exam-mode") {
      state.examMode = !state.examMode;
      saveState();
      renderApp();
      return;
    }

    // Stage 1 Actions
    if (t.dataset.s1Pick) {
      const id = t.dataset.s1Pick;
      const val = t.dataset.val;
      if (!runtime.stage1Selections[id]) runtime.stage1Selections[id] = [];
      if (!runtime.stage1Selections[id].includes(val)) runtime.stage1Selections[id].push(val);
      delete runtime.stage1Feedback[id];
      renderApp();
      return;
    }
    if (t.dataset.s1Remove) {
      const id = t.dataset.s1Remove;
      const idx = Number(t.dataset.idx);
      if (runtime.stage1Selections[id]) runtime.stage1Selections[id].splice(idx, 1);
      delete runtime.stage1Feedback[id];
      renderApp();
      return;
    }
    if (t.dataset.s1Reset) {
      const id = t.dataset.s1Reset;
      runtime.stage1Selections[id] = [];
      delete runtime.stage1Feedback[id];
      renderApp();
      return;
    }
    if (t.dataset.s1RedoCount) {
      const id = t.dataset.s1RedoCount;
      runtime["s1count_" + id] = "";
      delete runtime.stage1Feedback[id];
      renderApp();
      focusInputById("s1-count-" + id);
      return;
    }
    if (t.dataset.s1Hint) {
      const id = t.dataset.s1Hint;
      const unit = ALL_UNITS.find((u) => u.id === state.currentUnit);
      const q = unit.recall.stage1.find((x) => x.id === id);
      if (q) runtime.stage1Feedback[id] = `<div class="inline-feedback-box is-missing">💡 ${escapeHtml(q.hintZh)}</div>`;
      renderApp();
      return;
    }
    if (t.dataset.s1CheckOrder) {
      const id = t.dataset.s1CheckOrder;
      const unitId = t.dataset.unit;
      const unit = ALL_UNITS.find((u) => u.id === unitId);
      const q = unit.recall.stage1.find((x) => x.id === id);
      const picked = runtime.stage1Selections[id] || [];
      if (picked.length < q.items.length) {
        runtime.stage1Feedback[id] = `<div class="inline-feedback-box is-missing">🟠 尚未排完所有項目（${picked.length} / ${q.items.length}）！</div>`;
        renderApp();
        return;
      }
      const allMatch = q.items.every((ans, idx) => ans === picked[idx]);
      if (allMatch) {
        state.stage1Done[id] = true;
        resolveMistake(id);
        saveState();
        runtime.stage1Feedback[id] = `<div class="inline-feedback-box is-correct">🟢 次序完全正確！</div>`;
        showCheerToast({ isPureEnglish: state.examMode, customSubtitle: `${unitId} Stage 1 次序過關` });
      } else {
        runtime.stage1Feedback[id] = `<div class="inline-feedback-box is-order">🟣 次序錯誤（紫色項目位置不對）！已列入錯題本。正確順序：${q.items.map((x, i) => `${i + 1}. ${escapeHtml(x)}`).join(" → ")}</div>`;
        addMistake({
          id,
          unit: unitId,
          source: "Stage 1 次序重組",
          title: q.promptZh || q.promptEn,
          detail: "正確順序：" + q.items.join(" → ")
        });
      }
      renderApp();
      return;
    }
    if (t.dataset.s1CheckCount) {
      const id = t.dataset.s1CheckCount;
      const unitId = t.dataset.unit;
      const unit = ALL_UNITS.find((u) => u.id === unitId);
      const q = unit.recall.stage1.find((x) => x.id === id);
      const inp = document.getElementById("s1-count-" + id);
      const val = Number(inp ? inp.value : 0);
      runtime["s1count_" + id] = inp ? inp.value : "";
      if (val === q.expectedCount) {
        state.stage1Done[id] = true;
        resolveMistake(id);
        saveState();
        runtime.stage1Feedback[id] = `<div class="inline-feedback-box is-correct">🟢 正確！${escapeHtml(q.answerLabelEn || "")}</div>`;
        showCheerToast({ isPureEnglish: state.examMode, customSubtitle: `${unitId} 數量記憶正確` });
      } else {
        runtime.stage1Feedback[id] = `<div class="inline-feedback-box is-wrong">🔴 數量不正確！正確答案：<strong>${q.expectedCount}</strong>（${escapeHtml(q.answerLabelEn || q.hintZh)}）</div>`;
        addMistake({ id, unit: unitId, source: "Stage 1 數量檢查", title: q.promptZh || q.promptEn, detail: q.answerLabelEn || q.hintZh });
      }
      renderApp();
      return;
    }

    // Stage 2 Actions
    if (t.dataset.s2Redo) {
      const id = t.dataset.s2Redo;
      const unit = ALL_UNITS.find((u) => u.id === state.currentUnit);
      const q = unit && unit.recall && unit.recall.stage2.find((x) => x.id === id);
      if (q) {
        q.blanks.forEach((_, idx) => {
          runtime["s2val_" + id + "_" + idx] = "";
        });
      }
      delete runtime.stage2Feedback[id];
      renderApp();
      focusInputById(`s2-inp-${id}-0`);
      return;
    }
    if (t.dataset.s2Check) {
      const id = t.dataset.s2Check;
      const unitId = t.dataset.unit;
      const unit = ALL_UNITS.find((u) => u.id === unitId);
      const q = unit.recall.stage2.find((x) => x.id === id);

      document.querySelectorAll(`[data-s2-input="${id}"]`).forEach((inp) => {
        runtime["s2val_" + id + "_" + inp.dataset.bidx] = inp.value;
      });
      const userAnswers = q.blanks.map((_, idx) => runtime["s2val_" + id + "_" + idx] || "");
      const validPool = q.blanks.map((b) => expandAcceptedVariants([b.answer, ...(b.alternatives || [])]));

      const perBlank = [];
      let correctCount = 0;
      let missingCount = 0;
      let orderErrorCount = 0;

      userAnswers.forEach((raw, idx) => {
        if (!normalizeText(raw)) {
          perBlank[idx] = "is-missing";
          missingCount++;
        } else if (isAnswerMatch(raw, validPool[idx])) {
          perBlank[idx] = "is-correct";
          correctCount++;
        } else if (
          q.orderedMatters &&
          validPool.some((poolArr, otherIdx) => otherIdx !== idx && isAnswerMatch(raw, poolArr))
        ) {
          perBlank[idx] = "is-order";
          orderErrorCount++;
        } else {
          perBlank[idx] = "is-missing";
          missingCount++;
        }
      });

      if (correctCount === q.blanks.length) {
        state.stage2Done[id] = true;
        resolveMistake(id);
        saveState();
        runtime.stage2Feedback[id] = {
          statusClass: "status-correct",
          summary: `🟢 全部 ${q.blanks.length} 個關鍵字完全正確！`,
          perBlank
        };
        showCheerToast({ isPureEnglish: state.examMode, customSubtitle: `${unitId} Stage 2 關鍵字滿分` });
      } else {
        const parts = [];
        if (correctCount) parts.push(`🟢 正確 ${correctCount} 項`);
        if (missingCount) parts.push(`🟠 遺漏或未符關鍵字 ${missingCount} 項（正解已標示於對應輸入框正下方）`);
        if (orderErrorCount) parts.push(`🟣 次序錯誤 ${orderErrorCount} 項（填入正確關鍵字但位置錯）`);
        runtime.stage2Feedback[id] = {
          statusClass: orderErrorCount ? "status-order" : "status-missing",
          summary: parts.join(" ｜ "),
          perBlank
        };
        addMistake({
          id,
          unit: unitId,
          source: "Stage 2 關鍵字填空",
          title: q.titleZh || q.titleEn,
          detail: "標準關鍵字：" + q.blanks.map((b) => b.answer).join(" / ")
        });
      }
      renderApp();
      return;
    }
    if (t.dataset.s2Reveal) {
      const id = t.dataset.s2Reveal;
      const unit = ALL_UNITS.find((u) => u.id === state.currentUnit);
      const q = unit.recall.stage2.find((x) => x.id === id);
      runtime.stage2Feedback[id] = {
        statusClass: "status-missing",
        summary: `👀 參考答案：${escapeHtml(q.modelEn)}`
      };
      renderApp();
      return;
    }

    // Stage 3 Sentence-by-Sentence Actions (NEW)
    if (t.dataset.s3sHint) {
      const sentKey = t.dataset.s3sHint;
      if (!runtime.stage3SentencesState[sentKey]) runtime.stage3SentencesState[sentKey] = { text: "", hintShown: false, diff: null };
      const inp = document.getElementById("s3s-input-" + sentKey);
      if (inp) runtime.stage3SentencesState[sentKey].text = inp.value;
      runtime.stage3SentencesState[sentKey].hintShown = !runtime.stage3SentencesState[sentKey].hintShown;
      renderApp();
      focusInputById("s3s-input-" + sentKey);
      return;
    }
    if (t.dataset.s3sRedo) {
      const sentKey = t.dataset.s3sRedo;
      runtime.stage3SentencesState[sentKey] = { text: "", hintShown: false, diff: null };
      renderApp();
      focusInputById("s3s-input-" + sentKey);
      return;
    }
    if (t.dataset.s3sCheck) {
      const sentKey = t.dataset.s3sCheck;
      const unitId = t.dataset.unit;
      const qid = t.dataset.qid;
      const sIdx = Number(t.dataset.sidx);
      const unit = ALL_UNITS.find((u) => u.id === unitId);
      const q = unit && unit.recall && unit.recall.stage3.find((x) => x.id === qid);
      const pair = q && q.modelEnSentences && q.modelEnSentences[sIdx];
      if (!pair) return;

      const inp = document.getElementById("s3s-input-" + sentKey);
      const rawText = inp ? inp.value : "";
      if (!runtime.stage3SentencesState[sentKey]) runtime.stage3SentencesState[sentKey] = { text: "", hintShown: false, diff: null };
      runtime.stage3SentencesState[sentKey].text = rawText;

      const diff = compareSentenceWords(rawText, pair.en);
      runtime.stage3SentencesState[sentKey].diff = diff;

      if (diff.passed) {
        if (!state.stage3SentencesDone) state.stage3SentencesDone = {};
        state.stage3SentencesDone[sentKey] = true;
        resolveMistake(sentKey);
        saveState();
        showCheerToast({ isPureEnglish: true, customSubtitle: `${unitId} Stage 3 第 ${sIdx + 1} 句全對` });
      } else {
        addMistake({
          id: sentKey,
          unit: unitId,
          source: "Stage 3 逐句默寫",
          title: pair.zh,
          detail: "準確英文句子：" + pair.en
        });
      }
      renderApp();
      return;
    }

    // Stage 4 Actions (renamed UI, preserves s3 datasets cleanly)
    if (t.dataset.s3Hint) {
      const id = t.dataset.s3Hint;
      const st = runtime.stage3State[id];
      if (st) st.hintLevel = Math.min(3, st.hintLevel + 1);
      renderApp();
      return;
    }
    if (t.dataset.s3Zh) {
      const id = t.dataset.s3Zh;
      const st = runtime.stage3State[id];
      if (st) st.usedZh = true;
      renderApp();
      return;
    }
    if (t.dataset.s3Submit) {
      const id = t.dataset.s3Submit;
      const st = runtime.stage3State[id];
      const ta = document.getElementById("s3-text-" + id);
      if (st && ta) st.text = ta.value;
      if (st) st.submitted = true;
      renderApp();
      return;
    }
    if (t.dataset.s3View) {
      const id = t.dataset.s3View;
      const st = runtime.stage3State[id];
      if (st) st.viewMode = t.dataset.vmode;
      renderApp();
      return;
    }
    if (t.dataset.s3Master) {
      const id = t.dataset.s3Master;
      const unitId = t.dataset.unit;
      const st = runtime.stage3State[id];
      const pure = !(st && st.usedZh);
      state.masteredRecall[id] = pure ? "pure" : "assisted";
      if (pure) {
        resolveMistake(id);
        showCheerToast({ isPureEnglish: true, customSubtitle: `${unitId} Stage 4 純英輸出過關` });
      } else {
        const unit = ALL_UNITS.find((u) => u.id === unitId);
        const q = unit.recall.stage3.find((x) => x.id === id);
        addMistake({
          id,
          unit: unitId,
          source: "Stage 4（曾用中文支援）",
          title: q ? q.category : id,
          detail: "曾開啟中文支援，建議關閉中文支援並純英文默寫一次！"
        });
      }
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.s3PureRetry) {
      const id = t.dataset.s3PureRetry;
      runtime.stage3State[id] = { hintLevel: 0, usedZh: false, submitted: false, viewMode: "en", text: "" };
      renderApp();
      focusInputById("s3-text-" + id);
      return;
    }
    if (t.dataset.s3CopyAi) {
      const id = t.dataset.s3CopyAi;
      const unit = ALL_UNITS.find((u) => u.id === state.currentUnit);
      const q = unit.recall.stage3.find((x) => x.id === id);
      const st = runtime.stage3State[id] || {};
      const ta = document.getElementById("s3-text-" + id);
      const textVal = ta ? ta.value : st.text;
      const prompt = `請以香港大專 DSS10149 Introduction to Social Work（Lecture 14）標準逐點批改我的英文背誦作答，指出遺漏關鍵詞、概念準確度及社工實務例子是否合資格：\n【題目】${q.promptEn}\n【我的答案】\n${textVal || "(未填寫)"}\n【標準參考答案與關鍵詞】\n${q.modelEn}`;
      copyTextToClipboard(prompt, t);
      return;
    }

    // Vocabulary Trainer Actions (MC | 2-Stage Chain | Pure Cloze + 2-Hit Kill Loop)
    if (t.dataset.vocabMode) {
      state.vocabMode = t.dataset.vocabMode;
      runtime.vocabFeedback = null;
      runtime.vocabSpellValue = "";
      runtime.vocabClozeValue = "";
      runtime.vocabActiveCard = null;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.vocabFilter) {
      state.vocabFilter = t.dataset.vocabFilter;
      state.vocabIdx = 0;
      runtime.vocabFeedback = null;
      runtime.vocabCurrentQ = null;
      runtime.vocabSpellValue = "";
      runtime.vocabClozeValue = "";
      runtime.vocabActiveCard = null;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.vocabRestart) {
      const vMode = t.dataset.vmode || state.vocabMode;
      const missedOnly = t.dataset.vocabRestart === "missed";
      restartVocabRound(vMode, state.vocabFilter, getFilteredVocabList(), missedOnly);
      renderApp();
      return;
    }
    if (t.id === "btn-vocab-mc-redo") {
      runtime.vocabFeedback = null;
      renderApp();
      return;
    }
    if (t.dataset.vocabMcPick) {
      const pickedId = t.dataset.vocabMcPick;
      const targetId = t.dataset.vocabTarget;
      const item = (window.VOCAB_BANK || []).find((v) => v.id === targetId);
      const correct = pickedId === targetId;
      if (correct) {
        state.vocabMcDone[targetId] = true;
        state.vocabMistakes = state.vocabMistakes.filter((id) => id !== targetId);
        resolveMistake("VOCAB-" + targetId);
        runtime.vocabFeedback = { pickedId, correct: true, msg: `🟢 正確！${escapeHtml(item.en)} = ${escapeHtml(item.zh)}` };
        saveState();
        showCheerToast({ customSubtitle: `單詞快測 ${item.unit}` });
      } else {
        if (!state.vocabMistakes.includes(targetId)) state.vocabMistakes.push(targetId);
        addMistake({
          id: "VOCAB-" + targetId,
          unit: item.unit,
          source: "單詞英揀中",
          title: item.en,
          detail: `正確意思：${item.zh}`
        });
        runtime.vocabFeedback = { pickedId, correct: false, msg: `🔴 答錯！${escapeHtml(item.en)} 的正確意思是「${escapeHtml(item.zh)}」（已加入單詞錯題庫）` };
      }
      renderApp();
      return;
    }
    if (t.id === "btn-vocab-spell-hint") {
      if (runtime.vocabActiveCard) runtime.vocabActiveCard.hintS1 = true;
      renderApp();
      focusInputById("vocab-spell-input");
      return;
    }
    if (t.id === "btn-vocab-cloze-hint") {
      if (runtime.vocabActiveCard) runtime.vocabActiveCard.hintS2 = true;
      renderApp();
      focusInputById("vocab-cloze-input");
      return;
    }
    if (t.id === "btn-vocab-chain-redo-s1") {
      if (runtime.vocabActiveCard) {
        runtime.vocabActiveCard.stage1Passed = false;
        runtime.vocabActiveCard.stage1Fb = null;
        runtime.vocabActiveCard.stage2Fb = null;
        runtime.vocabActiveCard.hintS1 = false;
        runtime.vocabActiveCard.hintS2 = false;
      }
      runtime.vocabSpellValue = "";
      runtime.vocabClozeValue = "";
      renderApp();
      focusInputById("vocab-spell-input");
      return;
    }
    if (t.id === "btn-vocab-chain-redo-s2" || t.id === "btn-vocab-cloze-redo") {
      if (runtime.vocabActiveCard) {
        runtime.vocabActiveCard.stage2Fb = null;
        runtime.vocabActiveCard.hintS2 = false;
      }
      runtime.vocabClozeValue = "";
      renderApp();
      focusInputById("vocab-cloze-input");
      return;
    }
    if (t.id === "btn-vocab-spell-check") {
      const id = t.dataset.vocabId;
      const item = (window.VOCAB_BANK || []).find((v) => v.id === id);
      const inp = document.getElementById("vocab-spell-input");
      const raw = inp ? inp.value : runtime.vocabSpellValue || "";
      runtime.vocabSpellValue = raw;
      const accepted = [item.en, ...(item.accept || [])];
      const correct = isAnswerMatch(raw, accepted);
      const card = runtime.vocabActiveCard;
      if (!card) return;

      if (correct) {
        card.stage1Passed = true;
        card.stage1Fb = {
          passed: true,
          html: `🟢 <strong>Stage 1 拼寫正確！</strong> ${escapeHtml(item.en)}（${escapeHtml(item.zh)}）— 已自動展開 Stage 2 例句填空 👇`
        };
        renderApp();
        focusInputById("vocab-cloze-input");
      } else {
        if (!card.alreadyScoredThisTurn) {
          applyVocabLoopResult("chain", state.vocabFilter, item, false);
          card.alreadyScoredThisTurn = true;
        }
        card.stage1Passed = false;
        card.stage1Fb = {
          passed: false,
          html: `🔴 <strong>拼寫有誤！</strong> 正確英文是：<strong>${escapeHtml(item.en)}</strong>（${escapeHtml(item.zh)}）<br><span style="font-size:0.84rem;">本輪計數已重設為 0/2，此詞將於 2–3 題後重考！按「🔄 再做一次」可原地重寫，或按「➡️ 繼續下一詞 ▶」。</span>`
        };
        renderApp();
      }
      return;
    }
    if (t.id === "btn-vocab-cloze-check") {
      const id = t.dataset.vocabId;
      const item = (window.VOCAB_BANK || []).find((v) => v.id === id);
      const inp = document.getElementById("vocab-cloze-input");
      const raw = inp ? inp.value : runtime.vocabClozeValue || "";
      runtime.vocabClozeValue = raw;
      const accepted = [item.sentenceAnswer, item.en, ...(item.accept || [])].filter(Boolean);
      const passed = isAnswerMatch(raw, accepted);
      const card = runtime.vocabActiveCard;
      if (!card) return;

      const mode = state.vocabMode === "cloze" ? "cloze" : "chain";
      card.stage2Fb = { passed };
      if (!card.alreadyScoredThisTurn) {
        applyVocabLoopResult(mode, state.vocabFilter, item, passed);
        card.alreadyScoredThisTurn = true;
      }
      renderApp();
      return;
    }
    if (t.id === "btn-vocab-loop-continue") {
      runtime.vocabActiveCard = null;
      runtime.vocabSpellValue = "";
      runtime.vocabClozeValue = "";
      const mode = state.vocabMode;
      renderApp();
      focusInputById(mode === "chain" ? "vocab-spell-input" : "vocab-cloze-input");
      return;
    }
    if (t.id === "btn-vocab-next" || t.id === "btn-vocab-prev") {
      const list = getFilteredVocabList();
      if (list.length) {
        state.vocabIdx =
          t.id === "btn-vocab-next"
            ? (state.vocabIdx + 1) % list.length
            : (state.vocabIdx - 1 + list.length) % list.length;
      }
      runtime.vocabFeedback = null;
      runtime.vocabCurrentQ = null;
      runtime.vocabSpellValue = "";
      saveState();
      renderApp();
      return;
    }

    // Question Verbs MC Actions
    if (t.dataset.verbFilter) {
      state.verbFilter = t.dataset.verbFilter;
      state.verbIdx = 0;
      runtime.verbFeedback = null;
      saveState();
      renderApp();
      return;
    }
    if (t.dataset.verbMcPick !== undefined) {
      const qId = t.dataset.verbQid;
      const picked = Number(t.dataset.verbMcPick);
      const q = (window.VERB_MC_QUESTIONS || []).find((x) => x.id === qId);
      if (!q) return;
      const correct = picked === q.correctIndex;
      runtime.verbFeedback = { qId, picked, correct };
      if (correct) {
        state.verbMcDone[qId] = true;
        resolveMistake(qId);
        saveState();
        showCheerToast({ customSubtitle: `審題 MC · ${q.verbRef}` });
      } else {
        addMistake({
          id: qId,
          unit: "審題MC",
          source: q.verbRef,
          title: q.questionZh,
          detail: q.explanationZh
        });
      }
      renderApp();
      return;
    }
    if (t.id === "btn-verb-next" || t.id === "btn-verb-prev") {
      const qs = getFilteredVerbQuestions();
      if (qs.length) {
        state.verbIdx =
          t.id === "btn-verb-next"
            ? (state.verbIdx + 1) % qs.length
            : (state.verbIdx - 1 + qs.length) % qs.length;
      }
      runtime.verbFeedback = null;
      saveState();
      renderApp();
    }
  }

  function focusInputById(elId) {
    setTimeout(() => {
      const el = document.getElementById(elId);
      if (el && typeof el.focus === "function") el.focus();
    }, 20);
  }

  function applyVocabLoopResult(mode, filterKey, item, passed) {
    const list = getFilteredVocabList();
    const round = getVocabRound(mode, filterKey, list);
    round.queue = (round.queue || []).filter((id) => id !== item.id);

    if (passed) {
      const nextScore = Math.min(2, Number((round.scores && round.scores[item.id]) || 0) + 1);
      if (!round.scores) round.scores = {};
      round.scores[item.id] = nextScore;
      if (nextScore >= 2) {
        if (!state.vocabLoop) state.vocabLoop = { chain: { mastered: {}, rounds: {} }, cloze: { mastered: {}, rounds: {} } };
        if (!state.vocabLoop[mode]) state.vocabLoop[mode] = { mastered: {}, rounds: {} };
        if (!state.vocabLoop[mode].mastered) state.vocabLoop[mode].mastered = {};
        state.vocabLoop[mode].mastered[item.id] = true;
        if (mode === "chain") state.vocabSpellDone[item.id] = true;
        state.vocabMistakes = state.vocabMistakes.filter((x) => x !== item.id);
        resolveMistake("VOCAB-" + item.id);
        showCheerToast({
          isPureEnglish: true,
          customSubtitle: `${mode === "chain" ? "2 階段循環" : "Pure Cloze"} 2/2 斬殺 · ${item.en}`
        });
      } else {
        const reOffset = Math.min(round.queue.length, 4);
        round.queue.splice(reOffset, 0, item.id);
      }
      if (round.queue.length === 0) round.completed = true;
    } else {
      if (!round.scores) round.scores = {};
      if (!round.misses) round.misses = {};
      round.scores[item.id] = 0;
      round.misses[item.id] = Number(round.misses[item.id] || 0) + 1;
      const offset = Math.min(round.queue.length, 2 + Math.floor(Math.random() * 2));
      round.queue.splice(offset, 0, item.id);
      if (!state.vocabMistakes.includes(item.id)) state.vocabMistakes.push(item.id);
      addMistake({
        id: "VOCAB-" + item.id,
        unit: item.unit,
        source: mode === "chain" ? "單詞 2 階段循環" : "單詞 Pure Cloze",
        title: item.en,
        detail: `例句正解：${item.sentenceAnswer || item.en}｜${item.zh}`
      });
    }
    saveState();
  }

  function handleMainInput(e) {
    const el = e.target;

    if (el.id === "restore-progress-input") {
      runtime.backupRestoreText = el.value;
      return;
    }

    // C5 Live Ecomap SVG Updates (do NOT re-render whole DOM while typing!)
    if (el.classList.contains("eco-live-input")) {
      const labId = el.dataset.labId;
      const field = el.dataset.field;
      const c5 = ALL_UNITS.find((u) => u.id === "C5");
      const lab = c5.practiceLabs.find((l) => l.id === labId);
      if (!state.ecomapLabDrafts[labId]) {
        state.ecomapLabDrafts[labId] = {
          micro: lab.defaultMicro.join(", "),
          mezzo: lab.defaultMezzo.join(", "),
          macro: lab.defaultMacro.join(", "),
          q1: "", q2: "", q3: "", q4: "", q5: "",
          submitted: false
        };
      }
      state.ecomapLabDrafts[labId][field] = el.value;
      saveState();

      const d = state.ecomapLabDrafts[labId];
      const wrap = document.getElementById("eco-live-svg-wrap");
      if (wrap) {
        wrap.innerHTML = buildEcomapSvgHtml({
          microTitle: lab.titleEn.split(":")[1] ? lab.titleEn.split(":")[1].trim().slice(0, 26) : "Client (Micro)",
          microItems: splitEcoTokens(d.micro),
          mezzoItems: splitEcoTokens(d.mezzo),
          macroItems: splitEcoTokens(d.macro)
        });
      }
      return;
    }

    if (el.classList.contains("eco-schema-input")) {
      const labId = el.dataset.labId;
      const field = el.dataset.field;
      if (!state.ecomapLabDrafts[labId]) state.ecomapLabDrafts[labId] = {};
      state.ecomapLabDrafts[labId][field] = el.value;
      saveState();
      return;
    }

    if (el.classList.contains("int-input")) {
      const cid = el.dataset.caseId;
      const field = el.dataset.field;
      if (!state.interventionDrafts[cid]) state.interventionDrafts[cid] = {};
      state.interventionDrafts[cid][field] = el.value;
      saveState();
      return;
    }

    if (el.dataset.s1CountInput) {
      runtime["s1count_" + el.dataset.s1CountInput] = el.value;
      return;
    }

    if (el.dataset.s2Input) {
      runtime["s2val_" + el.dataset.s2Input + "_" + el.dataset.bidx] = el.value;
      return;
    }

    if (el.dataset.s3sInput) {
      const sentKey = el.dataset.s3sInput;
      if (!runtime.stage3SentencesState[sentKey]) runtime.stage3SentencesState[sentKey] = { text: "", hintShown: false, diff: null };
      runtime.stage3SentencesState[sentKey].text = el.value;
      return;
    }

    if (el.id === "vocab-spell-input") {
      runtime.vocabSpellValue = el.value;
      return;
    }

    if (el.id === "vocab-cloze-input") {
      runtime.vocabClozeValue = el.value;
      return;
    }

    if (el.dataset.s3Input) {
      const id = el.dataset.s3Input;
      if (runtime.stage3State[id]) runtime.stage3State[id].text = el.value;
    }
  }

  // =========================================================================
  // 12. INITIALIZATION & GLOBAL EVENT LISTENERS
  // =========================================================================
  function bindGlobalEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        saveState();
        renderApp();
      });
    });

    document.getElementById("unit-quick-strip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-unit]");
      if (!btn) return;
      state.view = "units";
      state.currentUnit = btn.dataset.jumpUnit;
      saveState();
      renderApp();
      const follow = document.getElementById("pdf-auto-follow");
      if (pdfState.isOpen && follow && follow.checked) {
        const u = ALL_UNITS.find((x) => x.id === state.currentUnit);
        if (u) jumpPdfToPage(u.pdfPage);
      }
    });

    document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.themePick;
        if (state.theme === "dark-glass" && state.wallpaper === "kid-goku-collage") {
          state.wallpaper = "dbs-shenron";
          const sel = document.getElementById("wallpaper-select");
          if (sel) sel.value = state.wallpaper;
        } else if (state.theme === "dragon-glass" && state.wallpaper === "dbs-shenron") {
          state.wallpaper = "kid-goku-collage";
          const sel = document.getElementById("wallpaper-select");
          if (sel) sel.value = state.wallpaper;
        }
        saveState();
        applyThemeAndVisuals();
      });
    });

    document.querySelectorAll("[data-font-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.font = btn.dataset.fontPick;
        saveState();
        applyThemeAndVisuals();
      });
    });

    const slider = document.getElementById("glass-opacity-slider");
    if (slider) {
      slider.addEventListener("input", () => {
        state.glassAlpha = Number(slider.value);
        saveState();
        applyThemeAndVisuals();
      });
    }

    const zhToggle = document.getElementById("toggle-zh-global");
    if (zhToggle) {
      zhToggle.addEventListener("click", () => {
        state.showZh = !state.showZh;
        saveState();
        applyThemeAndVisuals();
      });
    }

    document.getElementById("btn-art-mode").addEventListener("click", () => toggleArtMode());
    document.getElementById("art-restore-overlay").addEventListener("click", () => toggleArtMode(false));

    // Floating PDF Drawer events
    document.getElementById("btn-open-pdf").addEventListener("click", () => {
      const follow = document.getElementById("pdf-auto-follow");
      const u = ALL_UNITS.find((x) => x.id === state.currentUnit);
      const targetPage = follow && follow.checked && u ? u.pdfPage : pdfState.currentPage;
      openPdfDrawer(targetPage);
    });
    document.getElementById("btn-close-pdf").addEventListener("click", closePdfDrawer);

    document.querySelectorAll(".bm-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const page = Number(btn.dataset.page);
        if (!pdfState.isOpen) openPdfDrawer(page);
        else jumpPdfToPage(page);
      });
    });

    document.getElementById("pdf-prev-btn").addEventListener("click", () => jumpPdfToPage(pdfState.currentPage - 1));
    document.getElementById("pdf-next-btn").addEventListener("click", () => jumpPdfToPage(pdfState.currentPage + 1));
    document.getElementById("pdf-page-input").addEventListener("change", (e) => jumpPdfToPage(e.target.value));
    document.getElementById("pdf-zoom-in").addEventListener("click", () => changePdfScale(pdfState.scale + 0.15));
    document.getElementById("pdf-zoom-out").addEventListener("click", () => changePdfScale(pdfState.scale - 0.15));
    document.getElementById("pdf-zoom-fit").addEventListener("click", () => changePdfScale(1.0));
    document.getElementById("pdf-file-input").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) loadPdfFromFile(e.target.files[0]);
    });

    document.getElementById("cheer-close").addEventListener("click", () => {
      document.getElementById("cheer-toast").classList.add("hidden");
    });

    const main = document.getElementById("main-content");
    main.addEventListener("click", handleMainClick);
    main.addEventListener("input", handleMainInput);
    main.addEventListener("change", (e) => {
      const el = e.target;
      if (el && el.id === "input-import-progress-json" && el.files && el.files[0]) {
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const candidate = decodeProgressCode(String(reader.result || ""));
            state = normalizeLoadedState(deepMerge(DEFAULT_STATE, candidate));
            saveState();
            runtime.backupStatusMsg = {
              ok: true,
              msg: `✅ JSON 檔案匯入成功！已安全還原至永久 Key（${STORAGE_KEY}）。`
            };
            runtime.vocabActiveCard = null;
            runtime.vocabCurrentQ = null;
            runtime.ecoQFeedback = {};
            runtime.ecoLayerFeedback = null;
            applyThemeAndVisuals();
            renderApp();
          } catch (err) {
            runtime.backupStatusMsg = {
              ok: false,
              msg: "🔴 JSON 匯入失敗：" + (err && err.message ? err.message : "檔案格式錯誤")
            };
            renderApp();
          }
        };
        reader.readAsText(el.files[0], "utf-8");
      }
    });
    main.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target && e.target.id === "vocab-spell-input") {
        e.preventDefault();
        const checkBtn = document.getElementById("btn-vocab-spell-check");
        if (checkBtn) checkBtn.click();
      } else if (e.key === "Enter" && e.target && e.target.id === "vocab-cloze-input") {
        e.preventDefault();
        const clozeBtn = document.getElementById("btn-vocab-cloze-check");
        if (clozeBtn) clozeBtn.click();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateWallpapers();
    applyThemeAndVisuals();
    bindGlobalEvents();
    renderApp();
  });
})();
