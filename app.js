(() => {
  const SYSTEMS = (window.ED_SYSTEMS || []).filter((s) => s.id !== "all");
  const INSTRUCTIONS = window.ED_INSTRUCTIONS || [];
  const GUIDELINES = window.ED_GUIDELINES || {};
  const INSTRUCTION_REFS = window.ED_INSTRUCTION_REFS || {};

  const STORAGE_KEYS = {
    FAVORITES: "ed_discharge_favorites_v2",
    THEME: "ed_discharge_theme_v1",
    INCLUDE_TITLE: "ed_discharge_include_title_v1"
  };

  const state = {
    view: "welcome", // "welcome" | "detail"
    query: "",
    favoritesOnly: false,
    hoveredSystem: SYSTEMS[0]?.id || "breathing-ent",
    favorites: new Set(loadJson(STORAGE_KEYS.FAVORITES, [])),
    selectedId: null,
    language: "en", // "en" | "es"
    includeTitle: loadJson(STORAGE_KEYS.INCLUDE_TITLE, false),
    isEdited: false
  };

  // DOM references
  const homeLogoBtn = document.getElementById("homeLogoBtn");
  const headerSearchWrap = document.getElementById("headerSearchWrap");
  const headerSearchInput = document.getElementById("headerSearchInput");
  const headerSearchDropdown = document.getElementById("headerSearchDropdown");
  const referencesBtn = document.getElementById("referencesBtn");
  const favoritesFilterBtn = document.getElementById("favoritesFilterBtn");
  const favCountBadge = document.getElementById("favCountBadge");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const themeLabel = document.getElementById("themeLabel");

  // Welcome view DOM
  const welcomeView = document.getElementById("welcomeView");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchResultsSection = document.getElementById("searchResultsSection");
  const searchResultsTitle = document.getElementById("searchResultsTitle");
  const searchResultsList = document.getElementById("searchResultsList");
  const resetBrowseBtn = document.getElementById("resetBrowseBtn");
  const systemsExplorer = document.getElementById("systemsExplorer");
  const systemNavList = document.getElementById("systemNavList");
  const hoveredSystemPill = document.getElementById("hoveredSystemPill");
  const hoveredSystemTitle = document.getElementById("hoveredSystemTitle");
  const hoveredSystemCount = document.getElementById("hoveredSystemCount");
  const hoveredComplaintsList = document.getElementById("hoveredComplaintsList");

  // Detail view DOM
  const detailView = document.getElementById("detailView");
  const backToHomeBtn = document.getElementById("backToHomeBtn");
  const previewPinBtn = document.getElementById("previewPinBtn");
  const previewPinLabel = document.getElementById("previewPinLabel");
  const detailRailTitle = document.getElementById("detailRailTitle");
  const detailSiblingList = document.getElementById("detailSiblingList");
  const previewSystemBadge = document.getElementById("previewSystemBadge");
  const previewTitle = document.getElementById("previewTitle");
  const previewSubtitleEs = document.getElementById("previewSubtitleEs");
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

  // Modal & utility DOM
  const referencesModal = document.getElementById("referencesModal");
  const closeReferencesBtn = document.getElementById("closeReferencesBtn");
  const referencesList = document.getElementById("referencesList");
  const toastEl = document.getElementById("toast");
  const printContent = document.getElementById("printContent");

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
      // Ignore private mode / storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSystemLabel(systemId) {
    return SYSTEMS.find((s) => s.id === systemId)?.label || systemId;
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
    if (!q) return 1;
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

  function searchInstructions(query, favoritesOnly = false) {
    return INSTRUCTIONS
      .map((item) => ({ item, score: scoreMatch(item, query) }))
      .filter(({ item, score }) => {
        if (score === 0) return false;
        if (favoritesOnly && !state.favorites.has(item.id)) return false;
        return true;
      })
      .sort((a, b) => {
        if (query && b.score !== a.score) return b.score - a.score;
        const aFav = state.favorites.has(a.item.id) ? 1 : 0;
        const bFav = state.favorites.has(b.item.id) ? 1 : 0;
        if (bFav !== aFav) return bFav - aFav;
        return 0;
      })
      .map(({ item }) => item);
  }

  function getInstructionText(item, lang = state.language) {
    if (!item) return "";
    const isEs = lang === "es";
    const body = (isEs && item.contentEs ? item.contentEs : item.content).trim();
    if (!state.includeTitle) return body;
    const heading = isEs && item.titleEs ? item.titleEs : item.title;
    return `${heading}\n\n${body}`;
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
      showToast("Removed from pinned");
    } else {
      state.favorites.add(id);
      showToast("Pinned to favorites");
    }
    saveJson(STORAGE_KEYS.FAVORITES, [...state.favorites]);
    renderAll();
  }

  function openInstruction(id, pushHash = true) {
    const item = INSTRUCTIONS.find((i) => i.id === id);
    if (!item) return;
    state.view = "detail";
    state.selectedId = item.id;
    state.hoveredSystem = item.system;
    state.isEdited = false;
    headerSearchInput.value = "";
    headerSearchDropdown.classList.add("hidden");
    if (pushHash && typeof window.history?.pushState === "function") {
      try {
        window.history.pushState({ id: item.id }, "", `#${item.id}`);
      } catch {
        // Ignore file:// history restrictions
      }
    }
    renderAll();
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function goHome(clearFilters = false) {
    state.view = "welcome";
    if (clearFilters) {
      state.query = "";
      state.favoritesOnly = false;
      searchInput.value = "";
    }
    headerSearchDropdown.classList.add("hidden");
    if (typeof window.history?.pushState === "function" && window.location?.hash) {
      try {
        window.history.pushState({}, "", window.location.pathname + window.location.search);
      } catch {
        // Ignore
      }
    }
    renderAll();
  }

  function createComplaintRow(item, showSystemBadge = false) {
    const isPinned = state.favorites.has(item.id);
    const isPeds = item.system === "pediatrics";
    const row = document.createElement("div");
    row.className = "complaint-row";
    row.tabIndex = 0;
    row.setAttribute("role", "button");

    row.innerHTML = `
      <div class="complaint-main">
        <div class="complaint-title-line">
          <h3 class="complaint-title">${escapeHtml(item.title)}</h3>
          ${showSystemBadge ? `<span class="mini-pill${isPeds ? " peds" : ""}">${escapeHtml(getSystemLabel(item.system))}</span>` : ""}
        </div>
        <p class="complaint-summary">${escapeHtml(item.summary)}</p>
      </div>
      <div class="complaint-actions">
        <button type="button" class="row-copy-btn" title="Quick copy plain text for Epic">Copy</button>
        <button type="button" class="row-pin-btn${isPinned ? " pinned" : ""}" title="${isPinned ? "Unpin" : "Pin favorite"}" aria-label="${isPinned ? "Unpin" : "Pin favorite"}">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </button>
        <svg class="row-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </div>
    `;

    row.addEventListener("click", () => openInstruction(item.id));
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openInstruction(item.id);
      }
    });

    const copyBtn = row.querySelector(".row-copy-btn");
    copyBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const ok = await copyText(getInstructionText(item, "en"));
      if (ok) {
        copyBtn.classList.add("copied");
        copyBtn.textContent = "Copied";
        showToast(`Copied "${item.title}" for Epic`);
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          copyBtn.textContent = "Copy";
        }, 1400);
      }
    });

    const pinBtn = row.querySelector(".row-pin-btn");
    pinBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(item.id);
    });

    return row;
  }

  function renderHeader() {
    favCountBadge.textContent = String(state.favorites.size);
    favoritesFilterBtn.classList.toggle("active", state.favoritesOnly && state.view === "welcome");
    headerSearchWrap.classList.toggle("hidden", state.view !== "detail");
    clearSearchBtn.classList.toggle("hidden", state.query.length === 0);
  }

  function renderSystemNav() {
    const counts = {};
    for (const item of INSTRUCTIONS) {
      counts[item.system] = (counts[item.system] || 0) + 1;
    }

    systemNavList.innerHTML = "";
    for (const sys of SYSTEMS) {
      const isActive = sys.id === state.hoveredSystem;
      const isPeds = sys.id === "pediatrics";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `system-row${isPeds ? " peds-row" : ""}${isActive ? " active" : ""}`;
      btn.dataset.system = sys.id;
      btn.innerHTML = `
        <span class="system-row-left">
          <span class="system-dot" aria-hidden="true"></span>
          <span>${escapeHtml(sys.label)}</span>
        </span>
        <span class="system-row-right">
          <span>${counts[sys.id] || 0}</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </span>
      `;

      const activateSystem = () => {
        if (state.hoveredSystem !== sys.id) {
          state.hoveredSystem = sys.id;
          renderSystemNav();
          renderHoveredSystemComplaints();
        }
      };

      btn.addEventListener("mouseenter", activateSystem);
      btn.addEventListener("focus", activateSystem);
      btn.addEventListener("click", activateSystem);

      systemNavList.appendChild(btn);
    }
  }

  function renderHoveredSystemComplaints() {
    const sysId = state.hoveredSystem;
    const items = INSTRUCTIONS.filter((i) => i.system === sysId);
    const isPeds = sysId === "pediatrics";

    hoveredSystemPill.textContent = isPeds ? "Pediatrics" : "Organ System";
    hoveredSystemPill.classList.toggle("peds", isPeds);
    hoveredSystemTitle.textContent = getSystemLabel(sysId);
    hoveredSystemCount.textContent = `${items.length} ${items.length === 1 ? "condition" : "conditions"}`;

    hoveredComplaintsList.innerHTML = "";
    for (const item of items) {
      hoveredComplaintsList.appendChild(createComplaintRow(item, false));
    }
  }

  function renderWelcomeView() {
    const isFiltering = Boolean(state.query.trim()) || state.favoritesOnly;

    if (isFiltering) {
      systemsExplorer.classList.add("hidden");
      searchResultsSection.classList.remove("hidden");

      const items = searchInstructions(state.query, state.favoritesOnly);
      if (state.favoritesOnly && !state.query.trim()) {
        searchResultsTitle.textContent = `Pinned Favorites (${items.length})`;
      } else {
        searchResultsTitle.textContent = `${items.length} ${items.length === 1 ? "match" : "matches"} for "${state.query.trim()}"`;
      }

      searchResultsList.innerHTML = "";
      if (items.length === 0) {
        searchResultsList.innerHTML = `
          <div class="empty-state">
            <h3>No matching discharge instructions</h3>
            <p>${state.favoritesOnly ? "Star any condition to pin it here for quick shift access." : "Try a broader term like chest pain, stitches, fever, or RSV."}</p>
          </div>
        `;
      } else {
        for (const item of items) {
          searchResultsList.appendChild(createComplaintRow(item, true));
        }
      }
    } else {
      searchResultsSection.classList.add("hidden");
      systemsExplorer.classList.remove("hidden");
      renderSystemNav();
      renderHoveredSystemComplaints();
    }
  }

  function renderDetailView() {
    const item = INSTRUCTIONS.find((i) => i.id === state.selectedId);
    if (!item) {
      goHome(false);
      return;
    }

    const isEs = state.language === "es";
    const isPeds = item.system === "pediatrics";
    const isPinned = state.favorites.has(item.id);

    // Sibling rail
    detailRailTitle.textContent = getSystemLabel(item.system);
    const siblings = INSTRUCTIONS.filter((i) => i.system === item.system);
    detailSiblingList.innerHTML = "";
    for (const sib of siblings) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sibling-btn${sib.id === item.id ? " active" : ""}`;
      btn.textContent = sib.title;
      btn.addEventListener("click", () => {
        if (sib.id !== state.selectedId) openInstruction(sib.id);
      });
      detailSiblingList.appendChild(btn);
    }

    // Main editor header
    previewSystemBadge.textContent = getSystemLabel(item.system);
    previewSystemBadge.classList.toggle("peds", isPeds);
    previewTitle.textContent = item.title;

    if (isEs && item.titleEs) {
      previewSubtitleEs.textContent = item.titleEs;
      previewSubtitleEs.classList.remove("hidden");
    } else {
      previewSubtitleEs.classList.add("hidden");
    }

    previewPinBtn.classList.toggle("pinned", isPinned);
    previewPinLabel.textContent = isPinned ? "Pinned" : "Pin";

    // Language toggle
    langEnBtn.classList.toggle("active", !isEs);
    langEnBtn.setAttribute("aria-pressed", String(!isEs));
    langEsBtn.classList.toggle("active", isEs);
    langEsBtn.classList.toggle("es", isEs);
    langEsBtn.setAttribute("aria-pressed", String(isEs));

    previewTextarea.classList.toggle("lang-es", isEs);
    copyEpicBtnText.textContent = isEs ? "Copy for Epic (Español)" : "Copy for Epic (English)";
    editorLabel.textContent = isEs
      ? "Texto en español editable — ajuste según las necesidades de su paciente antes de copiar a Epic"
      : "Editable plain-language text — tailor to your patient before pasting into Epic";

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

  function renderReferencesModal() {
    referencesList.innerHTML = "";
    for (const ref of Object.values(GUIDELINES)) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>[${escapeHtml(ref.society)}]</strong> ${escapeHtml(ref.citation)} <a class="modal-ref-link" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">View guideline ↗</a>`;
      referencesList.appendChild(li);
    }
  }

  function renderHeaderDropdown() {
    const q = headerSearchInput.value.trim();
    if (!q) {
      headerSearchDropdown.classList.add("hidden");
      return;
    }
    const matches = searchInstructions(q, false).slice(0, 8);
    headerSearchDropdown.innerHTML = "";
    if (matches.length === 0) {
      headerSearchDropdown.innerHTML = `<div class="dropdown-item"><span class="dropdown-item-sys">No matching conditions</span></div>`;
    } else {
      for (const item of matches) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dropdown-item";
        btn.innerHTML = `
          <span class="dropdown-item-title">${escapeHtml(item.title)}</span>
          <span class="dropdown-item-sys">${escapeHtml(getSystemLabel(item.system))}</span>
        `;
        btn.addEventListener("click", () => openInstruction(item.id));
        headerSearchDropdown.appendChild(btn);
      }
    }
    headerSearchDropdown.classList.remove("hidden");
  }

  function renderAll() {
    renderHeader();
    welcomeView.classList.toggle("hidden", state.view !== "welcome");
    detailView.classList.toggle("hidden", state.view !== "detail");
    if (state.view === "welcome") {
      renderWelcomeView();
    } else {
      renderDetailView();
    }
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    themeIconSun.classList.toggle("hidden", isDark);
    themeIconMoon.classList.toggle("hidden", !isDark);
    themeLabel.textContent = isDark ? "Light" : "Dark";
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore
    }
  }

  // Event listeners
  homeLogoBtn.addEventListener("click", () => goHome(true));
  backToHomeBtn.addEventListener("click", () => goHome(false));
  resetBrowseBtn.addEventListener("click", () => goHome(true));

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    if (state.query.trim()) state.favoritesOnly = false;
    renderAll();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    searchInput.focus();
    renderAll();
  });

  headerSearchInput.addEventListener("input", renderHeaderDropdown);
  headerSearchInput.addEventListener("focus", renderHeaderDropdown);

  document.addEventListener("click", (e) => {
    if (!headerSearchWrap.contains(e.target)) {
      headerSearchDropdown.classList.add("hidden");
    }
  });

  favoritesFilterBtn.addEventListener("click", () => {
    if (state.view === "detail") {
      state.favoritesOnly = true;
      state.query = "";
      searchInput.value = "";
      goHome(false);
    } else {
      state.favoritesOnly = !state.favoritesOnly;
      if (state.favoritesOnly) {
        state.query = "";
        searchInput.value = "";
      }
      renderAll();
    }
  });

  previewPinBtn.addEventListener("click", () => {
    if (state.selectedId) toggleFavorite(state.selectedId);
  });

  langEnBtn.addEventListener("click", () => {
    if (state.language === "en") return;
    state.language = "en";
    state.isEdited = false;
    renderDetailView();
  });

  langEsBtn.addEventListener("click", () => {
    if (state.language === "es") return;
    state.language = "es";
    state.isEdited = false;
    renderDetailView();
  });

  includeTitleCheckbox.addEventListener("change", () => {
    state.includeTitle = includeTitleCheckbox.checked;
    saveJson(STORAGE_KEYS.INCLUDE_TITLE, state.includeTitle);
    state.isEdited = false;
    renderDetailView();
  });

  previewTextarea.addEventListener("input", () => {
    state.isEdited = true;
    resetTextBtn.classList.remove("hidden");
    printContent.textContent = previewTextarea.value;
  });

  resetTextBtn.addEventListener("click", () => {
    state.isEdited = false;
    renderDetailView();
    showToast("Reset edits to default");
  });

  copyEpicBtn.addEventListener("click", async () => {
    const text = previewTextarea.value.trim();
    const ok = await copyText(text);
    const isEs = state.language === "es";
    if (ok) {
      copyEpicBtnText.textContent = isEs ? "¡Copiado (Español)!" : "Copied to Clipboard!";
      showToast(isEs ? "Texto en español copiado — pegar en Epic" : "Copied plain text — paste into Epic");
      setTimeout(() => {
        copyEpicBtnText.textContent = state.language === "es" ? "Copy for Epic (Español)" : "Copy for Epic (English)";
      }, 1700);
    } else {
      showToast("Copy failed — select text and press Cmd/Ctrl+C");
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

  window.addEventListener("popstate", () => {
    const hashId = (window.location?.hash || "").replace(/^#/, "");
    if (hashId && INSTRUCTIONS.some((i) => i.id === hashId)) {
      openInstruction(hashId, false);
    } else {
      state.view = "welcome";
      renderAll();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!referencesModal.classList.contains("hidden")) {
        referencesModal.classList.add("hidden");
        return;
      }
      if (!headerSearchDropdown.classList.contains("hidden")) {
        headerSearchDropdown.classList.add("hidden");
        return;
      }
      if (document.activeElement === searchInput && state.query) {
        state.query = "";
        searchInput.value = "";
        renderAll();
      }
      return;
    }

    const tag = document.activeElement?.tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      e.preventDefault();
      if (state.view === "welcome") {
        searchInput.focus();
        searchInput.select();
      } else {
        headerSearchInput.focus();
        headerSearchInput.select();
      }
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
  renderReferencesModal();

  const initialHash = (window.location?.hash || "").replace(/^#/, "");
  if (initialHash && INSTRUCTIONS.some((i) => i.id === initialHash)) {
    openInstruction(initialHash, false);
  } else {
    renderAll();
  }
})();
