import { CATEGORIES, DEFAULT_NOTES } from "./data/curriculum.js";

const STORAGE_KEY = "devop_iot_agent_notes_v1";
const PROGRESS_KEY = "devop_iot_agent_progress_v1";
const THEME_KEY = "devop_iot_agent_theme_v1";

const state = {
  notes: [],
  completedIds: new Set(),
  activeId: null,
  search: "",
  collapsedCats: new Set(),
  isEditing: false,
  isNewDraft: false,
};

// DOM elements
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
  breadcrumb: document.getElementById("breadcrumb"),
  doneCheckbox: document.getElementById("lesson-done-checkbox"),
  viewer: document.getElementById("note-viewer"),
  editor: document.getElementById("note-editor"),
  editorPanes: document.querySelector(".editor-panes"),
  editTitle: document.getElementById("edit-title"),
  editCategory: document.getElementById("edit-category"),
  editMarkdown: document.getElementById("edit-markdown"),
  editPreview: document.getElementById("edit-preview"),
  btnNewNote: document.getElementById("btn-new-note"),
  btnEditMode: document.getElementById("btn-edit-mode"),
  btnDeleteNote: document.getElementById("btn-delete-note"),
  btnSaveEdit: document.getElementById("btn-save-edit"),
  btnCancelEdit: document.getElementById("btn-cancel-edit"),
  btnDownloadMd: document.getElementById("btn-download-md"),
  btnExport: document.getElementById("btn-export"),
  btnImport: document.getElementById("btn-import"),
  importFile: document.getElementById("import-file"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  lessonFooter: document.getElementById("lesson-footer"),
  toast: document.getElementById("toast"),
};

function configureMarked() {
  if (window.marked) {
    window.marked.setOptions({
      breaks: true,
      gfm: true,
    });
  }
}

function renderMarkdown(mdText) {
  if (!window.marked) {
    return `<pre>${escapeHtml(mdText)}</pre>`;
  }
  const html = window.marked.parse(mdText || "");
  const wrapper = document.createElement("div");
  wrapper.innerHTML = html;
  if (window.hljs) {
    wrapper.querySelectorAll("pre code").forEach((block) => {
      window.hljs.highlightElement(block);
    });
  }
  return wrapper.innerHTML;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.toast.classList.remove("show"), 2400);
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length > 0) {
      // Merge any newly added default notes that aren't in saved yet
      const savedMap = new Map(saved.map((n) => [n.id, n]));
      const merged = DEFAULT_NOTES.map((def) => savedMap.get(def.id) || { ...def });
      const customNotes = saved.filter((n) => !DEFAULT_NOTES.some((d) => d.id === n.id));
      state.notes = [...merged, ...customNotes];
    } else {
      state.notes = DEFAULT_NOTES.map((n) => ({ ...n }));
    }
  } catch {
    state.notes = DEFAULT_NOTES.map((n) => ({ ...n }));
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

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.notes));
}

function saveProgress() {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify([...state.completedIds]));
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
        n.content.toLowerCase().includes(q)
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
      if (state.collapsedCats.has(cat.id)) {
        state.collapsedCats.delete(cat.id);
      } else {
        state.collapsedCats.add(cat.id);
      }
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
          ${isCustom ? '<span title="Ghi chú tự tạo">📝</span>' : ""}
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
  if (state.isEditing) {
    exitEditMode();
  }
  state.activeId = id;
  window.location.hash = id;
  renderActiveNote();
  renderSidebar();
}

function renderActiveNote() {
  const note = state.notes.find((n) => n.id === state.activeId);
  if (!note) {
    el.viewer.innerHTML = "<p>Chưa có ghi chú nào. Nhấn <strong>+ Ghi chú</strong> để tạo mới.</p>";
    return;
  }

  const cat = CATEGORIES.find((c) => c.id === note.category);
  el.breadcrumb.textContent = `${cat ? cat.label : note.category}  /  ${note.title}`;
  el.doneCheckbox.checked = state.completedIds.has(note.id);

  const isCustom = !DEFAULT_NOTES.some((d) => d.id === note.id);
  el.btnDeleteNote.classList.toggle("hidden", !isCustom);

  el.viewer.innerHTML = renderMarkdown(note.content);

  // Prev / Next buttons
  const ordered = getOrderedNotes();
  const idx = ordered.findIndex((n) => n.id === note.id);
  el.btnPrev.disabled = idx <= 0;
  el.btnNext.disabled = idx < 0 || idx >= ordered.length - 1;
  el.btnPrev.onclick = () => idx > 0 && selectNote(ordered[idx - 1].id);
  el.btnNext.onclick = () => idx < ordered.length - 1 && selectNote(ordered[idx + 1].id);
}

function enterEditMode(isNew = false) {
  state.isEditing = true;
  state.isNewDraft = isNew;

  if (isNew) {
    const activeNote = state.notes.find((n) => n.id === state.activeId);
    el.editTitle.value = "";
    el.editCategory.value = activeNote ? activeNote.category : "python";
    el.editMarkdown.value = "# Tiêu đề bài giảng\n\n## 1. Ý chính\n- \n\n## 2. Ví dụ code\n```python\n\n```\n";
  } else {
    const note = state.notes.find((n) => n.id === state.activeId);
    if (!note) return;
    el.editTitle.value = note.title;
    el.editCategory.value = note.category;
    el.editMarkdown.value = note.content;
  }

  el.editPreview.innerHTML = renderMarkdown(el.editMarkdown.value);
  el.viewer.classList.add("hidden");
  el.lessonFooter.classList.add("hidden");
  el.editor.classList.remove("hidden");
  el.editorPanes.setAttribute("data-mobile-tab", "write");
  setMobileEditorTab("write");
  el.editTitle.focus();
}

function exitEditMode() {
  state.isEditing = false;
  state.isNewDraft = false;
  el.editor.classList.add("hidden");
  el.viewer.classList.remove("hidden");
  el.lessonFooter.classList.remove("hidden");
}

function saveCurrentEdit() {
  const title = el.editTitle.value.trim() || "Ghi chú không tiêu đề";
  const category = el.editCategory.value;
  const content = el.editMarkdown.value;

  if (state.isNewDraft) {
    const id = `note-${Date.now()}`;
    state.notes.push({ id, category, title, content });
    state.activeId = id;
    window.location.hash = id;
    showToast("Đã tạo ghi chú mới!");
  } else {
    const note = state.notes.find((n) => n.id === state.activeId);
    if (note) {
      note.title = title;
      note.category = category;
      note.content = content;
      showToast("Đã lưu thay đổi!");
    }
  }

  saveNotes();
  exitEditMode();
  renderActiveNote();
  renderSidebar();
}

function deleteCurrentNote() {
  const note = state.notes.find((n) => n.id === state.activeId);
  if (!note) return;
  if (!confirm(`Xóa ghi chú "${note.title}"?`)) return;

  state.notes = state.notes.filter((n) => n.id !== note.id);
  state.completedIds.delete(note.id);
  saveNotes();
  saveProgress();

  const next = state.notes[0];
  state.activeId = next ? next.id : null;
  renderActiveNote();
  renderSidebar();
  showToast("Đã xóa ghi chú.");
}

function downloadFile(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function setMobileEditorTab(tab) {
  el.editorPanes.setAttribute("data-mobile-tab", tab);
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
}

function openMobileDrawer() {
  el.sidebar.classList.add("open");
  el.backdrop.classList.add("open");
}

function closeMobileDrawer() {
  el.sidebar.classList.remove("open");
  el.backdrop.classList.remove("open");
}

function bindEvents() {
  el.menuToggle.addEventListener("click", () => {
    if (el.sidebar.classList.contains("open")) closeMobileDrawer();
    else openMobileDrawer();
  });
  el.backdrop.addEventListener("click", closeMobileDrawer);

  el.themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderSidebar();
  });

  el.doneCheckbox.addEventListener("change", (e) => {
    if (!state.activeId) return;
    if (e.target.checked) state.completedIds.add(state.activeId);
    else state.completedIds.delete(state.activeId);
    saveProgress();
    renderSidebar();
  });

  el.btnEditMode.addEventListener("click", () => enterEditMode(false));
  el.btnNewNote.addEventListener("click", () => {
    closeMobileDrawer();
    enterEditMode(true);
  });
  el.btnCancelEdit.addEventListener("click", exitEditMode);
  el.btnSaveEdit.addEventListener("click", saveCurrentEdit);
  el.btnDeleteNote.addEventListener("click", deleteCurrentNote);

  el.editMarkdown.addEventListener("input", () => {
    el.editPreview.innerHTML = renderMarkdown(el.editMarkdown.value);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setMobileEditorTab(btn.dataset.tab));
  });

  el.btnDownloadMd.addEventListener("click", () => {
    const slug = (el.editTitle.value.trim() || "note")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    downloadFile(`${slug || "note"}.md`, el.editMarkdown.value, "text/markdown;charset=utf-8");
  });

  el.btnExport.addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      notes: state.notes,
      completedIds: [...state.completedIds],
    };
    downloadFile("study-notes-backup.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("Đã xuất file backup JSON!");
  });

  el.btnImport.addEventListener("click", () => el.importFile.click());
  el.importFile.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.notes)) {
        state.notes = data.notes;
        saveNotes();
      }
      if (Array.isArray(data.completedIds)) {
        state.completedIds = new Set(data.completedIds);
        saveProgress();
      }
      state.activeId = state.notes[0]?.id || null;
      renderActiveNote();
      renderSidebar();
      showToast("Đã nhập ghi chú thành công!");
    } catch {
      showToast("File JSON không hợp lệ.");
    }
    e.target.value = "";
  });
}

// Init
configureMarked();
applyTheme(localStorage.getItem(THEME_KEY) || "dark");
loadState();
bindEvents();
renderActiveNote();
renderSidebar();
