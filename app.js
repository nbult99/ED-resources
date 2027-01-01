(() => {
  const SYSTEMS = window.ED_SYSTEMS || [];
  const INSTRUCTIONS = window.ED_INSTRUCTIONS || [];
  const GUIDELINES = window.ED_GUIDELINES || {};
  const INSTRUCTION_REFS = window.ED_INSTRUCTION_REFS || {};

  const STORAGE_KEYS = {
    FAVORITES: "ed_discharge_favorites_v2",
    THEME: "ed_discharge_theme_v1",
    INCLUDE_TITLE: "ed_discharge_include_title_v1"
  };

  const state = {
    query: "",
    activeSystem: "all",
    favoritesOnly: false,
    favorites: new Set(loadJson(STORAGE_KEYS.FAVORITES, [])),
    selectedId: INSTRUCTIONS[0]?.id || null,
    language: "en", // "en" | "es"
    includeTitle: loadJson(STORAGE_KEYS.INCLUDE_TITLE, false),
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
  const previewSubtitleEs = document.getElementById("previewSubtitleEs");
  const previewPinBtn = document.getElementById("previewPinBtn");
  const langEnBtn = document.getElementById("langEnBtn");
  const langEsBtn = document.getElementById("langEsBtn");
  const includeTitleCheckbox = document.getElementById("includeTitleCheckbox");
  const editorLabel = document.getElementById("editorLabel");
  const previewTextarea = document.getElementById("previewTextarea");
  const resetTextBtn = document.getElementById("resetTextBtn");
  const copyEpicBtn = document.getElementById("copyEpicBtn");
  const copyEpicBtnText = document.getElementById("copyEpicBtnText");
  const printBtn = document.getElementById("printBtn");
  const previewRefsBox = document.getElementById("previewRefsBox");
  const previewRefsList = document.getElementById("previewRefsList");
  const printContent = document.getElementById("printContent");
  const toastEl = document.getElementById("toast");

  const referencesBtn = document.getElementById("referencesBtn");
  const referencesModal = document.getElementById("referencesModal");
  const closeReferencesBtn = document.getElementById("closeReferencesBtn");
  const referencesList = document.getElementById("referencesList");

  let toastTimer = null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function getSystemLabel(systemId) {
    return SYSTEMS.find((s) => s.id === systemId)?.label || systemId;
  }

  function getInstructionText(item, lang = state.language) {
    if (!item) return "";
    const isEs = lang === "es";
    const body = (isEs && item.contentEs ? item.contentEs : item.content).trim();
    if (!state.includeTitle) return body;
    const heading = isEs && item.titleEs ? item.titleEs : item.title;
    return `${heading}\n\n${body}`;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function scoreMatch(item, query) {
    if (!query) return 1;
    const q = normalizeText(query).trim();
    const tokens = q.split(/\s+/).filter(Boolean);

    const title = normalizeText(item.title);
    const titleEs = normalizeText(item.titleEs);
    const summary = normalizeText(item.summary);
    const tags = normalizeText((item.tags || []).join(" "));
    const systemLabel = normalizeText(getSystemLabel(item.system));
    const body = normalizeText(item.content);
    const bodyEs = normalizeText(item.contentEs);

    const fullHaystack = `${title} ${titleEs} ${tags} ${summary} ${systemLabel} ${body} ${bodyEs}`;
    for (const token of tokens) {
      if (!fullHaystack.includes(token)) return 0;
    }

    let score = 1;
    if (title.includes(q) || titleEs.includes(q)) score += 100;
    if (tags.includes(q)) score += 60;
    for (const token of tokens) {
      if (title.includes(token) || titleEs.includes(token)) score += 25;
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
        if (state.query && b.score !== a.score) return b.score - a.score;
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
      // Fallback below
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
    saveJson(STORAGE_KEYS.FAVORITES, [...state.favorites]);
    renderAll();
  }

  function setLanguage(lang) {
    if (state.language === lang) return;
    state.language = lang;
    state.isEdited = false;
    renderInstructionList();
    renderPreview();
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
      const isPeds = sys.id === "pediatrics";
      btn.className = `system-tab${isPeds ? " peds-tab" : ""}${state.activeSystem === sys.id ? " active" : ""}`;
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

    if (!items.some((i) => i.id === state.selectedId)) {
      state.selectedId = items[0].id;
      state.isEdited = false;
    }

    const copyBtnLabel = state.language === "es" ? "Copy ES" : "Copy";

    instructionListEl.innerHTML = "";
    for (const item of items) {
      const isSelected = item.id === state.selectedId;
      const isPinned = state.favorites.has(item.id);
      const isPeds = item.system === "pediatrics";
      const card = document.createElement("article");
      card.className = `card${isSelected ? " selected" : ""}`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", String(isSelected));

      card.innerHTML = `
        <div class="card-top">
          <div class="card-title-group">
            <span class="system-badge${isPeds ? " peds" : ""}">${escapeHtml(getSystemLabel(item.system))}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p class="card-summary">${escapeHtml(item.summary)}</p>
          </div>
          <div class="card-actions">
            <button type="button" class="quick-copy-btn" title="Copy directly for Epic (${state.language.toUpperCase()})">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <span>${copyBtnLabel}</span>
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
        const textToCopy =
          item.id === state.selectedId && state.isEdited
            ? previewTextarea.value
            : getInstructionText(item, state.language);
        const ok = await copyText(textToCopy);
        if (ok) {
          quickCopyBtn.classList.add("copied");
          quickCopyBtn.querySelector("span").textContent = "Copied!";
          showToast(`Copied "${item.title}" (${state.language === "es" ? "Español" : "English"})`);
          setTimeout(() => {
            quickCopyBtn.classList.remove("copied");
            quickCopyBtn.querySelector("span").textContent = state.language === "es" ? "Copy ES" : "Copy";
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

    const isEs = state.language === "es";
    const isPeds = item.system === "pediatrics";

    previewSystemBadge.textContent = getSystemLabel(item.system);
    previewSystemBadge.classList.toggle("peds", isPeds);
    previewTitle.textContent = item.title;

    if (isEs && item.titleEs) {
      previewSubtitleEs.textContent = item.titleEs;
      previewSubtitleEs.classList.remove("hidden");
    } else {
      previewSubtitleEs.classList.add("hidden");
    }

    const isPinned = state.favorites.has(item.id);
    previewPinBtn.classList.toggle("pinned", isPinned);
    previewPinBtn.title = isPinned ? "Unpin favorite" : "Pin favorite";

    // Language toggle visual state
    langEnBtn.classList.toggle("active", !isEs);
    langEnBtn.setAttribute("aria-pressed", String(!isEs));
    langEsBtn.classList.toggle("active", isEs);
    langEsBtn.classList.toggle("es", isEs);
    langEsBtn.setAttribute("aria-pressed", String(isEs));

    previewTextarea.classList.toggle("lang-es", isEs);
    copyEpicBtn.classList.toggle("lang-es", isEs);
    copyEpicBtnText.textContent = isEs ? "Copy for Epic (Español)" : "Copy for Epic (English)";
    editorLabel.textContent = isEs
      ? "Texto en español listo para Epic AVS (editable antes de copiar)"
      : "Plain-language paragraph ready for Epic AVS (editable before copy)";

    includeTitleCheckbox.checked = Boolean(state.includeTitle);

    if (!state.isEdited) {
      previewTextarea.value = getInstructionText(item, state.language);
      resetTextBtn.classList.add("hidden");
    }

    renderPreviewReferences(item.id);
    printContent.textContent = previewTextarea.value;
  }

  function renderPreviewReferences(instructionId) {
    const refIds = INSTRUCTION_REFS[instructionId] || [];
    const resolved = refIds.map((id) => GUIDELINES[id]).filter(Boolean);

    if (resolved.length === 0) {
      previewRefsBox.classList.add("hidden");
      return;
    }

    previewRefsBox.classList.remove("hidden");
    previewRefsList.innerHTML = "";
    for (const ref of resolved) {
      const a = document.createElement("a");
      a.className = "ref-link-item";
      a.href = ref.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = ref.citation;
      a.innerHTML = `
        <div class="ref-link-top">
          <span class="ref-society-badge">${escapeHtml(ref.society)}</span>
          <span class="ref-link-text">${escapeHtml(ref.title)}</span>
          <svg class="ref-ext-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </div>
        ${ref.keyRec ? `<p class="ref-key-rec">${escapeHtml(ref.keyRec)}</p>` : ""}
      `;
      previewRefsList.appendChild(a);
    }
  }

  function renderHeaderState() {
    favCountBadge.textContent = String(state.favorites.size);
    favoritesFilterBtn.classList.toggle("active", state.favoritesOnly);
    clearSearchBtn.classList.toggle("hidden", state.query.length === 0);
  }

  function renderReferences() {
    referencesList.innerHTML = "";
    for (const ref of Object.values(GUIDELINES)) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>[${escapeHtml(ref.society)}]</strong> ${escapeHtml(ref.citation)} <a class="modal-ref-link" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">View guideline ↗</a>`;
      referencesList.appendChild(li);
    }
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

  langEnBtn.addEventListener("click", () => setLanguage("en"));
  langEsBtn.addEventListener("click", () => setLanguage("es"));

  includeTitleCheckbox.addEventListener("change", () => {
    state.includeTitle = includeTitleCheckbox.checked;
    saveJson(STORAGE_KEYS.INCLUDE_TITLE, state.includeTitle);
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
    const isEs = state.language === "es";
    if (ok) {
      copyEpicBtn.classList.add("copied");
      copyEpicBtnText.textContent = isEs ? "¡Copiado (Español)!" : "Copied to Clipboard!";
      showToast(isEs ? "Texto en español copiado — pegar en Epic" : "Copied plain text — paste directly into Epic");
      setTimeout(() => {
        copyEpicBtn.classList.remove("copied");
        copyEpicBtnText.textContent = state.language === "es" ? "Copy for Epic (Español)" : "Copy for Epic (English)";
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

  // References modal
  referencesBtn.addEventListener("click", () => {
    referencesModal.classList.remove("hidden");
  });

  closeReferencesBtn.addEventListener("click", () => {
    referencesModal.classList.add("hidden");
  });

  referencesModal.addEventListener("click", (e) => {
    if (e.target === referencesModal) {
      referencesModal.classList.add("hidden");
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !referencesModal.classList.contains("hidden")) {
      referencesModal.classList.add("hidden");
      return;
    }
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

  // Init
  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME);
    } catch {
      return null;
    }
  })();
  applyTheme(savedTheme || "light");
  renderReferences();
  renderAll();
})();
