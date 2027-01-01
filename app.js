(() => {
  const SYSTEMS = window.ED_SYSTEMS || [];
  const INSTRUCTIONS = window.ED_INSTRUCTIONS || [];

  const STORAGE_KEYS = {
    FAVORITES: "ed_discharge_favorites_v1",
    THEME: "ed_discharge_theme_v1"
  };

  const state = {
    query: "",
    activeSystem: "all",
    favoritesOnly: false,
    favorites: new Set(loadJson(STORAGE_KEYS.FAVORITES, [])),
    selectedId: INSTRUCTIONS[0]?.id || null,
    selectedOptionIndex: {},
    isEdited: false
  };

  // DOM references
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const systemTabsEl = document.getElementById("systemTabs");
  const instructionListEl = document.getElementById("instructionList");
  const resultsCountEl = document.getElementById("resultsCount");
  const favoritesFilterBtn = document.getElementById("favoritesFilterBtn");
  const favCountBadge = document.getElementById("favCountBadge");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const themeLabel = document.getElementById("themeLabel");

  const previewSystemBadge = document.getElementById("previewSystemBadge");
  const previewTitle = document.getElementById("previewTitle");
  const previewPinBtn = document.getElementById("previewPinBtn");
  const quickOptionWrap = document.getElementById("quickOptionWrap");
  const quickOptionLabel = document.getElementById("quickOptionLabel");
  const quickOptionSelect = document.getElementById("quickOptionSelect");
  const previewTextarea = document.getElementById("previewTextarea");
  const resetTextBtn = document.getElementById("resetTextBtn");
  const copyEpicBtn = document.getElementById("copyEpicBtn");
  const copyEpicBtnText = document.getElementById("copyEpicBtnText");
  const printBtn = document.getElementById("printBtn");
  const printContent = document.getElementById("printContent");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify([...state.favorites]));
    } catch {
      // Ignore storage quota / private mode issues
    }
  }

  function getSystemLabel(systemId) {
    return SYSTEMS.find((s) => s.id === systemId)?.label || systemId;
  }

  function resolveInstructionText(item, optionIndex = 0) {
    if (!item) return "";
    let text = item.content;
    if (item.quickOptions && item.quickOptions.choices?.length) {
      const idx = Math.min(Math.max(optionIndex, 0), item.quickOptions.choices.length - 1);
      const chosen = item.quickOptions.choices[idx];
      text = text.split(item.quickOptions.placeholder).join(chosen);
    }
    return text.trim();
  }

  function scoreMatch(item, query) {
    if (!query) return 1;
    const q = query.toLowerCase().trim();
    const tokens = q.split(/\s+/).filter(Boolean);

    const title = item.title.toLowerCase();
    const summary = item.summary.toLowerCase();
    const tags = (item.tags || []).join(" ").toLowerCase();
    const systemLabel = getSystemLabel(item.system).toLowerCase();
    const body = item.content.toLowerCase();

    const fullHaystack = `${title} ${tags} ${summary} ${systemLabel} ${body}`;
    for (const token of tokens) {
      if (!fullHaystack.includes(token)) return 0;
    }

    let score = 1;
    if (title.includes(q)) score += 100;
    if (tags.includes(q)) score += 60;
    for (const token of tokens) {
      if (title.includes(token)) score += 25;
      if (tags.includes(token)) score += 15;
      if (summary.includes(token)) score += 8;
      if (systemLabel.includes(token)) score += 6;
    }
    return score;
  }

  function getFilteredInstructions(ignoreSystemFilter = false) {
    return INSTRUCTIONS
      .map((item) => ({ item, score: scoreMatch(item, state.query) }))
      .filter(({ item, score }) => {
        if (score === 0) return false;
        if (state.favoritesOnly && !state.favorites.has(item.id)) return false;
        if (!ignoreSystemFilter && state.activeSystem !== "all" && item.system !== state.activeSystem) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (state.query) {
          if (b.score !== a.score) return b.score - a.score;
        }
        const aFav = state.favorites.has(a.item.id) ? 1 : 0;
        const bFav = state.favorites.has(b.item.id) ? 1 : 0;
        if (bFav !== aFav) return bFav - aFav;
        return 0;
      })
      .map(({ item }) => item);
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  async function copyText(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall back to execCommand below
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    helper.style.pointerEvents = "none";
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(helper);
    return ok;
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast("Removed from pinned favorites");
    } else {
      state.favorites.add(id);
      showToast("Pinned to favorites");
    }
    saveFavorites();
    renderAll();
  }

  function renderSystemTabs() {
    const queryMatches = getFilteredInstructions(true);
    const counts = { all: queryMatches.length };
    for (const item of queryMatches) {
      counts[item.system] = (counts[item.system] || 0) + 1;
    }

    systemTabsEl.innerHTML = "";
    for (const sys of SYSTEMS) {
      const count = counts[sys.id] || 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `system-tab${state.activeSystem === sys.id ? " active" : ""}`;
      btn.dataset.system = sys.id;
      btn.innerHTML = `<span>${escapeHtml(sys.label)}</span><span class="tab-count">${count}</span>`;
      btn.addEventListener("click", () => {
        state.activeSystem = sys.id;
        renderAll();
      });
      systemTabsEl.appendChild(btn);
    }
  }

  function renderInstructionList() {
    const items = getFilteredInstructions(false);
    resultsCountEl.textContent = `${items.length} ${items.length === 1 ? "instruction" : "instructions"}${state.query ? ` matching "${state.query}"` : ""}`;

    if (items.length === 0) {
      instructionListEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching discharge instructions</h3>
          <p>Try a broader search term, switch to "All Systems", or clear the Pinned filter.</p>
        </div>
      `;
      return;
    }

    // Ensure selectedId stays valid if current selection is hidden and user hasn't explicitly picked another
    if (!items.some((i) => i.id === state.selectedId)) {
      state.selectedId = items[0].id;
      state.isEdited = false;
    }

    instructionListEl.innerHTML = "";
    for (const item of items) {
      const isSelected = item.id === state.selectedId;
      const isPinned = state.favorites.has(item.id);
      const card = document.createElement("article");
      card.className = `card${isSelected ? " selected" : ""}`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", String(isSelected));

      card.innerHTML = `
        <div class="card-top">
          <div class="card-title-group">
            <span class="system-badge">${escapeHtml(getSystemLabel(item.system))}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p class="card-summary">${escapeHtml(item.summary)}</p>
          </div>
          <div class="card-actions">
            <button type="button" class="quick-copy-btn" title="Copy directly for Epic">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <span>Copy</span>
            </button>
            <button type="button" class="icon-btn${isPinned ? " pinned" : ""}" title="${isPinned ? "Unpin favorite" : "Pin favorite"}" aria-label="${isPinned ? "Unpin favorite" : "Pin favorite"}">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </button>
          </div>
        </div>
      `;

      const selectCard = () => {
        if (state.selectedId !== item.id) {
          state.selectedId = item.id;
          state.isEdited = false;
          renderInstructionList();
          renderPreview();
        }
      };

      card.addEventListener("click", selectCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCard();
        }
      });

      const quickCopyBtn = card.querySelector(".quick-copy-btn");
      quickCopyBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const optIdx = state.selectedOptionIndex[item.id] || 0;
        const textToCopy =
          item.id === state.selectedId && state.isEdited
            ? previewTextarea.value
            : resolveInstructionText(item, optIdx);
        const ok = await copyText(textToCopy);
        if (ok) {
          quickCopyBtn.classList.add("copied");
          quickCopyBtn.querySelector("span").textContent = "Copied!";
          showToast(`Copied "${item.title}" for Epic`);
          setTimeout(() => {
            quickCopyBtn.classList.remove("copied");
            quickCopyBtn.querySelector("span").textContent = "Copy";
          }, 1400);
        }
      });

      const pinBtn = card.querySelector(".icon-btn");
      pinBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(item.id);
      });

      instructionListEl.appendChild(card);
    }
  }

  function renderPreview() {
    const item = INSTRUCTIONS.find((i) => i.id === state.selectedId);
    if (!item) return;

    previewSystemBadge.textContent = getSystemLabel(item.system);
    previewTitle.textContent = item.title;

    const isPinned = state.favorites.has(item.id);
    previewPinBtn.classList.toggle("pinned", isPinned);
    previewPinBtn.title = isPinned ? "Unpin favorite" : "Pin favorite";

    if (item.quickOptions && item.quickOptions.choices?.length) {
      quickOptionWrap.classList.remove("hidden");
      quickOptionLabel.textContent = item.quickOptions.label;
      quickOptionSelect.innerHTML = "";
      const savedIdx = state.selectedOptionIndex[item.id] || 0;
      item.quickOptions.choices.forEach((choice, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = choice;
        if (idx === savedIdx) opt.selected = true;
        quickOptionSelect.appendChild(opt);
      });
    } else {
      quickOptionWrap.classList.add("hidden");
    }

    if (!state.isEdited) {
      const optIdx = state.selectedOptionIndex[item.id] || 0;
      previewTextarea.value = resolveInstructionText(item, optIdx);
      resetTextBtn.classList.add("hidden");
    }

    printContent.textContent = previewTextarea.value;
  }

  function renderHeaderState() {
    favCountBadge.textContent = String(state.favorites.size);
    favoritesFilterBtn.classList.toggle("active", state.favoritesOnly);
    clearSearchBtn.classList.toggle("hidden", state.query.length === 0);
  }

  function renderAll() {
    renderHeaderState();
    renderSystemTabs();
    renderInstructionList();
    renderPreview();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    themeIconSun.classList.toggle("hidden", isDark);
    themeIconMoon.classList.toggle("hidden", !isDark);
    themeLabel.textContent = isDark ? "Day Mode" : "Night Shift";
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore storage error
    }
  }

  // Event listeners
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderAll();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    searchInput.focus();
    renderAll();
  });

  favoritesFilterBtn.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    renderAll();
  });

  previewPinBtn.addEventListener("click", () => {
    if (state.selectedId) toggleFavorite(state.selectedId);
  });

  quickOptionSelect.addEventListener("change", () => {
    if (!state.selectedId) return;
    state.selectedOptionIndex[state.selectedId] = Number(quickOptionSelect.value);
    state.isEdited = false;
    renderPreview();
  });

  previewTextarea.addEventListener("input", () => {
    state.isEdited = true;
    resetTextBtn.classList.remove("hidden");
    printContent.textContent = previewTextarea.value;
  });

  resetTextBtn.addEventListener("click", () => {
    state.isEdited = false;
    renderPreview();
    showToast("Reset instruction text to default");
  });

  copyEpicBtn.addEventListener("click", async () => {
    const text = previewTextarea.value.trim();
    const ok = await copyText(text);
    if (ok) {
      copyEpicBtn.classList.add("copied");
      copyEpicBtnText.textContent = "Copied to Clipboard!";
      showToast("Copied plain text — paste directly into Epic");
      setTimeout(() => {
        copyEpicBtn.classList.remove("copied");
        copyEpicBtnText.textContent = "Copy for Epic";
      }, 1800);
    } else {
      showToast("Copy failed — select text manually and press Cmd/Ctrl+C");
    }
  });

  printBtn.addEventListener("click", () => {
    printContent.textContent = previewTextarea.value;
    window.print();
  });

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Keyboard shortcuts: '/' focuses search, Escape clears search when focused
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === "Escape" && document.activeElement === searchInput && state.query) {
      state.query = "";
      searchInput.value = "";
      renderAll();
    }
  });

  // Init theme
  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME);
    } catch {
      return null;
    }
  })();
  applyTheme(savedTheme || "light");

  // Initial render
  renderAll();
})();
