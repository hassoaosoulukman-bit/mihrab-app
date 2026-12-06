/* =========================================================
   مِحْرَاب V5.0 — النواة الرئيسية، التنقل، الثيمات، وزر الرجوع الذكي لأندرويد
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'mihrab_app_theme',
    LOCATION: 'mihrab_user_location',
    DAILY_AYAH_MODE: 'mihrab_daily_ayah_mode',
    PINNED_AYAH: 'mihrab_pinned_ayah',
    DAILY_AYAH_CACHE: 'mihrab_daily_ayah_cache',
    MOM_MODE: 'mihrab_mom_mode'
  };

  const THEME_META_COLORS = {
    emerald: '#031913',
    navy: '#060f22',
    brown: '#180f0a',
    purple: '#140921',
    teal: '#041d22',
    amoled: '#000000'
  };

  const SHARE_INFO = {
    title: 'تطبيق مِحْرَاب — المصحف والأذان والقبلة',
    text: 'حمّل تطبيق مِحْرَاب للقرآن الكريم، الأذان، المساجد القريبة، والقبلة البانورامية 360°:',
    url: window.location.href
  };

  // بيانات السور الـ 114 (لنافذة اختيار وتثبيت آية اليوم)
  const SURAHS_META = [
    [1, 'الفاتحة', 7], [2, 'البقرة', 286], [3, 'آل عمران', 200], [4, 'النساء', 176],
    [5, 'المائدة', 120], [6, 'الأنعام', 165], [7, 'الأعراف', 206], [8, 'الأنفال', 75],
    [9, 'التوبة', 129], [10, 'يونس', 109], [11, 'هود', 123], [12, 'يوسف', 111],
    [13, 'الرعد', 43], [14, 'إبراهيم', 52], [15, 'الحجر', 99], [16, 'النحل', 128],
    [17, 'الإسراء', 111], [18, 'الكهف', 110], [19, 'مريم', 98], [20, 'طه', 135],
    [21, 'الأنبياء', 112], [22, 'الحج', 78], [23, 'المؤمنون', 118], [24, 'النور', 64],
    [25, 'الفرقان', 77], [26, 'الشعراء', 227], [27, 'النمل', 93], [28, 'القصص', 88],
    [29, 'العنكبوت', 69], [30, 'الروم', 60], [31, 'لقمان', 34], [32, 'السجدة', 30],
    [33, 'الأحزاب', 73], [34, 'سبأ', 54], [35, 'فاطر', 45], [36, 'يس', 83],
    [37, 'الصافات', 182], [38, 'ص', 88], [39, 'الزمر', 75], [40, 'غافر', 85],
    [41, 'فصلت', 54], [42, 'الشورى', 53], [43, 'الزخرف', 89], [44, 'الدخان', 59],
    [45, 'الجاثية', 37], [46, 'الأحقاف', 35], [47, 'محمد', 38], [48, 'الفتح', 29],
    [49, 'الحجرات', 18], [50, 'ق', 45], [51, 'الذاريات', 60], [52, 'الطور', 49],
    [53, 'النجم', 62], [54, 'القمر', 55], [55, 'الرحمن', 78], [56, 'الواقعة', 96],
    [57, 'الحديد', 29], [58, 'المجادلة', 22], [59, 'الحشر', 24], [60, 'الممتحنة', 13],
    [61, 'الصف', 14], [62, 'الجمعة', 11], [63, 'المنافقون', 11], [64, 'التغابن', 18],
    [65, 'الطلاق', 12], [66, 'التحريم', 12], [67, 'الملك', 30], [68, 'القلم', 52],
    [69, 'الحاقة', 52], [70, 'المعارج', 44], [71, 'نوح', 28], [72, 'الجن', 28],
    [73, 'المزمل', 20], [74, 'المدثر', 56], [75, 'القيامة', 40], [76, 'الإنسان', 31],
    [77, 'المرسلات', 50], [78, 'النبأ', 40], [79, 'النازعات', 46], [80, 'عبس', 42],
    [81, 'التكوير', 29], [82, 'الانفطار', 19], [83, 'المطففين', 36], [84, 'الانشقاق', 25],
    [85, 'البروج', 22], [86, 'الطارق', 17], [87, 'الأعلى', 19], [88, 'الغاشية', 26],
    [89, 'الفجر', 30], [90, 'البلد', 20], [91, 'الشمس', 15], [92, 'الليل', 21],
    [93, 'الضحى', 11], [94, 'الشرح', 8], [95, 'التين', 8], [96, 'العلق', 19],
    [97, 'القدر', 5], [98, 'البينة', 8], [99, 'الزلزلة', 8], [100, 'العاديات', 11],
    [101, 'القارعة', 11], [102, 'التكاثر', 8], [103, 'العصر', 3], [104, 'الهمزة', 9],
    [105, 'الفيل', 5], [106, 'قريش', 4], [107, 'الماعون', 7], [108, 'الكوثر', 3],
    [109, 'الكافرون', 6], [110, 'النصر', 3], [111, 'المسد', 5], [112, 'الإخلاص', 4],
    [113, 'الفلق', 5], [114, 'الناس', 6]
  ];

  // مجموعة آيات منتقاة لآية اليوم المتجددة
  const CURATED_DAILY_AYAHS = [
    { surah: 2, ayah: 255, fallback: 'ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ' },
    { surah: 2, ayah: 286, fallback: 'لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا' },
    { surah: 3, ayah: 173, fallback: 'حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ' },
    { surah: 13, ayah: 28, fallback: 'أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ' },
    { surah: 21, ayah: 87, fallback: 'لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ' },
    { surah: 39, ayah: 53, fallback: 'قُلْ يَٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ' },
    { surah: 65, ayah: 3, fallback: 'وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥ' },
    { surah: 94, ayah: 5, fallback: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا' },
    { surah: 112, ayah: 1, fallback: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ' }
  ];

  const state = {
    currentTab: 'home',
    tabHistory: [],
    lastBackPressAt: 0,
    lastBackHandledAt: 0,
    location: loadJSON(STORAGE_KEYS.LOCATION, null),
    dailyAyahMode: localStorage.getItem(STORAGE_KEYS.DAILY_AYAH_MODE) || 'daily',
    pinnedAyah: loadJSON(STORAGE_KEYS.PINNED_AYAH, { surah: 2, ayah: 255 }),
    activeDailyAyah: null,
    dailyAyahAudio: null,
    isDailyAudioPlaying: false
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  function isVisible(el) {
    return Boolean(el && !el.classList.contains('hidden'));
  }

  /* ==================== 1. نظام الإشعارات (Toast) ==================== */
  function showToast(message, type = 'info', duration = 2600) {
    const container = getEl('toastContainer');
    if (!container || !message) return;

    const toast = document.createElement('div');
    toast.className = `toast-msg ${type === 'success' || type === 'warn' ? type : ''}`.trim();
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  /* ==================== 2. إدارة التبويبات وسجل الرجوع ==================== */
  function switchTab(targetTab, options = {}) {
    const { pushHistory = true } = options;
    const validTabs = ['home', 'quran', 'adhan', 'mosques', 'qibla'];
    const nextTab = validTabs.includes(targetTab) ? targetTab : 'home';

    if (state.currentTab === nextTab) {
      const activeView = getEl(`view-${nextTab}`);
      if (activeView && activeView.classList.contains('active')) {
        return;
      }
    }

    if (pushHistory && state.currentTab && state.currentTab !== nextTab) {
      const lastInStack = state.tabHistory[state.tabHistory.length - 1];
      if (lastInStack !== state.currentTab) {
        state.tabHistory.push(state.currentTab);
      }
      if (state.tabHistory.length > 15) {
        state.tabHistory.shift();
      }
    }

    state.currentTab = nextTab;

    document.querySelectorAll('.tab-view').forEach((section) => {
      section.classList.toggle('active', section.id === `view-${nextTab}`);
    });

    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === nextTab);
    });

    if (nextTab !== 'quran') {
      document.body.classList.remove('reading-surah-active', 'quran-landscape-active');
    }

    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    document.dispatchEvent(new CustomEvent('mihrab:tab-changed', { detail: { tab: nextTab } }));
  }

  function initNavigation() {
    document.querySelectorAll('.bottom-nav .nav-item[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.goto));
    });

    document.querySelectorAll('[data-goto-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.gotoTab));
    });
  }

  /* ==================== 3. نظام الثيمات الـ 6 ومشاركة التطبيق ==================== */
  function applyTheme(themeName) {
    const theme = THEME_META_COLORS[themeName] ? themeName : 'emerald';
    document.documentElement.setAttribute('data-app-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META_COLORS[theme]);
    }

    document.querySelectorAll('.theme-swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
  }

  function openThemeModal() {
    const modal = getEl('themeModal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeThemeModal() {
    const modal = getEl('themeModal');
    if (modal) modal.classList.add('hidden');
  }

  function initThemesAndShare() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'emerald';
    applyTheme(savedTheme);

    getEl('btnOpenThemeModal')?.addEventListener('click', openThemeModal);
    getEl('btnCloseThemeModal')?.addEventListener('click', closeThemeModal);

    const themeModal = getEl('themeModal');
    themeModal?.addEventListener('click', (e) => {
      if (e.target === themeModal) closeThemeModal();
    });

    document.querySelectorAll('.theme-swatch-btn[data-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.theme);
        showToast('تم تغيير الثيم وحفظه', 'success', 1800);
      });
    });

    const shareHandler = async () => {
      try {
        if (navigator.share) {
          await navigator.share({
            title: SHARE_INFO.title,
            text: SHARE_INFO.text,
            url: SHARE_INFO.url
          });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }

      const fullMsg = `${SHARE_INFO.title}\n${SHARE_INFO.text}\n${SHARE_INFO.url}`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(fullMsg);
          showToast('تم نسخ رابط ومعلومات التطبيق للمشاركة', 'success');
          return;
        }
      } catch (_) {}

      showToast('شارك الرابط: ' + SHARE_INFO.url, 'info', 3500);
    };

    ['btnShareAppHeader', 'btnShareAppHome', 'btnShareAppSettings'].forEach((id) => {
      getEl(id)?.addEventListener('click', shareHandler);
    });
  }

  /* ==================== 4. التواريخ (الهجري والميلادي) ==================== */
  function updateHeaderDates() {
    const hijriEl = getEl('hijriDateHeader');
    const gregEl = getEl('gregorianDateHeader');
    const now = new Date();

    if (hijriEl) {
      try {
        const hijriFormatted = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(now);
        hijriEl.textContent = hijriFormatted;
      } catch (_) {
        hijriEl.textContent = now.toLocaleDateString('ar-SA');
      }
    }

    if (gregEl) {
      try {
        const gregFormatted = new Intl.DateTimeFormat('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(now);
        gregEl.textContent = gregFormatted;
      } catch (_) {
        gregEl.textContent = now.toDateString();
      }
    }
  }

  /* ==================== 5. تحديد الموقع الجغرافي (GPS) ==================== */
  function updateLocationBadge(label) {
    const el = getEl('headerLocationText');
    if (el && label) el.textContent = label;
  }

  async function reverseGeocodeCity(lat, lon) {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&accept-language=ar`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      const addr = data.address || {};
      return addr.city || addr.town || addr.village || addr.state || addr.country || null;
    } catch (_) {
      return null;
    }
  }

  function requestGPSLocation(manualTrigger = false) {
    if (!navigator.geolocation) {
      if (manualTrigger) showToast('خدمة تحديد الموقع غير مدعومة في هذا الجهاز', 'warn');
      return;
    }

    if (manualTrigger) {
      updateLocationBadge('جاري التحديد...');
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lon = Number(pos.coords.longitude.toFixed(6));
        let city = state.location?.city || null;

        const fetchedCity = await reverseGeocodeCity(lat, lon);
        if (fetchedCity) city = fetchedCity;

        const locObj = {
          lat,
          lon,
          city: city || `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
          updatedAt: Date.now()
        };

        state.location = locObj;
        saveJSON(STORAGE_KEYS.LOCATION, locObj);
        updateLocationBadge(locObj.city);

        document.dispatchEvent(new CustomEvent('mihrab:location-updated', { detail: locObj }));
        if (manualTrigger) showToast(`تم تحديث الموقع: ${locObj.city}`, 'success');
      },
      () => {
        if (state.location?.city) {
          updateLocationBadge(state.location.city);
        } else {
          updateLocationBadge('تحديد الموقع');
        }
        if (manualTrigger) {
          showToast('تعذر الوصول إلى GPS، يرجى تفعيل خدمة الموقع', 'warn');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }

  function initLocationHeader() {
    if (state.location?.city) {
      updateLocationBadge(state.location.city);
    }
    getEl('gpsRefreshBtn')?.addEventListener('click', () => requestGPSLocation(true));
    requestGPSLocation(false);
  }

  /* ==================== 6. آية اليوم ونافذة اختيار/تثبيت الآية ==================== */
  function getSurahMeta(surahNum) {
    return SURAHS_META.find((s) => s[0] === Number(surahNum)) || SURAHS_META[0];
  }

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDailyAyahChoice() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    return CURATED_DAILY_AYAHS[dayOfYear % CURATED_DAILY_AYAHS.length];
  }

  function stopDailyAyahAudio() {
    if (state.dailyAyahAudio) {
      state.dailyAyahAudio.pause();
      state.dailyAyahAudio.currentTime = 0;
    }
    state.isDailyAudioPlaying = false;
    const btn = getEl('btnListenDailyAyah');
    const span = btn?.querySelector('span');
    if (span) span.textContent = 'استماع للآية';
  }

  async function fetchAyahDetails(surahNum, ayahNum) {
    const url = `https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/quran-uthmani`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    if (!json || json.code !== 200 || !json.data) throw new Error('Invalid response');
    return {
      surah: Number(surahNum),
      ayah: Number(ayahNum),
      globalNumber: json.data.number,
      text: json.data.text,
      surahName: json.data.surah?.name || `سورة ${getSurahMeta(surahNum)[1]}`
    };
  }

  async function renderDailyAyahCard() {
    const modeLabel = getEl('dailyAyahModeLabel');
    const modeBtn = getEl('btnToggleAyahMode');
    const titleEl = getEl('dailyAyahCardTitle');
    const textEl = getEl('dailyAyahText');
    const metaEl = getEl('dailyAyahMeta');

    const isPinned = state.dailyAyahMode === 'pinned';
    if (modeLabel) modeLabel.textContent = isPinned ? 'مثبتة يدوياً' : 'تتجدد يومياً';
    if (modeBtn) modeBtn.classList.toggle('pinned', isPinned);
    if (titleEl) titleEl.textContent = isPinned ? 'الآية المثبتة' : 'آية اليوم';

    const target = isPinned ? state.pinnedAyah : getDailyAyahChoice();
    const sMeta = getSurahMeta(target.surah);

    if (metaEl) metaEl.textContent = `سورة ${sMeta[1]} • الآية ${target.ayah}`;

    // التحقق من الكاش المحلي
    const cached = loadJSON(STORAGE_KEYS.DAILY_AYAH_CACHE, null);
    const cacheTag = `${isPinned ? 'pin' : getTodayKey()}_${target.surah}:${target.ayah}`;
    if (cached && cached.tag === cacheTag && cached.data) {
      state.activeDailyAyah = cached.data;
      if (textEl) textEl.textContent = cached.data.text;
      return;
    }

    try {
      const data = await fetchAyahDetails(target.surah, target.ayah);
      state.activeDailyAyah = data;
      if (textEl) textEl.textContent = data.text;
      saveJSON(STORAGE_KEYS.DAILY_AYAH_CACHE, { tag: cacheTag, data });
    } catch (_) {
      const fallbackText = target.fallback || 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
      state.activeDailyAyah = {
        surah: target.surah,
        ayah: target.ayah,
        globalNumber: null,
        text: fallbackText,
        surahName: `سورة ${sMeta[1]}`
      };
      if (textEl) textEl.textContent = fallbackText;
    }
  }

  function populatePinAyahSelectors() {
    const surahSelect = getEl('modalPinSurahSelect');
    const ayahSelect = getEl('modalPinAyahSelect');
    if (!surahSelect || !ayahSelect) return;

    if (surahSelect.options.length === 0) {
      SURAHS_META.forEach(([num, name, count]) => {
        const opt = document.createElement('option');
        opt.value = String(num);
        opt.textContent = `${num}. سورة ${name} (${count} آية)`;
        surahSelect.appendChild(opt);
      });
    }

    surahSelect.value = String(state.pinnedAyah.surah || 2);
    updatePinAyahOptions(Number(surahSelect.value), state.pinnedAyah.ayah || 255);
  }

  function updatePinAyahOptions(surahNum, selectedAyah = 1) {
    const ayahSelect = getEl('modalPinAyahSelect');
    if (!ayahSelect) return;

    const [, , count] = getSurahMeta(surahNum);
    ayahSelect.innerHTML = '';
    for (let i = 1; i <= count; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = `الآية ${i}`;
      ayahSelect.appendChild(opt);
    }
    ayahSelect.value = String(Math.min(Math.max(1, selectedAyah), count));
    previewPinAyah();
  }

  async function previewPinAyah() {
    const surahSelect = getEl('modalPinSurahSelect');
    const ayahSelect = getEl('modalPinAyahSelect');
    const previewEl = getEl('modalPinPreview');
    if (!surahSelect || !ayahSelect || !previewEl) return;

    previewEl.textContent = 'جاري تحميل معاينة الآية...';
    try {
      const data = await fetchAyahDetails(surahSelect.value, ayahSelect.value);
      previewEl.textContent = data.text;
    } catch (_) {
      previewEl.textContent = 'تعذر جلب المعاينة حالياً — تحقق من الاتصال بالإنترنت.';
    }
  }

  function openPinAyahModal() {
    const modal = getEl('pinAyahModal');
    if (!modal) return;
    populatePinAyahSelectors();
    modal.classList.remove('hidden');
  }

  function closePinAyahModal() {
    const modal = getEl('pinAyahModal');
    if (modal) modal.classList.add('hidden');
  }

  async function toggleListenDailyAyah() {
    const btn = getEl('btnListenDailyAyah');
    const span = btn?.querySelector('span');

    if (state.isDailyAudioPlaying) {
      stopDailyAyahAudio();
      return;
    }

    const active = state.activeDailyAyah || getDailyAyahChoice();
    try {
      if (span) span.textContent = 'جاري التحميل...';
      let globalNumber = active.globalNumber;
      if (!globalNumber) {
        const fetched = await fetchAyahDetails(active.surah, active.ayah);
        globalNumber = fetched.globalNumber;
        state.activeDailyAyah = fetched;
      }

      if (!globalNumber) throw new Error('Missing ayah number');

      const audioUrl = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalNumber}.mp3`;
      if (!state.dailyAyahAudio) {
        state.dailyAyahAudio = new Audio();
      }
      state.dailyAyahAudio.src = audioUrl;
      state.dailyAyahAudio.onended = () => stopDailyAyahAudio();
      state.dailyAyahAudio.onerror = () => {
        stopDailyAyahAudio();
        showToast('تعذر تشغيل الصوت — تحقق من الاتصال', 'warn');
      };

      await state.dailyAyahAudio.play();
      state.isDailyAudioPlaying = true;
      if (span) span.textContent = 'إيقاف الصوت';
    } catch (_) {
      stopDailyAyahAudio();
      showToast('تعذر تشغيل صوت الآية حالياً', 'warn');
    }
  }

  function initDailyAyahAndModal() {
    getEl('btnToggleAyahMode')?.addEventListener('click', () => {
      state.dailyAyahMode = state.dailyAyahMode === 'daily' ? 'pinned' : 'daily';
      localStorage.setItem(STORAGE_KEYS.DAILY_AYAH_MODE, state.dailyAyahMode);
      stopDailyAyahAudio();
      renderDailyAyahCard();
    });

    getEl('btnOpenPinAyahModal')?.addEventListener('click', openPinAyahModal);
    getEl('btnClosePinModal')?.addEventListener('click', closePinAyahModal);

    const pinModal = getEl('pinAyahModal');
    pinModal?.addEventListener('click', (e) => {
      if (e.target === pinModal) closePinAyahModal();
    });

    getEl('modalPinSurahSelect')?.addEventListener('change', (e) => {
      updatePinAyahOptions(Number(e.target.value), 1);
    });

    getEl('modalPinAyahSelect')?.addEventListener('change', previewPinAyah);

    getEl('btnConfirmPinAyah')?.addEventListener('click', () => {
      const surah = Number(getEl('modalPinSurahSelect')?.value || 2);
      const ayah = Number(getEl('modalPinAyahSelect')?.value || 255);
      state.pinnedAyah = { surah, ayah };
      state.dailyAyahMode = 'pinned';
      saveJSON(STORAGE_KEYS.PINNED_AYAH, state.pinnedAyah);
      localStorage.setItem(STORAGE_KEYS.DAILY_AYAH_MODE, 'pinned');
      closePinAyahModal();
      stopDailyAyahAudio();
      renderDailyAyahCard();
      showToast('تم تثبيت الآية في الشاشة الرئيسية', 'success');
    });

    getEl('btnListenDailyAyah')?.addEventListener('click', toggleListenDailyAyah);

    renderDailyAyahCard();
  }

  /* ==================== 7. زر الرجوع الذكي لأندرويد ==================== */
  function closeTafsirIfOpen() {
    const sheet = getEl('tafsirBottomSheet');
    const backdrop = getEl('tafsirBackdrop');
    if (!isVisible(sheet)) return false;

    const closeBtn = getEl('btnCloseTafsirSheet');
    if (closeBtn) closeBtn.click();

    sheet?.classList.add('hidden');
    backdrop?.classList.add('hidden');
    return true;
  }

  function closePinModalIfOpen() {
    const modal = getEl('pinAyahModal');
    if (!isVisible(modal)) return false;
    closePinAyahModal();
    return true;
  }

  function closeThemeModalIfOpen() {
    const modal = getEl('themeModal');
    if (!isVisible(modal)) return false;
    closeThemeModal();
    return true;
  }

  function exitLandscapeIfActive() {
    const stage = getEl('quranLandscapeStage');
    const isLandscape =
      document.body.classList.contains('quran-landscape-active') ||
      Boolean(stage && stage.classList.contains('landscape-active'));

    if (!isLandscape) return false;

    const exitBtn = getEl('btnExitLandscape');
    if (exitBtn) exitBtn.click();

    document.body.classList.remove('quran-landscape-active');
    stage?.classList.remove('landscape-active');
    getEl('landscapeHudBar')?.classList.add('hidden');
    return true;
  }

  function exitSurahReadingIfActive() {
    if (state.currentTab !== 'quran') return false;
    const readingView = getEl('quranReadingView');
    const isReading =
      document.body.classList.contains('reading-surah-active') ||
      isVisible(readingView);

    if (!isReading) return false;

    const backBtn = getEl('btnBackToSurahIndex');
    if (backBtn) backBtn.click();

    document.body.classList.remove('reading-surah-active');
    readingView?.classList.add('hidden');
    getEl('quranIndexPanel')?.classList.remove('hidden');
    return true;
  }

  function closeReciterResultsIfOpen() {
    const box = getEl('reciterSearchResults');
    if (!isVisible(box)) return false;
    box.classList.add('hidden');
    return true;
  }

  function exitApplication() {
    const capApp = window.Capacitor?.Plugins?.App;
    if (capApp && typeof capApp.exitApp === 'function') {
      capApp.exitApp();
      return;
    }

    if (navigator.app && typeof navigator.app.exitApp === 'function') {
      navigator.app.exitApp();
      return;
    }

    // في المتصفح العادي فقط: لا يوجد exitApp برمجي
    showToast('يمكنك إغلاق التبويب الآن', 'info', 2000);
  }

  function handleSmartBack() {
    const now = Date.now();
    if (now - state.lastBackHandledAt < 180) {
      return true;
    }
    state.lastBackHandledAt = now;

    // 1) إغلاق النوافذ المنبثقة أولاً (من الأعلى للأسفل)
    if (closeTafsirIfOpen()) return true;
    if (closePinModalIfOpen()) return true;
    if (closeThemeModalIfOpen()) return true;

    // 2) الخروج من الوضع الأفقي للمصحف
    if (exitLandscapeIfActive()) return true;

    // 3) الرجوع من قراءة السورة إلى فهرس السور
    if (exitSurahReadingIfActive()) return true;

    // 4) إخفاء نتائج البحث عن القارئ إن كانت مفتوحة
    if (closeReciterResultsIfOpen()) return true;

    // 5) الرجوع خطوة للخلف في تبويبات التطبيق حتى الوصول للواجهة الرئيسية
    if (state.currentTab !== 'home') {
      let prevTab = 'home';
      while (state.tabHistory.length > 0) {
        const candidate = state.tabHistory.pop();
        if (candidate && candidate !== state.currentTab) {
          prevTab = candidate;
          break;
        }
      }
      switchTab(prevTab, { pushHistory: false });
      return true;
    }

    // 6) في الواجهة الرئيسية: الخروج فقط عند الضغط مرتين خلال ثانيتين
    if (now - state.lastBackPressAt < 2000) {
      state.lastBackPressAt = 0;
      exitApplication();
      return false;
    }

    state.lastBackPressAt = now;
    showToast('اضغط مرة أخرى للخروج من التطبيق', 'warn', 2000);
    return true;
  }

  function initAndroidBackButton() {
    let nativeHandled = false;

    // دعم Capacitor
    const capApp = window.Capacitor?.Plugins?.App;
    if (capApp && typeof capApp.addListener === 'function') {
      nativeHandled = true;
      capApp.addListener('backButton', () => {
        handleSmartBack();
      });
    }

    // دعم Cordova
    document.addEventListener(
      'deviceready',
      () => {
        nativeHandled = true;
        document.addEventListener(
          'backbutton',
          (e) => {
            e.preventDefault();
            handleSmartBack();
          },
          false
        );
      },
      false
    );

    // دعم WebView / المتصفح كاحتياط عندما لا يتوفر المستمع الأصلي
    if (window.history && typeof window.history.pushState === 'function') {
      try {
        if (!window.history.state || !window.history.state.mihrabGuard) {
          window.history.pushState({ mihrabGuard: true }, '');
        }
      } catch (_) {}

      window.addEventListener('popstate', () => {
        if (nativeHandled) return;
        const stayInApp = handleSmartBack();
        if (stayInApp) {
          try {
            window.history.pushState({ mihrabGuard: true }, '');
          } catch (_) {}
        }
      });
    }
  }

  /* ==================== 8. واجهة عامة مساعدة للملفات الأخرى ==================== */
  window.showToast = showToast;
  window.switchTab = switchTab;
  window.MihrabApp = {
    state,
    showToast,
    switchTab,
    applyTheme,
    requestGPSLocation,
    handleSmartBack,
    getSurahsMeta: () => SURAHS_META
  };

  /* ==================== التهيئة عند جاهزية الصفحة ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemesAndShare();
    updateHeaderDates();
    initLocationHeader();
    initDailyAyahAndModal();
    initAndroidBackButton();

    // تحديث التاريخ تلقائياً كل دقيقة عند منتصف الليل
    setInterval(updateHeaderDates, 60000);
  });
})();
