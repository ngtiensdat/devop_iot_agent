import { CATEGORIES, DEFAULT_NOTES } from "./data/curriculum.js";

const STORAGE_KEY = "devop_iot_agent_notes_v7";
const LEGACY_KEY = "devop_iot_agent_notes_v6";
const PROGRESS_KEY = "devop_iot_agent_progress_v1";
const THEME_KEY = "devop_iot_agent_theme_v2";
const LAYOUT_KEY = "devop_iot_agent_layout_v1";
const SYNC_CFG_KEY = "devop_iot_agent_sync_v1";
const GEMINI_KEY_STORAGE = "devop_iot_agent_gemini_key_v1";
const LOCAL_UPDATED_KEY = "devop_iot_agent_updated_v1";
const GIST_FILENAME = "devop_iot_agent_notes.json";

const state = {
  notes: [],
  completedIds: new Set(),
  activeId: null,
  search: "",
  collapsedCats: new Set(),
  readOnly: false,
  saveTimer: null,
  syncTimer: null,
  syncCfg: { token: "", gistId: "", lastSyncedAt: "" },
};

const el = {
  sidebar: document.getElementById("sidebar"),
  backdrop: document.getElementById("sidebar-backdrop"),
  menuToggle: document.getElementById("menu-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  hljsTheme: document.getElementById("hljs-theme"),
  searchInput: document.getElementById("search-input"),
  navTree: document.getElementById("nav-tree"),
  progressText: document.getElementById("progress-text"),
  progressFill: document.getElementById("progress-fill"),
  saveStatus: document.getElementById("save-status"),
  categorySelect: document.getElementById("note-category-select"),
  doneCheckbox: document.getElementById("lesson-done-checkbox"),
  btnModeToggle: document.getElementById("btn-mode-toggle"),
  btnPrint: document.getElementById("btn-print"),
  btnDeleteNote: document.getElementById("btn-delete-note"),
  paperToolbar: document.getElementById("paper-toolbar"),
  splitWorkspace: document.getElementById("split-workspace"),
  guidePane: document.getElementById("guide-pane"),
  guideBody: document.getElementById("guide-body"),
  tabPaneGuide: document.getElementById("tab-pane-guide"),
  tabPaneNote: document.getElementById("tab-pane-note"),
  notePane: document.getElementById("note-pane"),
  resizerSidebar: document.getElementById("resizer-sidebar"),
  resizerSplit: document.getElementById("resizer-split"),
  btnToggleSidebar: document.getElementById("btn-toggle-sidebar"),
  btnToggleGuide: document.getElementById("btn-toggle-guide"),
  workspaceEl: document.querySelector(".workspace"),
  paperSheet: document.getElementById("paper-sheet"),
  paperTitle: document.getElementById("paper-title"),
  paperBody: document.getElementById("paper-body"),
  btnHighlight: document.getElementById("btn-highlight"),
  btnUndoDoc: document.getElementById("btn-undo-doc"),
  btnRedoDoc: document.getElementById("btn-redo-doc"),
  btnPageBreak: document.getElementById("btn-page-break"),
  btnTrimBlanks: document.getElementById("btn-trim-blanks"),
  pageCounter: document.getElementById("page-counter"),
  pageGuides: document.getElementById("page-guides"),
  btnInsertChecklist: document.getElementById("btn-insert-checklist"),
  btnInsertCode: document.getElementById("btn-insert-code"),
  btnInsertTable: document.getElementById("btn-insert-table"),
  tablePickerPopover: document.getElementById("table-picker-popover"),
  tablePickerLabel: document.getElementById("table-picker-label"),
  tablePickerGrid: document.getElementById("table-picker-grid"),
  tableTools: document.getElementById("table-tools"),
  btnTblAddRow: document.getElementById("btn-tbl-add-row"),
  btnTblAddCol: document.getElementById("btn-tbl-add-col"),
  btnTblDelRow: document.getElementById("btn-tbl-del-row"),
  btnTblDelCol: document.getElementById("btn-tbl-del-col"),
  btnTblDel: document.getElementById("btn-tbl-del"),
  btnInsertImage: document.getElementById("btn-insert-image"),
  btnInsertLink: document.getElementById("btn-insert-link"),
  imageFileInput: document.getElementById("image-file-input"),
  btnNewNote: document.getElementById("btn-new-note"),
  btnExport: document.getElementById("btn-export"),
  btnImport: document.getElementById("btn-import"),
  importFile: document.getElementById("import-file"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  toast: document.getElementById("toast"),
  btnSyncModal: document.getElementById("btn-sync-modal"),
  syncModalBackdrop: document.getElementById("sync-modal-backdrop"),
  btnCloseSync: document.getElementById("btn-close-sync"),
  syncTokenInput: document.getElementById("sync-token-input"),
  syncStatusDetail: document.getElementById("sync-status-detail"),
  btnSyncSave: document.getElementById("btn-sync-save"),
  btnSyncPull: document.getElementById("btn-sync-pull"),
  btnSyncDisconnect: document.getElementById("btn-sync-disconnect"),
  btnOpenDraw: document.getElementById("btn-open-draw"),
  drawModalBackdrop: document.getElementById("draw-modal-backdrop"),
  btnCloseDraw: document.getElementById("btn-close-draw"),
  drawCanvas: document.getElementById("draw-canvas"),
  drawToolPen: document.getElementById("draw-tool-pen"),
  drawToolEraser: document.getElementById("draw-tool-eraser"),
  drawColor: document.getElementById("draw-color"),
  drawSize: document.getElementById("draw-size"),
  drawUndo: document.getElementById("draw-undo"),
  drawClear: document.getElementById("draw-clear"),
  drawAiHint: document.getElementById("draw-ai-hint"),
  geminiKeyInput: document.getElementById("gemini-key-input"),
  btnInsertRawDraw: document.getElementById("btn-insert-raw-draw"),
  btnAiBeautify: document.getElementById("btn-ai-beautify"),
  btnAiPanel: document.getElementById("btn-ai-panel"),
  aiPanel: document.getElementById("ai-panel"),
  btnAiClose: document.getElementById("btn-ai-close"),
  btnAiClear: document.getElementById("btn-ai-clear"),
  aiKeyBanner: document.getElementById("ai-key-banner"),
  aiPanelKeyInput: document.getElementById("ai-panel-key-input"),
  btnAiSaveKey: document.getElementById("btn-ai-save-key"),
  aiMessages: document.getElementById("ai-messages"),
  aiChatForm: document.getElementById("ai-chat-form"),
  aiChatInput: document.getElementById("ai-chat-input"),
  aiIncludeContext: document.getElementById("ai-include-context"),
  btnAiSend: document.getElementById("btn-ai-send"),
};

function mdToHtml(mdText) {
  if (!window.marked) {
    return `<p>${escapeHtml(mdText).replace(/\n/g, "<br>")}</p>`;
  }
  window.marked.setOptions({ breaks: true, gfm: true });
  return window.marked.parse(mdText || "");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  return div.textContent || "";
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.toast.classList.remove("show"), 2400);
}

function normalizeNote(note, isDefaultInit = false) {
  const def = DEFAULT_NOTES.find((d) => d.id === note.id);
  if (isDefaultInit && def) {
    return {
      id: def.id,
      category: def.category,
      title: def.title,
      format: "html",
      guideContent: def.content,
      content: "<p></p>",
    };
  }
  if (note.format === "html") {
    return {
      ...note,
      guideContent: def ? def.content : (note.guideContent || ""),
    };
  }
  return {
    id: note.id,
    category: note.category,
    title: note.title,
    format: "html",
    guideContent: def ? def.content : "",
    content: def ? "<p></p>" : mdToHtml(note.content || ""),
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length > 0) {
      const savedMap = new Map(saved.map((n) => [n.id, normalizeNote(n)]));
      const merged = DEFAULT_NOTES.map((def) => savedMap.get(def.id) || normalizeNote(def, true));
      const custom = saved
        .filter((n) => !DEFAULT_NOTES.some((d) => d.id === n.id))
        .map((n) => normalizeNote(n));
      state.notes = [...merged, ...custom];
    } else {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "[]");
      const custom = Array.isArray(legacy)
        ? legacy.filter((n) => String(n.id).startsWith("note-")).map((n) => normalizeNote(n))
        : [];
      state.notes = [...DEFAULT_NOTES.map((d) => normalizeNote(d, true)), ...custom];
    }
  } catch {
    state.notes = DEFAULT_NOTES.map((d) => normalizeNote(d, true));
  }

  try {
    const prog = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
    state.completedIds = new Set(prog);
  } catch {
    state.completedIds = new Set();
  }

  const hashId = window.location.hash.replace(/^#/, "");
  const initial = state.notes.find((n) => n.id === hashId) || state.notes[0];
  state.activeId = initial ? initial.id : null;
}

function persistNotes(fromCloud = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.notes));
    if (!fromCloud) {
      localStorage.setItem(LOCAL_UPDATED_KEY, new Date().toISOString());
      el.saveStatus.textContent = "Đã lưu";
      scheduleCloudSync();
    }
  } catch (err) {
    el.saveStatus.textContent = "Lỗi lưu (dung lượng đầy)";
    showToast("Bộ nhớ trình duyệt gần đầy! Hãy bấm 'Xuất' để sao lưu.");
  }
}

function getCleanPaperHtml() {
  const clone = el.paperBody.cloneNode(true);
  clone.querySelectorAll("[data-auto-page-pad]").forEach((node) => {
    node.removeAttribute("data-auto-page-pad");
    node.style.marginTop = "";
    if (!node.getAttribute("style")) node.removeAttribute("style");
  });
  return clone.innerHTML;
}

function flushLocalSave() {
  if (!state.saveTimer) return;
  clearTimeout(state.saveTimer);
  state.saveTimer = null;
  const note = state.notes.find((n) => n.id === state.activeId);
  if (!note) return;
  note.title = el.paperTitle.value.trim() || "Trang ghi chú mới";
  note.category = el.categorySelect.value;
  note.format = "html";
  note.content = getCleanPaperHtml();
  persistNotes();
  renderSidebar();
}

function scheduleSave() {
  el.saveStatus.textContent = "Đang lưu...";
  clearTimeout(state.saveTimer);
  state.saveTimer = setTimeout(() => {
    state.saveTimer = null;
    const note = state.notes.find((n) => n.id === state.activeId);
    if (!note) return;
    note.title = el.paperTitle.value.trim() || "Trang ghi chú mới";
    note.category = el.categorySelect.value;
    note.format = "html";
    note.content = getCleanPaperHtml();
    recordDocSnapshot(note.content);
    persistNotes();
    renderSidebar();
  }, 200);
}

// ==================== WORD-LIKE UNDO / REDO HISTORY ====================
const docHistory = {
  undo: [],
  redo: [],
  last: "",
  restoring: false,
};

function resetDocHistory(html) {
  docHistory.undo = [html || ""];
  docHistory.redo = [];
  docHistory.last = html || "";
}

function recordDocSnapshot(html) {
  if (docHistory.restoring) return;
  if (html === docHistory.last) return;
  docHistory.undo.push(docHistory.last);
  if (docHistory.undo.length > 60) docHistory.undo.shift();
  docHistory.redo = [];
  docHistory.last = html;
}

function restoreDocHtml(html) {
  docHistory.restoring = true;
  el.paperBody.innerHTML = html;
  hydrateCodeCards(el.paperBody);
  docHistory.last = html;
  const note = state.notes.find((n) => n.id === state.activeId);
  if (note) {
    note.content = html;
    persistNotes();
  }
  docHistory.restoring = false;
  // Place caret at end of paperBody
  el.paperBody.focus();
  const range = document.createRange();
  range.selectNodeContents(el.paperBody);
  range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  requestAnimationFrame(updatePageMetrics);
}

function undoDoc() {
  if (docHistory.undo.length <= 1) {
    showToast("Không còn bước nào để hoàn tác.");
    return;
  }
  const current = el.paperBody.innerHTML;
  const prev = docHistory.undo.pop();
  docHistory.redo.push(current);
  restoreDocHtml(prev);
}

function redoDoc() {
  if (docHistory.redo.length === 0) {
    showToast("Không còn bước nào để làm lại.");
    return;
  }
  const current = el.paperBody.innerHTML;
  const next = docHistory.redo.pop();
  docHistory.undo.push(current);
  restoreDocHtml(next);
}

function saveProgress(fromCloud = false) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify([...state.completedIds]));
  if (!fromCloud) {
    localStorage.setItem(LOCAL_UPDATED_KEY, new Date().toISOString());
    scheduleCloudSync();
  }
}

// ==================== GITHUB GIST SYNC ====================
function loadSyncCfg() {
  try {
    const cfg = JSON.parse(localStorage.getItem(SYNC_CFG_KEY) || "null");
    if (cfg && cfg.token) {
      state.syncCfg = {
        token: cfg.token || "",
        gistId: cfg.gistId || "",
        lastSyncedAt: cfg.lastSyncedAt || "",
      };
    }
  } catch {
    state.syncCfg = { token: "", gistId: "", lastSyncedAt: "" };
  }
  updateSyncUI();
}

function saveSyncCfg() {
  localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(state.syncCfg));
  updateSyncUI();
}

function updateSyncUI() {
  const connected = Boolean(state.syncCfg.token);
  el.btnSyncModal.classList.toggle("btn-sync-connected", connected);
  el.btnSyncModal.textContent = connected ? "☁️ Đã Sync" : "☁️ Sync";
  if (connected) {
    const timeStr = state.syncCfg.lastSyncedAt
      ? new Date(state.syncCfg.lastSyncedAt).toLocaleString("vi-VN")
      : "Chưa đồng bộ";
    el.syncStatusDetail.textContent = `Đã kết nối • Gist: ${state.syncCfg.gistId || "Đang tìm..."} • Lần cuối: ${timeStr}`;
  } else {
    el.syncStatusDetail.textContent = "Chưa kết nối GitHub Sync.";
  }
}

async function ghFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${state.syncCfg.token}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`GitHub API ${res.status}: ${errText.slice(0, 120)}`);
  }
  return res.json();
}

function buildSyncPayload() {
  return {
    updatedAt: localStorage.getItem(LOCAL_UPDATED_KEY) || new Date().toISOString(),
    notes: state.notes,
    completedIds: [...state.completedIds],
  };
}

async function ensureGistId() {
  if (state.syncCfg.gistId) return state.syncCfg.gistId;
  const gists = await ghFetch("https://api.github.com/gists?per_page=30");
  const found = gists.find((g) => g.files && g.files[GIST_FILENAME]);
  if (found) {
    state.syncCfg.gistId = found.id;
    saveSyncCfg();
    return found.id;
  }
  const created = await ghFetch("https://api.github.com/gists", {
    method: "POST",
    body: JSON.stringify({
      description: "Study Notes Sync (devop_iot_agent)",
      public: false,
      files: {
        [GIST_FILENAME]: { content: JSON.stringify(buildSyncPayload(), null, 2) },
      },
    }),
  });
  state.syncCfg.gistId = created.id;
  state.syncCfg.lastSyncedAt = new Date().toISOString();
  saveSyncCfg();
  return created.id;
}

async function pushToGist(showSuccessToast = false, useKeepalive = false) {
  if (!state.syncCfg.token) return;
  try {
    el.saveStatus.textContent = "Đang đồng bộ ☁️...";
    const gistId = await ensureGistId();
    await ghFetch(`https://api.github.com/gists/${gistId}`, {
      method: "PATCH",
      keepalive: useKeepalive,
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(buildSyncPayload(), null, 2) },
        },
      }),
    });
    state.syncCfg.lastSyncedAt = new Date().toISOString();
    saveSyncCfg();
    el.saveStatus.textContent = "Đã đồng bộ ☁️";
    if (showSuccessToast) showToast("Đã đẩy ghi chú lên GitHub!");
  } catch (err) {
    if (String(err.message).includes("404")) {
      state.syncCfg.gistId = "";
      saveSyncCfg();
    }
    el.saveStatus.textContent = "Lỗi Sync";
    if (showSuccessToast) showToast("Lỗi GitHub Sync: kiểm tra lại Token.");
  }
}

async function pullFromGist(force = false) {
  if (!state.syncCfg.token) return;
  try {
    el.saveStatus.textContent = "Đang tải từ ☁️...";
    const gists = state.syncCfg.gistId
      ? [await ghFetch(`https://api.github.com/gists/${state.syncCfg.gistId}`)]
      : await ghFetch("https://api.github.com/gists?per_page=30");

    const target = state.syncCfg.gistId
      ? gists[0]
      : gists.find((g) => g.files && g.files[GIST_FILENAME]);

    if (!target || !target.files || !target.files[GIST_FILENAME]) {
      await pushToGist(force);
      return;
    }

    state.syncCfg.gistId = target.id;
    const fileObj = target.files[GIST_FILENAME];
    const rawText = fileObj.truncated
      ? await fetch(fileObj.raw_url).then((r) => r.text())
      : fileObj.content;

    const data = JSON.parse(rawText);
    const localUpdated = localStorage.getItem(LOCAL_UPDATED_KEY);
    const cloudNewer =
      force ||
      !localUpdated ||
      (data.updatedAt && new Date(data.updatedAt) > new Date(localUpdated));

    if (cloudNewer && Array.isArray(data.notes)) {
      state.notes = data.notes.map(normalizeNote);
      if (Array.isArray(data.completedIds)) {
        state.completedIds = new Set(data.completedIds);
        saveProgress(true);
      }
      localStorage.setItem(LOCAL_UPDATED_KEY, data.updatedAt || new Date().toISOString());
      persistNotes(true);
      if (!state.notes.some((n) => n.id === state.activeId)) {
        state.activeId = state.notes[0]?.id || null;
      }
      renderActiveNote();
      renderSidebar();
      if (force) showToast("Đã tải ghi chú mới nhất từ GitHub!");
    }

    state.syncCfg.lastSyncedAt = new Date().toISOString();
    saveSyncCfg();
    el.saveStatus.textContent = "Đã đồng bộ ☁️";
  } catch (err) {
    el.saveStatus.textContent = "Lỗi Sync";
    if (force) showToast("Không thể tải từ GitHub. Kiểm tra lại Token.");
  }
}

function scheduleCloudSync() {
  if (!state.syncCfg.token) return;
  clearTimeout(state.syncTimer);
  state.syncTimer = setTimeout(() => {
    state.syncTimer = null;
    pushToGist(false);
  }, 1200);
}

// ==================== DRAWING CANVAS & AI DIAGRAM ====================
const drawState = {
  ctx: null,
  drawing: false,
  tool: "pen",
  history: [],
  savedRange: null,
};

function initDrawCanvas() {
  const canvas = el.drawCanvas;
  const wrap = canvas.parentElement;
  const rect = wrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(300, Math.floor(rect.width * dpr));
  canvas.height = Math.max(220, Math.floor(rect.height * dpr));
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, rect.width, rect.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  drawState.ctx = ctx;
  drawState.history = [canvas.toDataURL("image/png")];
}

function getCanvasPoint(e) {
  const rect = el.drawCanvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function setDrawTool(tool) {
  drawState.tool = tool;
  el.drawToolPen.classList.toggle("active", tool === "pen");
  el.drawToolEraser.classList.toggle("active", tool === "eraser");
}

function restoreRangeAndInsertImage(dataUrl, alt = "Sơ đồ") {
  el.paperBody.focus();
  if (drawState.savedRange) {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(drawState.savedRange);
  }
  insertHtmlAtCursor(`<p><img src="${dataUrl}" alt="${escapeHtml(alt)}" /></p><p><br></p>`);
  el.drawModalBackdrop.classList.add("hidden");
}

function svgToPngDataUrl(svgString) {
  return new Promise((resolve, reject) => {
    const cleanSvg = svgString
      .replace(/^```(?:svg|xml)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const match = cleanSvg.match(/<svg[\s\S]*<\/svg>/i);
    if (!match) return reject(new Error("AI không trả về SVG hợp lệ."));
    const svgBlob = new Blob([match[0]], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const scale = 2;
      const w = Math.max(img.width || 800, 600);
      const h = Math.max(img.height || 450, 350);
      const canvas = document.createElement("canvas");
      canvas.width = w * scale;
      canvas.height = h * scale;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/webp", 0.92));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

async function beautifyDrawingWithAI() {
  const apiKey = el.geminiKeyInput.value.trim();
  if (!apiKey) {
    showToast("Nhập Gemini API Key (miễn phí tại aistudio.google.com) để dùng AI!");
    el.geminiKeyInput.focus();
    return;
  }
  localStorage.setItem(GEMINI_KEY_STORAGE, apiKey);

  const rawPng = el.drawCanvas.toDataURL("image/png");
  const base64Data = rawPng.split(",")[1];
  const hint = el.drawAiHint.value.trim();

  const prompt = [
    "You are an expert technical diagram designer.",
    "Look at this hand-drawn sketch and redraw it into a super clean, well-aligned, publication-grade SVG diagram.",
    hint ? `User hint/context: "${hint}".` : "",
    "Requirements:",
    "- Output ONLY raw <svg>...</svg> code (no markdown fences, no explanation).",
    "- Use a crisp white background (#ffffff), clean rounded rectangles (#f5fbf7 fill, #18e667 or #0d1f14 stroke), clear directional arrows with <marker> arrowheads, and readable sans-serif labels (#0d1f14).",
    "- Set explicit viewBox (e.g. viewBox='0 0 900 500') and width='900' height='500' so everything fits with generous padding and zero overlapping text.",
  ].join("\n");

  const origLabel = el.btnAiBeautify.textContent;
  el.btnAiBeautify.disabled = true;
  el.btnAiBeautify.textContent = "⏳ AI đang vẽ lại...";

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inline_data: { mime_type: "image/png", data: base64Data } },
              ],
            },
          ],
        }),
      }
    );
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 120)}`);
    }
    const json = await res.json();
    const svgText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const pngDataUrl = await svgToPngDataUrl(svgText);
    restoreRangeAndInsertImage(pngDataUrl, hint || "Sơ đồ AI");
    showToast("✨ AI đã vẽ lại sơ đồ và chèn vào trang!");
  } catch (err) {
    console.error(err);
    showToast("Lỗi AI: kiểm tra lại Gemini API Key hoặc thử lại.");
  } finally {
    el.btnAiBeautify.disabled = false;
    el.btnAiBeautify.textContent = origLabel;
  }
}

// ==================== RIGHT-SIDE AI CHAT PANEL ====================
const chatHistory = [];

function refreshAiKeyBanner() {
  const hasKey = Boolean(localStorage.getItem(GEMINI_KEY_STORAGE));
  el.aiKeyBanner.classList.toggle("hidden", hasKey);
}

function appendChatMessage(role, text) {
  const msg = document.createElement("div");
  msg.className = `ai-msg ${role === "user" ? "ai-msg-user" : "ai-msg-bot"}`;

  const contentDiv = document.createElement("div");
  contentDiv.className = "ai-msg-content";
  if (role === "user") {
    contentDiv.textContent = text;
  } else {
    contentDiv.innerHTML = mdToHtml(text);
    if (window.hljs) {
      contentDiv.querySelectorAll("pre code").forEach((b) => window.hljs.highlightElement(b));
    }
  }
  msg.appendChild(contentDiv);

  if (role === "model" && text) {
    const insertBtn = document.createElement("button");
    insertBtn.type = "button";
    insertBtn.className = "btn btn-outline ai-insert-btn";
    insertBtn.textContent = "📋 Chèn vào bài";
    insertBtn.addEventListener("click", () => {
      insertHtmlAtCursor(mdToHtml(text) + "<p><br></p>");
      showToast("Đã chèn câu trả lời AI vào tờ giấy!");
    });
    msg.appendChild(insertBtn);
  }

  el.aiMessages.appendChild(msg);
  el.aiMessages.scrollTop = el.aiMessages.scrollHeight;
  return msg;
}

async function sendChatMessage(userText) {
  const apiKey = (localStorage.getItem(GEMINI_KEY_STORAGE) || el.aiPanelKeyInput.value || "").trim();
  if (!apiKey) {
    el.aiKeyBanner.classList.remove("hidden");
    el.aiPanelKeyInput.focus();
    showToast("Vui lòng nhập Gemini API Key trước!");
    return;
  }

  appendChatMessage("user", userText);
  chatHistory.push({ role: "user", parts: [{ text: userText }] });

  const thinkingEl = appendChatMessage("model", "_Đang suy nghĩ..._");
  el.btnAiSend.disabled = true;

  let systemInstruction =
    "Bạn là gia sư kỹ thuật tận tâm (chuyên Python, IoT/MQTT, AI Agent/MCP, và DevOps). Trả lời ngắn gọn, súc tích, dễ hiểu bằng tiếng Việt, có ví dụ code thực tế khi cần.";

  if (el.aiIncludeContext.checked) {
    const title = el.paperTitle.value.trim();
    const bodyText = stripHtml(el.paperBody.innerHTML).slice(0, 3500);
    systemInstruction += `\n\nNgười dùng đang mở bài học: "${title}".\nNội dung hiện tại trên tờ giấy:\n"""\n${bodyText}\n"""`;
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents: chatHistory.slice(-12),
        }),
      }
    );
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 120)}`);
    }
    const json = await res.json();
    const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text || "Không có phản hồi.";
    chatHistory.push({ role: "model", parts: [{ text: reply }] });
    thinkingEl.remove();
    appendChatMessage("model", reply);
  } catch (err) {
    console.error(err);
    thinkingEl.remove();
    appendChatMessage("model", "⚠️ Không gọi được Gemini API. Hãy kiểm tra lại API Key.");
  } finally {
    el.btnAiSend.disabled = false;
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  el.themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
  if (el.hljsTheme) {
    el.hljsTheme.href =
      theme === "dark"
        ? "https://cdn.jsdelivr.net/npm/highlight.js@11.10.0/styles/github-dark.min.css"
        : "https://cdn.jsdelivr.net/npm/highlight.js@11.10.0/styles/github.min.css";
  }
}

function getOrderedNotes() {
  const catOrder = new Map(CATEGORIES.map((c) => [c.id, c.order]));
  return [...state.notes].sort((a, b) => {
    const oa = catOrder.get(a.category) ?? 99;
    const ob = catOrder.get(b.category) ?? 99;
    return oa - ob;
  });
}

function renderSidebar() {
  const q = state.search.trim().toLowerCase();
  el.navTree.innerHTML = "";

  const sortedCats = [...CATEGORIES].sort((a, b) => a.order - b.order);

  sortedCats.forEach((cat) => {
    const items = state.notes.filter((n) => {
      if (n.category !== cat.id) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        stripHtml(n.content).toLowerCase().includes(q)
      );
    });

    if (q && items.length === 0) return;

    const group = document.createElement("div");
    group.className = "cat-group";
    if (!q && state.collapsedCats.has(cat.id)) {
      group.classList.add("collapsed");
    }

    const header = document.createElement("button");
    header.className = "cat-header";
    header.innerHTML = `<span>${cat.label} (${items.length})</span><span>${
      group.classList.contains("collapsed") ? "▸" : "▾"
    }</span>`;
    header.addEventListener("click", () => {
      if (state.collapsedCats.has(cat.id)) state.collapsedCats.delete(cat.id);
      else state.collapsedCats.add(cat.id);
      renderSidebar();
    });

    const list = document.createElement("div");
    list.className = "cat-items";

    items.forEach((note) => {
      const btn = document.createElement("button");
      btn.className = "nav-item" + (note.id === state.activeId ? " active" : "");
      const isDone = state.completedIds.has(note.id);
      const isCustom = !DEFAULT_NOTES.some((d) => d.id === note.id);

      btn.innerHTML = `
        <span class="nav-item-title">${escapeHtml(note.title)}</span>
        <span class="nav-badges">
          ${isCustom ? '<span title="Trang tự tạo">📝</span>' : ""}
          ${isDone ? '<span title="Đã học xong">✅</span>' : ""}
        </span>
      `;
      btn.addEventListener("click", () => {
        selectNote(note.id);
        closeMobileDrawer();
      });
      list.appendChild(btn);
    });

    group.appendChild(header);
    group.appendChild(list);
    el.navTree.appendChild(group);
  });

  updateProgressUI();
}

function updateProgressUI() {
  const total = state.notes.length;
  const done = state.notes.filter((n) => state.completedIds.has(n.id)).length;
  el.progressText.textContent = `${done} / ${total}`;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  el.progressFill.style.width = `${pct}%`;
}

function selectNote(id) {
  flushLocalSave();
  state.activeId = id;
  window.location.hash = id;
  renderActiveNote();
  renderSidebar();
}

function renderActiveNote() {
  const note = state.notes.find((n) => n.id === state.activeId);
  if (!note) return;

  el.categorySelect.value = note.category;
  el.paperTitle.value = note.title;
  el.paperBody.innerHTML = note.content || "";
  resetDocHistory(el.paperBody.innerHTML);
  el.doneCheckbox.checked = state.completedIds.has(note.id);
  requestAnimationFrame(updatePageMetrics);

  // Render Left Guide Pane
  const def = DEFAULT_NOTES.find((d) => d.id === note.id);
  const guideMd = def ? def.content : (note.guideContent || "");
  if (guideMd) {
    el.guideBody.innerHTML = mdToHtml(guideMd);
    if (window.hljs) {
      el.guideBody.querySelectorAll("pre code").forEach((block) => {
        window.hljs.highlightElement(block);
      });
    }
  } else {
    el.guideBody.innerHTML = `<p style="color:var(--text-muted)">Đây là trang ghi chú tự tạo của bạn. Hãy viết nội dung tự do ở khung <strong>📝 Note của tôi</strong> bên cạnh.</p>`;
  }

  const isCustom = !def;
  el.btnDeleteNote.classList.toggle("hidden", !isCustom);
  el.saveStatus.textContent = "Đã lưu";

  if (window.hljs) {
    el.paperBody.querySelectorAll("pre code").forEach((block) => {
      window.hljs.highlightElement(block);
    });
  }
  hydrateCodeCards(el.paperBody);

  const ordered = getOrderedNotes();
  const idx = ordered.findIndex((n) => n.id === note.id);
  el.btnPrev.disabled = idx <= 0;
  el.btnNext.disabled = idx < 0 || idx >= ordered.length - 1;
  el.btnPrev.onclick = () => idx > 0 && selectNote(ordered[idx - 1].id);
  el.btnNext.onclick = () => idx < ordered.length - 1 && selectNote(ordered[idx + 1].id);
}

function createNewPage() {
  const id = `note-${Date.now()}`;
  const active = state.notes.find((n) => n.id === state.activeId);
  const newNote = {
    id,
    category: active ? active.category : "python",
    title: "Trang ghi chú mới",
    format: "html",
    content: "<p></p>",
  };
  state.notes.push(newNote);
  persistNotes();
  selectNote(id);
  closeMobileDrawer();
  if (state.readOnly) toggleReadOnly(false);
  el.paperTitle.focus();
  el.paperTitle.select();
  showToast("Đã tạo trang giấy mới!");
}

function deleteCurrentNote() {
  const note = state.notes.find((n) => n.id === state.activeId);
  if (!note) return;
  if (!confirm(`Xóa trang "${note.title}"?`)) return;

  state.notes = state.notes.filter((n) => n.id !== note.id);
  state.completedIds.delete(note.id);
  persistNotes();
  saveProgress();

  const next = state.notes[0];
  if (next) selectNote(next.id);
  showToast("Đã xóa trang ghi chú.");
}

function toggleReadOnly(forceVal) {
  state.readOnly = typeof forceVal === "boolean" ? forceVal : !state.readOnly;
  el.paperTitle.readOnly = state.readOnly;
  el.paperBody.contentEditable = state.readOnly ? "false" : "true";
  el.paperBody.querySelectorAll(".code-card-code").forEach((c) => {
    c.contentEditable = state.readOnly ? "false" : "true";
  });
  el.paperToolbar.classList.toggle("hidden", state.readOnly);
  el.btnModeToggle.textContent = state.readOnly ? "✏️ Chế độ viết" : "👁️ Chế độ đọc";
}

function execCmd(cmd, val = null) {
  el.paperBody.focus();
  document.execCommand(cmd, false, val);
  scheduleSave();
}

function insertHtmlAtCursor(html) {
  el.paperBody.focus();
  const sel = window.getSelection();
  if (sel && sel.rangeCount > 0 && el.paperBody.contains(sel.anchorNode)) {
    const range = sel.getRangeAt(0);
    range.deleteContents();
    const frag = range.createContextualFragment(html);
    const lastNode = frag.lastChild;
    range.insertNode(frag);
    if (lastNode) {
      range.setStartAfter(lastNode);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
    }
  } else {
    el.paperBody.insertAdjacentHTML("beforeend", html);
  }
  scheduleSave();
}

function compressImageToDataUrl(file, maxWidth = 1200, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/webp", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleImageFiles(files) {
  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      insertHtmlAtCursor(`<p><img src="${dataUrl}" alt="Hình minh họa" /></p><p><br></p>`);
      showToast("Đã chèn ảnh vào trang!");
    } catch {
      showToast("Không thể đọc file ảnh.");
    }
  }
}

function openMobileDrawer() {
  el.sidebar.classList.add("open");
  el.backdrop.classList.add("open");
}

function closeMobileDrawer() {
  el.sidebar.classList.remove("open");
  el.backdrop.classList.remove("open");
}

function downloadFile(filename, content, mime = "application/json") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  el.menuToggle.addEventListener("click", () => {
    if (el.sidebar.classList.contains("open")) closeMobileDrawer();
    else openMobileDrawer();
  });
  el.backdrop.addEventListener("click", closeMobileDrawer);

  el.themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderSidebar();
  });

  el.categorySelect.addEventListener("change", scheduleSave);
  el.paperTitle.addEventListener("input", scheduleSave);
  el.paperBody.addEventListener("input", () => {
    scheduleSave();
    updatePageMetrics();
  });
  document.getElementById("main-content")?.addEventListener("scroll", updateCurrentScrollPage);
  el.notePane?.addEventListener("scroll", updateCurrentScrollPage);

  // Word-like shortcuts: Ctrl+Z (Undo), Ctrl+Y / Ctrl+Shift+Z (Redo), Ctrl+Enter (Page Break), Tab / Shift+Tab
  el.paperBody.addEventListener("keydown", (e) => {
    const isMod = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();
    if (isMod && e.key === "Enter") {
      e.preventDefault();
      insertPageBreak();
      return;
    }
    if (isMod && !e.shiftKey && key === "z") {
      e.preventDefault();
      undoDoc();
      return;
    }
    if (isMod && (key === "y" || (e.shiftKey && key === "z"))) {
      e.preventDefault();
      redoDoc();
      return;
    }
    if (e.key === "Backspace" && !e.target.closest(".code-card")) {
      const sel = window.getSelection();
      if (sel && sel.isCollapsed && sel.rangeCount > 0) {
        const node = sel.anchorNode;
        const block = (node.nodeType === 3 ? node.parentElement : node)?.closest("p, div");
        if (block && el.paperBody.contains(block) && block !== el.paperBody) {
          const isEmpty = !block.textContent.replace(/\u00a0/g, "").trim() && !block.querySelector("img, .code-card, .page-break");
          if (isEmpty && block.previousElementSibling) {
            e.preventDefault();
            const prev = block.previousElementSibling;
            block.remove();
            const r = document.createRange();
            r.selectNodeContents(prev);
            r.collapse(false);
            sel.removeAllRanges();
            sel.addRange(r);
            scheduleSave();
            updatePageMetrics();
            return;
          }
        }
      }
    }
    if (e.key === "Tab" && !e.target.closest(".code-card")) {
      e.preventDefault();
      if (e.shiftKey) {
        execCmd("outdent");
      } else {
        const sel = window.getSelection();
        const inList = sel?.anchorNode && (sel.anchorNode.parentElement?.closest("li"));
        if (inList) execCmd("indent");
        else insertHtmlAtCursor("&nbsp;&nbsp;&nbsp;&nbsp;");
      }
    }
  });

  el.btnUndoDoc.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnUndoDoc.addEventListener("click", undoDoc);
  el.btnRedoDoc.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnRedoDoc.addEventListener("click", redoDoc);
  el.btnPageBreak?.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnPageBreak?.addEventListener("click", insertPageBreak);
  el.btnTrimBlanks?.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnTrimBlanks?.addEventListener("click", () => {
    let removed = 0;
    let consecutiveEmpty = 0;
    [...el.paperBody.children].forEach((child) => {
      const isEmpty =
        (child.tagName === "P" || child.tagName === "DIV") &&
        !child.classList.contains("code-card") &&
        !child.classList.contains("page-break") &&
        !child.classList.contains("checklist-item") &&
        !child.querySelector("img, .code-card, .page-break") &&
        !child.textContent.replace(/\u00a0/g, "").trim();
      if (isEmpty) {
        consecutiveEmpty++;
        if (consecutiveEmpty > 1) {
          child.remove();
          removed++;
        }
      } else {
        consecutiveEmpty = 0;
      }
    });
    scheduleSave();
    updatePageMetrics();
    showToast(removed > 0 ? `Đã xóa ${removed} dòng trống thừa!` : "Không có dòng trống thừa.");
  });

  // Sync checkbox clicks inside paper body
  el.paperBody.addEventListener("change", (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      if (e.target.checked) e.target.setAttribute("checked", "checked");
      else e.target.removeAttribute("checked");
      scheduleSave();
    }
  });

  el.doneCheckbox.addEventListener("change", (e) => {
    if (!state.activeId) return;
    if (e.target.checked) state.completedIds.add(state.activeId);
    else state.completedIds.delete(state.activeId);
    saveProgress();
    renderSidebar();
  });

  el.btnModeToggle.addEventListener("click", () => toggleReadOnly());
  el.btnPrint.addEventListener("click", () => window.print());
  el.btnNewNote.addEventListener("click", createNewPage);
  el.btnDeleteNote.addEventListener("click", deleteCurrentNote);

  // Mobile Split Tabs (Guide vs Note)
  const setSplitPane = (pane) => {
    el.splitWorkspace.setAttribute("data-active-pane", pane);
    el.tabPaneGuide.classList.toggle("active", pane === "guide");
    el.tabPaneNote.classList.toggle("active", pane === "note");
  };
  el.tabPaneGuide.addEventListener("click", () => setSplitPane("guide"));
  el.tabPaneNote.addEventListener("click", () => setSplitPane("note"));

  // Formatting toolbar buttons
  el.paperToolbar.querySelectorAll(".tb-btn[data-cmd]").forEach((btn) => {
    btn.addEventListener("mousedown", (e) => e.preventDefault());
    btn.addEventListener("click", () => {
      execCmd(btn.dataset.cmd, btn.dataset.val || null);
    });
  });

  el.btnHighlight.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnHighlight.addEventListener("click", () => {
    execCmd("hiliteColor", "#fef08a");
  });

  el.btnInsertChecklist.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnInsertChecklist.addEventListener("click", () => {
    insertHtmlAtCursor(`<div class="checklist-item"><input type="checkbox" /><span>Việc cần làm...</span></div>`);
  });

  el.btnInsertCode.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnInsertCode.addEventListener("click", () => {
    const sel = window.getSelection();
    const selectedText =
      sel && sel.rangeCount > 0 && el.paperBody.contains(sel.anchorNode)
        ? sel.toString()
        : "";
    const initialCode = selectedText.trim() ? selectedText : "# Viết code tại đây\n";
    const cardHtml = buildCodeCardHtml(initialCode, "python");
    insertHtmlAtCursor(cardHtml + "<p><br></p>");
    hydrateCodeCards(el.paperBody);
    const cards = el.paperBody.querySelectorAll(".code-card-code");
    const lastCode = cards[cards.length - 1];
    if (lastCode) {
      highlightCodeEl(lastCode, "python", false);
      lastCode.focus();
    }
  });

  el.btnInsertLink.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnInsertLink.addEventListener("click", () => {
    const url = prompt("Nhập đường dẫn (URL):", "https://");
    if (url) execCmd("createLink", url);
  });

  // Table insertion & contextual row/col controls
  const getActiveTableCell = () => {
    const sel = window.getSelection();
    if (!sel || !sel.anchorNode) return null;
    const node = sel.anchorNode.nodeType === 3 ? sel.anchorNode.parentElement : sel.anchorNode;
    const cell = node?.closest("td, th");
    return cell && el.paperBody.contains(cell) ? cell : null;
  };

  const updateTableToolsVisibility = () => {
    const cell = getActiveTableCell();
    el.tableTools?.classList.toggle("hidden", !cell);
  };

  document.addEventListener("selectionchange", updateTableToolsVisibility);

  el.btnInsertTable?.addEventListener("mousedown", (e) => e.preventDefault());

  // Build Word-style 8x8 Table Grid Picker
  let tableSavedRange = null;
  let tableHideTimer = null;

  const buildTablePickerGrid = () => {
    if (!el.tablePickerGrid) return;
    el.tablePickerGrid.innerHTML = "";
    for (let r = 1; r <= 8; r++) {
      for (let c = 1; c <= 8; c++) {
        const cell = document.createElement("div");
        cell.className = "table-picker-cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        el.tablePickerGrid.appendChild(cell);
      }
    }
  };
  buildTablePickerGrid();

  const highlightTableGrid = (maxR, maxC) => {
    el.tablePickerGrid?.querySelectorAll(".table-picker-cell").forEach((cell) => {
      const r = Number(cell.dataset.row);
      const c = Number(cell.dataset.col);
      cell.classList.toggle("active", r <= maxR && c <= maxC);
    });
    if (el.tablePickerLabel) {
      el.tablePickerLabel.textContent = maxR > 0 ? `Bảng ${maxR} × ${maxC}` : "Chèn bảng (di chuột để chọn)";
    }
  };

  const openTablePicker = () => {
    clearTimeout(tableHideTimer);
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && el.paperBody.contains(sel.anchorNode)) {
      tableSavedRange = sel.getRangeAt(0).cloneRange();
    }
    const rect = el.btnInsertTable.getBoundingClientRect();
    el.tablePickerPopover.style.top = `${Math.round(rect.bottom + 6)}px`;
    el.tablePickerPopover.style.left = `${Math.max(8, Math.min(window.innerWidth - 220, Math.round(rect.left)))}px`;
    highlightTableGrid(0, 0);
    el.tablePickerPopover.classList.remove("hidden");
  };

  const scheduleCloseTablePicker = () => {
    clearTimeout(tableHideTimer);
    tableHideTimer = setTimeout(() => {
      el.tablePickerPopover?.classList.add("hidden");
    }, 180);
  };

  el.btnInsertTable?.addEventListener("mouseenter", openTablePicker);
  el.btnInsertTable?.addEventListener("mouseleave", scheduleCloseTablePicker);
  el.btnInsertTable?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (el.tablePickerPopover.classList.contains("hidden")) openTablePicker();
    else el.tablePickerPopover.classList.add("hidden");
  });

  el.tablePickerPopover?.addEventListener("mouseenter", () => clearTimeout(tableHideTimer));
  el.tablePickerPopover?.addEventListener("mouseleave", scheduleCloseTablePicker);

  el.tablePickerGrid?.addEventListener("pointermove", (e) => {
    const cell = e.target.closest(".table-picker-cell");
    if (!cell) return;
    highlightTableGrid(Number(cell.dataset.row), Number(cell.dataset.col));
  });

  el.tablePickerGrid?.addEventListener("click", (e) => {
    const cell = e.target.closest(".table-picker-cell");
    if (!cell) return;
    const rows = Number(cell.dataset.row);
    const cols = Number(cell.dataset.col);

    let ths = "";
    for (let c = 1; c <= cols; c++) ths += `<th>Cột ${c}</th>`;
    let trs = "";
    for (let r = 2; r <= rows; r++) {
      let tds = "";
      for (let c = 1; c <= cols; c++) tds += `<td><br></td>`;
      trs += `<tr>${tds}</tr>`;
    }
    const tbodyHtml = trs ? `<tbody>${trs}</tbody>` : "";
    const tableHtml = `<table class="note-table"><thead><tr>${ths}</tr></thead>${tbodyHtml}</table><p><br></p>`;

    el.paperBody.focus();
    if (tableSavedRange) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(tableSavedRange);
    }
    insertHtmlAtCursor(tableHtml);
    el.tablePickerPopover.classList.add("hidden");
    updatePageMetrics();
    showToast(`Đã chèn bảng ${rows} × ${cols}!`);
  });

  document.addEventListener("click", (e) => {
    if (
      !el.tablePickerPopover?.classList.contains("hidden") &&
      !el.tablePickerPopover?.contains(e.target) &&
      e.target !== el.btnInsertTable
    ) {
      el.tablePickerPopover.classList.add("hidden");
    }
  });

  [el.btnTblAddRow, el.btnTblAddCol, el.btnTblDelRow, el.btnTblDelCol, el.btnTblDel].forEach((b) => {
    b?.addEventListener("mousedown", (e) => e.preventDefault());
  });

  el.btnTblAddRow?.addEventListener("click", () => {
    const cell = getActiveTableCell();
    const row = cell?.closest("tr");
    if (!row) return;
    const colCount = row.children.length;
    const newRow = document.createElement("tr");
    for (let i = 0; i < colCount; i++) {
      const td = document.createElement("td");
      td.innerHTML = "<br>";
      newRow.appendChild(td);
    }
    row.after(newRow);
    scheduleSave();
    updatePageMetrics();
  });

  el.btnTblAddCol?.addEventListener("click", () => {
    const cell = getActiveTableCell();
    const table = cell?.closest("table");
    if (!cell || !table) return;
    const colIdx = cell.cellIndex;
    table.querySelectorAll("tr").forEach((tr, rIdx) => {
      const isHeader = rIdx === 0 && tr.parentElement?.tagName === "THEAD";
      const newCell = document.createElement(isHeader ? "th" : "td");
      newCell.innerHTML = isHeader ? `Cột ${tr.children.length + 1}` : "<br>";
      const ref = tr.children[colIdx];
      if (ref) ref.after(newCell);
      else tr.appendChild(newCell);
    });
    scheduleSave();
    updatePageMetrics();
  });

  el.btnTblDelRow?.addEventListener("click", () => {
    const cell = getActiveTableCell();
    const row = cell?.closest("tr");
    const table = cell?.closest("table");
    if (!row || !table) return;
    if (table.querySelectorAll("tr").length <= 1) {
      table.remove();
    } else {
      row.remove();
    }
    updateTableToolsVisibility();
    scheduleSave();
    updatePageMetrics();
  });

  el.btnTblDelCol?.addEventListener("click", () => {
    const cell = getActiveTableCell();
    const table = cell?.closest("table");
    if (!cell || !table) return;
    const colIdx = cell.cellIndex;
    if (cell.closest("tr").children.length <= 1) {
      table.remove();
    } else {
      table.querySelectorAll("tr").forEach((tr) => tr.children[colIdx]?.remove());
    }
    updateTableToolsVisibility();
    scheduleSave();
    updatePageMetrics();
  });

  el.btnTblDel?.addEventListener("click", () => {
    const cell = getActiveTableCell();
    const table = cell?.closest("table");
    if (!table) return;
    table.remove();
    updateTableToolsVisibility();
    scheduleSave();
    updatePageMetrics();
  });

  // Image insertion: button, paste, drag-drop
  el.btnInsertImage.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnInsertImage.addEventListener("click", () => el.imageFileInput.click());
  el.imageFileInput.addEventListener("change", async (e) => {
    if (e.target.files?.length) {
      await handleImageFiles([...e.target.files]);
      e.target.value = "";
    }
  });

  el.paperBody.addEventListener("paste", async (e) => {
    const items = [...(e.clipboardData?.items || [])];
    const imageFiles = items
      .filter((it) => it.type.startsWith("image/"))
      .map((it) => it.getAsFile())
      .filter(Boolean);
    if (imageFiles.length > 0) {
      e.preventDefault();
      await handleImageFiles(imageFiles);
    }
  });

  el.paperSheet.addEventListener("dragover", (e) => {
    if (state.readOnly) return;
    e.preventDefault();
    el.paperSheet.classList.add("drag-over");
  });
  el.paperSheet.addEventListener("dragleave", () => {
    el.paperSheet.classList.remove("drag-over");
  });
  el.paperSheet.addEventListener("drop", async (e) => {
    el.paperSheet.classList.remove("drag-over");
    if (state.readOnly) return;
    const files = [...(e.dataTransfer?.files || [])].filter((f) => f.type.startsWith("image/"));
    if (files.length > 0) {
      e.preventDefault();
      await handleImageFiles(files);
    }
  });

  // Export / Import JSON
  el.btnExport.addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      notes: state.notes,
      completedIds: [...state.completedIds],
    };
    downloadFile("study-notes-backup.json", JSON.stringify(payload, null, 2));
    showToast("Đã xuất toàn bộ ghi chú & ảnh (.json)!");
  });

  el.btnImport.addEventListener("click", () => el.importFile.click());
  el.importFile.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.notes)) {
        state.notes = data.notes.map(normalizeNote);
        persistNotes();
      }
      if (Array.isArray(data.completedIds)) {
        state.completedIds = new Set(data.completedIds);
        saveProgress();
      }
      const first = state.notes[0];
      if (first) selectNote(first.id);
      showToast("Đã nhập ghi chú thành công!");
    } catch {
      showToast("File JSON không hợp lệ.");
    }
    e.target.value = "";
  });

  // Sync Modal events
  el.btnSyncModal.addEventListener("click", () => {
    el.syncTokenInput.value = state.syncCfg.token || "";
    updateSyncUI();
    el.syncModalBackdrop.classList.remove("hidden");
  });
  el.btnCloseSync.addEventListener("click", () => {
    el.syncModalBackdrop.classList.add("hidden");
  });
  el.syncModalBackdrop.addEventListener("click", (e) => {
    if (e.target === el.syncModalBackdrop) {
      el.syncModalBackdrop.classList.add("hidden");
    }
  });
  el.btnSyncSave.addEventListener("click", async () => {
    const token = el.syncTokenInput.value.trim();
    if (!token) {
      showToast("Vui lòng nhập GitHub Token!");
      return;
    }
    const isNewToken = token !== state.syncCfg.token;
    state.syncCfg.token = token;
    if (isNewToken) state.syncCfg.gistId = "";
    saveSyncCfg();
    await pullFromGist(false);
    await pushToGist(true);
  });
  el.btnSyncPull.addEventListener("click", async () => {
    const token = el.syncTokenInput.value.trim();
    if (token) {
      state.syncCfg.token = token;
      saveSyncCfg();
    }
    await pullFromGist(true);
  });
  el.btnSyncDisconnect.addEventListener("click", () => {
    state.syncCfg = { token: "", gistId: "", lastSyncedAt: "" };
    el.syncTokenInput.value = "";
    localStorage.removeItem(SYNC_CFG_KEY);
    updateSyncUI();
    showToast("Đã ngắt kết nối GitHub Sync.");
  });

  // Flush pending saves when leaving/hiding tab
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushLocalSave();
      if (state.syncTimer && state.syncCfg.token) {
        clearTimeout(state.syncTimer);
        state.syncTimer = null;
        pushToGist(false, true);
      }
    }
  });
  window.addEventListener("beforeunload", () => {
    flushLocalSave();
    if (state.syncTimer && state.syncCfg.token) {
      clearTimeout(state.syncTimer);
      state.syncTimer = null;
      pushToGist(false, true);
    }
  });

  // Drawing & AI Diagram events
  el.btnOpenDraw.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnOpenDraw.addEventListener("click", () => {
    const sel = window.getSelection();
    drawState.savedRange =
      sel && sel.rangeCount > 0 && el.paperBody.contains(sel.anchorNode)
        ? sel.getRangeAt(0).cloneRange()
        : null;
    el.geminiKeyInput.value = localStorage.getItem(GEMINI_KEY_STORAGE) || "";
    el.drawModalBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => initDrawCanvas());
  });
  el.btnCloseDraw.addEventListener("click", () => el.drawModalBackdrop.classList.add("hidden"));
  el.drawModalBackdrop.addEventListener("click", (e) => {
    if (e.target === el.drawModalBackdrop) el.drawModalBackdrop.classList.add("hidden");
  });

  el.drawToolPen.addEventListener("click", () => setDrawTool("pen"));
  el.drawToolEraser.addEventListener("click", () => setDrawTool("eraser"));

  el.drawCanvas.addEventListener("pointerdown", (e) => {
    if (!drawState.ctx) return;
    drawState.drawing = true;
    el.drawCanvas.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    drawState.ctx.beginPath();
    drawState.ctx.moveTo(pt.x, pt.y);
  });

  el.drawCanvas.addEventListener("pointermove", (e) => {
    if (!drawState.drawing || !drawState.ctx) return;
    const pt = getCanvasPoint(e);
    const size = Number(el.drawSize.value || 4);
    drawState.ctx.strokeStyle = drawState.tool === "eraser" ? "#ffffff" : el.drawColor.value;
    drawState.ctx.lineWidth = drawState.tool === "eraser" ? size * 4 : size;
    drawState.ctx.lineTo(pt.x, pt.y);
    drawState.ctx.stroke();
  });

  const endStroke = () => {
    if (!drawState.drawing) return;
    drawState.drawing = false;
    drawState.history.push(el.drawCanvas.toDataURL("image/png"));
    if (drawState.history.length > 25) drawState.history.shift();
  };
  el.drawCanvas.addEventListener("pointerup", endStroke);
  el.drawCanvas.addEventListener("pointercancel", endStroke);

  el.drawUndo.addEventListener("click", () => {
    if (drawState.history.length <= 1) return;
    drawState.history.pop();
    const prevUrl = drawState.history[drawState.history.length - 1];
    const img = new Image();
    img.onload = () => {
      const rect = el.drawCanvas.getBoundingClientRect();
      drawState.ctx.clearRect(0, 0, rect.width, rect.height);
      drawState.ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };
    img.src = prevUrl;
  });

  el.drawClear.addEventListener("click", () => initDrawCanvas());

  el.btnInsertRawDraw.addEventListener("click", () => {
    const dataUrl = el.drawCanvas.toDataURL("image/webp", 0.9);
    restoreRangeAndInsertImage(dataUrl, "Bản vẽ tay");
    showToast("Đã chèn nét vẽ tay vào trang!");
  });

  el.btnAiBeautify.addEventListener("click", beautifyDrawingWithAI);

  // Right-side AI Chat Panel events
  el.btnAiPanel.addEventListener("click", () => {
    el.aiPanel.classList.toggle("hidden");
    refreshAiKeyBanner();
    if (!el.aiPanel.classList.contains("hidden")) {
      el.aiChatInput.focus();
    }
  });
  el.btnAiClose.addEventListener("click", () => el.aiPanel.classList.add("hidden"));
  el.btnAiClear.addEventListener("click", () => {
    chatHistory.length = 0;
    el.aiMessages.innerHTML = "";
    appendChatMessage("model", "Đã làm mới cuộc trò chuyện. Bạn muốn hỏi gì về bài học này?");
  });
  el.btnAiSaveKey.addEventListener("click", () => {
    const key = el.aiPanelKeyInput.value.trim();
    if (!key) return;
    localStorage.setItem(GEMINI_KEY_STORAGE, key);
    refreshAiKeyBanner();
    showToast("Đã lưu Gemini API Key!");
  });
  el.aiChatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      el.aiChatForm.requestSubmit();
    }
  });
  el.aiChatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = el.aiChatInput.value.trim();
    if (!text) return;
    el.aiChatInput.value = "";
    sendChatMessage(text);
  });

  // Column Resizers & Toggles (Desktop)
  initColumnResizers();
  initColumnToggles();
}

// ==================== IDE CODE CARDS (LIVE HIGHLIGHT + INDENT) ====================
const CODE_LANGS = [
  "python",
  "c",
  "cpp",
  "java",
  "typescript",
  "javascript",
  "bash",
  "yaml",
  "json",
  "sql",
  "html",
  "css",
  "dockerfile",
];

function buildCodeCardHtml(codeText = "", lang = "python") {
  const options = CODE_LANGS.map(
    (l) => `<option value="${l}"${l === lang ? " selected" : ""}>${l}</option>`
  ).join("");
  return `
    <div class="code-card" contenteditable="false" data-lang="${lang}">
      <div class="code-card-header">
        <select class="code-lang-select" title="Chọn ngôn ngữ">${options}</select>
        <div class="code-card-actions">
          <button type="button" class="code-card-btn code-copy-btn">📋 Copy</button>
          <button type="button" class="code-card-btn code-del-btn" title="Xóa khối code">✕</button>
        </div>
      </div>
      <pre class="code-card-pre"><code class="code-card-code language-${lang}" contenteditable="true" spellcheck="false">${escapeHtml(codeText)}</code></pre>
    </div>
  `.trim();
}

function getCaretOffset(elRoot) {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return 0;
  const range = sel.getRangeAt(0);
  if (!elRoot.contains(range.startContainer)) return 0;
  const preRange = range.cloneRange();
  preRange.selectNodeContents(elRoot);
  preRange.setEnd(range.startContainer, range.startOffset);
  return preRange.toString().length;
}

function setCaretOffset(elRoot, offset) {
  const sel = window.getSelection();
  if (!sel) return;
  const walker = document.createTreeWalker(elRoot, NodeFilter.SHOW_TEXT, null);
  let remaining = offset;
  let node;
  while ((node = walker.nextNode())) {
    const len = node.nodeValue.length;
    if (remaining <= len) {
      const range = document.createRange();
      range.setStart(node, remaining);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
      return;
    }
    remaining -= len;
  }
  const range = document.createRange();
  range.selectNodeContents(elRoot);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}

function highlightCodeEl(codeEl, lang, preserveCaret = true) {
  if (!window.hljs || !codeEl) return;
  const isFocused = document.activeElement === codeEl;
  const offset = preserveCaret && isFocused ? getCaretOffset(codeEl) : null;
  const raw = codeEl.textContent || "";
  try {
    const res = window.hljs.highlight(raw, { language: lang || "python", ignoreIllegals: true });
    codeEl.innerHTML = res.value;
  } catch {
    codeEl.textContent = raw;
  }
  if (offset !== null) {
    setCaretOffset(codeEl, offset);
  }
}

function hydrateCodeCards(container) {
  if (!container) return;
  container.querySelectorAll(".code-card").forEach((card) => {
    if (card.dataset.hydrated === "1") return;
    card.dataset.hydrated = "1";

    const select = card.querySelector(".code-lang-select");
    const codeEl = card.querySelector(".code-card-code");
    const copyBtn = card.querySelector(".code-copy-btn");
    const delBtn = card.querySelector(".code-del-btn");
    if (!codeEl || !select) return;

    const getLang = () => card.dataset.lang || select.value || "python";
    const curLang = getLang();
    select.innerHTML = CODE_LANGS.map(
      (l) => `<option value="${l}"${l === curLang ? " selected" : ""}>${l}</option>`
    ).join("");
    select.value = curLang;
    highlightCodeEl(codeEl, curLang, false);

    let hlTimer = null;
    codeEl.addEventListener("input", () => {
      scheduleSave();
      clearTimeout(hlTimer);
      hlTimer = setTimeout(() => {
        highlightCodeEl(codeEl, getLang(), true);
      }, 220);
    });

    codeEl.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const off = getCaretOffset(codeEl);
        const text = codeEl.textContent || "";
        codeEl.textContent = text.slice(0, off) + "    " + text.slice(off);
        highlightCodeEl(codeEl, getLang(), false);
        setCaretOffset(codeEl, off + 4);
        scheduleSave();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const off = getCaretOffset(codeEl);
        const text = codeEl.textContent || "";
        const before = text.slice(0, off);
        const lastLine = before.split("\n").pop() || "";
        const baseIndent = (lastLine.match(/^(\s*)/) || ["", ""])[1];
        const extra = /[:{]\s*$/.test(lastLine) ? "    " : "";
        const insertStr = "\n" + baseIndent + extra;
        codeEl.textContent = before + insertStr + text.slice(off);
        highlightCodeEl(codeEl, getLang(), false);
        setCaretOffset(codeEl, off + insertStr.length);
        scheduleSave();
      }
    });

    codeEl.addEventListener("paste", (e) => {
      e.preventDefault();
      const plain = e.clipboardData?.getData("text/plain") || "";
      const off = getCaretOffset(codeEl);
      const text = codeEl.textContent || "";
      codeEl.textContent = text.slice(0, off) + plain + text.slice(off);
      highlightCodeEl(codeEl, getLang(), false);
      setCaretOffset(codeEl, off + plain.length);
      scheduleSave();
    });

    select.addEventListener("change", () => {
      const lang = select.value;
      card.dataset.lang = lang;
      select.querySelectorAll("option").forEach((opt) => {
        if (opt.value === lang) opt.setAttribute("selected", "selected");
        else opt.removeAttribute("selected");
      });
      codeEl.className = `code-card-code language-${lang}`;
      highlightCodeEl(codeEl, lang, false);
      scheduleSave();
    });

    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codeEl.textContent || "");
        showToast("Đã copy đoạn code!");
      } catch {
        showToast("Không thể copy tự động.");
      }
    });

    delBtn?.addEventListener("click", () => {
      card.remove();
      scheduleSave();
    });
  });
}

function applyColumnVisibility(hideSidebar, hideGuide) {
  el.workspaceEl?.classList.toggle("hide-sidebar", Boolean(hideSidebar));
  el.splitWorkspace?.classList.toggle("hide-guide", Boolean(hideGuide));
  el.btnToggleSidebar?.classList.toggle("btn-col-active", !hideSidebar);
  el.btnToggleGuide?.classList.toggle("btn-col-active", !hideGuide);
}

function initColumnToggles() {
  el.btnToggleSidebar?.addEventListener("click", () => {
    const next = !el.workspaceEl.classList.contains("hide-sidebar");
    const hideGuide = el.splitWorkspace.classList.contains("hide-guide");
    applyColumnVisibility(next, hideGuide);
    saveLayoutPrefs({ hideSidebar: next });
  });
  el.btnToggleGuide?.addEventListener("click", () => {
    const hideSidebar = el.workspaceEl.classList.contains("hide-sidebar");
    const next = !el.splitWorkspace.classList.contains("hide-guide");
    applyColumnVisibility(hideSidebar, next);
    saveLayoutPrefs({ hideGuide: next });
  });
}

function loadLayoutPrefs() {
  try {
    const prefs = JSON.parse(localStorage.getItem(LAYOUT_KEY) || "null");
    if (!prefs) {
      applyColumnVisibility(false, false);
      return;
    }
    if (prefs.sidebarW) document.documentElement.style.setProperty("--sidebar-w", prefs.sidebarW);
    if (prefs.guidePct) document.documentElement.style.setProperty("--guide-pct", prefs.guidePct);
    applyColumnVisibility(Boolean(prefs.hideSidebar), Boolean(prefs.hideGuide));
  } catch {
    applyColumnVisibility(false, false);
  }
}

function saveLayoutPrefs(patch) {
  try {
    const cur = JSON.parse(localStorage.getItem(LAYOUT_KEY) || "{}");
    localStorage.setItem(LAYOUT_KEY, JSON.stringify({ ...cur, ...patch }));
  } catch {
    // ignore
  }
}

function initColumnResizers() {
  const bindDrag = (handle, onMove) => {
    if (!handle) return;
    handle.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      handle.classList.add("dragging");
      handle.setPointerCapture(e.pointerId);
      document.body.style.cursor = "col-resize";

      const handleMove = (ev) => onMove(ev);
      const handleUp = () => {
        handle.classList.remove("dragging");
        document.body.style.cursor = "";
        handle.removeEventListener("pointermove", handleMove);
        handle.removeEventListener("pointerup", handleUp);
        handle.removeEventListener("pointercancel", handleUp);
      };
      handle.addEventListener("pointermove", handleMove);
      handle.addEventListener("pointerup", handleUp);
      handle.addEventListener("pointercancel", handleUp);
    });
  };

  bindDrag(el.resizerSidebar, (e) => {
    const w = Math.max(180, Math.min(480, Math.round(e.clientX)));
    const val = `${w}px`;
    document.documentElement.style.setProperty("--sidebar-w", val);
    saveLayoutPrefs({ sidebarW: val });
  });

  bindDrag(el.resizerSplit, (e) => {
    const rect = el.splitWorkspace.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.max(22, Math.min(72, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const val = `${pct}%`;
    document.documentElement.style.setProperty("--guide-pct", val);
    saveLayoutPrefs({ guidePct: val });
  });
}

// ==================== A4 PAGINATION & WORD-STYLE REFLOW ====================
const A4_HEIGHT_PX = 1123;
const A4_GAP_PX = 36;
const A4_MARGIN_BOTTOM = 48;
const A4_MARGIN_TOP = 44;

function insertPageBreak() {
  insertHtmlAtCursor(
    `<div class="page-break" contenteditable="false"><span class="page-break-label">── Ngắt trang (Page Break) ──</span></div><p><br></p>`
  );
  updatePageMetrics();
}

function getPaginationBlocks(root) {
  const blocks = [];
  for (const child of root.children) {
    if (child.tagName === "UL" || child.tagName === "OL") {
      for (const li of child.children) blocks.push(li);
    } else {
      blocks.push(child);
    }
  }
  return blocks;
}

function updatePageMetrics() {
  if (!el.paperSheet || !el.pageGuides || !el.pageCounter) return;

  // 1. Reset previous auto page-push margins so text flows back up when deleted
  el.paperBody.querySelectorAll("[data-auto-page-pad]").forEach((node) => {
    node.removeAttribute("data-auto-page-pad");
    node.style.marginTop = "";
  });

  const sheetRect = el.paperSheet.getBoundingClientRect();
  const blocks = getPaginationBlocks(el.paperBody);
  let currentPage = 1;
  let forceBreak = false;

  const pageBottom = (p) => p * A4_HEIGHT_PX + (p - 1) * A4_GAP_PX - A4_MARGIN_BOTTOM;
  const nextPageTop = (p) => p * (A4_HEIGHT_PX + A4_GAP_PX) + A4_MARGIN_TOP;

  for (const block of blocks) {
    if (block.classList.contains("page-break")) {
      forceBreak = true;
      continue;
    }

    const rect = block.getBoundingClientRect();
    let top = rect.top - sheetRect.top;
    const height = rect.height;

    if (forceBreak) {
      const targetTop = nextPageTop(currentPage);
      if (top < targetTop) {
        block.dataset.autoPagePad = "1";
        block.style.marginTop = `${Math.ceil(targetTop - top)}px`;
      }
      currentPage++;
      forceBreak = false;
      continue;
    }

    // If block crosses the bottom margin of currentPage, push it cleanly to next page
    if (top + height > pageBottom(currentPage) && height < A4_HEIGHT_PX - 120) {
      while (top + height > pageBottom(currentPage) && currentPage < 50) {
        const targetTop = nextPageTop(currentPage);
        const curMargin = parseFloat(block.style.marginTop || "0") || 0;
        const delta = Math.ceil(targetTop - top);
        if (delta > 0) {
          block.dataset.autoPagePad = "1";
          block.style.marginTop = `${curMargin + delta}px`;
          top += delta;
        }
        currentPage++;
      }
    }
  }

  // Ensure totalPages covers any tall content at the very end
  const finalBottom = el.paperBody.getBoundingClientRect().bottom - sheetRect.top + A4_MARGIN_BOTTOM;
  while (finalBottom > currentPage * A4_HEIGHT_PX + (currentPage - 1) * A4_GAP_PX && currentPage < 50) {
    currentPage++;
  }

  el.paperSheet.style.minHeight = `${currentPage * A4_HEIGHT_PX + (currentPage - 1) * A4_GAP_PX}px`;
  el.pageGuides.innerHTML = "";
  for (let p = 1; p < currentPage; p++) {
    const gap = document.createElement("div");
    gap.className = "page-guide-gap";
    gap.style.top = `${p * A4_HEIGHT_PX + (p - 1) * A4_GAP_PX}px`;
    gap.innerHTML = `<span class="page-guide-badge">Trang ${p + 1} / ${currentPage}</span>`;
    el.pageGuides.appendChild(gap);
  }
  el.paperSheet.dataset.totalPages = String(currentPage);
  updateCurrentScrollPage();
}

function updateCurrentScrollPage() {
  if (!el.paperSheet || !el.pageCounter) return;
  const totalPages = Number(el.paperSheet.dataset.totalPages || 1);
  const rect = el.paperSheet.getBoundingClientRect();
  const scrolledIntoSheet = Math.max(0, 120 - rect.top);
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor(scrolledIntoSheet / (A4_HEIGHT_PX + A4_GAP_PX)) + 1)
  );
  el.pageCounter.textContent = `Trang ${currentPage} / ${totalPages}`;
}

// Init
loadLayoutPrefs();
applyTheme(localStorage.getItem(THEME_KEY) || "light");
loadState();
loadSyncCfg();
bindEvents();
renderActiveNote();
renderSidebar();
if (state.syncCfg.token) {
  pullFromGist(false);
}
