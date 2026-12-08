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
  const SUPPORTED_LANGUAGES = {
    mr: { name: 'Marathi', native: 'मराठी', inputTools: 'mr-t-i0-und' },
    hi: { name: 'Hindi', native: 'हिंदी', inputTools: 'hi-t-i0-und' },
    gu: { name: 'Gujarati', native: 'ગુજરાતી', inputTools: 'gu-t-i0-und' },
    bn: { name: 'Bengali', native: 'বাংলা', inputTools: 'bn-t-i0-und' },
    ta: { name: 'Tamil', native: 'தமிழ்', inputTools: 'ta-t-i0-und' },
    te: { name: 'Telugu', native: 'తెలుగు', inputTools: 'te-t-i0-und' },
    kn: { name: 'Kannada', native: 'ಕನ್ನಡ', inputTools: 'kn-t-i0-und' },
    ml: { name: 'Malayalam', native: 'മലയാളം', inputTools: 'ml-t-i0-und' },
    pa: { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', inputTools: 'pa-t-i0-und' },
    ur: { name: 'Urdu', native: 'اردو', inputTools: 'ur-t-i0-und' },
    en: { name: 'English', native: 'English', inputTools: null }
  };

  async function fetchTransliterationCandidates(word, language = state.language) {
    const clean = word.trim();
    if (!clean || !/^[A-Za-z]+$/.test(clean)) return null;
    const languageInfo = SUPPORTED_LANGUAGES[language];
    if (!languageInfo?.inputTools) return null;
    const cacheKey = `${language}:${clean}`;
    if (translitCache.has(cacheKey)) return translitCache.get(cacheKey);

    try {
      const url = `https://inputtools.google.com/request?text=${encodeURIComponent(clean)}&itc=${languageInfo.inputTools}&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data[0] === 'SUCCESS' && Array.isArray(data[1]) && data[1][0] && Array.isArray(data[1][0][1])) {
        const list = data[1][0][1].filter(Boolean);
        if (list.length > 0) {
          translitCache.set(cacheKey, list);
          return list;
        }
      }
    } catch (_) {}
    return null;
  }

  function getTransliterationCandidates(word, language = state.language) {
    if (!word) return [];
    const clean = word.trim();
    if (!clean) return [];
    const lower = clean.toLowerCase();
    const candidates = [];
    const cacheKey = `${language}:${clean}`;

    if (translitCache.has(cacheKey)) {
      translitCache.get(cacheKey).forEach((w) => {
        if (!candidates.includes(w)) candidates.push(w);
      });
    }

    if (language === 'mr') {
      const localWords = COMMON_WORDS[clean] || COMMON_WORDS[lower] || [];
      localWords.forEach((candidate) => {
        if (!candidates.includes(candidate)) candidates.push(candidate);
      });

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
    }

    return candidates.slice(0, 4);
  }

  // =========================================================================
  // 2. HTML/Plain Text & Storage Helpers
  // =========================================================================
  const STORAGE_KEY_NOTEBOOKS = 'marathipad_notebooks_v1';
  const STORAGE_KEY_ACTIVE_ID = 'marathipad_active_id_v1';
  const STORAGE_KEY_LANGUAGE = 'marathipad_language_v1';
  const STORAGE_KEY_THEME = 'marathipad_theme_v1';
  const STORAGE_KEY_FONT_SIZE = 'marathipad_fontsize_v1';
  const STORAGE_KEY_FONT_FAMILY = 'marathipad_fontfamily_v1';
  const STORAGE_KEY_LAYOUT = 'marathipad_layout_v1';
  const STORAGE_KEY_SIDEBAR_COLLAPSED = 'marathipad_sidebar_collapsed_v1';
  const STORAGE_KEY_CLOUD_OWNER = 'lipipad_cloud_owner_v1';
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

  function getUserStorageKey(key, userId) {
    return `${key}_user_${userId}`;
  }

  function removeLegacyGitHubSettings() {
    try {
      localStorage.removeItem('marathipad_gh_token_v1');
      localStorage.removeItem('marathipad_gh_gist_id_v1');
    } catch (_) {}
  }

  function createId() {
    return 'nb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function escapeHtml(text) {
    return (text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
  }

  function htmlToPlainText(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.innerText || tmp.textContent || '').replace(/\u00A0/g, ' ');
  }

  function setEditorContent(editorEl, storedValue) {
    const val = storedValue || '';
    if (/<[a-z][\s\S]*>/i.test(val)) {
      editorEl.innerHTML = val;
    } else {
      editorEl.innerHTML = escapeHtml(val);
    }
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
  const savedLanguage = safeStorageGet(STORAGE_KEY_LANGUAGE, 'mr');

  const state = {
    notebooks: [],
    activeId: null,
    marathiEnabled: true,
    instantMode: false,
    darkMode: savedTheme ? savedTheme === 'dark' : prefersDark,
    a4Mode: safeStorageGet(STORAGE_KEY_LAYOUT) === 'a4',
    sidebarCollapsedDesktop: safeStorageGet(STORAGE_KEY_SIDEBAR_COLLAPSED) === 'true',
    language: SUPPORTED_LANGUAGES[savedLanguage] ? savedLanguage : 'mr',
    activeEditorEl: null,
    fontSize: safeStorageGet(STORAGE_KEY_FONT_SIZE, '18px'),
    fontFamily: safeStorageGet(STORAGE_KEY_FONT_FAMILY, 'Noto Sans Devanagari, Inter, sans-serif'),
    searchQuery: '',
    pendingDeleteId: null,
    pendingConversion: null,
    authUser: null,
    authAvailable: false,
    authMode: 'signin',
    isAdmin: false,
    cloudReady: false,
    cloudReadyUserId: null,
    authLoadingUserId: null,
    authRequestId: 0
  };

  let supabaseClient = null;
  let cloudSyncTimer = null;
  let cloudSyncInProgress = false;
  let cloudSyncQueued = false;
  let activityHeartbeatTimer = null;

  function normalizeNotebook(nb) {
    if (!Array.isArray(nb.pages) || nb.pages.length === 0) {
      nb.pages = [nb.content || ''];
    }
    nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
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
            'नमस्कार! <b>LIPIPAD</b> मध्ये आपले स्वागत आहे.<br><br>Type in English and press Space to write in your selected language.<br>Example: type "namaskar" + Space to write नमस्कार.<br><br>Choose a language above to update typing and writing direction.'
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
    let saved = safeStorageSet(STORAGE_KEY_NOTEBOOKS, JSON.stringify(state.notebooks));
    if (state.activeId) {
      saved = safeStorageSet(STORAGE_KEY_ACTIVE_ID, state.activeId) && saved;
    }
    const cacheOwner = state.authUser?.id || safeStorageGet(STORAGE_KEY_CLOUD_OWNER, '');
    if (cacheOwner) {
      saved = safeStorageSet(getUserStorageKey(STORAGE_KEY_NOTEBOOKS, cacheOwner), JSON.stringify(state.notebooks)) && saved;
      if (state.activeId) {
        saved = safeStorageSet(getUserStorageKey(STORAGE_KEY_ACTIVE_ID, cacheOwner), state.activeId) && saved;
      }
    }
    if (el.saveStatus) {
      el.saveStatus.textContent = saved ? 'Saved locally' : 'Local save failed';
      el.saveStatus.classList.toggle('text-red-600', !saved);
      el.saveStatus.classList.toggle('dark:text-red-400', !saved);
    }
    if (state.cloudReady) scheduleCloudSync();
    return saved;
  }

  function getActiveNotebook() {
    return state.notebooks.find((n) => n.id === state.activeId) || state.notebooks[0];
  }

  function readUserNotebookCache(userId) {
    const raw = safeStorageGet(getUserStorageKey(STORAGE_KEY_NOTEBOOKS, userId));
    if (!raw) return { notebooks: [], activeId: null };
    try {
      const notebooks = JSON.parse(raw);
      return {
        notebooks: Array.isArray(notebooks) ? notebooks.map(normalizeNotebook) : [],
        activeId: safeStorageGet(getUserStorageKey(STORAGE_KEY_ACTIVE_ID, userId))
      };
    } catch (_) {
      return { notebooks: [], activeId: null };
    }
  }

  function showAuthFeedback(message, isError = false) {
    el.authFeedback.textContent = message;
    el.authFeedback.className = `text-xs ${isError ? 'text-red-600 dark:text-red-400' : 'text-stone-600 dark:text-stone-300'}`;
    el.authFeedback.classList.remove('hidden');
  }

  function setAuthMode(mode) {
    state.authMode = mode;
    const isSignIn = mode === 'signin';
    const isSignUp = mode === 'signup';
    const isRecovery = mode === 'recovery';
    el.authSignInTab.className = isSignIn
      ? 'rounded-md bg-white dark:bg-stone-700 px-3 py-2 text-xs font-semibold text-stone-800 dark:text-stone-100 shadow-sm'
      : 'rounded-md px-3 py-2 text-xs font-semibold text-stone-600 dark:text-stone-300';
    el.authSignUpTab.className = isSignUp
      ? 'rounded-md bg-white dark:bg-stone-700 px-3 py-2 text-xs font-semibold text-stone-800 dark:text-stone-100 shadow-sm'
      : 'rounded-md px-3 py-2 text-xs font-semibold text-stone-600 dark:text-stone-300';
    el.authSignInTab.setAttribute('aria-pressed', String(isSignIn));
    el.authSignUpTab.setAttribute('aria-pressed', String(isSignUp));
    el.authModeTabs.classList.toggle('hidden', isRecovery);
    el.authConfirmPasswordWrap.classList.toggle('hidden', !isSignUp && !isRecovery);
    el.authConfirmPasswordInput.required = isSignUp || isRecovery;
    el.authConfirmPasswordInput.value = '';
    el.authResetPasswordBtn.classList.toggle('hidden', !isSignIn);
    el.closeAuthModalBtn.disabled = isRecovery;
    el.authModalTitle.textContent = isSignIn ? 'Sign in to sync' : isSignUp ? 'Create your account' : 'Choose a new password';
    el.authSubmitBtn.textContent = isSignIn ? 'Sign in' : isSignUp ? 'Create account' : 'Update password';
    el.authPasswordInput.autocomplete = isSignIn ? 'current-password' : 'new-password';
  }

  function updateAccountUI() {
    const signedIn = Boolean(state.authUser);
    const loading = Boolean(state.authLoadingUserId);
    el.accountSignedOut.classList.toggle('hidden', signedIn);
    el.accountSignedIn.classList.toggle('hidden', !signedIn);
    el.adminDashboardBtn.classList.toggle('hidden', !state.isAdmin);
    el.openAsGuestBtn.querySelector('span').textContent = signedIn ? 'Open LipiPad' : 'Open as guest';
    el.welcomeSignInBtn.classList.toggle('hidden', signedIn);
    el.welcomeCreateAccountBtn.classList.toggle('hidden', signedIn);
    el.newNotebookBtn.disabled = loading;
    el.titleInput.disabled = loading;
    el.editor.contentEditable = String(!loading);
    document.querySelectorAll('.a4-page-editor').forEach((editor) => {
      editor.contentEditable = String(!loading);
    });
    if (signedIn) {
      el.accountEmailLabel.textContent = state.authUser.email || 'Signed in';
      return;
    }
    el.openAuthModalBtn.disabled = !state.authAvailable;
    el.openAuthModalBtn.title = state.authAvailable ? 'Sign in to sync notebooks across devices' : 'Configure Supabase to enable accounts';
    el.accountLocalStatus.textContent = state.authAvailable ? 'Saved on this device' : 'Cloud sync needs Supabase setup';
  }

  function mergeNotebookCollections(localNotebooks, cloudNotebooks) {
    const merged = new Map();
    const importableLocal = cloudNotebooks.length > 0
      ? localNotebooks.filter((notebook) => !isUntouchedStarterNotebook(notebook))
      : localNotebooks;
    [...importableLocal, ...cloudNotebooks].forEach((rawNotebook) => {
      if (!rawNotebook || typeof rawNotebook.id !== 'string') return;
      const notebook = normalizeNotebook({ ...rawNotebook });
      const current = merged.get(notebook.id);
      const currentTime = Date.parse(current?.updatedAt || '') || 0;
      const incomingTime = Date.parse(notebook.updatedAt || '') || 0;
      if (!current || incomingTime >= currentTime) merged.set(notebook.id, notebook);
    });
    return [...merged.values()];
  }

  function isUntouchedStarterNotebook(notebook) {
    if (notebook.isStarter) return true;
    const created = Date.parse(notebook.createdAt || '') || 0;
    const updated = Date.parse(notebook.updatedAt || '') || 0;
    return notebook.title === 'माझी पहिली वही (Welcome)'
      && created > 0
      && created === updated
      && /LIPIPAD|मराठीPad/.test(notebook.content || '');
  }

  // =========================================================================
  // 3. DOM Elements
  // =========================================================================
  const el = {
    app: document.getElementById('app'),
    welcomeScreen: document.getElementById('welcome-screen'),
    openAsGuestBtn: document.getElementById('open-as-guest-btn'),
    welcomeSignInBtn: document.getElementById('welcome-sign-in-btn'),
    welcomeCreateAccountBtn: document.getElementById('welcome-create-account-btn'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    toggleSidebarBtn: document.getElementById('toggle-sidebar-btn'),
    closeSidebarBtn: document.getElementById('close-sidebar-btn'),
    newNotebookBtn: document.getElementById('new-notebook-btn'),
    searchInput: document.getElementById('search-notebooks-input'),
    notebookList: document.getElementById('notebook-list'),
    accountSignedOut: document.getElementById('account-signed-out'),
    accountSignedIn: document.getElementById('account-signed-in'),
    accountLocalStatus: document.getElementById('account-local-status'),
    accountEmailLabel: document.getElementById('account-email-label'),
    cloudSyncStatus: document.getElementById('cloud-sync-status'),
    cloudSyncNowBtn: document.getElementById('cloud-sync-now-btn'),
    adminDashboardBtn: document.getElementById('admin-dashboard-btn'),
    adminModal: document.getElementById('admin-modal'),
    closeAdminModalBtn: document.getElementById('close-admin-modal-btn'),
    adminDashboardStatus: document.getElementById('admin-dashboard-status'),
    adminTotalUsers: document.getElementById('admin-total-users'),
    adminActiveUsers: document.getElementById('admin-active-users'),
    adminGuestSessions: document.getElementById('admin-guest-sessions'),
    adminUsersTable: document.getElementById('admin-users-table'),
    refreshAdminBtn: document.getElementById('refresh-admin-btn'),
    openAuthModalBtn: document.getElementById('open-auth-modal-btn'),
    signOutBtn: document.getElementById('sign-out-btn'),
    authModal: document.getElementById('auth-modal'),
    closeAuthModalBtn: document.getElementById('close-auth-modal-btn'),
    authForm: document.getElementById('auth-form'),
    authModalTitle: document.getElementById('auth-modal-title'),
    authModeTabs: document.getElementById('auth-mode-tabs'),
    authSignInTab: document.getElementById('auth-sign-in-tab'),
    authSignUpTab: document.getElementById('auth-sign-up-tab'),
    authEmailInput: document.getElementById('auth-email-input'),
    authPasswordInput: document.getElementById('auth-password-input'),
    authConfirmPasswordWrap: document.getElementById('auth-confirm-password-wrap'),
    authConfirmPasswordInput: document.getElementById('auth-confirm-password-input'),
    authSubmitBtn: document.getElementById('auth-submit-btn'),
    authResetPasswordBtn: document.getElementById('auth-reset-password-btn'),
    authFeedback: document.getElementById('auth-feedback'),
    titleInput: document.getElementById('notebook-title-input'),
    fullwidthContainer: document.getElementById('fullwidth-container'),
    a4PagesContainer: document.getElementById('a4-pages-container'),
    a4PagesList: document.getElementById('a4-pages-list'),
    bottomAddPageBtn: document.getElementById('bottom-add-page-btn'),
    editor: document.getElementById('note-editor'),
    targetLanguageSelect: document.getElementById('target-language-select'),
    translateNoteBtn: document.getElementById('translate-note-btn'),
    conversionStatus: document.getElementById('conversion-status'),
    conversionPreviewModal: document.getElementById('conversion-preview-modal'),
    conversionPreviewDescription: document.getElementById('conversion-preview-description'),
    conversionPreviewOutput: document.getElementById('conversion-preview-output'),
    closeConversionPreviewBtn: document.getElementById('close-conversion-preview-btn'),
    closeConversionBtn: document.getElementById('close-conversion-btn'),
    copyConversionBtn: document.getElementById('copy-conversion-btn'),
    replaceNoteBtn: document.getElementById('replace-note-btn'),
    undoBtn: document.getElementById('undo-btn'),
    redoBtn: document.getElementById('redo-btn'),
    selectAllBtn: document.getElementById('select-all-btn'),
    clearNoteBtn: document.getElementById('clear-note-btn'),
    fontFamilySelect: document.getElementById('font-family-select'),
    fontSizeSelect: document.getElementById('font-size-select'),
    textColorInput: document.getElementById('text-color-input'),
    textColorIndicator: document.getElementById('text-color-indicator'),
    highlightColorInput: document.getElementById('highlight-color-input'),
    toggleMarathiBtn: document.getElementById('toggle-marathi-btn'),
    marathiStatusDot: document.getElementById('marathi-status-dot'),
    marathiModeLabel: document.getElementById('marathi-mode-label'),
    marathiModeShort: document.getElementById('marathi-mode-short'),
    toggleLayoutBtn: document.getElementById('toggle-layout-btn'),
    layoutModeLabel: document.getElementById('layout-mode-label'),
    addPageBtn: document.getElementById('add-page-btn'),
    toggleInstantBtn: document.getElementById('toggle-instant-btn'),
    instantModeLabel: document.getElementById('instant-mode-label'),
    toggleThemeBtn: document.getElementById('toggle-theme-btn'),
    themeIconMoon: document.getElementById('theme-icon-moon'),
    themeIconSun: document.getElementById('theme-icon-sun'),
    moreActionsBtn: document.getElementById('more-actions-btn'),
    moreActionsMenu: document.getElementById('more-actions-menu'),
    mobUndoBtn: document.getElementById('mob-undo-btn'),
    mobRedoBtn: document.getElementById('mob-redo-btn'),
    mobSelectAllBtn: document.getElementById('mob-select-all-btn'),
    mobClearNoteBtn: document.getElementById('mob-clear-note-btn'),
    mobInstantBtn: document.getElementById('mob-instant-btn'),
    mobInstantLabel: document.getElementById('mob-instant-label'),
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

  function scheduleCloudSync() {
    if (!supabaseClient || !state.authUser || !state.cloudReady) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => syncNotebooksToCloud(), 900);
  }

  async function syncNotebooksToCloud() {
    if (!supabaseClient || !state.authUser || !state.cloudReady) return false;
    if (cloudSyncInProgress) {
      cloudSyncQueued = true;
      return false;
    }

    cloudSyncInProgress = true;
    const userId = state.authUser.id;
    const payload = {
      user_id: userId,
      notebooks: state.notebooks,
      active_id: state.activeId,
      updated_at: new Date().toISOString()
    };
    el.cloudSyncStatus.textContent = 'Syncing notebooks…';
    try {
      const { error } = await supabaseClient
        .from('user_notebooks')
        .upsert(payload, { onConflict: 'user_id' });
      if (error) throw error;
      if (state.authUser?.id === userId) {
        el.cloudSyncStatus.textContent = 'Synced across your devices';
        el.saveStatus.textContent = 'Synced to cloud';
      }
      return true;
    } catch (error) {
      if (state.authUser?.id === userId) {
        el.cloudSyncStatus.textContent = 'Sync failed; changes remain on this device';
        el.saveStatus.textContent = 'Saved locally; cloud sync failed';
      }
      console.error('LipiPad cloud sync failed:', error);
      return false;
    } finally {
      cloudSyncInProgress = false;
      if (cloudSyncQueued) {
        cloudSyncQueued = false;
        scheduleCloudSync();
      }
    }
  }

  async function loadCloudNotebooksForUser(user) {
    if (!supabaseClient || !user) return;
    if (state.authLoadingUserId === user.id) return;
    const requestId = ++state.authRequestId;
    state.authLoadingUserId = user.id;
    state.cloudReady = false;
    state.cloudReadyUserId = null;
    updateAccountUI();
    el.cloudSyncStatus.textContent = 'Loading your notebooks…';

    const cachedOwner = safeStorageGet(STORAGE_KEY_CLOUD_OWNER, '');
    if (cachedOwner && cachedOwner !== user.id) {
      const userCache = readUserNotebookCache(user.id);
      state.notebooks = userCache.notebooks;
      state.activeId = userCache.activeId && state.notebooks.some((notebook) => notebook.id === userCache.activeId)
        ? userCache.activeId
        : state.notebooks[0]?.id || null;
      el.titleInput.value = state.notebooks.find((notebook) => notebook.id === state.activeId)?.title || '';
      el.editor.replaceChildren();
      el.a4PagesList.replaceChildren();
      state.activeEditorEl = el.editor;
      renderSidebar();
      renderActiveNotebook();
      updateCounts(getActiveNotebook()?.content || '');
    }

    try {
      const { data, error } = await supabaseClient
        .from('user_notebooks')
        .select('notebooks, active_id')
        .eq('user_id', user.id)
        .maybeSingle();
      if (error) throw error;
      if (requestId !== state.authRequestId || state.authUser?.id !== user.id) return;

      const currentCacheOwner = safeStorageGet(STORAGE_KEY_CLOUD_OWNER, '');
      const canImportLocal = !currentCacheOwner || currentCacheOwner === user.id;
      const userCache = readUserNotebookCache(user.id);
      const localNotebooks = canImportLocal ? state.notebooks : userCache.notebooks;
      const cloudNotebooks = Array.isArray(data?.notebooks) ? data.notebooks : [];
      state.notebooks = mergeNotebookCollections(localNotebooks, cloudNotebooks);

      const localActiveId = canImportLocal ? state.activeId : userCache.activeId;
      const activeIdCandidates = [localActiveId, data?.active_id];
      state.activeId = activeIdCandidates.find((id) => state.notebooks.some((notebook) => notebook.id === id))
        || state.notebooks[0]?.id
        || null;

      safeStorageSet(STORAGE_KEY_CLOUD_OWNER, user.id);
      persistNotebooksLocally();
      renderSidebar();
      renderActiveNotebook();
      state.authLoadingUserId = null;
      state.cloudReady = true;
      state.cloudReadyUserId = user.id;
      updateAccountUI();

      if (state.notebooks.length === 0) {
        createNotebook();
      } else {
        await syncNotebooksToCloud();
      }
    } catch (error) {
      if (requestId !== state.authRequestId || state.authUser?.id !== user.id) return;
      state.authLoadingUserId = null;
      state.cloudReady = false;
      state.cloudReadyUserId = null;
      updateAccountUI();
      el.cloudSyncStatus.textContent = 'Could not load cloud notebooks; local notes are safe';
      console.error('LipiPad cloud load failed:', error);
    }
  }

  async function handleAuthSession(session, eventType = '') {
    const user = session?.user || null;
    if (!user) {
      state.authRequestId += 1;
      state.authUser = null;
      state.isAdmin = false;
      state.authLoadingUserId = null;
      state.cloudReady = false;
      state.cloudReadyUserId = null;
      clearInterval(activityHeartbeatTimer);
      el.adminModal.classList.remove('modal-open');
      updateAccountUI();
      return;
    }

    state.authUser = user;
    startActivityHeartbeat();
    verifyAdminAccess();
    const cachedOwner = safeStorageGet(STORAGE_KEY_CLOUD_OWNER, '');
    if (cachedOwner && cachedOwner !== user.id) {
      state.notebooks = [];
      state.activeId = null;
      el.titleInput.value = '';
      el.editor.replaceChildren();
      el.a4PagesList.replaceChildren();
      state.activeEditorEl = el.editor;
      renderSidebar();
      updateCounts('');
    }
    updateAccountUI();
    if (eventType === 'SIGNED_IN') el.authModal.classList.remove('modal-open');
    if (eventType === 'PASSWORD_RECOVERY') {
      setAuthMode('recovery');
      el.authFeedback.classList.add('hidden');
      el.authModal.classList.add('modal-open');
    }
    if (state.cloudReady && state.cloudReadyUserId === user.id) return;
    await loadCloudNotebooksForUser(user);
  }

  async function initializeSupabaseAuth() {
    const config = window.LIPIPAD_SUPABASE_CONFIG;
    const validConfig = config
      && typeof config.url === 'string'
      && config.url.startsWith('https://')
      && typeof config.anonKey === 'string'
      && config.anonKey.length > 20
      && !config.anonKey.includes('YOUR_');

    if (!validConfig || !window.supabase?.createClient) {
      state.authAvailable = false;
      updateAccountUI();
      return;
    }

    try {
      supabaseClient = window.supabase.createClient(config.url, config.anonKey);
      state.authAvailable = true;
      updateAccountUI();
      supabaseClient.auth.onAuthStateChange((event, session) => {
        window.setTimeout(() => handleAuthSession(session, event), 0);
      });
      window.addEventListener('online', () => {
        if (state.authUser && !state.cloudReady) loadCloudNotebooksForUser(state.authUser);
        else scheduleCloudSync();
      });

      const { data, error } = await supabaseClient.auth.getSession();
      if (error) throw error;
      await handleAuthSession(data.session);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && state.authUser && state.cloudReady) {
          clearTimeout(cloudSyncTimer);
          loadCloudNotebooksForUser(state.authUser);
        }
      });
    } catch (error) {
      state.authAvailable = Boolean(supabaseClient);
      updateAccountUI();
      el.accountLocalStatus.textContent = state.authAvailable ? 'Could not connect to Supabase' : 'Cloud sync needs Supabase setup';
      console.error('LipiPad auth initialization failed:', error);
    }
  }

  async function trackGuestSession() {
    if (!supabaseClient || state.authUser) return;
    let sessionId;
    try {
      sessionId = sessionStorage.getItem('lipipad_guest_session_v1');
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        sessionStorage.setItem('lipipad_guest_session_v1', sessionId);
      }
    } catch (_) {
      sessionId = crypto.randomUUID();
    }
    try {
      await supabaseClient.functions.invoke('lipipad-usage', {
        body: { action: 'guest_visit', session_id: sessionId }
      });
    } catch (error) {
      console.warn('LipiPad guest analytics unavailable:', error);
    }
  }

  async function sendActivityHeartbeat() {
    if (!supabaseClient || !state.authUser || document.hidden) return;
    const { error } = await supabaseClient.functions.invoke('lipipad-usage', {
      body: { action: 'heartbeat' }
    });
    if (error) console.warn('LipiPad activity heartbeat failed:', error.message);
  }

  function startActivityHeartbeat() {
    clearInterval(activityHeartbeatTimer);
    if (!state.authUser) return;
    sendActivityHeartbeat();
    activityHeartbeatTimer = setInterval(sendActivityHeartbeat, 60_000);
  }

  async function verifyAdminAccess() {
    const userId = state.authUser?.id;
    state.isAdmin = false;
    updateAccountUI();
    if (!supabaseClient || !userId) return;
    const { data, error } = await supabaseClient.functions.invoke('lipipad-usage', {
      body: { action: 'is_admin' }
    });
    if (error || state.authUser?.id !== userId) return;
    state.isAdmin = data?.is_admin === true;
    updateAccountUI();
  }

  function formatAdminDate(value) {
    if (!value) return 'Never';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Unknown' : date.toLocaleString();
  }

  async function loadAdminDashboard() {
    if (!supabaseClient || !state.isAdmin) {
      el.adminDashboardStatus.textContent = 'Admin access denied.';
      return;
    }
    el.adminDashboardStatus.textContent = 'Loading current usage…';
    el.refreshAdminBtn.disabled = true;
    try {
      const { data, error } = await supabaseClient.functions.invoke('lipipad-usage', {
        body: { action: 'admin_stats' }
      });
      if (error) throw error;
      if (!state.isAdmin) return;
      el.adminTotalUsers.textContent = String(data.total_users ?? 0);
      el.adminActiveUsers.textContent = String(data.active_users_5m ?? 0);
      el.adminGuestSessions.textContent = String(data.guest_sessions ?? 0);
      el.adminUsersTable.replaceChildren();
      for (const user of data.recent_users || []) {
        const row = document.createElement('tr');
        [user.email, formatAdminDate(user.created_at), formatAdminDate(user.last_sign_in_at), user.active ? 'Active' : 'Not active'].forEach((value) => {
          const cell = document.createElement('td');
          cell.className = 'py-2 pr-3 text-stone-700 dark:text-stone-200';
          cell.textContent = value;
          row.appendChild(cell);
        });
        el.adminUsersTable.appendChild(row);
      }
      el.adminDashboardStatus.textContent = `Updated ${formatAdminDate(data.generated_at)}. Showing up to 100 newest accounts.`;
    } catch (error) {
      el.adminDashboardStatus.textContent = error.message || 'Could not load usage data.';
    } finally {
      el.refreshAdminBtn.disabled = false;
    }
  }

  function openAdminDashboard() {
    if (!state.isAdmin) return;
    el.adminModal.classList.add('modal-open');
    loadAdminDashboard();
  }

  function openWritingApp({ guest = false, authMode = null } = {}) {
    el.welcomeScreen.classList.add('hidden');
    el.app.classList.remove('hidden');
    el.app.classList.add('flex');
    if (guest) trackGuestSession();
    if (authMode) {
      setAuthMode(authMode);
      el.authFeedback.classList.add('hidden');
      el.authModal.classList.add('modal-open');
      el.authEmailInput.focus();
    }
  }

  // =========================================================================
  // 4. Theme, Sidebar, Font Styling & Layout Rendering
  // =========================================================================
  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.darkMode);
    el.toggleThemeBtn.setAttribute('aria-pressed', String(state.darkMode));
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

  function applyEditorTypography() {
    el.editor.style.fontSize = state.fontSize;
    el.editor.style.fontFamily = state.fontFamily;
    document.querySelectorAll('.a4-page-editor').forEach((ed) => {
      ed.style.fontSize = state.fontSize;
      ed.style.fontFamily = state.fontFamily;
    });
    el.fontSizeSelect.value = state.fontSize;
    el.fontFamilySelect.value = state.fontFamily;
    safeStorageSet(STORAGE_KEY_FONT_SIZE, state.fontSize);
    safeStorageSet(STORAGE_KEY_FONT_FAMILY, state.fontFamily);
    applyLanguageLayout();
  }

  function updateFormatToolbarState() {
    document.querySelectorAll('.fmt-btn[data-cmd]').forEach((btn) => {
      const cmd = btn.getAttribute('data-cmd');
      if (['bold', 'italic', 'underline', 'strikeThrough', 'insertUnorderedList', 'insertOrderedList'].includes(cmd)) {
        try {
          btn.classList.toggle('fmt-active', document.queryCommandState(cmd));
        } catch (_) {}
      }
    });
  }

  function execFormatCommand(cmd, value = null) {
    const target = state.activeEditorEl || el.editor;
    if (document.activeElement !== target) {
      target.focus();
    }
    try {
      document.execCommand(cmd, false, value);
    } catch (_) {}
    target.dispatchEvent(new Event('input', { bubbles: true }));
    updateFormatToolbarState();
  }

  function applyLayoutMode() {
    safeStorageSet(STORAGE_KEY_LAYOUT, state.a4Mode ? 'a4' : 'full');
    el.toggleLayoutBtn.setAttribute('aria-pressed', String(state.a4Mode));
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
        setEditorContent(el.editor, nb.pages.join('<br><br>'));
        state.activeEditorEl = el.editor;
      }
    }
    applyEditorTypography();
  }

  function renderA4Pages() {
    const nb = getActiveNotebook();
    if (!nb) return;
    el.a4PagesList.innerHTML = '';

    nb.pages.forEach((pageHtml, idx) => {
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

      const ed = document.createElement('div');
      ed.contentEditable = String(!(state.authUser && state.authLoadingUserId));
      ed.lang = state.language;
      ed.spellcheck = false;
      ed.className =
        'a4-page-editor rich-editor flex-1 w-full bg-transparent leading-relaxed text-stone-800 dark:text-stone-100 focus:outline-none devanagari';
      ed.style.fontSize = state.fontSize;
      ed.style.fontFamily = state.fontFamily;
      ed.setAttribute('data-placeholder', idx === 0 ? `Type in English and press Space for ${SUPPORTED_LANGUAGES[state.language].native}...` : `Page ${idx + 1}...`);
      setEditorContent(ed, pageHtml);

      ed.addEventListener('focus', () => {
        state.activeEditorEl = ed;
        updateLivePreviewForCursor(ed);
        updateFormatToolbarState();
      });
      ed.addEventListener('click', () => {
        updateLivePreviewForCursor(ed);
        updateFormatToolbarState();
      });
      ed.addEventListener('keyup', () => {
        updateLivePreviewForCursor(ed);
        updateFormatToolbarState();
      });
      ed.addEventListener('input', () => {
        handleSmartSpaceInput(ed, () => {
          nb.pages[idx] = ed.innerHTML;
          nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
        });
        nb.pages[idx] = ed.innerHTML;
        nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
        handleEditorStateChange(false);
      });

      card.appendChild(header);
      card.appendChild(ed);
      el.a4PagesList.appendChild(card);

      if (idx === 0) state.activeEditorEl = ed;
    });
    applyLanguageLayout();
  }

  function addA4Page() {
    if (state.authLoadingUserId) return;
    const nb = getActiveNotebook();
    if (!nb) return;
    if (!state.a4Mode) {
      nb.pages = [el.editor.innerHTML];
      state.a4Mode = true;
    }
    nb.pages.push('');
    nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    applyLayoutMode();
    updateCounts(nb.content);
    renderSidebar();
    const editors = el.a4PagesList.querySelectorAll('.a4-page-editor');
    const lastEd = editors[editors.length - 1];
    if (lastEd) {
      lastEd.focus();
      lastEd.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    showToast(`Added Page ${nb.pages.length}`);
  }

  function removeA4Page(idx) {
    if (state.authLoadingUserId) return;
    const nb = getActiveNotebook();
    if (!nb || nb.pages.length <= 1) return;
    nb.pages.splice(idx, 1);
    nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    renderA4Pages();
    updateCounts(nb.content);
    renderSidebar();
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
    applyLayoutMode();
    updateCounts(nb.content);
    el.lastUpdatedLabel.textContent = 'Updated ' + formatRelativeTime(nb.updatedAt);
    updateLivePreviewForCursor(state.activeEditorEl || el.editor);
  }

  function updateCounts(text) {
    const nb = getActiveNotebook();
    const trimmed = (text || '').trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const pageCount = nb ? nb.pages.length : 1;
    const mins = words === 0 ? 0 : Math.max(1, Math.ceil(words / 180));
    el.wordCount.textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
    el.charCount.textContent = `${(text || '').length} chars`;
    el.pageCountFooter.textContent = `${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`;
    if (el.readTime) el.readTime.textContent = `${mins} min read`;
  }

  function updateTypingModeUI() {
    const languageInfo = SUPPORTED_LANGUAGES[state.language];
    const transliterationEnabled = state.marathiEnabled && state.language !== 'en';
    el.toggleMarathiBtn.disabled = state.language === 'en';
    el.toggleMarathiBtn.setAttribute('aria-pressed', String(transliterationEnabled));
    el.toggleMarathiBtn.title = state.language === 'en'
      ? 'English is a translation target; select an Indic language for phonetic typing'
      : `Toggle English to ${languageInfo.name} typing (Ctrl+M)`;
    if (transliterationEnabled) {
      el.toggleMarathiBtn.className =
        'flex items-center gap-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-amber-900 dark:text-amber-200 transition hover:bg-amber-100 dark:hover:bg-amber-900/60';
      el.marathiStatusDot.className = 'inline-block h-2 w-2 rounded-full bg-amber-600 dark:bg-amber-400';
      el.marathiModeLabel.textContent = `${languageInfo.name} typing: ON`;
      el.marathiModeShort.textContent = languageInfo.native;
      el.translitBar.classList.remove('opacity-50');
    } else {
      el.toggleMarathiBtn.className =
        'flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 transition hover:bg-stone-50 dark:hover:bg-stone-700';
      el.marathiStatusDot.className = 'inline-block h-2 w-2 rounded-full bg-stone-400';
      el.marathiModeLabel.textContent = state.language === 'en' ? 'English target' : `${languageInfo.name} typing: OFF`;
      el.marathiModeShort.textContent = 'EN';
      el.translitBar.classList.add('opacity-50');
    }
    const instantAvailable = state.language !== 'en';
    const instantLabel = state.language === 'mr' ? 'Instant Keys' : 'Live Suggestions';
    const modeLabel = state.instantMode ? instantLabel : 'Smart Word';
    el.toggleInstantBtn.disabled = !instantAvailable;
    el.mobInstantBtn.disabled = !instantAvailable;
    el.toggleInstantBtn.setAttribute('aria-pressed', String(state.instantMode));
    el.mobInstantBtn.setAttribute('aria-pressed', String(state.instantMode));
    el.instantModeLabel.textContent = modeLabel;
    el.mobInstantLabel.textContent = `Mode: ${modeLabel}`;
    applyLanguageLayout();
  }

  function applyLanguageLayout() {
    const isRtl = state.language === 'ur';
    const languageInfo = SUPPORTED_LANGUAGES[state.language];
    const fontFamily = isRtl ? '"Noto Nastaliq Urdu", serif' : state.fontFamily;
    const editors = [el.editor, ...document.querySelectorAll('.a4-page-editor')];
    editors.forEach((editor) => {
      editor.lang = state.language;
      editor.dir = isRtl ? 'rtl' : 'ltr';
      editor.style.textAlign = isRtl ? 'right' : 'left';
      editor.style.fontFamily = fontFamily;
      editor.classList.toggle('urdu-script', isRtl);
    });
    el.editor.setAttribute('data-placeholder', state.language === 'en'
      ? 'Write your note here. Use Translate meaning to convert it.'
      : `Type in English and press Space to write in ${languageInfo.name}.`);
    document.querySelectorAll('.a4-page-editor').forEach((editor, index) => {
      editor.setAttribute('data-placeholder', index === 0
        ? `Type in English and press Space for ${languageInfo.name}...`
        : `Page ${index + 1}...`);
    });
    el.conversionPreviewOutput.lang = state.language;
    el.conversionPreviewOutput.dir = isRtl ? 'rtl' : 'ltr';
    el.conversionPreviewOutput.style.textAlign = isRtl ? 'right' : 'left';
    el.conversionPreviewOutput.classList.toggle('urdu-script', isRtl);
  }

  // =========================================================================
  // 5. Real-Time Transliteration (Works in Both <input> & contenteditable)
  // =========================================================================
  function isTextInput(node) {
    return node && (node.tagName === 'INPUT' || node.tagName === 'TEXTAREA');
  }

  function getCaretContext(targetEl) {
    if (isTextInput(targetEl)) {
      return {
        type: 'input',
        text: targetEl.value,
        pos: targetEl.selectionStart || 0
      };
    }
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return null;
    const node = sel.anchorNode;
    if (!node || !targetEl.contains(node)) return null;
    if (node.nodeType !== Node.TEXT_NODE) return null;
    return {
      type: 'textnode',
      node,
      text: node.textContent || '',
      pos: sel.anchorOffset
    };
  }

  function getCurrentLatinWordBounds(targetEl) {
    const ctx = getCaretContext(targetEl);
    if (!ctx) return { start: 0, end: 0, word: '', ctx: null };
    let start = ctx.pos;
    while (start > 0 && /[A-Za-z~]/.test(ctx.text[start - 1])) {
      start--;
    }
    return {
      start,
      end: ctx.pos,
      word: ctx.text.slice(start, ctx.pos),
      ctx
    };
  }

  function replaceWordRange(targetEl, start, end, replacement, suffix = '', ctx = null) {
    const activeCtx = ctx || getCaretContext(targetEl);
    if (!activeCtx) return;

    if (activeCtx.type === 'input') {
      const val = targetEl.value;
      targetEl.value = val.slice(0, start) + replacement + suffix + val.slice(end);
      const newCursor = start + replacement.length + suffix.length;
      targetEl.setSelectionRange(newCursor, newCursor);
    } else if (activeCtx.type === 'textnode') {
      const node = activeCtx.node;
      const val = node.textContent || '';
      node.textContent = val.slice(0, start) + replacement + suffix + val.slice(end);
      const newCursor = start + replacement.length + suffix.length;
      const range = document.createRange();
      range.setStart(node, Math.min(newCursor, node.textContent.length));
      range.collapse(true);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  }

  function replaceSegmentIfUnchanged(targetEl, ctx, start, expected, replacement, suffix) {
    if (!ctx) return false;
    const currentText = ctx.type === 'input'
      ? targetEl.value
      : ctx.node.isConnected ? ctx.node.textContent || '' : null;
    if (currentText === null || currentText.slice(start, start + expected.length) !== expected) return false;
    replaceWordRange(targetEl, start, start + expected.length, replacement, suffix, ctx);
    targetEl.dispatchEvent(new Event('input', { bubbles: true }));
    targetEl.focus();
    return true;
  }

  function insertTextAtCursor(targetEl, symbol) {
    const target = targetEl || state.activeEditorEl || el.editor;
    if (isTextInput(target)) {
      const start = target.selectionStart || 0;
      const end = target.selectionEnd || 0;
      replaceWordRange(target, start, end, symbol, '');
    } else {
      target.focus();
      try {
        document.execCommand('insertText', false, symbol);
      } catch (_) {}
    }
    target.dispatchEvent(new Event('input', { bubbles: true }));
    target.focus();
  }

  function updateLivePreviewForCursor(targetEl = state.activeEditorEl || el.editor) {
    const languageInfo = SUPPORTED_LANGUAGES[state.language];
    if (!state.marathiEnabled) {
      el.liveWordBuffer.textContent = 'English mode';
      el.suggestionChips.innerHTML = '';
      return;
    }

    const { word } = getCurrentLatinWordBounds(targetEl);
    if (!word) {
      el.liveWordBuffer.textContent = state.language === 'en' ? 'Use Translate for English' : `Type in English for ${languageInfo.native}...`;
      el.suggestionChips.innerHTML =
        `<span class="rounded-md bg-amber-100/80 dark:bg-amber-900/40 px-2 py-0.5 font-medium text-amber-950 dark:text-amber-200 devanagari">${languageInfo.native}</span>`;
      return;
    }

    el.liveWordBuffer.textContent = word;
    const candidates = getTransliterationCandidates(word);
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
      btn.addEventListener('mousedown', (event) => event.preventDefault());
      btn.addEventListener('click', () => {
        const bounds = getCurrentLatinWordBounds(targetEl);
        if (bounds.word) {
          replaceWordRange(targetEl, bounds.start, bounds.end, cand, ' ', bounds.ctx);
          targetEl.dispatchEvent(new Event('input', { bubbles: true }));
          targetEl.focus();
        }
      });
      el.suggestionChips.appendChild(btn);
    });

    const cacheKey = `${state.language}:${word}`;
    if (/^[A-Za-z]+$/.test(word) && state.language !== 'en' && !translitCache.has(cacheKey) && !(state.language === 'mr' && COMMON_WORDS[word.toLowerCase()])) {
      const requestLanguage = state.language;
      clearTimeout(remoteFetchTimer);
      remoteFetchTimer = setTimeout(async () => {
        const remote = await fetchTransliterationCandidates(word, requestLanguage);
        if (remote) {
          const currentBounds = getCurrentLatinWordBounds(targetEl);
          if (state.language === requestLanguage && currentBounds.word === word) {
            updateLivePreviewForCursor(targetEl);
          }
        }
      }, 110);
    }
  }

  function handleSmartSpaceInput(targetEl, syncCallback) {
    if (!state.marathiEnabled || state.language === 'en') {
      updateLivePreviewForCursor(targetEl);
      return;
    }

    const ctx = getCaretContext(targetEl);
    if (!ctx) return;

    const pos = ctx.pos;
    const text = ctx.text;
    if (pos > 0) {
      const triggerChar = text[pos - 1];
      if (triggerChar === ' ' || triggerChar === '\u00A0' || ',.!?;:'.includes(triggerChar)) {
        let start = pos - 1;
        while (start > 0 && /[A-Za-z~]/.test(text[start - 1])) {
          start--;
        }
        const word = text.slice(start, pos - 1);
        if (word && /^[A-Za-z~]+$/.test(word)) {
          const language = state.language;
          const cacheKey = `${language}:${word}`;
          const candidates = getTransliterationCandidates(word, language);
          const suffix = triggerChar === '.' && word.length > 1 ? '।' : (triggerChar === '\u00A0' ? ' ' : triggerChar);
          if (candidates.length > 0) {
            const chosen = candidates[0];
            replaceWordRange(targetEl, start, pos, chosen, suffix, ctx);
            if (syncCallback) syncCallback();
            updateLivePreviewForCursor(targetEl);

            if (/^[A-Za-z]+$/.test(word) && !translitCache.has(cacheKey) && !(language === 'mr' && COMMON_WORDS[word.toLowerCase()])) {
              fetchTransliterationCandidates(word, language).then((remote) => {
                if (remote?.[0] && remote[0] !== chosen && state.language === language) {
                  replaceSegmentIfUnchanged(targetEl, ctx, start, chosen + suffix, remote[0], suffix);
                }
              });
            }
            return;
          }

          const requestCtx = ctx;
          fetchTransliterationCandidates(word, language).then((remote) => {
            if (!remote?.[0] || state.language !== language) return;
            replaceSegmentIfUnchanged(targetEl, requestCtx, start, word + triggerChar, remote[0], suffix);
          }).catch(() => {});
          return;
        }
      }
    }

    if (state.instantMode && state.language === 'mr') {
      const { start, end, word, ctx: instCtx } = getCurrentLatinWordBounds(targetEl);
      if (word && /[aeiouAEIOU]$/.test(word) && word.length >= 2) {
        const converted = transliteratePhonetic(word);
        if (converted && converted !== word && !/[A-Za-z]/.test(converted)) {
          replaceWordRange(targetEl, start, end, converted, '', instCtx);
          if (syncCallback) syncCallback();
        }
      }
    }

    updateLivePreviewForCursor(targetEl);
  }

  function splitTextIntoChunks(text, maxLength = 700) {
    const chunks = [];
    let start = 0;
    while (start < text.length) {
      let end = Math.min(start + maxLength, text.length);
      if (end < text.length) {
        const boundary = Math.max(text.lastIndexOf(' ', end), text.lastIndexOf('\n', end));
        if (boundary > start + maxLength * 0.6) end = boundary + 1;
        if (/^[\uDC00-\uDFFF]$/.test(text[end]) && /[\uD800-\uDBFF]$/.test(text[end - 1])) end--;
      }
      chunks.push(text.slice(start, end));
      start = end;
    }
    return chunks;
  }

  async function fetchJsonWithTimeout(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`Conversion service returned ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function transliterateChunk(text, language) {
    const languageInfo = SUPPORTED_LANGUAGES[language];
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(text)}&itc=${languageInfo.inputTools}&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8`;
    const data = await fetchJsonWithTimeout(url);
    if (data?.[0] !== 'SUCCESS' || !Array.isArray(data[1])) {
      throw new Error('Could not transliterate this part of the note.');
    }
    return data[1].map((entry) => entry?.[1]?.[0] || entry?.[0] || '').join('');
  }

  async function translateChunk(text, language) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${language}&dt=t&q=${encodeURIComponent(text)}`;
    const data = await fetchJsonWithTimeout(url);
    if (!Array.isArray(data?.[0])) throw new Error('Could not translate this part of the note.');
    return data[0].map((segment) => Array.isArray(segment) ? segment[0] || '' : '').join('');
  }

  async function convertTextInChunks(text, converter, onProgress) {
    const chunks = splitTextIntoChunks(text);
    const converted = [];
    for (let index = 0; index < chunks.length; index++) {
      const chunk = chunks[index];
      const leadingWhitespace = chunk.match(/^\s*/)?.[0] || '';
      const trailingWhitespace = chunk.match(/\s*$/)?.[0] || '';
      const contentEnd = chunk.length - trailingWhitespace.length;
      const content = chunk.slice(leadingWhitespace.length, contentEnd);
      if (!content) {
        converted.push(chunk);
      } else {
        converted.push(leadingWhitespace + await converter(content) + trailingWhitespace);
      }
      onProgress(index + 1, chunks.length);
    }
    return converted.join('');
  }

  function getCurrentNotebookPageHtml(nb) {
    if (state.a4Mode || nb.pages.length > 1) return nb.pages.slice();
    return [el.editor.innerHTML];
  }

  async function autoTransliterateExistingNote(language) {
    const nb = getActiveNotebook();
    const languageInfo = SUPPORTED_LANGUAGES[language];
    if (!nb || language === 'en') return;
    const pages = getCurrentNotebookPageHtml(nb);
    const sourcePages = pages.map(htmlToPlainText);
    const sourceContent = nb.content;
    if (!sourcePages.some((page) => page.trim())) {
      el.conversionStatus.textContent = `Type in English and press Space to write in ${languageInfo.name}.`;
      return;
    }
    if (sourcePages.some((page) => /[^\x00-\x7F]/.test(page))) {
      el.conversionStatus.textContent = `${languageInfo.name} selected. Existing text was kept; use Translate meaning to convert it.`;
      return;
    }
    const activeId = state.activeId;
    el.conversionStatus.textContent = `Converting to ${languageInfo.name}… note formatting will be cleared.`;
    try {
      const convertedPages = [];
      for (let pageIndex = 0; pageIndex < sourcePages.length; pageIndex++) {
        convertedPages.push(await convertTextInChunks(sourcePages[pageIndex], (chunk) => transliterateChunk(chunk, language), (done, total) => {
          el.conversionStatus.textContent = `Page ${pageIndex + 1}/${sourcePages.length} · ${done}/${total} parts`;
        }));
      }
      if (state.language !== language || state.activeId !== activeId || nb.content !== sourceContent) {
        el.conversionStatus.textContent = 'Note unchanged because it changed during conversion.';
        return;
      }
      state.pendingConversion = {
        notebookId: nb.id,
        sourceContent,
        pages: convertedPages,
        language,
        kind: 'language-switch'
      };
      applyPendingConversion();
      el.conversionStatus.textContent = `${languageInfo.name} selected. Note converted; formatting was cleared.`;
    } catch (error) {
      el.conversionStatus.textContent = 'Automatic conversion failed; your note was not changed.';
      showToast(error.name === 'AbortError' ? 'Conversion timed out. Try again.' : error.message || 'Conversion failed');
    }
  }

  async function startNoteTranslation() {
    const nb = getActiveNotebook();
    const language = state.language;
    const languageInfo = SUPPORTED_LANGUAGES[language];
    if (!nb) return;
    const pages = getCurrentNotebookPageHtml(nb);
    const sourcePages = pages.map(htmlToPlainText);
    const sourceContent = nb.content;
    if (!sourcePages.some((page) => page.trim())) {
      showToast('There is no note text to translate');
      return;
    }
    if (!window.confirm(`Send this entire note to Google Translate and translate it to ${languageInfo.name}? The translated text will be previewed before you choose whether to replace the note.`)) return;

    el.translateNoteBtn.disabled = true;
    el.conversionStatus.textContent = `Translating to ${languageInfo.name}…`;
    try {
      const convertedPages = [];
      for (let pageIndex = 0; pageIndex < sourcePages.length; pageIndex++) {
        convertedPages.push(await convertTextInChunks(sourcePages[pageIndex], (chunk) => translateChunk(chunk, language), (done, total) => {
          el.conversionStatus.textContent = `Page ${pageIndex + 1}/${sourcePages.length} · ${done}/${total} parts`;
        }));
      }
      state.pendingConversion = {
        notebookId: nb.id,
        sourceContent,
        pages: convertedPages,
        language,
        kind: 'translation'
      };
      el.conversionPreviewOutput.value = convertedPages.join('\n\n');
      el.conversionPreviewDescription.textContent = `Translated to ${languageInfo.name}. Replacing the note removes rich-text formatting.`;
      el.conversionPreviewModal.classList.add('modal-open');
      el.conversionPreviewOutput.focus();
      el.conversionStatus.textContent = 'Translation ready to preview';
      if (window.lucide) window.lucide.createIcons();
    } catch (error) {
      el.conversionStatus.textContent = 'Translation failed';
      showToast(error.name === 'AbortError' ? 'Translation timed out. Try again.' : error.message || 'Translation failed');
    } finally {
      el.translateNoteBtn.disabled = false;
    }
  }

  function closeConversionPreview() {
    el.conversionPreviewModal.classList.remove('modal-open');
    state.pendingConversion = null;
  }

  function applyPendingConversion() {
    const pending = state.pendingConversion;
    const nb = pending && state.notebooks.find((notebook) => notebook.id === pending.notebookId);
    if (!nb) return closeConversionPreview();
    if (nb.content !== pending.sourceContent) {
      closeConversionPreview();
      showToast('The note changed during conversion. Run it again to avoid overwriting newer edits.');
      return;
    }
    if (state.language !== pending.language) {
      closeConversionPreview();
      showToast('The target language changed. Run the conversion again.');
      return;
    }

    if (state.activeId !== nb.id) {
      state.activeId = nb.id;
      persistNotebooksLocally();
      renderSidebar();
      renderActiveNotebook();
    }
    if (state.a4Mode) {
      nb.pages = pending.pages.map((page) => `<span>${escapeHtml(page)}</span>`);
      renderA4Pages();
    } else {
      nb.pages = pending.pages.map((page) => `<span>${escapeHtml(page)}</span>`);
      setEditorContent(el.editor, nb.pages.join('<br><br>'));
      state.activeEditorEl = el.editor;
    }
    nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    updateCounts(nb.content);
    renderSidebar();
    el.lastUpdatedLabel.textContent = 'Updated Just now';
    el.conversionStatus.textContent = `Converted to ${SUPPORTED_LANGUAGES[pending.language].name}`;
    closeConversionPreview();
    showToast(pending.kind === 'language-switch' ? `Note changed to ${SUPPORTED_LANGUAGES[pending.language].name}` : 'Converted note replaced');
  }

  // =========================================================================
  // 6. Notebook CRUD Operations
  // =========================================================================
  function createNotebook() {
    if (state.authLoadingUserId) return;
    const now = new Date().toISOString();
    const nb = normalizeNotebook({
      id: createId(),
      title: `Notebook ${state.notebooks.length + 1}`,
      pages: [''],
      pinned: false,
          isStarter: true,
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
    closeMobileSidebar();
    showToast('New notebook created');
  }

  function togglePinNotebook(id) {
    if (state.authLoadingUserId) return;
    const nb = state.notebooks.find((n) => n.id === id);
    if (!nb) return;
    nb.pinned = !nb.pinned;
    persistNotebooksLocally();
    renderSidebar();
    showToast(nb.pinned ? 'Notebook pinned' : 'Notebook unpinned');
  }

  function selectNotebook(id) {
    if (state.authLoadingUserId) return;
    state.activeId = id;
    persistNotebooksLocally();
    renderSidebar();
    renderActiveNotebook();
  }

  function requestDeleteNotebook(id) {
    if (state.authLoadingUserId) return;
    if (state.notebooks.length <= 1) {
      showToast('At least one notebook must remain');
      return;
    }
    state.pendingDeleteId = id;
    const nb = state.notebooks.find((n) => n.id === id);
    el.deleteModalText.textContent = `Delete "${nb?.title || 'Untitled Notebook'}"? This cannot be undone.`;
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
    showToast('Notebook deleted');
  }

  function handleEditorStateChange(syncFromFullEditor = true) {
    const nb = getActiveNotebook();
    if (!nb) return;
    delete nb.isStarter;
    nb.title = el.titleInput.value;
    if (syncFromFullEditor && !state.a4Mode) {
      nb.pages = [el.editor.innerHTML];
      nb.content = htmlToPlainText(el.editor.innerHTML);
    }
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    updateCounts(nb.content);
    el.lastUpdatedLabel.textContent = 'Updated Just now';
    renderSidebar();
  }

  // =========================================================================
  // 7. Sidebar Toggle, Formatting, Copy/Export & Event Listeners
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
    const text = nb ? nb.content : htmlToPlainText(el.editor.innerHTML);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        const copied = document.execCommand('copy');
        tmp.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      showToast('Copied note to clipboard');
    } catch (_) {
      showToast('Unable to copy automatically');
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
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${filename}`);
  }

  function getActiveEditable() {
    if (state.activeEditorEl?.isConnected && state.activeEditorEl.isContentEditable) {
      return state.activeEditorEl;
    }
    state.activeEditorEl = el.editor;
    return el.editor;
  }

  function selectAllNoteText() {
    const target = getActiveEditable();
    target.focus();
    const range = document.createRange();
    range.selectNodeContents(target);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function clearActiveNote() {
    if (state.authLoadingUserId) return;
    const nb = getActiveNotebook();
    if (!nb || !window.confirm('Clear all text from this note, including every A4 page? You can undo while the editor history is available.')) return;
    const editors = state.a4Mode
      ? [...el.a4PagesList.querySelectorAll('.a4-page-editor')]
      : [el.editor];
    editors.forEach((editor) => {
      editor.focus();
      const range = document.createRange();
      range.selectNodeContents(editor);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (!document.execCommand('delete')) editor.replaceChildren();
    });
    nb.pages = state.a4Mode ? editors.map((editor) => editor.innerHTML) : [el.editor.innerHTML];
    nb.content = nb.pages.map(htmlToPlainText).join('\n\n');
    nb.updatedAt = new Date().toISOString();
    persistNotebooksLocally();
    updateCounts(nb.content);
    renderSidebar();
    state.activeEditorEl = editors[0] || el.editor;
    state.activeEditorEl.focus();
    showToast('Note cleared');
  }

  async function copyConversionPreview() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(el.conversionPreviewOutput.value);
      } else {
        el.conversionPreviewOutput.focus();
        el.conversionPreviewOutput.select();
        if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
      }
      showToast('Converted text copied');
    } catch (_) {
      showToast('Unable to copy automatically');
    }
  }

  function setMoreActionsMenuOpen(open) {
    el.moreActionsMenu.classList.toggle('hidden', !open);
    el.moreActionsBtn.setAttribute('aria-expanded', String(open));
  }

  function openAuthModal() {
    setAuthMode('signin');
    el.authFeedback.classList.add('hidden');
    el.authModal.classList.add('modal-open');
    el.authEmailInput.focus();
  }

  async function submitAuthForm(event) {
    event.preventDefault();
    if (!supabaseClient || !state.authAvailable) {
      showAuthFeedback('Cloud accounts are not configured yet. Follow the Supabase setup in the README.', true);
      return;
    }

    const email = el.authEmailInput.value.trim();
    const password = el.authPasswordInput.value;
    const confirmation = el.authConfirmPasswordInput.value;
    if ((state.authMode === 'signup' || state.authMode === 'recovery') && password !== confirmation) {
      showAuthFeedback('The passwords do not match.', true);
      el.authConfirmPasswordInput.focus();
      return;
    }

    el.authSubmitBtn.disabled = true;
    el.authFeedback.classList.add('hidden');
    try {
      if (state.authMode === 'signin') {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.session) {
          el.authPasswordInput.value = '';
          el.authModal.classList.remove('modal-open');
        }
      } else if (state.authMode === 'signup') {
        const redirectTo = `${window.location.origin}${window.location.pathname}`;
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirectTo }
        });
        if (error) throw error;
        if (data.session) {
          el.authPasswordInput.value = '';
          el.authConfirmPasswordInput.value = '';
          el.authModal.classList.remove('modal-open');
        } else {
          el.authPasswordInput.value = '';
          el.authConfirmPasswordInput.value = '';
          showAuthFeedback('Check your email for a confirmation link, then sign in.');
        }
      } else {
        const { error } = await supabaseClient.auth.updateUser({ password });
        if (error) throw error;
        showAuthFeedback('Password updated. You can continue using LipiPad.');
        el.authPasswordInput.value = '';
        el.authConfirmPasswordInput.value = '';
        setAuthMode('signin');
      }
    } catch (error) {
      showAuthFeedback(error.message || 'Authentication failed. Try again.', true);
    } finally {
      el.authSubmitBtn.disabled = false;
    }
  }

  async function sendPasswordReset() {
    if (!supabaseClient || !state.authAvailable) {
      showAuthFeedback('Cloud accounts are not configured yet.', true);
      return;
    }
    const email = el.authEmailInput.value.trim();
    if (!email) {
      showAuthFeedback('Enter your email address first.', true);
      el.authEmailInput.focus();
      return;
    }
    el.authResetPasswordBtn.disabled = true;
    try {
      const redirectTo = `${window.location.origin}${window.location.pathname}`;
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) throw error;
      showAuthFeedback('Password reset link sent. Check your email.');
    } catch (error) {
      showAuthFeedback(error.message || 'Could not send the reset email.', true);
    } finally {
      el.authResetPasswordBtn.disabled = false;
    }
  }

  async function signOutAccount() {
    if (!supabaseClient || !state.authUser) return;
    clearTimeout(cloudSyncTimer);
    if (state.cloudReady) {
      const synced = await syncNotebooksToCloud();
      if (!synced && !window.confirm('The latest changes may not be synced. Sign out anyway? They will remain on this device.')) return;
    }
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      showToast(error.message || 'Could not sign out');
      return;
    }
    showToast('Signed out');
  }

  function initEvents() {
    el.openAsGuestBtn.addEventListener('click', () => openWritingApp({ guest: true, authMode: null }));
    el.welcomeSignInBtn.addEventListener('click', () => openWritingApp({ authMode: 'signin' }));
    el.welcomeCreateAccountBtn.addEventListener('click', () => openWritingApp({ authMode: 'signup' }));
    el.openAuthModalBtn.addEventListener('click', openAuthModal);
    el.closeAuthModalBtn.addEventListener('click', () => {
      if (state.authMode !== 'recovery') el.authModal.classList.remove('modal-open');
    });
    el.authModal.addEventListener('click', (event) => {
      if (event.target === el.authModal && state.authMode !== 'recovery') el.authModal.classList.remove('modal-open');
    });
    el.authForm.addEventListener('submit', submitAuthForm);
    el.authSignInTab.addEventListener('click', () => {
      setAuthMode('signin');
      el.authFeedback.classList.add('hidden');
    });
    el.authSignUpTab.addEventListener('click', () => {
      setAuthMode('signup');
      el.authFeedback.classList.add('hidden');
    });
    el.authResetPasswordBtn.addEventListener('click', sendPasswordReset);
    el.signOutBtn.addEventListener('click', signOutAccount);
    el.adminDashboardBtn.addEventListener('click', openAdminDashboard);
    el.closeAdminModalBtn.addEventListener('click', () => el.adminModal.classList.remove('modal-open'));
    el.adminModal.addEventListener('click', (event) => {
      if (event.target === el.adminModal) el.adminModal.classList.remove('modal-open');
    });
    el.refreshAdminBtn.addEventListener('click', loadAdminDashboard);
    el.cloudSyncNowBtn.addEventListener('click', () => {
      if (state.authUser) loadCloudNotebooksForUser(state.authUser);
    });

    el.targetLanguageSelect.addEventListener('change', () => {
      state.language = SUPPORTED_LANGUAGES[el.targetLanguageSelect.value] ? el.targetLanguageSelect.value : 'mr';
      safeStorageSet(STORAGE_KEY_LANGUAGE, state.language);
      clearTimeout(remoteFetchTimer);
      updateTypingModeUI();
      updateLivePreviewForCursor(state.activeEditorEl || el.editor);
      if (state.language === 'en') {
        el.conversionStatus.textContent = 'English selected. Type normally or use Translate meaning.';
      } else {
        autoTransliterateExistingNote(state.language);
      }
    });
    el.translateNoteBtn.addEventListener('click', startNoteTranslation);
    el.closeConversionPreviewBtn.addEventListener('click', closeConversionPreview);
    el.closeConversionBtn.addEventListener('click', closeConversionPreview);
    el.conversionPreviewModal.addEventListener('click', (event) => {
      if (event.target === el.conversionPreviewModal) closeConversionPreview();
    });
    el.copyConversionBtn.addEventListener('click', copyConversionPreview);
    el.replaceNoteBtn.addEventListener('click', applyPendingConversion);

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
      updateFormatToolbarState();
    });
    el.editor.addEventListener('input', () => {
      handleSmartSpaceInput(el.editor);
      handleEditorStateChange(true);
    });
    el.editor.addEventListener('click', () => {
      updateLivePreviewForCursor(el.editor);
      updateFormatToolbarState();
    });
    el.editor.addEventListener('keyup', () => {
      updateLivePreviewForCursor(el.editor);
      updateFormatToolbarState();
    });

    // Formatting Toolbar Events
    document.querySelectorAll('.fmt-btn[data-cmd]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
      });
      btn.addEventListener('click', () => {
        execFormatCommand(btn.getAttribute('data-cmd'));
      });
    });
    el.undoBtn.addEventListener('click', () => execFormatCommand('undo'));
    el.redoBtn.addEventListener('click', () => execFormatCommand('redo'));
    el.selectAllBtn.addEventListener('click', selectAllNoteText);
    el.clearNoteBtn.addEventListener('click', clearActiveNote);
    el.mobUndoBtn.addEventListener('click', () => {
      setMoreActionsMenuOpen(false);
      execFormatCommand('undo');
    });
    el.mobRedoBtn.addEventListener('click', () => {
      setMoreActionsMenuOpen(false);
      execFormatCommand('redo');
    });
    el.mobSelectAllBtn.addEventListener('click', () => {
      setMoreActionsMenuOpen(false);
      selectAllNoteText();
    });
    el.mobClearNoteBtn.addEventListener('click', () => {
      setMoreActionsMenuOpen(false);
      clearActiveNote();
    });

    el.fontFamilySelect.addEventListener('change', (e) => {
      state.fontFamily = e.target.value;
      applyEditorTypography();
    });

    el.fontSizeSelect.addEventListener('change', (e) => {
      state.fontSize = e.target.value;
      applyEditorTypography();
    });

    el.textColorInput.addEventListener('input', (e) => {
      const color = e.target.value;
      el.textColorIndicator.style.textDecorationColor = color;
      execFormatCommand('foreColor', color);
    });

    el.highlightColorInput.addEventListener('input', (e) => {
      execFormatCommand('hiliteColor', e.target.value);
    });

    el.toggleMarathiBtn.addEventListener('click', () => {
      state.marathiEnabled = !state.marathiEnabled;
      updateTypingModeUI();
      updateLivePreviewForCursor();
      showToast(state.marathiEnabled ? `${SUPPORTED_LANGUAGES[state.language].name} typing ON` : 'English typing mode');
    });

    el.toggleLayoutBtn.addEventListener('click', () => {
      const nb = getActiveNotebook();
      if (nb && !state.a4Mode) {
        nb.pages = [el.editor.innerHTML];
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
      setMoreActionsMenuOpen(false);
    });

    el.toggleThemeBtn.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      applyTheme();
      showToast(state.darkMode ? 'Dark theme enabled' : 'Light theme enabled');
    });

    el.moreActionsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMoreActionsMenuOpen(el.moreActionsMenu.classList.contains('hidden'));
    });
    document.addEventListener('click', (e) => {
      if (!el.moreActionsMenu.contains(e.target) && e.target !== el.moreActionsBtn) {
        setMoreActionsMenuOpen(false);
      }
    });

    document.querySelectorAll('.quick-symbol-btn').forEach((btn) => {
      btn.addEventListener('mousedown', (event) => event.preventDefault());
      btn.addEventListener('click', () => {
        const sym = btn.getAttribute('data-symbol');
        if (sym) insertTextAtCursor(state.activeEditorEl || el.editor, sym);
      });
    });

    document.addEventListener('keydown', (e) => {
      const hasModifier = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      if (hasModifier && key === 'm') {
        e.preventDefault();
        if (state.language === 'en') {
          showToast('Choose an Indic language for phonetic typing');
          return;
        }
        state.marathiEnabled = !state.marathiEnabled;
        updateTypingModeUI();
        updateLivePreviewForCursor();
        showToast(state.marathiEnabled ? `${SUPPORTED_LANGUAGES[state.language].name} typing ON` : 'English typing mode');
        return;
      }

      const activeEditor = getActiveEditable();
      const editorHasFocus = activeEditor === document.activeElement || activeEditor.contains(document.activeElement);
      if (hasModifier && editorHasFocus) {
        if (key === 'z') {
          e.preventDefault();
          execFormatCommand(e.shiftKey ? 'redo' : 'undo');
        } else if (key === 'y') {
          e.preventDefault();
          execFormatCommand('redo');
        } else if (key === 'a') {
          e.preventDefault();
          selectAllNoteText();
        } else if (key === 's') {
          e.preventDefault();
          showToast(persistNotebooksLocally() ? 'Saved locally' : 'Local save failed');
        }
      }

      if (e.key === 'Escape') {
        closeConversionPreview();
        if (state.authMode !== 'recovery') el.authModal.classList.remove('modal-open');
        setMoreActionsMenuOpen(false);
        closeMobileSidebar();
        el.guideModal.classList.remove('modal-open');
        el.deleteModal.classList.remove('modal-open');
        state.pendingDeleteId = null;
      }
    });

    el.copyNoteBtn.addEventListener('click', copyActiveNote);
    el.mobCopyBtn.addEventListener('click', () => {
      copyActiveNote();
      setMoreActionsMenuOpen(false);
    });

    el.downloadNoteBtn.addEventListener('click', exportActiveNote);
    el.mobExportBtn.addEventListener('click', () => {
      exportActiveNote();
      setMoreActionsMenuOpen(false);
    });

    el.printNoteBtn.addEventListener('click', () => window.print());
    el.mobPrintBtn.addEventListener('click', () => {
      setMoreActionsMenuOpen(false);
      window.print();
    });

    el.openGuideBtn.addEventListener('click', () => el.guideModal.classList.add('modal-open'));
    el.mobGuideBtn.addEventListener('click', () => {
      setMoreActionsMenuOpen(false);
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

  }

  // =========================================================================
  // 9. Boot
  // =========================================================================
  function init() {
    removeLegacyGitHubSettings();
    el.targetLanguageSelect.value = state.language;
    loadInitialNotebooks();
    initEvents();
    applyTheme();
    applySidebarDesktopState();
    applyEditorTypography();
    updateTypingModeUI();
    renderSidebar();
    renderActiveNotebook();
    if (window.lucide) {
      window.lucide.createIcons();
    }
    updateAccountUI();
    initializeSupabaseAuth();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
