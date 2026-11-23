(() => {
  'use strict';

  // =========================================================================
  // 1. Phonetic English -> Marathi (Devanagari) Transliteration Engine
  // =========================================================================
  const COMMON_WORDS = {
    namaskar: ['नमस्कार'],
    namaste: ['नमस्ते'],
    marathi: ['मराठी'],
    maharashtra: ['महाराष्ट्र'],
    dhanyawad: ['धन्यवाद'],
    dhanyavad: ['धन्यवाद'],
    shubh: ['शुभ'],
    sakal: ['सकाळ'],
    sandhyakal: ['संध्याकाळ'],
    ratri: ['रात्री'],
    pune: ['पुणे'],
    mumbai: ['मुंबई'],
    nagpur: ['नागपूर'],
    nashik: ['नाशिक'],
    kasa: ['कसा'],
    kashi: ['कशी'],
    kase: ['कसे'],
    aahe: ['आहे'],
    ahe: ['आहे'],
    aahes: ['आहेस'],
    ahes: ['आहेस'],
    aahet: ['आहेत'],
    ahet: ['आहेत'],
    mi: ['मी'],
    tumhi: ['तुम्ही'],
    tu: ['तू'],
    aamhi: ['आम्ही'],
    amhi: ['आम्ही'],
    apan: ['आपण'],
    khup: ['खूप'],
    chhan: ['छान'],
    sundar: ['सुंदर'],
    prem: ['प्रेम'],
    dnyan: ['ज्ञान'],
    vijnan: ['विज्ञान'],
    vidnyan: ['विज्ञान'],
    shikshan: ['शिक्षण'],
    aai: ['आई'],
    baba: ['बाबा'],
    mitra: ['मित्र'],
    maitri: ['मैत्री'],
    desh: ['देश'],
    bharat: ['भारत'],
    ghar: ['घर'],
    pani: ['पाणी'],
    jevan: ['जेवण'],
    kam: ['काम'],
    kaam: ['काम'],
    vel: ['वेळ'],
    divas: ['दिवस'],
    udya: ['उद्या'],
    aaj: ['आज'],
    kal: ['काल'],
    ho: ['हो'],
    nahi: ['नाही'],
    naahi: ['नाही'],
    kay: ['काय'],
    kaay: ['काय'],
    kuthe: ['कुठे'],
    kevha: ['केव्हा'],
    kon: ['कोण'],
    koni: ['कोणी'],
    madhe: ['मध्ये'],
    sathi: ['साठी'],
    ani: ['आणि'],
    pan: ['पण'],
    ki: ['की'],
    tar: ['तर'],
    mg: ['मग'],
    mag: ['मग'],
    baal: ['बाळ'],
    baL: ['बाळ'],
    shaaLa: ['शाळा'],
    shala: ['शाळा'],
    maayboli: ['मायबोली'],
    mayboli: ['मायबोली'],
    abhinandan: ['अभिनंदन'],
    swagat: ['स्वागत'],
    abhang: ['अभंग'],
    bhajan: ['भजन'],
    kirtan: ['कीर्तन'],
    vitthal: ['विठ्ठल'],
    vithoba: ['विठोबा'],
    pandurang: ['पांडुरंग'],
    tukaram: ['तुकाराम'],
    dnyaneshwar: ['ज्ञानेश्वर'],
    ganpati: ['गणपती'],
    bappa: ['बाप्पा'],
    morya: ['मोरया'],
    shivaji: ['शिवाजी'],
    swarajya: ['स्वराज्य'],
    sahyadri: ['सह्याद्री'],
    rang: ['रंग'],
    sang: ['संग'],
    ang: ['अंग'],
    ganga: ['गंगा'],
    mangal: ['मंगल'],
    computer: ['कॉम्प्युटर', 'कंप्युटर'],
    laptop: ['लॅपटॉप'],
    mobile: ['मोबाईल'],
    phone: ['फोन'],
    internet: ['इंटरनेट'],
    website: ['वेबसाईट'],
    email: ['ईमेल'],
    github: ['गिटहब'],
    software: ['सॉफ्टवेअर'],
    hardware: ['हार्डवेअर'],
    college: ['कॉलेज'],
    school: ['स्कूल'],
    office: ['ऑफिस'],
    station: ['स्टेशन'],
    doctor: ['डॉक्टर'],
    engineer: ['इंजिनिअर'],
    student: ['स्टुडंट'],
    teacher: ['टीचर'],
    video: ['व्हिडिओ'],
    photo: ['फोटो'],
    camera: ['कॅमेरा'],
    keyboard: ['कीबोर्ड'],
    screen: ['स्क्रीन'],
    system: ['सिस्टम'],
    number: ['नंबर'],
    time: ['टाईम'],
    file: ['फाईल'],
    page: ['पेज'],
    note: ['नोट'],
    notebook: ['नोटबुक'],
    rahato: ['राहतो'],
    rahto: ['राहतो']
  };

  const INDEPENDENT_VOWELS = [
    ['aa', 'आ'], ['ai', 'ऐ'], ['au', 'औ'], ['ou', 'औ'],
    ['ee', 'ई'], ['ii', 'ई'], ['oo', 'ऊ'], ['uu', 'ऊ'],
    ['ru', 'ऋ'], ['ri', 'ऋ'],
    ['A', 'आ'], ['I', 'ई'], ['U', 'ऊ'], ['E', 'ए'], ['O', 'ओ'],
    ['a', 'अ'], ['i', 'इ'], ['u', 'उ'], ['e', 'ए'], ['o', 'ओ']
  ];

  const MATRAS = [
    ['aa', 'ा'], ['ai', 'ै'], ['au', 'ौ'], ['ou', 'ौ'],
    ['ee', 'ी'], ['ii', 'ी'], ['oo', 'ू'], ['uu', 'ू'],
    ['ru', 'ृ'], ['ri', 'ृ'],
    ['A', 'ा'], ['I', 'ी'], ['U', 'ू'], ['E', 'े'], ['O', 'ो'],
    ['a', ''], ['i', 'ि'], ['u', 'ु'], ['e', 'े'], ['o', 'ो']
  ];

  const CONSONANTS = [
    ['dny', 'ज्ञ'], ['gya', 'ज्ञ'], ['ksh', 'क्ष'], ['chh', 'छ'], ['shr', 'श्र'],
    ['kh', 'ख'], ['gh', 'घ'],
    ['ch', 'च'], ['jh', 'झ'],
    ['Th', 'ठ'], ['Dh', 'ढ'],
    ['th', 'थ'], ['dh', 'ध'],
    ['ph', 'फ'], ['bh', 'भ'],
    ['sh', 'श'], ['Sh', 'ष'],
    ['k', 'क'], ['g', 'ग'], ['c', 'क'], ['j', 'ज'],
    ['T', 'ट'], ['D', 'ड'], ['N', 'ण'],
    ['t', 'त'], ['d', 'द'], ['n', 'न'],
    ['p', 'प'], ['f', 'फ'], ['b', 'ब'], ['m', 'म'],
    ['y', 'य'], ['r', 'र'], ['l', 'ल'], ['v', 'व'], ['w', 'व'],
    ['S', 'ष'], ['s', 'स'], ['h', 'ह'], ['L', 'ळ'],
    ['x', 'क्ष'], ['z', 'झ'], ['q', 'क']
  ];

  function matchPrefix(str, pos, table) {
    for (let i = 0; i < table.length; i++) {
      const key = table[i][0];
      if (str.startsWith(key, pos)) {
        return table[i];
      }
    }
    return null;
  }

  function transliteratePhonetic(input) {
    if (!input) return '';
    let out = '';
    let i = 0;
    const len = input.length;

    while (i < len) {
      const ch = input[i];

      if (ch === 'M') {
        out += 'ं';
        i += 1;
        continue;
      }
      if (ch === 'H') {
        out += 'ः';
        i += 1;
        continue;
      }
      if (ch === '~') {
        out += '्';
        i += 1;
        continue;
      }

      const cons = matchPrefix(input, i, CONSONANTS);
      if (cons) {
        const [cKey, cChar] = cons;
        i += cKey.length;

        const matra = matchPrefix(input, i, MATRAS);
        if (matra) {
          const [mKey, mChar] = matra;
          out += cChar + mChar;
          i += mKey.length;
        } else {
          const nextCons = matchPrefix(input, i, CONSONANTS);
          if (nextCons) {
            const nextKey = nextCons[0];
            const nAnusvaraTargets = new Set(['k','kh','g','gh','ch','chh','j','jh','T','Th','D','Dh','t','th','d','dh','p','ph','f','b','bh','s','sh','Sh','h','v','w']);
            const mAnusvaraTargets = new Set(['k','kh','g','gh','ch','chh','j','jh','T','Th','D','Dh','t','th','d','dh','p','ph','f','b','bh','s','sh','Sh','v','w']);
            const useAnusvara =
              out.length > 0 &&
              !out.endsWith('्') &&
              ((cKey === 'n' && nAnusvaraTargets.has(nextKey)) ||
               (cKey === 'm' && mAnusvaraTargets.has(nextKey)));
            if (useAnusvara) {
              out += 'ं';
            } else {
              out += cChar + '्';
            }
          } else {
            out += cChar;
          }
        }
        continue;
      }

      const vowel = matchPrefix(input, i, INDEPENDENT_VOWELS);
      if (vowel) {
        const [vKey, vChar] = vowel;
        out += vChar;
        i += vKey.length;
        continue;
      }

      out += ch;
      i += 1;
    }

    return out;
  }

  const translitCache = new Map();
  let remoteFetchTimer = null;

  async function fetchGoogleMarathiCandidates(word) {
    const clean = word.trim();
    if (!clean || !/^[A-Za-z]+$/.test(clean)) return null;
    if (translitCache.has(clean)) return translitCache.get(clean);

    try {
      const url = `https://inputtools.google.com/request?text=${encodeURIComponent(clean)}&itc=mr-t-i0-und&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data[0] === 'SUCCESS' && Array.isArray(data[1]) && data[1][0] && Array.isArray(data[1][0][1])) {
        const list = data[1][0][1].filter(Boolean);
        if (list.length > 0) {
          translitCache.set(clean, list);
          return list;
        }
      }
    } catch (_) {}
    return null;
  }

  function getMarathiCandidates(word) {
    if (!word) return [];
    const clean = word.trim();
    if (!clean) return [];
    const lower = clean.toLowerCase();
    const candidates = [];

    if (translitCache.has(clean)) {
      translitCache.get(clean).forEach((w) => {
        if (!candidates.includes(w)) candidates.push(w);
      });
    }

    if (COMMON_WORDS[clean]) {
      COMMON_WORDS[clean].forEach((w) => {
        if (!candidates.includes(w)) candidates.push(w);
      });
    } else if (COMMON_WORDS[lower]) {
      COMMON_WORDS[lower].forEach((w) => {
        if (!candidates.includes(w)) candidates.push(w);
      });
    }

    const phonetic = transliteratePhonetic(clean);
    if (phonetic && !candidates.includes(phonetic)) {
      candidates.push(phonetic);
    }

    if (clean !== lower) {
      const lowerPhonetic = transliteratePhonetic(lower);
      if (lowerPhonetic && !candidates.includes(lowerPhonetic)) {
        candidates.push(lowerPhonetic);
      }
    }

    return candidates.slice(0, 4);
  }

  // =========================================================================
  // 2. State & Storage Helpers
  // =========================================================================
  const STORAGE_KEY_NOTEBOOKS = 'marathipad_notebooks_v1';
  const STORAGE_KEY_ACTIVE_ID = 'marathipad_active_id_v1';
  const STORAGE_KEY_GH_TOKEN = 'marathipad_gh_token_v1';
  const STORAGE_KEY_GH_GIST_ID = 'marathipad_gh_gist_id_v1';
  const STORAGE_KEY_THEME = 'marathipad_theme_v1';
  const STORAGE_KEY_FONT_SIZE = 'marathipad_fontsize_v1';
  const STORAGE_KEY_LAYOUT = 'marathipad_layout_v1';
  const STORAGE_KEY_SIDEBAR_COLLAPSED = 'marathipad_sidebar_collapsed_v1';
  const GIST_FILENAME = 'marathipad-notebooks.json';
  const GIST_DESCRIPTION = 'MarathiPad Notebooks History (Auto-synced)';

  const FONT_SIZES = ['16px', '18px', '20px', '23px', '26px'];

  function safeStorageGet(key, fallback = null) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (_) {}
  }

  function createId() {
    return 'nb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function formatRelativeTime(isoString) {
    if (!isoString) return 'Just now';
    const diffMs = Date.now() - new Date(isoString).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  const savedTheme = safeStorageGet(STORAGE_KEY_THEME);
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  const state = {
    notebooks: [],
    activeId: null,
    marathiEnabled: true,
    instantMode: false,
    darkMode: savedTheme ? savedTheme === 'dark' : prefersDark,
    a4Mode: safeStorageGet(STORAGE_KEY_LAYOUT) === 'a4',
    sidebarCollapsedDesktop: safeStorageGet(STORAGE_KEY_SIDEBAR_COLLAPSED) === 'true',
    activeEditorEl: null,
    fontSizeIdx: Math.min(
      FONT_SIZES.length - 1,
      Math.max(0, parseInt(safeStorageGet(STORAGE_KEY_FONT_SIZE, '1'), 10) || 1)
    ),
    searchQuery: '',
    pendingDeleteId: null,
    ghToken: safeStorageGet(STORAGE_KEY_GH_TOKEN, ''),
    ghGistId: safeStorageGet(STORAGE_KEY_GH_GIST_ID, ''),
    ghUser: null,
    isSyncing: false,
    syncTimer: null
  };

  function normalizeNotebook(nb) {
    if (!Array.isArray(nb.pages) || nb.pages.length === 0) {
      nb.pages = [nb.content || ''];
    }
    nb.content = nb.pages.join('\n\n');
    return nb;
  }

  function loadInitialNotebooks() {
    const raw = safeStorageGet(STORAGE_KEY_NOTEBOOKS);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.notebooks = parsed.map(normalizeNotebook);
        }
      } catch (_) {}
    }

    if (state.notebooks.length === 0) {
      const now = new Date().toISOString();
      state.notebooks = [
        normalizeNotebook({
          id: createId(),
          title: 'माझी पहिली वही (Welcome)',
          pages: [
            'नमस्कार! मराठीPad मध्ये आपले स्वागत आहे.\n\nType in English and press Space to convert into मराठी automatically.\nExample: type "abhang" + Space -> अभंग.\n\nUse the top-left button to collapse the sidebar for full-width writing, or switch to A4 Pages to add multiple pages.'
          ],
          pinned: true,
          createdAt: now,
          updatedAt: now
        })
      ];
      persistNotebooksLocally();
    }

    const savedActive = safeStorageGet(STORAGE_KEY_ACTIVE_ID);
    const exists = state.notebooks.some((n) => n.id === savedActive);
    state.activeId = exists ? savedActive : state.notebooks[0].id;
  }

  function persistNotebooksLocally() {
    safeStorageSet(STORAGE_KEY_NOTEBOOKS, JSON.stringify(state.notebooks));
    if (state.activeId) {
      safeStorageSet(STORAGE_KEY_ACTIVE_ID, state.activeId);
    }
  }

  function getActiveNotebook() {
    return state.notebooks.find((n) => n.id === state.activeId) || state.notebooks[0];
  }

  // =========================================================================
  // 3. DOM Elements
  // =========================================================================
  const el = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    toggleSidebarBtn: document.getElementById('toggle-sidebar-btn'),
    closeSidebarBtn: document.getElementById('close-sidebar-btn'),
    newNotebookBtn: document.getElementById('new-notebook-btn'),
    searchInput: document.getElementById('search-notebooks-input'),
    notebookList: document.getElementById('notebook-list'),
    titleInput: document.getElementById('notebook-title-input'),
    fullwidthContainer: document.getElementById('fullwidth-container'),
    a4PagesContainer: document.getElementById('a4-pages-container'),
    a4PagesList: document.getElementById('a4-pages-list'),
    bottomAddPageBtn: document.getElementById('bottom-add-page-btn'),
    editor: document.getElementById('note-editor'),
    toggleMarathiBtn: document.getElementById('toggle-marathi-btn'),
    marathiStatusDot: document.getElementById('marathi-status-dot'),
    marathiModeLabel: document.getElementById('marathi-mode-label'),
    marathiModeShort: document.getElementById('marathi-mode-short'),
    toggleLayoutBtn: document.getElementById('toggle-layout-btn'),
    layoutModeLabel: document.getElementById('layout-mode-label'),
    addPageBtn: document.getElementById('add-page-btn'),
    toggleInstantBtn: document.getElementById('toggle-instant-btn'),
    instantModeLabel: document.getElementById('instant-mode-label'),
    fontDecBtn: document.getElementById('font-dec-btn'),
    fontIncBtn: document.getElementById('font-inc-btn'),
    toggleThemeBtn: document.getElementById('toggle-theme-btn'),
    themeIconMoon: document.getElementById('theme-icon-moon'),
    themeIconSun: document.getElementById('theme-icon-sun'),
    moreActionsBtn: document.getElementById('more-actions-btn'),
    moreActionsMenu: document.getElementById('more-actions-menu'),
    mobInstantBtn: document.getElementById('mob-instant-btn'),
    mobInstantLabel: document.getElementById('mob-instant-label'),
    mobFontDecBtn: document.getElementById('mob-font-dec-btn'),
    mobFontIncBtn: document.getElementById('mob-font-inc-btn'),
    mobGuideBtn: document.getElementById('mob-guide-btn'),
    mobCopyBtn: document.getElementById('mob-copy-btn'),
    mobExportBtn: document.getElementById('mob-export-btn'),
    mobPrintBtn: document.getElementById('mob-print-btn'),
    liveWordBuffer: document.getElementById('live-word-buffer'),
    suggestionChips: document.getElementById('suggestion-chips'),
    translitBar: document.getElementById('translit-bar'),
    saveStatus: document.getElementById('save-status'),
    wordCount: document.getElementById('word-count'),
    charCount: document.getElementById('char-count'),
    pageCountFooter: document.getElementById('page-count-footer'),
    readTime: document.getElementById('read-time'),
    lastUpdatedLabel: document.getElementById('last-updated-label'),
    copyNoteBtn: document.getElementById('copy-note-btn'),
    downloadNoteBtn: document.getElementById('download-note-btn'),
    printNoteBtn: document.getElementById('print-note-btn'),
    openGuideBtn: document.getElementById('open-guide-btn'),
    guideModal: document.getElementById('guide-modal'),
    closeGuideModalBtn: document.getElementById('close-guide-modal-btn'),
    openGithubModalBtn: document.getElementById('open-github-modal-btn'),
    githubModal: document.getElementById('github-modal'),
    closeGithubModalBtn: document.getElementById('close-github-modal-btn'),
    ghTokenInput: document.getElementById('gh-token-input'),
    saveGhTokenBtn: document.getElementById('save-gh-token-btn'),
    ghModalFeedback: document.getElementById('gh-modal-feedback'),
    ghConnectedSection: document.getElementById('gh-connected-section'),
    ghHistoryList: document.getElementById('gh-history-list'),
    pullFromGhBtn: document.getElementById('pull-from-gh-btn'),
    disconnectGhBtn: document.getElementById('disconnect-gh-btn'),
    ghAvatarWrap: document.getElementById('gh-avatar-wrap'),
    ghUserLabel: document.getElementById('gh-user-label'),
    ghSyncLabel: document.getElementById('gh-sync-label'),
    ghQuickActions: document.getElementById('gh-quick-actions'),
    syncNowBtn: document.getElementById('sync-now-btn'),
    viewHistoryBtn: document.getElementById('view-history-btn'),
    deleteModal: document.getElementById('delete-modal'),
    deleteModalText: document.getElementById('delete-modal-text'),
    cancelDeleteBtn: document.getElementById('cancel-delete-btn'),
    confirmDeleteBtn: document.getElementById('confirm-delete-btn'),
    toast: document.getElementById('toast')
  };

  let toastTimeout = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('toast-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.toast.classList.remove('toast-visible');
    }, 2600);
  }

  // =========================================================================
  // 4. Theme, Sidebar, Font Size & Layout Rendering
  // =========================================================================
  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.darkMode);
    if (state.darkMode) {
      el.themeIconMoon.classList.add('hidden');
      el.themeIconSun.classList.remove('hidden');
    } else {
      el.themeIconMoon.classList.remove('hidden');
      el.themeIconSun.classList.add('hidden');
    }
    safeStorageSet(STORAGE_KEY_THEME, state.darkMode ? 'dark' : 'light');
  }

  function applySidebarDesktopState() {
    el.sidebar.classList.toggle('sidebar-collapsed', state.sidebarCollapsedDesktop);
    safeStorageSet(STORAGE_KEY_SIDEBAR_COLLAPSED, String(state.sidebarCollapsedDesktop));
  }

  function applyFontSize() {
    const size = FONT_SIZES[state.fontSizeIdx];
    el.editor.style.fontSize = size;
    document.querySelectorAll('.a4-page-textarea').forEach((ta) => {
      ta.style.fontSize = size;
    });
    safeStorageSet(STORAGE_KEY_FONT_SIZE, String(state.fontSizeIdx));
  }

  function applyLayoutMode() {
    safeStorageSet(STORAGE_KEY_LAYOUT, state.a4Mode ? 'a4' : 'full');
    if (state.a4Mode) {
      el.fullwidthContainer.classList.add('hidden');
      el.a4PagesContainer.classList.remove('hidden');
      el.a4PagesContainer.classList.add('flex');
      el.layoutModeLabel.textContent = 'A4 Pages';
      renderA4Pages();
    } else {
      el.fullwidthContainer.classList.remove('hidden');
      el.a4PagesContainer.classList.add('hidden');
      el.a4PagesContainer.classList.remove('flex');
      el.layoutModeLabel.textContent = 'Full Width';
      const nb = getActiveNotebook();
      if (nb) {
        el.editor.value = nb.pages.join('\n\n');
        state.activeEditorEl = el.editor;
      }
    }
  }

  function renderA4Pages() {
    const nb = getActiveNotebook();
    if (!nb) return;
    el.a4PagesList.innerHTML = '';

    nb.pages.forEach((pageText, idx) => {
      const card = document.createElement('div');
      card.className =
        'a4-page flex flex-col rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-sm p-5 sm:p-10 transition-colors';

      const header = document.createElement('div');
      header.className = 'flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-2 mb-4 text-[11px] text-stone-400 dark:text-stone-500 no-print';
      header.innerHTML = `<span class="font-medium">A4 • Page ${idx + 1} of ${nb.pages.length}</span>`;

      if (nb.pages.length > 1) {
        const delPageBtn = document.createElement('button');
        delPageBtn.type = 'button';
        delPageBtn.className = 'rounded px-2 py-0.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition';
        delPageBtn.textContent = 'Remove Page';
        delPageBtn.addEventListener('click', () => removeA4Page(idx));
        header.appendChild(delPageBtn);
      }

      const ta = document.createElement('textarea');
      ta.className =
        'a4-page-textarea flex-1 w-full resize-none bg-transparent leading-relaxed text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-600 focus:outline-none devanagari';
      ta.style.fontSize = FONT_SIZES[state.fontSizeIdx];
      ta.spellcheck = false;
      ta.placeholder = idx === 0 ? 'Type in English and press Space for मराठी...' : `Page ${idx + 1}...`;
      ta.value = pageText;

      ta.addEventListener('focus', () => {
        state.activeEditorEl = ta;
        updateLivePreviewForCursor(ta);
      });
      ta.addEventListener('click', () => updateLivePreviewForCursor(ta));
      ta.addEventListener('keyup', () => updateLivePreviewForCursor(ta));
      ta.addEventListener('input', () => {
        handleSmartSpaceInput(ta, () => {
          nb.pages[idx] = ta.value;
          nb.content = nb.pages.join('\n\n');
        });
        nb.pages[idx] = ta.value;
        nb.content = nb.pages.join('\n\n');
        handleEditorStateChange(false);
      });

      card.appendChild(header);
      card.appendChild(ta);
      el.a4PagesList.appendChild(card);

      if (idx === 0) state.activeEditorEl = ta;
    });
  }

  function addA4Page() {
    const nb = getActiveNotebook();
    if (!nb) return;
    if (!state.a4Mode) {
      nb.pages = [el.editor.value];
      state.a4Mode = true;
    }
    nb.pages.push('');
    nb.content = nb.pages.join('\n\n');
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    applyLayoutMode();
    updateCounts(nb.content);
    renderSidebar();
    scheduleGitHubSync();
    const textareas = el.a4PagesList.querySelectorAll('.a4-page-textarea');
    const lastTa = textareas[textareas.length - 1];
    if (lastTa) {
      lastTa.focus();
      lastTa.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    showToast(`Added Page ${nb.pages.length}`);
  }

  function removeA4Page(idx) {
    const nb = getActiveNotebook();
    if (!nb || nb.pages.length <= 1) return;
    nb.pages.splice(idx, 1);
    nb.content = nb.pages.join('\n\n');
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    renderA4Pages();
    updateCounts(nb.content);
    renderSidebar();
    scheduleGitHubSync();
    showToast('Page removed');
  }

  function renderSidebar() {
    const query = state.searchQuery.trim().toLowerCase();
    const filtered = state.notebooks
      .filter((nb) => {
        if (!query) return true;
        return (
          nb.title.toLowerCase().includes(query) ||
          nb.content.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    el.notebookList.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'px-3 py-8 text-center text-xs text-stone-400 dark:text-stone-500';
      empty.textContent = query ? 'No matching notebooks found.' : 'No notebooks yet.';
      el.notebookList.appendChild(empty);
      return;
    }

    filtered.forEach((nb) => {
      const isActive = nb.id === state.activeId;
      const item = document.createElement('div');
      item.className = `notebook-item group flex items-start justify-between gap-2 rounded-xl border border-transparent px-3 py-2.5 cursor-pointer transition hover:bg-stone-100 dark:hover:bg-stone-800 ${
        isActive ? 'active' : ''
      }`;

      const info = document.createElement('div');
      info.className = 'min-w-0 flex-1';

      const title = document.createElement('p');
      title.className = 'notebook-title truncate text-xs font-semibold text-stone-800 dark:text-stone-200 devanagari';
      title.textContent = (nb.pinned ? '📌 ' : '') + (nb.title || 'Untitled Notebook');

      const snippet = document.createElement('p');
      snippet.className = 'mt-0.5 truncate text-[11px] text-stone-500 dark:text-stone-400 devanagari';
      snippet.textContent = (nb.content || 'Empty notebook').replace(/\s+/g, ' ');

      const meta = document.createElement('p');
      meta.className = 'mt-1 text-[10px] text-stone-400 dark:text-stone-500';
      meta.textContent = `${formatRelativeTime(nb.updatedAt)} • ${nb.pages.length} ${nb.pages.length === 1 ? 'page' : 'pages'}`;

      info.appendChild(title);
      info.appendChild(snippet);
      info.appendChild(meta);

      const actions = document.createElement('div');
      actions.className = 'flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition';

      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = `rounded-lg p-1 transition ${
        nb.pinned
          ? 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50'
          : 'text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700 hover:text-stone-700 dark:hover:text-stone-200'
      }`;
      pinBtn.title = nb.pinned ? 'Unpin notebook' : 'Pin notebook';
      pinBtn.innerHTML = '<i data-lucide="pin" class="h-3.5 w-3.5"></i>';
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePinNotebook(nb.id);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className =
        'rounded-lg p-1 text-stone-400 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 dark:hover:text-red-400 transition';
      delBtn.title = 'Delete notebook';
      delBtn.innerHTML = '<i data-lucide="trash-2" class="h-3.5 w-3.5"></i>';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        requestDeleteNotebook(nb.id);
      });

      actions.appendChild(pinBtn);
      actions.appendChild(delBtn);

      item.appendChild(info);
      item.appendChild(actions);
      item.addEventListener('click', () => {
        selectNotebook(nb.id);
        closeMobileSidebar();
      });

      el.notebookList.appendChild(item);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderActiveNotebook() {
    const nb = getActiveNotebook();
    if (!nb) return;
    el.titleInput.value = nb.title;
    el.editor.value = nb.pages.join('\n\n');
    applyLayoutMode();
    updateCounts(nb.content);
    el.lastUpdatedLabel.textContent = 'Updated ' + formatRelativeTime(nb.updatedAt);
    updateLivePreviewForCursor(state.activeEditorEl || el.editor);
  }

  function updateCounts(text) {
    const nb = getActiveNotebook();
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const pageCount = nb ? nb.pages.length : 1;
    el.wordCount.textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
    el.charCount.textContent = `${text.length} chars`;
    const mins = words === 0 ? 0 : Math.max(1, Math.ceil(words / 180));
    el.pageCountFooter.textContent = `${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`;
    if (el.readTime) el.readTime.textContent = `${mins} min read`;
  }

  function updateTypingModeUI() {
    if (state.marathiEnabled) {
      el.toggleMarathiBtn.className =
        'flex items-center gap-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-amber-900 dark:text-amber-200 transition hover:bg-amber-100 dark:hover:bg-amber-900/60';
      el.marathiStatusDot.className = 'inline-block h-2 w-2 rounded-full bg-amber-600 dark:bg-amber-400';
      el.marathiModeLabel.textContent = 'EN → मराठी: ON';
      el.marathiModeShort.textContent = 'मराठी';
      el.translitBar.classList.remove('opacity-50');
    } else {
      el.toggleMarathiBtn.className =
        'flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 transition hover:bg-stone-50 dark:hover:bg-stone-700';
      el.marathiStatusDot.className = 'inline-block h-2 w-2 rounded-full bg-stone-400';
      el.marathiModeLabel.textContent = 'EN → मराठी: OFF';
      el.marathiModeShort.textContent = 'EN';
      el.translitBar.classList.add('opacity-50');
    }
    el.instantModeLabel.textContent = state.instantMode ? 'Instant Keys' : 'Smart Word';
    el.mobInstantLabel.textContent = `Mode: ${state.instantMode ? 'Instant Keys' : 'Smart Word'}`;
  }

  // =========================================================================
  // 5. Real-Time Transliteration Interaction
  // =========================================================================
  function getCurrentLatinWordBounds(inputEl) {
    const pos = inputEl.selectionStart || 0;
    const text = inputEl.value;
    let start = pos;
    while (start > 0 && /[A-Za-z~]/.test(text[start - 1])) {
      start--;
    }
    return {
      start,
      end: pos,
      word: text.slice(start, pos)
    };
  }

  function replaceWordRange(inputEl, start, end, replacement, suffix = '') {
    const val = inputEl.value;
    const before = val.slice(0, start);
    const after = val.slice(end);
    inputEl.value = before + replacement + suffix + after;
    const newCursor = start + replacement.length + suffix.length;
    inputEl.setSelectionRange(newCursor, newCursor);
  }

  function insertTextAtCursor(inputEl, symbol) {
    const target = inputEl || state.activeEditorEl || el.editor;
    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;
    replaceWordRange(target, start, end, symbol, '');
    target.dispatchEvent(new Event('input', { bubbles: true }));
    target.focus();
  }

  function updateLivePreviewForCursor(targetEl = state.activeEditorEl || el.editor) {
    if (!state.marathiEnabled) {
      el.liveWordBuffer.textContent = 'English mode';
      el.suggestionChips.innerHTML = '';
      return;
    }

    const { word } = getCurrentLatinWordBounds(targetEl);
    if (!word) {
      el.liveWordBuffer.textContent = 'type in English...';
      el.suggestionChips.innerHTML =
        '<span class="rounded-md bg-amber-100/80 dark:bg-amber-900/40 px-2 py-0.5 font-medium text-amber-950 dark:text-amber-200 devanagari">मराठी</span>';
      return;
    }

    el.liveWordBuffer.textContent = word;
    const candidates = getMarathiCandidates(word);
    el.suggestionChips.innerHTML = '';

    candidates.forEach((cand, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `rounded-md px-2 py-0.5 font-medium devanagari transition ${
        idx === 0
          ? 'bg-amber-600 text-white hover:bg-amber-700'
          : 'bg-white dark:bg-stone-800 border border-amber-200 dark:border-stone-700 text-amber-950 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-700'
      }`;
      btn.textContent = cand;
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const bounds = getCurrentLatinWordBounds(targetEl);
        if (bounds.word) {
          replaceWordRange(targetEl, bounds.start, bounds.end, cand, ' ');
          targetEl.dispatchEvent(new Event('input', { bubbles: true }));
          targetEl.focus();
        }
      });
      el.suggestionChips.appendChild(btn);
    });

    if (/^[A-Za-z]+$/.test(word) && !translitCache.has(word)) {
      clearTimeout(remoteFetchTimer);
      remoteFetchTimer = setTimeout(async () => {
        const remote = await fetchGoogleMarathiCandidates(word);
        if (remote) {
          const currentBounds = getCurrentLatinWordBounds(targetEl);
          if (currentBounds.word === word) {
            updateLivePreviewForCursor(targetEl);
          }
        }
      }, 110);
    }
  }

  function handleSmartSpaceInput(targetEl, syncCallback) {
    if (!state.marathiEnabled) {
      updateLivePreviewForCursor(targetEl);
      return;
    }

    const pos = targetEl.selectionStart || 0;
    const text = targetEl.value;
    if (pos > 0) {
      const triggerChar = text[pos - 1];
      if (triggerChar === ' ' || triggerChar === '\u00A0' || ',.!?;:'.includes(triggerChar)) {
        let start = pos - 1;
        while (start > 0 && /[A-Za-z~]/.test(text[start - 1])) {
          start--;
        }
        const word = text.slice(start, pos - 1);
        if (word && /^[A-Za-z~]+$/.test(word)) {
          const candidates = getMarathiCandidates(word);
          if (candidates.length > 0) {
            const suffix = triggerChar === '.' && word.length > 1 ? '।' : (triggerChar === '\u00A0' ? ' ' : triggerChar);
            const chosen = candidates[0];
            replaceWordRange(targetEl, start, pos, chosen, suffix);
            if (syncCallback) syncCallback();
            updateLivePreviewForCursor(targetEl);

            if (/^[A-Za-z]+$/.test(word) && !translitCache.has(word) && !COMMON_WORDS[word.toLowerCase()]) {
              fetchGoogleMarathiCandidates(word).then((remote) => {
                if (remote && remote[0] && remote[0] !== chosen) {
                  const expectedSegment = chosen + suffix;
                  const currentVal = targetEl.value;
                  if (currentVal.slice(start, start + expectedSegment.length) === expectedSegment) {
                    const prevCursor = targetEl.selectionStart || 0;
                    targetEl.value =
                      currentVal.slice(0, start) +
                      remote[0] +
                      suffix +
                      currentVal.slice(start + expectedSegment.length);
                    const delta = remote[0].length - chosen.length;
                    targetEl.setSelectionRange(prevCursor + delta, prevCursor + delta);
                    if (syncCallback) syncCallback();
                    handleEditorStateChange(!state.a4Mode);
                  }
                }
              });
            }
            return;
          }
        }
      }
    }

    if (state.instantMode) {
      const { start, end, word } = getCurrentLatinWordBounds(targetEl);
      if (word && /[aeiouAEIOU]$/.test(word) && word.length >= 2) {
        const converted = transliteratePhonetic(word);
        if (converted && converted !== word && !/[A-Za-z]/.test(converted)) {
          replaceWordRange(targetEl, start, end, converted, '');
          if (syncCallback) syncCallback();
        }
      }
    }

    updateLivePreviewForCursor(targetEl);
  }

  // =========================================================================
  // 6. Notebook CRUD Operations
  // =========================================================================
  function createNotebook() {
    const now = new Date().toISOString();
    const nb = normalizeNotebook({
      id: createId(),
      title: `Notebook ${state.notebooks.length + 1}`,
      pages: [''],
      pinned: false,
      createdAt: now,
      updatedAt: now
    });
    state.notebooks.unshift(nb);
    state.activeId = nb.id;
    persistNotebooksLocally();
    renderSidebar();
    renderActiveNotebook();
    el.titleInput.focus();
    el.titleInput.select();
    scheduleGitHubSync();
    closeMobileSidebar();
    showToast('New notebook created');
  }

  function togglePinNotebook(id) {
    const nb = state.notebooks.find((n) => n.id === id);
    if (!nb) return;
    nb.pinned = !nb.pinned;
    persistNotebooksLocally();
    renderSidebar();
    scheduleGitHubSync();
    showToast(nb.pinned ? 'Notebook pinned' : 'Notebook unpinned');
  }

  function selectNotebook(id) {
    state.activeId = id;
    persistNotebooksLocally();
    renderSidebar();
    renderActiveNotebook();
  }

  function requestDeleteNotebook(id) {
    if (state.notebooks.length <= 1) {
      showToast('At least one notebook must remain');
      return;
    }
    state.pendingDeleteId = id;
    const nb = state.notebooks.find((n) => n.id === id);
    el.deleteModalText.textContent = `Delete "${nb?.title || 'Untitled Notebook'}"? Synced versions remain in your GitHub Gist history.`;
    el.deleteModal.classList.add('modal-open');
  }

  function confirmDeleteNotebook() {
    if (!state.pendingDeleteId) return;
    state.notebooks = state.notebooks.filter((n) => n.id !== state.pendingDeleteId);
    if (state.activeId === state.pendingDeleteId) {
      state.activeId = state.notebooks[0]?.id || null;
    }
    state.pendingDeleteId = null;
    el.deleteModal.classList.remove('modal-open');
    persistNotebooksLocally();
    renderSidebar();
    renderActiveNotebook();
    scheduleGitHubSync();
    showToast('Notebook deleted');
  }

  function handleEditorStateChange(syncFromFullEditor = true) {
    const nb = getActiveNotebook();
    if (!nb) return;
    nb.title = el.titleInput.value;
    if (syncFromFullEditor && !state.a4Mode) {
      nb.pages = [el.editor.value];
      nb.content = el.editor.value;
    }
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    updateCounts(nb.content);
    el.saveStatus.textContent = 'Saved locally';
    el.lastUpdatedLabel.textContent = 'Updated Just now';
    renderSidebar();
    scheduleGitHubSync();
  }

  // =========================================================================
  // 7. GitHub Gist Sync & Revision History
  // =========================================================================
  async function githubFetch(url, options = {}) {
    if (!state.ghToken) {
      throw new Error('No GitHub token configured');
    }
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${state.ghToken}`,
      ...(options.headers || {})
    };
    const res = await fetch(url, { ...options, headers });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || `GitHub API error (${res.status})`);
    }
    return res.json();
  }

  async function verifyGitHubConnection(showFeedback = false) {
    if (!state.ghToken) {
      updateGitHubSidebarUI();
      return false;
    }
    try {
      const user = await githubFetch('https://api.github.com/user');
      state.ghUser = user;
      if (!state.ghGistId) {
        await findOrCreateGist();
      }
      updateGitHubSidebarUI();
      if (showFeedback) {
        showGitHubFeedback(`Connected as @${user.login}`, false);
      }
      await loadGitHubHistory();
      return true;
    } catch (err) {
      state.ghUser = null;
      updateGitHubSidebarUI();
      if (showFeedback) {
        showGitHubFeedback(err.message || 'Failed to connect to GitHub', true);
      }
      return false;
    }
  }

  async function findOrCreateGist() {
    const gists = await githubFetch('https://api.github.com/gists?per_page=50');
    const existing = gists.find(
      (g) => g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME)
    );
    if (existing) {
      state.ghGistId = existing.id;
      safeStorageSet(STORAGE_KEY_GH_GIST_ID, existing.id);
      return existing.id;
    }

    const created = await githubFetch('https://api.github.com/gists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(
              {
                app: 'MarathiPad',
                syncedAt: new Date().toISOString(),
                notebooks: state.notebooks
              },
              null,
              2
            )
          }
        }
      })
    });
    state.ghGistId = created.id;
    safeStorageSet(STORAGE_KEY_GH_GIST_ID, created.id);
    return created.id;
  }

  async function syncToGitHub(silent = false) {
    if (!state.ghToken || state.isSyncing) return;
    state.isSyncing = true;
    el.ghSyncLabel.textContent = 'Syncing to GitHub...';
    el.saveStatus.textContent = 'Syncing...';

    try {
      if (!state.ghGistId) {
        await findOrCreateGist();
      }
      await githubFetch(`https://api.github.com/gists/${state.ghGistId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: GIST_DESCRIPTION,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(
                {
                  app: 'MarathiPad',
                  syncedAt: new Date().toISOString(),
                  notebooks: state.notebooks
                },
                null,
                2
              )
            }
          }
        })
      });
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      el.ghSyncLabel.textContent = `Synced at ${timeStr}`;
      el.saveStatus.textContent = 'Synced to GitHub';
      if (!silent) showToast('Notebooks synced to GitHub');
      if (el.githubModal.classList.contains('modal-open')) {
        await loadGitHubHistory();
      }
    } catch (err) {
      el.ghSyncLabel.textContent = 'Sync failed';
      el.saveStatus.textContent = 'Saved locally (sync error)';
      if (!silent) showToast(err.message || 'GitHub sync failed');
    } finally {
      state.isSyncing = false;
    }
  }

  async function pullFromGitHub(versionUrl = null) {
    if (!state.ghToken || !state.ghGistId) return;
    try {
      const targetUrl = versionUrl || `https://api.github.com/gists/${state.ghGistId}`;
      const gist = await githubFetch(targetUrl);
      const file = gist.files && gist.files[GIST_FILENAME];
      if (!file || !file.content) {
        throw new Error('No notebook data found in Gist');
      }
      const parsed = JSON.parse(file.content);
      if (Array.isArray(parsed.notebooks) && parsed.notebooks.length > 0) {
        state.notebooks = parsed.notebooks.map(normalizeNotebook);
        state.activeId = state.notebooks[0].id;
        persistNotebooksLocally();
        renderSidebar();
        renderActiveNotebook();
        showToast(versionUrl ? 'Restored version from GitHub history' : 'Pulled notebooks from GitHub');
        el.githubModal.classList.remove('modal-open');
      }
    } catch (err) {
      showToast(err.message || 'Failed to pull from GitHub');
    }
  }

  async function loadGitHubHistory() {
    if (!state.ghToken || !state.ghGistId) return;
    el.ghHistoryList.innerHTML = '<p class="text-xs text-stone-400">Loading GitHub commit history...</p>';
    try {
      const commits = await githubFetch(`https://api.github.com/gists/${state.ghGistId}/commits?per_page=15`);
      el.ghHistoryList.innerHTML = '';
      if (!Array.isArray(commits) || commits.length === 0) {
        el.ghHistoryList.innerHTML = '<p class="text-xs text-stone-400">No revision history yet.</p>';
        return;
      }

      commits.forEach((c, idx) => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between gap-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 px-3 py-2';

        const left = document.createElement('div');
        left.className = 'min-w-0';
        const dateStr = new Date(c.committed_at).toLocaleString('en-IN', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        });
        left.innerHTML = `
          <p class="text-xs font-medium text-stone-800 dark:text-stone-100">${idx === 0 ? 'Latest Snapshot' : 'Snapshot #' + (commits.length - idx)}</p>
          <p class="text-[11px] text-stone-500 dark:text-stone-400">${dateStr} • ${c.version.slice(0, 7)}</p>
        `;

        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'shrink-0 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-amber-900/40 hover:border-amber-300';
        restoreBtn.textContent = 'Restore';
        restoreBtn.addEventListener('click', () => {
          pullFromGitHub(`https://api.github.com/gists/${state.ghGistId}/${c.version}`);
        });

        row.appendChild(left);
        row.appendChild(restoreBtn);
        el.ghHistoryList.appendChild(row);
      });
    } catch (err) {
      el.ghHistoryList.innerHTML = `<p class="text-xs text-red-500">${err.message}</p>`;
    }
  }

  function scheduleGitHubSync() {
    if (!state.ghToken) return;
    clearTimeout(state.syncTimer);
    state.syncTimer = setTimeout(() => {
      syncToGitHub(true);
    }, 2500);
  }

  function updateGitHubSidebarUI() {
    if (state.ghUser) {
      el.ghUserLabel.textContent = `@${state.ghUser.login}`;
      el.ghSyncLabel.textContent = 'Connected to GitHub Gist';
      el.ghAvatarWrap.innerHTML = `<img src="${state.ghUser.avatar_url}" alt="${state.ghUser.login}" class="h-7 w-7 rounded-full object-cover" />`;
      el.openGithubModalBtn.textContent = 'Manage';
      el.ghQuickActions.classList.remove('hidden');
      el.ghConnectedSection.classList.remove('hidden');
    } else {
      el.ghUserLabel.textContent = 'GitHub Not Connected';
      el.ghSyncLabel.textContent = 'Local storage only';
      el.ghAvatarWrap.innerHTML = '<i data-lucide="github" class="h-4 w-4"></i>';
      el.openGithubModalBtn.textContent = 'Setup';
      el.ghQuickActions.classList.add('hidden');
      el.ghConnectedSection.classList.add('hidden');
      if (window.lucide) window.lucide.createIcons();
    }
  }

  function showGitHubFeedback(msg, isError) {
    el.ghModalFeedback.textContent = msg;
    el.ghModalFeedback.className = `text-xs ${isError ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'}`;
    el.ghModalFeedback.classList.remove('hidden');
  }

  // =========================================================================
  // 8. Sidebar Toggle, Copy/Export & Event Listeners
  // =========================================================================
  function isDesktop() {
    return window.innerWidth >= 768;
  }

  function openMobileSidebar() {
    el.sidebar.classList.remove('-translate-x-full');
    el.sidebarBackdrop.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    el.sidebar.classList.add('-translate-x-full');
    el.sidebarBackdrop.classList.add('hidden');
  }

  function toggleSidebar() {
    if (isDesktop()) {
      state.sidebarCollapsedDesktop = !state.sidebarCollapsedDesktop;
      applySidebarDesktopState();
    } else {
      if (el.sidebar.classList.contains('-translate-x-full')) {
        openMobileSidebar();
      } else {
        closeMobileSidebar();
      }
    }
  }

  async function copyActiveNote() {
    const nb = getActiveNotebook();
    const text = nb ? nb.content : el.editor.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        el.editor.select();
        document.execCommand('copy');
      }
      showToast('Copied note to clipboard');
    } catch (_) {
      el.editor.select();
      document.execCommand('copy');
      showToast('Copied note to clipboard');
    }
  }

  function exportActiveNote() {
    const nb = getActiveNotebook();
    const filename = (nb.title || 'marathi-note').replace(/[^a-z0-9\u0900-\u097F_-]+/gi, '_') + '.txt';
    const blob = new Blob([nb.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}`);
  }

  function initEvents() {
    el.toggleSidebarBtn.addEventListener('click', toggleSidebar);
    el.closeSidebarBtn.addEventListener('click', () => {
      if (isDesktop()) {
        state.sidebarCollapsedDesktop = true;
        applySidebarDesktopState();
      } else {
        closeMobileSidebar();
      }
    });
    el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    el.newNotebookBtn.addEventListener('click', createNotebook);
    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderSidebar();
    });

    el.titleInput.addEventListener('input', () => {
      handleSmartSpaceInput(el.titleInput);
      handleEditorStateChange(false);
    });
    el.titleInput.addEventListener('focus', () => updateLivePreviewForCursor(el.titleInput));

    el.editor.addEventListener('focus', () => {
      state.activeEditorEl = el.editor;
      updateLivePreviewForCursor(el.editor);
    });
    el.editor.addEventListener('input', () => {
      handleSmartSpaceInput(el.editor);
      handleEditorStateChange(true);
    });
    el.editor.addEventListener('click', () => updateLivePreviewForCursor(el.editor));
    el.editor.addEventListener('keyup', () => updateLivePreviewForCursor(el.editor));

    el.toggleMarathiBtn.addEventListener('click', () => {
      state.marathiEnabled = !state.marathiEnabled;
      updateTypingModeUI();
      updateLivePreviewForCursor();
      showToast(state.marathiEnabled ? 'English → Marathi typing ON' : 'English typing mode');
    });

    el.toggleLayoutBtn.addEventListener('click', () => {
      const nb = getActiveNotebook();
      if (nb && !state.a4Mode) {
        nb.pages = [el.editor.value];
      }
      state.a4Mode = !state.a4Mode;
      applyLayoutMode();
      showToast(state.a4Mode ? 'A4 Page format enabled' : 'Full Width mode enabled');
    });

    el.addPageBtn.addEventListener('click', addA4Page);
    el.bottomAddPageBtn.addEventListener('click', addA4Page);

    const toggleInstant = () => {
      state.instantMode = !state.instantMode;
      updateTypingModeUI();
      showToast(state.instantMode ? 'Instant Keystroke mode enabled' : 'Smart Word mode enabled');
    };
    el.toggleInstantBtn.addEventListener('click', toggleInstant);
    el.mobInstantBtn.addEventListener('click', () => {
      toggleInstant();
      el.moreActionsMenu.classList.add('hidden');
    });

    el.toggleThemeBtn.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      applyTheme();
      showToast(state.darkMode ? 'Dark theme enabled' : 'Light theme enabled');
    });

    const decFont = () => {
      if (state.fontSizeIdx > 0) {
        state.fontSizeIdx--;
        applyFontSize();
      }
    };
    const incFont = () => {
      if (state.fontSizeIdx < FONT_SIZES.length - 1) {
        state.fontSizeIdx++;
        applyFontSize();
      }
    };
    el.fontDecBtn.addEventListener('click', decFont);
    el.fontIncBtn.addEventListener('click', incFont);
    el.mobFontDecBtn.addEventListener('click', decFont);
    el.mobFontIncBtn.addEventListener('click', incFont);

    el.moreActionsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.moreActionsMenu.classList.toggle('hidden');
    });
    document.addEventListener('click', (e) => {
      if (!el.moreActionsMenu.contains(e.target) && e.target !== el.moreActionsBtn) {
        el.moreActionsMenu.classList.add('hidden');
      }
    });

    document.querySelectorAll('.quick-symbol-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sym = btn.getAttribute('data-symbol');
        if (sym) insertTextAtCursor(state.activeEditorEl || el.editor, sym);
      });
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        state.marathiEnabled = !state.marathiEnabled;
        updateTypingModeUI();
        updateLivePreviewForCursor();
        showToast(state.marathiEnabled ? 'English → Marathi typing ON' : 'English typing mode');
      }
    });

    el.copyNoteBtn.addEventListener('click', copyActiveNote);
    el.mobCopyBtn.addEventListener('click', () => {
      copyActiveNote();
      el.moreActionsMenu.classList.add('hidden');
    });

    el.downloadNoteBtn.addEventListener('click', exportActiveNote);
    el.mobExportBtn.addEventListener('click', () => {
      exportActiveNote();
      el.moreActionsMenu.classList.add('hidden');
    });

    el.printNoteBtn.addEventListener('click', () => window.print());
    el.mobPrintBtn.addEventListener('click', () => {
      el.moreActionsMenu.classList.add('hidden');
      window.print();
    });

    el.openGuideBtn.addEventListener('click', () => el.guideModal.classList.add('modal-open'));
    el.mobGuideBtn.addEventListener('click', () => {
      el.moreActionsMenu.classList.add('hidden');
      el.guideModal.classList.add('modal-open');
    });
    el.closeGuideModalBtn.addEventListener('click', () => el.guideModal.classList.remove('modal-open'));
    el.guideModal.addEventListener('click', (e) => {
      if (e.target === el.guideModal) el.guideModal.classList.remove('modal-open');
    });

    el.cancelDeleteBtn.addEventListener('click', () => {
      state.pendingDeleteId = null;
      el.deleteModal.classList.remove('modal-open');
    });
    el.confirmDeleteBtn.addEventListener('click', confirmDeleteNotebook);
    el.deleteModal.addEventListener('click', (e) => {
      if (e.target === el.deleteModal) {
        state.pendingDeleteId = null;
        el.deleteModal.classList.remove('modal-open');
      }
    });

    const openGhModal = () => {
      el.ghTokenInput.value = state.ghToken || '';
      el.ghModalFeedback.classList.add('hidden');
      el.githubModal.classList.add('modal-open');
      if (state.ghUser) loadGitHubHistory();
    };
    el.openGithubModalBtn.addEventListener('click', openGhModal);
    el.viewHistoryBtn.addEventListener('click', openGhModal);
    el.closeGithubModalBtn.addEventListener('click', () => el.githubModal.classList.remove('modal-open'));
    el.githubModal.addEventListener('click', (e) => {
      if (e.target === el.githubModal) el.githubModal.classList.remove('modal-open');
    });

    el.saveGhTokenBtn.addEventListener('click', async () => {
      const token = el.ghTokenInput.value.trim();
      if (!token) {
        showGitHubFeedback('Please enter a GitHub Personal Access Token', true);
        return;
      }
      state.ghToken = token;
      safeStorageSet(STORAGE_KEY_GH_TOKEN, token);
      showGitHubFeedback('Connecting to GitHub...', false);
      const ok = await verifyGitHubConnection(true);
      if (ok) {
        await syncToGitHub(true);
      }
    });

    el.syncNowBtn.addEventListener('click', () => syncToGitHub(false));
    el.pullFromGhBtn.addEventListener('click', () => pullFromGitHub());
    el.disconnectGhBtn.addEventListener('click', () => {
      state.ghToken = '';
      state.ghGistId = '';
      state.ghUser = null;
      safeStorageRemove(STORAGE_KEY_GH_TOKEN);
      safeStorageRemove(STORAGE_KEY_GH_GIST_ID);
      el.ghTokenInput.value = '';
      updateGitHubSidebarUI();
      showGitHubFeedback('Disconnected from GitHub', false);
    });
  }

  // =========================================================================
  // 9. Boot
  // =========================================================================
  function init() {
    loadInitialNotebooks();
    initEvents();
    applyTheme();
    applySidebarDesktopState();
    applyFontSize();
    updateTypingModeUI();
    renderSidebar();
    renderActiveNotebook();
    if (window.lucide) {
      window.lucide.createIcons();
    }
    if (state.ghToken) {
      verifyGitHubConnection(false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
