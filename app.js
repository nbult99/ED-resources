(() => {
  const SYSTEMS = (window.ED_SYSTEMS || []).filter((s) => s.id !== "all");
  const INSTRUCTIONS = window.ED_INSTRUCTIONS || [];
  const GUIDELINES = window.ED_GUIDELINES || {};
  const INSTRUCTION_REFS = window.ED_INSTRUCTION_REFS || {};
  const NOTE_CATEGORIES = window.ED_NOTE_CATEGORIES || [];
  const NOTE_TEMPLATES = window.ED_NOTE_TEMPLATES || [];
  const MDMS = window.ED_MDMS || [];

  const GITHUB_REPO = "nbult99/ED-resources";

  const STORAGE_KEYS = {
    FAVORITES: "ed_discharge_favorites_v2",
    THEME: "ed_discharge_theme_v1",
    INCLUDE_TITLE: "ed_discharge_include_title_v1"
  };

  const state = {
    page: "dc", // "dc" | "notes" | "mdms"
    // Discharge state
    dcView: "welcome", // "welcome" | "detail"
    dcQuery: "",
    favoritesOnly: false,
    hoveredSystem: SYSTEMS[0]?.id || "breathing-ent",
    favorites: new Set(loadJson(STORAGE_KEYS.FAVORITES, [])),
    selectedDcId: null,
    language: "en",
    includeTitle: loadJson(STORAGE_KEYS.INCLUDE_TITLE, false),
    dcEdited: false,

    // Note Templates state
    notesQuery: "",
    notesCategory: "all",
    selectedNoteId: NOTE_TEMPLATES[0]?.id || null,
    noteEdited: false,

    // MDMs state
    mdmView: "welcome", // "welcome" | "detail"
    mdmQuery: "",
    mdmHoveredSystem: SYSTEMS[0]?.id || "breathing-ent",
    selectedMdmId: null,
    mdmEdited: false
  };

  // Top bar DOM
  const homeLogoBtn = document.getElementById("homeLogoBtn");
  const navDcBtn = document.getElementById("navDcBtn");
  const navNotesBtn = document.getElementById("navNotesBtn");
  const navMdmsBtn = document.getElementById("navMdmsBtn");
  const referencesBtn = document.getElementById("referencesBtn");
  const favoritesFilterBtn = document.getElementById("favoritesFilterBtn");
  const favCountBadge = document.getElementById("favCountBadge");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const themeLabel = document.getElementById("themeLabel");

  // Discharge Welcome DOM
  const dcWelcomeView = document.getElementById("dcWelcomeView");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const inlineRequestBar = document.getElementById("inlineRequestBar");
  const inlineRequestPrompt = document.getElementById("inlineRequestPrompt");
  const inlineRequestBtn = document.getElementById("inlineRequestBtn");
  const inlineRequestBtnText = document.getElementById("inlineRequestBtnText");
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

  // Discharge Detail DOM
  const dcDetailView = document.getElementById("dcDetailView");
  const backToHomeBtn = document.getElementById("backToHomeBtn");
  const jumpToMdmBtn = document.getElementById("jumpToMdmBtn");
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

  // Note Templates DOM
  const notesPageView = document.getElementById("notesPageView");
  const notesSearchInput = document.getElementById("notesSearchInput");
  const notesCategoryPills = document.getElementById("notesCategoryPills");
  const notesListCount = document.getElementById("notesListCount");
  const notesTemplateList = document.getElementById("notesTemplateList");
  const noteCategoryBadge = document.getElementById("noteCategoryBadge");
  const noteWildcardBadge = document.getElementById("noteWildcardBadge");
  const notePreviewTitle = document.getElementById("notePreviewTitle");
  const noteSourceLink = document.getElementById("noteSourceLink");
  const noteSourceName = document.getElementById("noteSourceName");
  const noteSourceNotes = document.getElementById("noteSourceNotes");
  const noteResetBtn = document.getElementById("noteResetBtn");
  const notePreviewTextarea = document.getElementById("notePreviewTextarea");
  const copyNoteBtn = document.getElementById("copyNoteBtn");
  const copyNoteBtnText = document.getElementById("copyNoteBtnText");

  // MDMs Welcome DOM
  const mdmsWelcomeView = document.getElementById("mdmsWelcomeView");
  const mdmSearchInput = document.getElementById("mdmSearchInput");
  const clearMdmSearchBtn = document.getElementById("clearMdmSearchBtn");
  const mdmSearchResultsSection = document.getElementById("mdmSearchResultsSection");
  const mdmSearchResultsTitle = document.getElementById("mdmSearchResultsTitle");
  const mdmSearchResultsList = document.getElementById("mdmSearchResultsList");
  const resetMdmBrowseBtn = document.getElementById("resetMdmBrowseBtn");
  const mdmSystemsExplorer = document.getElementById("mdmSystemsExplorer");
  const mdmSystemNavList = document.getElementById("mdmSystemNavList");
  const mdmHoveredSystemPill = document.getElementById("mdmHoveredSystemPill");
  const mdmHoveredSystemTitle = document.getElementById("mdmHoveredSystemTitle");
  const mdmHoveredSystemCount = document.getElementById("mdmHoveredSystemCount");
  const mdmHoveredList = document.getElementById("mdmHoveredList");

  // MDMs Detail DOM
  const mdmDetailView = document.getElementById("mdmDetailView");
  const backToMdmsBtn = document.getElementById("backToMdmsBtn");
  const jumpToDcBtn = document.getElementById("jumpToDcBtn");
  const mdmDetailRailTitle = document.getElementById("mdmDetailRailTitle");
  const mdmDetailSiblingList = document.getElementById("mdmDetailSiblingList");
  const mdmDetailSystemBadge = document.getElementById("mdmDetailSystemBadge");
  const mdmWildcardBadge = document.getElementById("mdmWildcardBadge");
  const mdmDetailTitle = document.getElementById("mdmDetailTitle");
  const mdmResetBtn = document.getElementById("mdmResetBtn");
  const mdmDetailTextarea = document.getElementById("mdmDetailTextarea");
  const copyMdmBtn = document.getElementById("copyMdmBtn");
  const copyMdmBtnText = document.getElementById("copyMdmBtnText");
  const mdmRefsBox = document.getElementById("mdmRefsBox");
  const mdmRefsList = document.getElementById("mdmRefsList");

  // Modals & utility DOM
  const referencesModal = document.getElementById("referencesModal");
  const closeReferencesBtn = document.getElementById("closeReferencesBtn");
  const referencesList = document.getElementById("referencesList");
  const requestModal = document.getElementById("requestModal");
  const closeRequestModalBtn = document.getElementById("closeRequestModalBtn");
  const requestDcForm = document.getElementById("requestDcForm");
  const requestComplaintInput = document.getElementById("requestComplaintInput");
  const requestCategorySelect = document.getElementById("requestCategorySelect");
  const requestNotesInput = document.getElementById("requestNotesInput");
  const copyRequestTextBtn = document.getElementById("copyRequestTextBtn");
  const toastEl = document.getElementById("toast");
  const printContent = document.getElementById("printContent");

  let toastTimer = null;

  // ==================== HELPERS ====================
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
      // Ignore storage errors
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

  function getNoteCategoryLabel(catId) {
    return NOTE_CATEGORIES.find((c) => c.id === catId)?.label || catId;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function countWildcards(text) {
    const matches = String(text || "").match(/\*\*\*/g);
    return matches ? matches.length : 0;
  }

  function scoreGeneric(item, query, extraText = "") {
    if (!query) return 1;
    const q = normalizeText(query).trim();
    if (!q) return 1;
    const tokens = q.split(/\s+/).filter(Boolean);

    const title = normalizeText(item.title);
    const titleEs = normalizeText(item.titleEs || "");
    const summary = normalizeText(item.summary || "");
    const tags = normalizeText((item.tags || []).join(" "));
    const body = normalizeText(item.content || "");
    const bodyEs = normalizeText(item.contentEs || "");
    const extra = normalizeText(extraText);

    const haystack = `${title} ${titleEs} ${tags} ${summary} ${extra} ${body} ${bodyEs}`;
    for (const token of tokens) {
      if (!haystack.includes(token)) return 0;
    }

    let score = 1;
    if (title.includes(q) || titleEs.includes(q)) score += 100;
    if (tags.includes(q)) score += 60;
    for (const token of tokens) {
      if (title.includes(token) || titleEs.includes(token)) score += 25;
      if (tags.includes(token)) score += 15;
      if (summary.includes(token)) score += 8;
    }
    return score;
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

  function pushHashRoute(hash) {
    if (typeof window.history?.pushState !== "function") return;
    try {
      const target = hash ? `#${hash}` : window.location.pathname + window.location.search;
      window.history.pushState({ hash }, "", target);
    } catch {
      // Ignore file:// restrictions
    }
  }

  function renderSocietyRefCards(instructionId, boxEl, listEl) {
    const refIds = INSTRUCTION_REFS[instructionId] || [];
    const resolved = refIds.map((id) => GUIDELINES[id]).filter(Boolean);
    if (resolved.length === 0) {
      boxEl.classList.add("hidden");
      return;
    }
    boxEl.classList.remove("hidden");
    listEl.innerHTML = "";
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
      listEl.appendChild(a);
    }
  }

  // ==================== NAVIGATION ====================
  function switchPage(page, updateHash = true) {
    state.page = page;
    if (page === "dc") {
      state.dcView = "welcome";
      if (updateHash) pushHashRoute("");
    } else if (page === "notes") {
      if (updateHash) pushHashRoute("notes");
    } else if (page === "mdms") {
      state.mdmView = "welcome";
      if (updateHash) pushHashRoute("mdms");
    }
    renderAll();
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openDcDetail(id, updateHash = true) {
    const item = INSTRUCTIONS.find((i) => i.id === id);
    if (!item) return;
    state.page = "dc";
    state.dcView = "detail";
    state.selectedDcId = item.id;
    state.hoveredSystem = item.system;
    state.dcEdited = false;
    if (updateHash) pushHashRoute(`dc/${item.id}`);
    renderAll();
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openMdmDetail(id, updateHash = true) {
    const item = MDMS.find((m) => m.id === id);
    if (!item) return;
    state.page = "mdms";
    state.mdmView = "detail";
    state.selectedMdmId = item.id;
    state.mdmHoveredSystem = item.system;
    state.mdmEdited = false;
    if (updateHash) pushHashRoute(`mdms/${item.id}`);
    renderAll();
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== DC REQUEST MODAL ====================
  function openRequestModal(prefillComplaint = "") {
    requestComplaintInput.value = prefillComplaint.trim();
    requestNotesInput.value = "";
    requestModal.classList.remove("hidden");
    setTimeout(() => requestComplaintInput.focus(), 40);
  }

  function buildRequestUrl() {
    const complaint = requestComplaintInput.value.trim();
    const category = requestCategorySelect.value;
    const notes = requestNotesInput.value.trim();
    const title = `DC Instruction Request: ${complaint}`;
    const body = [
      `### Requested Chief Complaint / Condition`,
      complaint,
      ``,
      `### Patient Population`,
      category,
      ``,
      `### Additional Notes / Preferred Guidelines`,
      notes || "None specified",
      ``,
      `---`,
      `_Submitted via MyEMShift ("Request this DC instruction")_`
    ].join("\n");
    return `https://github.com/${GITHUB_REPO}/issues/new?labels=dc-request&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  // ==================== PAGE 1: DISCHARGE INSTRUCTIONS ====================
  function getDcText(item, lang = state.language) {
    if (!item) return "";
    const isEs = lang === "es";
    const body = (isEs && item.contentEs ? item.contentEs : item.content).trim();
    if (!state.includeTitle) return body;
    const heading = isEs && item.titleEs ? item.titleEs : item.title;
    return `${heading}\n\n${body}`;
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

  function createDcRow(item, showSystemBadge = false) {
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

    row.addEventListener("click", () => openDcDetail(item.id));
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDcDetail(item.id);
      }
    });

    const copyBtn = row.querySelector(".row-copy-btn");
    copyBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const ok = await copyText(getDcText(item, "en"));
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

  function renderDcSystemNav() {
    const counts = {};
    for (const item of INSTRUCTIONS) counts[item.system] = (counts[item.system] || 0) + 1;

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
      const activate = () => {
        if (state.hoveredSystem !== sys.id) {
          state.hoveredSystem = sys.id;
          renderDcSystemNav();
          renderDcHoveredList();
        }
      };
      btn.addEventListener("mouseenter", activate);
      btn.addEventListener("focus", activate);
      btn.addEventListener("click", activate);
      systemNavList.appendChild(btn);
    }
  }

  function renderDcHoveredList() {
    const sysId = state.hoveredSystem;
    const items = INSTRUCTIONS.filter((i) => i.system === sysId);
    const isPeds = sysId === "pediatrics";
    hoveredSystemPill.textContent = isPeds ? "Pediatrics" : "Organ System";
    hoveredSystemPill.classList.toggle("peds", isPeds);
    hoveredSystemTitle.textContent = getSystemLabel(sysId);
    hoveredSystemCount.textContent = `${items.length} ${items.length === 1 ? "condition" : "conditions"}`;
    hoveredComplaintsList.innerHTML = "";
    for (const item of items) hoveredComplaintsList.appendChild(createDcRow(item, false));
  }

  function renderDcWelcome() {
    const q = state.dcQuery.trim();
    clearSearchBtn.classList.toggle("hidden", state.dcQuery.length === 0);

    // Inline Request DC bar right below search bar whenever user searches
    if (q) {
      inlineRequestBar.classList.remove("hidden");
      inlineRequestPrompt.textContent = `Not seeing "${q}"?`;
      inlineRequestBtnText.textContent = "Request this DC instruction";
    } else {
      inlineRequestBar.classList.add("hidden");
    }

    const isFiltering = Boolean(q) || state.favoritesOnly;
    if (isFiltering) {
      systemsExplorer.classList.add("hidden");
      searchResultsSection.classList.remove("hidden");

      const items = INSTRUCTIONS
        .map((item) => ({ item, score: scoreGeneric(item, q, getSystemLabel(item.system)) }))
        .filter(({ item, score }) => score > 0 && (!state.favoritesOnly || state.favorites.has(item.id)))
        .sort((a, b) => (q && b.score !== a.score ? b.score - a.score : 0))
        .map(({ item }) => item);

      if (state.favoritesOnly && !q) {
        searchResultsTitle.textContent = `Pinned Favorites (${items.length})`;
      } else {
        searchResultsTitle.textContent = `${items.length} ${items.length === 1 ? "match" : "matches"} for "${q}"`;
      }

      searchResultsList.innerHTML = "";
      if (items.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        if (state.favoritesOnly && !q) {
          empty.innerHTML = `<h3>No pinned discharge instructions yet</h3><p>Click the star on any condition to pin it here for quick shift access.</p>`;
        } else {
          empty.innerHTML = `
            <h3>No discharge instruction found for "${escapeHtml(q)}"</h3>
            <p>Want this chief complaint added to MyEMShift? Click below to notify the site owner directly.</p>
            <button type="button" class="btn-rh-primary empty-request-btn">Request "${escapeHtml(q)}" DC instruction</button>
          `;
          empty.querySelector(".empty-request-btn").addEventListener("click", () => openRequestModal(q));
        }
        searchResultsList.appendChild(empty);
      } else {
        for (const item of items) searchResultsList.appendChild(createDcRow(item, true));
      }
    } else {
      searchResultsSection.classList.add("hidden");
      systemsExplorer.classList.remove("hidden");
      renderDcSystemNav();
      renderDcHoveredList();
    }
  }

  function renderDcDetail() {
    const item = INSTRUCTIONS.find((i) => i.id === state.selectedDcId);
    if (!item) {
      state.dcView = "welcome";
      renderAll();
      return;
    }

    const isEs = state.language === "es";
    const isPeds = item.system === "pediatrics";
    const isPinned = state.favorites.has(item.id);

    detailRailTitle.textContent = getSystemLabel(item.system);
    detailSiblingList.innerHTML = "";
    for (const sib of INSTRUCTIONS.filter((i) => i.system === item.system)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sibling-btn${sib.id === item.id ? " active" : ""}`;
      btn.textContent = sib.title;
      btn.addEventListener("click", () => {
        if (sib.id !== state.selectedDcId) openDcDetail(sib.id);
      });
      detailSiblingList.appendChild(btn);
    }

    const hasMdm = MDMS.some((m) => m.id === item.id);
    jumpToMdmBtn.classList.toggle("hidden", !hasMdm);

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
    if (!state.dcEdited) {
      previewTextarea.value = getDcText(item, state.language);
      resetTextBtn.classList.add("hidden");
    }

    renderSocietyRefCards(item.id, previewRefsBox, previewRefsList);
    printContent.textContent = previewTextarea.value;
  }

  // ==================== PAGE 2: EPIC NOTE TEMPLATES ====================
  function getFilteredNotes() {
    const q = state.notesQuery.trim();
    return NOTE_TEMPLATES
      .map((item) => ({ item, score: scoreGeneric(item, q, `${item.sourceName} ${getNoteCategoryLabel(item.category)}`) }))
      .filter(({ item, score }) => score > 0 && (state.notesCategory === "all" || item.category === state.notesCategory))
      .sort((a, b) => (q && b.score !== a.score ? b.score - a.score : 0))
      .map(({ item }) => item);
  }

  function renderNotesPage() {
    // Category pills
    const queryMatches = NOTE_TEMPLATES.filter((t) => scoreGeneric(t, state.notesQuery.trim(), t.sourceName) > 0);
    const counts = { all: queryMatches.length };
    for (const t of queryMatches) counts[t.category] = (counts[t.category] || 0) + 1;

    notesCategoryPills.innerHTML = "";
    for (const cat of NOTE_CATEGORIES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-pill${state.notesCategory === cat.id ? " active" : ""}`;
      btn.textContent = `${cat.label} (${counts[cat.id] || 0})`;
      btn.addEventListener("click", () => {
        state.notesCategory = cat.id;
        renderNotesPage();
      });
      notesCategoryPills.appendChild(btn);
    }

    const filtered = getFilteredNotes();
    notesListCount.textContent = `${filtered.length} ${filtered.length === 1 ? "template" : "templates"}`;

    if (filtered.length > 0 && !filtered.some((t) => t.id === state.selectedNoteId)) {
      state.selectedNoteId = filtered[0].id;
      state.noteEdited = false;
    }

    notesTemplateList.innerHTML = "";
    if (filtered.length === 0) {
      notesTemplateList.innerHTML = `<div class="empty-state"><h3>No matching templates</h3><p>Try searching for provider note, pediatric, trauma, laceration, intubation, or AMA.</p></div>`;
    } else {
      for (const item of filtered) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `note-card-item${item.id === state.selectedNoteId ? " active" : ""}`;
        btn.innerHTML = `
          <div class="note-card-top">
            <span class="mini-pill">${escapeHtml(getNoteCategoryLabel(item.category))}</span>
          </div>
          <span class="note-card-title">${escapeHtml(item.title)}</span>
          <span class="note-card-summary">${escapeHtml(item.summary)}</span>
          <span class="note-card-source">Source: ${escapeHtml(item.sourceName)}</span>
        `;
        btn.addEventListener("click", () => {
          state.selectedNoteId = item.id;
          state.noteEdited = false;
          renderNotesPage();
        });
        notesTemplateList.appendChild(btn);
      }
    }

    const active = NOTE_TEMPLATES.find((t) => t.id === state.selectedNoteId);
    if (!active) return;

    noteCategoryBadge.textContent = getNoteCategoryLabel(active.category);
    notePreviewTitle.textContent = active.title;
    noteSourceName.textContent = active.sourceName;
    noteSourceLink.href = active.sourceUrl;
    noteSourceNotes.textContent = active.sourceNotes;

    if (!state.noteEdited) {
      notePreviewTextarea.value = active.content;
      noteResetBtn.classList.add("hidden");
    }

    const wc = countWildcards(notePreviewTextarea.value);
    noteWildcardBadge.textContent = `${wc} *** Epic F2 wildcards`;
  }

  // ==================== PAGE 3: BASIC MDMs ====================
  function createMdmRow(item, showSystemBadge = false) {
    const isPeds = item.system === "pediatrics";
    const row = document.createElement("div");
    row.className = "complaint-row";
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    const wc = countWildcards(item.content);

    row.innerHTML = `
      <div class="complaint-main">
        <div class="complaint-title-line">
          <h3 class="complaint-title">${escapeHtml(item.title)}</h3>
          ${showSystemBadge ? `<span class="mini-pill${isPeds ? " peds" : ""}">${escapeHtml(getSystemLabel(item.system))}</span>` : ""}
          <span class="wildcard-pill">${wc} ***</span>
        </div>
        <p class="complaint-summary">${escapeHtml(item.summary)}</p>
      </div>
      <div class="complaint-actions">
        <button type="button" class="row-copy-btn" title="Quick copy MDM for Epic">Copy</button>
        <svg class="row-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </div>
    `;

    row.addEventListener("click", () => openMdmDetail(item.id));
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMdmDetail(item.id);
      }
    });

    const copyBtn = row.querySelector(".row-copy-btn");
    copyBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const ok = await copyText(item.content);
      if (ok) {
        copyBtn.classList.add("copied");
        copyBtn.textContent = "Copied";
        showToast(`Copied "${item.title}" MDM for Epic`);
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          copyBtn.textContent = "Copy";
        }, 1400);
      }
    });

    return row;
  }

  function renderMdmSystemNav() {
    const counts = {};
    for (const item of MDMS) counts[item.system] = (counts[item.system] || 0) + 1;

    mdmSystemNavList.innerHTML = "";
    for (const sys of SYSTEMS) {
      const isActive = sys.id === state.mdmHoveredSystem;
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
      const activate = () => {
        if (state.mdmHoveredSystem !== sys.id) {
          state.mdmHoveredSystem = sys.id;
          renderMdmSystemNav();
          renderMdmHoveredList();
        }
      };
      btn.addEventListener("mouseenter", activate);
      btn.addEventListener("focus", activate);
      btn.addEventListener("click", activate);
      mdmSystemNavList.appendChild(btn);
    }
  }

  function renderMdmHoveredList() {
    const sysId = state.mdmHoveredSystem;
    const items = MDMS.filter((m) => m.system === sysId);
    const isPeds = sysId === "pediatrics";
    mdmHoveredSystemPill.textContent = isPeds ? "Pediatrics" : "Organ System";
    mdmHoveredSystemPill.classList.toggle("peds", isPeds);
    mdmHoveredSystemTitle.textContent = getSystemLabel(sysId);
    mdmHoveredSystemCount.textContent = `${items.length} ${items.length === 1 ? "MDM" : "MDMs"}`;
    mdmHoveredList.innerHTML = "";
    for (const item of items) mdmHoveredList.appendChild(createMdmRow(item, false));
  }

  function renderMdmsWelcome() {
    const q = state.mdmQuery.trim();
    clearMdmSearchBtn.classList.toggle("hidden", state.mdmQuery.length === 0);

    if (q) {
      mdmSystemsExplorer.classList.add("hidden");
      mdmSearchResultsSection.classList.remove("hidden");

      const items = MDMS
        .map((item) => ({ item, score: scoreGeneric(item, q, getSystemLabel(item.system)) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .map(({ item }) => item);

      mdmSearchResultsTitle.textContent = `${items.length} ${items.length === 1 ? "MDM" : "MDMs"} matching "${q}"`;
      mdmSearchResultsList.innerHTML = "";
      if (items.length === 0) {
        mdmSearchResultsList.innerHTML = `<div class="empty-state"><h3>No matching MDMs</h3><p>Try searching for chest pain, strep, bronchiolitis, PECARN, kidney stone, or vertigo.</p></div>`;
      } else {
        for (const item of items) mdmSearchResultsList.appendChild(createMdmRow(item, true));
      }
    } else {
      mdmSearchResultsSection.classList.add("hidden");
      mdmSystemsExplorer.classList.remove("hidden");
      renderMdmSystemNav();
      renderMdmHoveredList();
    }
  }

  function renderMdmDetail() {
    const item = MDMS.find((m) => m.id === state.selectedMdmId);
    if (!item) {
      state.mdmView = "welcome";
      renderAll();
      return;
    }

    const isPeds = item.system === "pediatrics";
    mdmDetailRailTitle.textContent = getSystemLabel(item.system);
    mdmDetailSiblingList.innerHTML = "";
    for (const sib of MDMS.filter((m) => m.system === item.system)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sibling-btn${sib.id === item.id ? " active" : ""}`;
      btn.textContent = sib.title;
      btn.addEventListener("click", () => {
        if (sib.id !== state.selectedMdmId) openMdmDetail(sib.id);
      });
      mdmDetailSiblingList.appendChild(btn);
    }

    const hasDc = INSTRUCTIONS.some((i) => i.id === item.id);
    jumpToDcBtn.classList.toggle("hidden", !hasDc);

    mdmDetailSystemBadge.textContent = getSystemLabel(item.system);
    mdmDetailSystemBadge.classList.toggle("peds", isPeds);
    mdmDetailTitle.textContent = item.title;

    if (!state.mdmEdited) {
      mdmDetailTextarea.value = item.content;
      mdmResetBtn.classList.add("hidden");
    }

    const wc = countWildcards(mdmDetailTextarea.value);
    mdmWildcardBadge.textContent = `${wc} *** Epic F2 wildcards`;

    renderSocietyRefCards(item.id, mdmRefsBox, mdmRefsList);
  }

  // ==================== HEADER, MODALS & MASTER RENDER ====================
  function renderHeader() {
    favCountBadge.textContent = String(state.favorites.size);
    favoritesFilterBtn.classList.toggle("active", state.page === "dc" && state.dcView === "welcome" && state.favoritesOnly);
    navDcBtn.classList.toggle("active", state.page === "dc");
    navNotesBtn.classList.toggle("active", state.page === "notes");
    navMdmsBtn.classList.toggle("active", state.page === "mdms");
  }

  function renderReferencesModal() {
    referencesList.innerHTML = "";
    for (const ref of Object.values(GUIDELINES)) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>[${escapeHtml(ref.society)}]</strong> ${escapeHtml(ref.citation)} <a class="modal-ref-link" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">View guideline ↗</a>`;
      referencesList.appendChild(li);
    }
  }

  function renderAll() {
    renderHeader();
    dcWelcomeView.classList.toggle("hidden", !(state.page === "dc" && state.dcView === "welcome"));
    dcDetailView.classList.toggle("hidden", !(state.page === "dc" && state.dcView === "detail"));
    notesPageView.classList.toggle("hidden", state.page !== "notes");
    mdmsWelcomeView.classList.toggle("hidden", !(state.page === "mdms" && state.mdmView === "welcome"));
    mdmDetailView.classList.toggle("hidden", !(state.page === "mdms" && state.mdmView === "detail"));

    if (state.page === "dc") {
      if (state.dcView === "welcome") renderDcWelcome();
      else renderDcDetail();
    } else if (state.page === "notes") {
      renderNotesPage();
    } else if (state.page === "mdms") {
      if (state.mdmView === "welcome") renderMdmsWelcome();
      else renderMdmDetail();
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

  function applyHashRoute() {
    const raw = (window.location?.hash || "").replace(/^#/, "");
    if (!raw || raw === "dc") {
      state.page = "dc";
      state.dcView = "welcome";
    } else if (raw.startsWith("dc/")) {
      const id = raw.slice(3);
      if (INSTRUCTIONS.some((i) => i.id === id)) {
        openDcDetail(id, false);
        return;
      }
    } else if (raw === "notes" || raw.startsWith("notes/")) {
      state.page = "notes";
      const id = raw.startsWith("notes/") ? raw.slice(6) : null;
      if (id && NOTE_TEMPLATES.some((t) => t.id === id)) {
        state.selectedNoteId = id;
        state.noteEdited = false;
      }
    } else if (raw === "mdms") {
      state.page = "mdms";
      state.mdmView = "welcome";
    } else if (raw.startsWith("mdms/")) {
      const id = raw.slice(5);
      if (MDMS.some((m) => m.id === id)) {
        openMdmDetail(id, false);
        return;
      }
    } else if (INSTRUCTIONS.some((i) => i.id === raw)) {
      openDcDetail(raw, false);
      return;
    }
    renderAll();
  }

  // ==================== EVENT LISTENERS ====================
  homeLogoBtn.addEventListener("click", () => {
    state.dcQuery = "";
    state.favoritesOnly = false;
    searchInput.value = "";
    switchPage("dc");
  });

  navDcBtn.addEventListener("click", () => switchPage("dc"));
  navNotesBtn.addEventListener("click", () => switchPage("notes"));
  navMdmsBtn.addEventListener("click", () => switchPage("mdms"));

  // Discharge listeners
  searchInput.addEventListener("input", () => {
    state.dcQuery = searchInput.value;
    if (state.dcQuery.trim()) state.favoritesOnly = false;
    renderDcWelcome();
    renderHeader();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.dcQuery = "";
    searchInput.value = "";
    searchInput.focus();
    renderDcWelcome();
  });

  inlineRequestBtn.addEventListener("click", () => openRequestModal(state.dcQuery));

  resetBrowseBtn.addEventListener("click", () => {
    state.dcQuery = "";
    state.favoritesOnly = false;
    searchInput.value = "";
    renderAll();
  });

  backToHomeBtn.addEventListener("click", () => {
    state.dcView = "welcome";
    pushHashRoute("");
    renderAll();
  });

  jumpToMdmBtn.addEventListener("click", () => {
    if (state.selectedDcId) openMdmDetail(state.selectedDcId);
  });

  favoritesFilterBtn.addEventListener("click", () => {
    state.page = "dc";
    state.dcView = "welcome";
    state.favoritesOnly = !state.favoritesOnly;
    if (state.favoritesOnly) {
      state.dcQuery = "";
      searchInput.value = "";
    }
    pushHashRoute("");
    renderAll();
  });

  previewPinBtn.addEventListener("click", () => {
    if (state.selectedDcId) toggleFavorite(state.selectedDcId);
  });

  langEnBtn.addEventListener("click", () => {
    if (state.language === "en") return;
    state.language = "en";
    state.dcEdited = false;
    renderDcDetail();
  });

  langEsBtn.addEventListener("click", () => {
    if (state.language === "es") return;
    state.language = "es";
    state.dcEdited = false;
    renderDcDetail();
  });

  includeTitleCheckbox.addEventListener("change", () => {
    state.includeTitle = includeTitleCheckbox.checked;
    saveJson(STORAGE_KEYS.INCLUDE_TITLE, state.includeTitle);
    state.dcEdited = false;
    renderDcDetail();
  });

  previewTextarea.addEventListener("input", () => {
    state.dcEdited = true;
    resetTextBtn.classList.remove("hidden");
    printContent.textContent = previewTextarea.value;
  });

  resetTextBtn.addEventListener("click", () => {
    state.dcEdited = false;
    renderDcDetail();
    showToast("Reset edits to default");
  });

  copyEpicBtn.addEventListener("click", async () => {
    const ok = await copyText(previewTextarea.value.trim());
    const isEs = state.language === "es";
    if (ok) {
      copyEpicBtnText.textContent = isEs ? "¡Copiado (Español)!" : "Copied to Clipboard!";
      showToast(isEs ? "Texto en español copiado — pegar en Epic" : "Copied plain text — paste into Epic");
      setTimeout(() => {
        copyEpicBtnText.textContent = state.language === "es" ? "Copy for Epic (Español)" : "Copy for Epic (English)";
      }, 1700);
    }
  });

  printBtn.addEventListener("click", () => {
    printContent.textContent = previewTextarea.value;
    window.print();
  });

  // Note Templates listeners
  notesSearchInput.addEventListener("input", () => {
    state.notesQuery = notesSearchInput.value;
    renderNotesPage();
  });

  notePreviewTextarea.addEventListener("input", () => {
    state.noteEdited = true;
    noteResetBtn.classList.remove("hidden");
    noteWildcardBadge.textContent = `${countWildcards(notePreviewTextarea.value)} *** Epic F2 wildcards`;
  });

  noteResetBtn.addEventListener("click", () => {
    state.noteEdited = false;
    renderNotesPage();
    showToast("Reset note template to default");
  });

  copyNoteBtn.addEventListener("click", async () => {
    const ok = await copyText(notePreviewTextarea.value.trim());
    if (ok) {
      copyNoteBtnText.textContent = "Copied Template!";
      showToast("Copied Epic note template — press F2 in Epic for *** fields");
      setTimeout(() => {
        copyNoteBtnText.textContent = "Copy Template for Epic";
      }, 1700);
    }
  });

  // MDMs listeners
  mdmSearchInput.addEventListener("input", () => {
    state.mdmQuery = mdmSearchInput.value;
    renderMdmsWelcome();
  });

  clearMdmSearchBtn.addEventListener("click", () => {
    state.mdmQuery = "";
    mdmSearchInput.value = "";
    mdmSearchInput.focus();
    renderMdmsWelcome();
  });

  resetMdmBrowseBtn.addEventListener("click", () => {
    state.mdmQuery = "";
    mdmSearchInput.value = "";
    renderMdmsWelcome();
  });

  backToMdmsBtn.addEventListener("click", () => {
    state.mdmView = "welcome";
    pushHashRoute("mdms");
    renderAll();
  });

  jumpToDcBtn.addEventListener("click", () => {
    if (state.selectedMdmId) openDcDetail(state.selectedMdmId);
  });

  mdmDetailTextarea.addEventListener("input", () => {
    state.mdmEdited = true;
    mdmResetBtn.classList.remove("hidden");
    mdmWildcardBadge.textContent = `${countWildcards(mdmDetailTextarea.value)} *** Epic F2 wildcards`;
  });

  mdmResetBtn.addEventListener("click", () => {
    state.mdmEdited = false;
    renderMdmDetail();
    showToast("Reset MDM edits to default");
  });

  copyMdmBtn.addEventListener("click", async () => {
    const ok = await copyText(mdmDetailTextarea.value.trim());
    if (ok) {
      copyMdmBtnText.textContent = "Copied MDM!";
      showToast("Copied MDM for Epic — replace all *** fields before signing");
      setTimeout(() => {
        copyMdmBtnText.textContent = "Copy MDM for Epic";
      }, 1700);
    }
  });

  // Request Modal listeners
  closeRequestModalBtn.addEventListener("click", () => requestModal.classList.add("hidden"));
  requestModal.addEventListener("click", (e) => {
    if (e.target === requestModal) requestModal.classList.add("hidden");
  });

  requestDcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const complaint = requestComplaintInput.value.trim();
    if (!complaint) return;
    const url = buildRequestUrl();
    window.open(url, "_blank", "noopener,noreferrer");
    requestModal.classList.add("hidden");
    showToast(`Opened request for "${complaint}"`);
  });

  copyRequestTextBtn.addEventListener("click", async () => {
    const complaint = requestComplaintInput.value.trim() || "(unspecified)";
    const text = `MyEMShift DC Instruction Request: ${complaint} (${requestCategorySelect.value})${requestNotesInput.value.trim() ? ` — Notes: ${requestNotesInput.value.trim()}` : ""}`;
    const ok = await copyText(text);
    if (ok) showToast("Copied request text to clipboard");
  });

  // Guidelines Modal & Theme
  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  referencesBtn.addEventListener("click", () => referencesModal.classList.remove("hidden"));
  closeReferencesBtn.addEventListener("click", () => referencesModal.classList.add("hidden"));
  referencesModal.addEventListener("click", (e) => {
    if (e.target === referencesModal) referencesModal.classList.add("hidden");
  });

  window.addEventListener("popstate", applyHashRoute);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!requestModal.classList.contains("hidden")) {
        requestModal.classList.add("hidden");
        return;
      }
      if (!referencesModal.classList.contains("hidden")) {
        referencesModal.classList.add("hidden");
        return;
      }
      if (document.activeElement === searchInput && state.dcQuery) {
        state.dcQuery = "";
        searchInput.value = "";
        renderDcWelcome();
      } else if (document.activeElement === mdmSearchInput && state.mdmQuery) {
        state.mdmQuery = "";
        mdmSearchInput.value = "";
        renderMdmsWelcome();
      }
      return;
    }

    const tag = document.activeElement?.tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      e.preventDefault();
      if (state.page === "dc" && state.dcView === "welcome") {
        searchInput.focus();
        searchInput.select();
      } else if (state.page === "notes") {
        notesSearchInput.focus();
        notesSearchInput.select();
      } else if (state.page === "mdms" && state.mdmView === "welcome") {
        mdmSearchInput.focus();
        mdmSearchInput.select();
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
  applyHashRoute();
})();
