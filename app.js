import { CATEGORIES, DEFAULT_NOTES } from "./data/curriculum.js";

const STORAGE_KEY = "devop_iot_agent_notes_v4";
const LEGACY_KEY = "devop_iot_agent_notes_v3";
const PROGRESS_KEY = "devop_iot_agent_progress_v1";
const THEME_KEY = "devop_iot_agent_theme_v2";
const SYNC_CFG_KEY = "devop_iot_agent_sync_v1";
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
  paperSheet: document.getElementById("paper-sheet"),
  paperTitle: document.getElementById("paper-title"),
  paperBody: document.getElementById("paper-body"),
  btnHighlight: document.getElementById("btn-highlight"),
  btnInsertChecklist: document.getElementById("btn-insert-checklist"),
  btnInsertCode: document.getElementById("btn-insert-code"),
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

function normalizeNote(note) {
  if (note.format === "html") return { ...note };
  return {
    id: note.id,
    category: note.category,
    title: note.title,
    format: "html",
    content: mdToHtml(note.content || ""),
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length > 0) {
      const savedMap = new Map(saved.map((n) => [n.id, normalizeNote(n)]));
      const merged = DEFAULT_NOTES.map((def) => savedMap.get(def.id) || normalizeNote(def));
      const custom = saved
        .filter((n) => !DEFAULT_NOTES.some((d) => d.id === n.id))
        .map(normalizeNote);
      state.notes = [...merged, ...custom];
    } else {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "[]");
      const custom = Array.isArray(legacy)
        ? legacy.filter((n) => String(n.id).startsWith("note-")).map(normalizeNote)
        : [];
      state.notes = [...DEFAULT_NOTES.map(normalizeNote), ...custom];
    }
  } catch {
    state.notes = DEFAULT_NOTES.map(normalizeNote);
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

function flushLocalSave() {
  if (!state.saveTimer) return;
  clearTimeout(state.saveTimer);
  state.saveTimer = null;
  const note = state.notes.find((n) => n.id === state.activeId);
  if (!note) return;
  note.title = el.paperTitle.value.trim() || "Trang ghi chú mới";
  note.category = el.categorySelect.value;
  note.format = "html";
  note.content = el.paperBody.innerHTML;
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
    note.content = el.paperBody.innerHTML;
    persistNotes();
    renderSidebar();
  }, 200);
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
  el.doneCheckbox.checked = state.completedIds.has(note.id);

  const isCustom = !DEFAULT_NOTES.some((d) => d.id === note.id);
  el.btnDeleteNote.classList.toggle("hidden", !isCustom);
  el.saveStatus.textContent = "Đã lưu";

  if (window.hljs) {
    el.paperBody.querySelectorAll("pre code").forEach((block) => {
      window.hljs.highlightElement(block);
    });
  }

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
  el.paperBody.addEventListener("input", scheduleSave);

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
    insertHtmlAtCursor(`<pre><code># Viết code tại đây\n</code></pre><p><br></p>`);
  });

  el.btnInsertLink.addEventListener("mousedown", (e) => e.preventDefault());
  el.btnInsertLink.addEventListener("click", () => {
    const url = prompt("Nhập đường dẫn (URL):", "https://");
    if (url) execCmd("createLink", url);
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
}

// Init
applyTheme(localStorage.getItem(THEME_KEY) || "light");
loadState();
loadSyncCfg();
bindEvents();
renderActiveNote();
renderSidebar();
if (state.syncCfg.token) {
  pullFromGist(false);
}
