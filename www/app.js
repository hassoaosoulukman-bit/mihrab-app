/* =========================================================
   مِحْرَاب V5.0 — المحرك الأساسي وإصلاح زر الرجوع خطوة للخلف
   ========================================================= */

(function () {
  'use strict';

  const DB_NAME = 'MihrabAudioDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'audioFiles';

  const DIRECT_APK_URL =
    'https://github.com/hassoaosoulukman-bit/mihrab-app/releases/latest/download/Mihrab.apk';

  const APP_THEMES = {
    emerald: { label: 'الأخضر الزمردي الملكي', metaColor: '#031913' },
    navy: { label: 'الكحلي الليلي', metaColor: '#060f22' },
    brown: { label: 'البني التراثي الدافئ', metaColor: '#180f0a' },
    purple: { label: 'البنفسجي الملكي', metaColor: '#140921' },
    teal: { label: 'الفيروزي الهادئ', metaColor: '#041d22' },
    amoled: { label: 'الأسود الفحمي AMOLED', metaColor: '#000000' }
  };

  const storage = {
    get(key, fallback = null) {
      try {
        const raw = localStorage.getItem(key);
        return raw !== null ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn('تعذر الحفظ في localStorage:', e);
      }
    }
  };

  // ==================== مشاركة التطبيق برابط التحميل المباشر للـ APK ====================
  async function shareMihrabApp() {
    const shareTitle = 'تطبيق مِحْرَاب الإسلامي المتكامل';
    const shareText =
      '🕌 السلام عليكم ورحمة الله\nأهديكم تطبيق (مِحْرَاب): القرآن الكريم بأصوات مئات القرّاء مع التفسير الصوتي، ومواقيت الصلاة والأذان، وأقرب المساجد، والقبلة 360°، والأذكار. مجاني وبدون إعلانات 🌙\nتعرّفوا عليه وحمّلوه من هنا:';
    const shareUrl = 'https://hassoaosoulukman-bit.github.io/mihrab-app/';

    try {
      const capShare = window.Capacitor?.Plugins?.Share;
      if (capShare && typeof capShare.share === 'function') {
        await capShare.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
          dialogTitle: 'مشاركة تطبيق مِحْرَاب'
        });
        return;
      }

      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl
        });
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }

    const fullCopyText = `${shareTitle}\n${shareText}\n${shareUrl}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullCopyText);
        showToast('تم نسخ رسالة المشاركة ورابط صفحة التطبيق بنجاح', 'success');
        return;
      }
    } catch (e) {
      // الانتقال للطريقة الاحتياطية
    }

    const ta = document.createElement('textarea');
    ta.value = fullCopyText;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('تم نسخ رابط صفحة تطبيق مِحْرَاب بنجاح', 'success');
    } catch (e) {
      showToast(`رابط التطبيق: ${shareUrl}`, 'info');
    }
    ta.remove();
  }

  // ==================== إدارة الثيمات اللونية الـ 6 ====================
  function applyAppTheme(themeKey, showFeedback = false) {
    const validKey = APP_THEMES[themeKey] ? themeKey : 'emerald';
    document.documentElement.setAttribute('data-app-theme', validKey);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', APP_THEMES[validKey].metaColor);
    }

    document.querySelectorAll('.theme-swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === validKey);
    });

    storage.set('mihrab_app_theme', validKey);

    if (showFeedback) {
      showToast(`تم تفعيل ثيم: ${APP_THEMES[validKey].label}`, 'success');
    }
  }

  function initThemeModal() {
    const savedTheme = storage.get('mihrab_app_theme', 'emerald');
    applyAppTheme(savedTheme, false);

    const openBtn = document.getElementById('btnOpenThemeModal');
    const closeBtn = document.getElementById('btnCloseThemeModal');
    const modal = document.getElementById('themeModal');

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
      });
    }

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }

    document.querySelectorAll('.theme-swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyAppTheme(btn.dataset.theme, true);
        if (modal) modal.classList.add('hidden');
      });
    });
  }

  // ==================== قاعدة بيانات الملفات (صوت + صور) IndexedDB ====================
  const objectUrlCache = new Map();

  function openAudioDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('المتصفح لا يدعم IndexedDB'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  const audioDB = {
    async saveAudioFile(id, file) {
      const arrayBuffer = await file.arrayBuffer();
      const mimeType = file.type || 'application/octet-stream';
      const db = await openAudioDB();

      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const record = {
          id,
          name: file.name || 'ملف مخصص',
          type: mimeType,
          buffer: arrayBuffer,
          updatedAt: Date.now()
        };
        const req = store.put(record);
        req.onsuccess = () => {
          if (objectUrlCache.has(id)) {
            URL.revokeObjectURL(objectUrlCache.get(id));
            objectUrlCache.delete(id);
          }
          resolve({ id, name: record.name, type: record.type });
        };
        req.onerror = () => reject(req.error);
      });
    },

    async getAudioRecord(id) {
      const db = await openAudioDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    },

    async getAudioUrl(id) {
      const record = await this.getAudioRecord(id);
      if (!record || !record.buffer) return null;

      if (objectUrlCache.has(id)) {
        return { url: objectUrlCache.get(id), name: record.name };
      }

      const blob = new Blob([record.buffer], { type: record.type || 'audio/mpeg' });
      const url = URL.createObjectURL(blob);
      objectUrlCache.set(id, url);
      return { url, name: record.name };
    },

    async getAudioMeta(id) {
      const record = await this.getAudioRecord(id);
      if (!record) return null;
      return { name: record.name, updatedAt: record.updatedAt };
    },

    async deleteAudioFile(id) {
      const db = await openAudioDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(id);
        req.onsuccess = () => {
          if (objectUrlCache.has(id)) {
            URL.revokeObjectURL(objectUrlCache.get(id));
            objectUrlCache.delete(id);
          }
          resolve(true);
        };
        req.onerror = () => reject(req.error);
      });
    }
  };

  // ==================== أدوات مساعدة عامة ====================
  function toArabicDigits(input) {
    const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(input).replace(/\d/g, (d) => map[Number(d)]);
  }

  function normalizeArabic(text) {
    if (!text) return '';
    const arNums = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
    return String(text)
      .replace(/[٠-٩]/g, (d) => arNums[d])
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .toLowerCase()
      .trim();
  }

  function formatSeconds(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function deg2rad(deg) {
    return (deg * Math.PI) / 180;
  }

  function rad2deg(rad) {
    return (rad * 180) / Math.PI;
  }

  function haversineDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function bearingDegrees(lat1, lon1, lat2, lon2) {
    const phi1 = deg2rad(lat1);
    const phi2 = deg2rad(lat2);
    const dLambda = deg2rad(lon2 - lon1);
    const y = Math.sin(dLambda) * Math.cos(phi2);
    const x =
      Math.cos(phi1) * Math.sin(phi2) -
      Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
    return (rad2deg(Math.atan2(y, x)) + 360) % 360;
  }

  function bearingToArabicDirection(deg) {
    const dirs = [
      'الشمال',
      'الشمال الشرقي',
      'الشرق',
      'الجنوب الشرقي',
      'الجنوب',
      'الجنوب الغربي',
      'الغرب',
      'الشمال الغربي'
    ];
    const index = Math.round(((deg % 360) / 45)) % 8;
    return dirs[index];
  }

  // ==================== الإشعارات المنبثقة (Toast) ====================
  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const el = document.createElement('div');
    el.className = `toast-msg ${type}`;
    el.textContent = message;
    container.appendChild(el);

    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  // ==================== التاريخ الهجري بالعربي والميلادي بالإنجليزي كاملين ====================
  function updateHeaderDates() {
    const hijriEl = document.getElementById('hijriDateHeader');
    const gregEl = document.getElementById('gregorianDateHeader');
    const now = new Date();

    if (hijriEl) {
      try {
        const hijriText = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(now);
        hijriEl.textContent = hijriText.includes('هـ') ? hijriText : `${hijriText} هـ`;
      } catch (e) {
        hijriEl.textContent = now.toLocaleDateString('ar-SA', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        });
      }
    }

    if (gregEl) {
      try {
        const gregText = new Intl.DateTimeFormat('en-US', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(now);
        gregEl.textContent = gregText;
      } catch (e) {
        gregEl.textContent = now.toDateString();
      }
    }
  }

  // ==================== إدارة التنقل وسجل التبويبات ====================
  let currentTab = 'home';
  const tabHistory = ['home'];

  function switchTab(tabName, options = {}) {
    const { skipHistoryPush = false } = options;
    const targetView = document.getElementById(`view-${tabName}`);
    if (!targetView) return;

    currentTab = tabName;

    if (!skipHistoryPush) {
      if (tabName === 'home') {
        tabHistory.length = 0;
        tabHistory.push('home');
      } else if (tabHistory[tabHistory.length - 1] !== tabName) {
        tabHistory.push(tabName);
      }
    }

    document.querySelectorAll('.tab-view').forEach((view) => {
      view.classList.toggle('active', view.id === `view-${tabName}`);
    });

    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    ensureHistoryGuardState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('mihrab:tabchange', { detail: { tab: tabName } }));

    // بطاقتا المسجدين المختارين تظهران معاً في الرئيسية وشاشة الأذان: نحدّثهما عند الدخول لأي منهما
    if (tabName === 'home' || tabName === 'adhan') {
      refreshSelectedMosquesViews();
    }
  }

  // استدعاء آمن لإعادة رسم بطاقتي المسجدين (المسجد #١ و #٢) مع أوقات الصلوات لكل منهما
  function refreshSelectedMosquesViews() {
    try {
      if (window.MihrabIbadah && typeof window.MihrabIbadah.renderSelectedMosques === 'function') {
        window.MihrabIbadah.renderSelectedMosques();
      }
    } catch (e) {
      // تجاهل: لا يجب أن يوقف هذا أي وظيفة أخرى
    }
  }

  // عند عودة المستخدم للتطبيق (فتح الشاشة/الرجوع من تطبيق آخر) نحدّث المسافات وتمييز الصلاة القادمة
  function bindResumeRefresh() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') refreshSelectedMosquesViews();
    });
    try {
      const capApp = getCapacitorAppPlugin();
      if (capApp && typeof capApp.addListener === 'function') {
        const reg = capApp.addListener('appStateChange', (state) => {
          if (state && state.isActive) refreshSelectedMosquesViews();
        });
        if (reg && typeof reg.catch === 'function') reg.catch(() => {});
      }
    } catch (e) {
      // تجاهل
    }
  }

  // ==================== إصلاح زر الرجوع في أندرويد (Capacitor) ====================
  // الترتيب: 1) إغلاق أي نافذة/وضع مفتوح  2) أي قسم غير الرئيسية -> الرئيسية  3) الرئيسية: ضغطتان خلال ثانيتين للخروج
  const EXIT_CONFIRM_WINDOW_MS = 2000;
  let lastBackEventAt = 0;
  let lastHomeBackPressAt = 0;
  let capacitorBackBound = false;
  let exitingViaHistory = false;
  let gestureGuardPushed = false;

  // الحصول على مكوّن Capacitor App بأكثر من طريقة (Plugins أولاً ثم registerPlugin)
  function getCapacitorAppPlugin() {
    try {
      const cap = window.Capacitor;
      if (!cap) return null;
      if (cap.Plugins && cap.Plugins.App) return cap.Plugins.App;
      if (typeof cap.registerPlugin === 'function') return cap.registerPlugin('App');
    } catch (e) {
      // تجاهل
    }
    return null;
  }

  // الخروج الفعلي من التطبيق: Capacitor ثم Cordova ثم احتياط history
  function exitMihrabApp() {
    try {
      const capApp = getCapacitorAppPlugin();
      if (capApp && typeof capApp.exitApp === 'function') {
        capApp.exitApp();
        return;
      }
    } catch (e) {
      // الانتقال للطريقة التالية
    }

    try {
      if (navigator.app && typeof navigator.app.exitApp === 'function') {
        navigator.app.exitApp();
        return;
      }
    } catch (e) {
      // الانتقال للطريقة التالية
    }

    // احتياط: الرجوع خارج حارس السجل
    exitingViaHistory = true;
    try {
      const steps = Math.max(1, Math.min(history.length - 1, 8));
      history.go(-steps);
    } catch (e) {
      // تجاهل
    }
    setTimeout(() => {
      try {
        window.close();
      } catch (e) {
        // تجاهل
      }
      exitingViaHistory = false;
    }, 600);
  }

  function ensureHistoryGuardState() {
    try {
      if (!history.state || !history.state.mihrabGuard) {
        history.replaceState({ mihrabGuard: 1 }, '');
        history.pushState({ mihrabGuard: 2 }, '');
      } else if (history.state.mihrabGuard === 1) {
        history.pushState({ mihrabGuard: 2 }, '');
      }
    } catch (e) {
      // تجاهل
    }
  }

  function stepBackOneLevelWithoutExit() {
    const now = Date.now();
    if (now - lastBackEventAt < 200) {
      return;
    }
    lastBackEventAt = now;

    // أ-1) أي نافذة منبثقة مفتوحة (الإعدادات/الثيمات، تثبيت آية، اختيار مسجد... إلخ) -> إغلاقها فقط
    const openDialogs = Array.from(
      document.querySelectorAll('.modal-backdrop:not(.hidden), [role="dialog"]:not(.hidden)')
    );
    if (openDialogs.length > 0) {
      openDialogs.forEach((el) => el.classList.add('hidden'));
      return;
    }

    // أ-2) قائمة نتائج بحث القراء مفتوحة -> إغلاقها فقط
    const reciterResults = document.getElementById('reciterSearchResults');
    if (reciterResults && !reciterResults.classList.contains('hidden')) {
      reciterResults.classList.add('hidden');
      const reciterInput = document.getElementById('reciterSearchInput');
      if (reciterInput) reciterInput.blur();
      return;
    }

    // أ-3) وضع ملء الشاشة بالعرض للمصحف مفعّل -> الخروج منه فقط
    if (document.body.classList.contains('quran-landscape-active')) {
      const exitLandscapeBtn = document.getElementById('btnExitLandscape');
      if (exitLandscapeBtn) exitLandscapeBtn.click();
      return;
    }

    // ب) أي قسم غير الرئيسية (مصحف، قبلة، أذان، مساجد...) -> الرجوع للرئيسية
    if (currentTab !== 'home') {
      lastHomeBackPressAt = 0;
      switchTab('home');
      return;
    }

    // ج) الرئيسية بلا نوافذ: ضغطتان متتاليتان خلال ثانيتين للخروج
    if (lastHomeBackPressAt && now - lastHomeBackPressAt <= EXIT_CONFIRM_WINDOW_MS) {
      lastHomeBackPressAt = 0;
      exitMihrabApp();
      return;
    }
    lastHomeBackPressAt = now;
    showToast('اضغط مرة أخرى للخروج', 'info');
  }

  function bindCapacitorBackListenerIfReady() {
    if (capacitorBackBound) return true;
    const capApp = getCapacitorAppPlugin();
    if (capApp && typeof capApp.addListener === 'function') {
      capacitorBackBound = true;
      try {
        const registration = capApp.addListener('backButton', () => {
          stepBackOneLevelWithoutExit();
          ensureHistoryGuardState();
        });
        if (registration && typeof registration.catch === 'function') {
          registration.catch(() => {
            capacitorBackBound = false;
          });
        }
      } catch (e) {
        capacitorBackBound = false;
        return false;
      }
      return true;
    }
    return false;
  }

  let hardwareBackInitialized = false;
  let capacitorBindAttempts = 0;
  let capacitorBindWarned = false;

  function bindCapacitorWithDiagnostics() {
    capacitorBindAttempts += 1;
    const ok = bindCapacitorBackListenerIfReady();
    window.__mihrabBackStatus = { capacitorBound: !!capacitorBackBound, attempts: capacitorBindAttempts };
    return ok;
  }

  function initHardwareBackButton() {
    if (hardwareBackInitialized) return;
    hardwareBackInitialized = true;
    ensureHistoryGuardState();

    // كروم/WebView يتجاهل مدخلات السجل المضافة بدون لمس المستخدم عند الرجوع،
    // لذلك نضيف مدخل حماية جديد عند أول لمسة بعد كل رجوع (احتياط إن لم يعمل مكوّن Capacitor)
    const armGuardOnGesture = () => {
      if (gestureGuardPushed) return;
      gestureGuardPushed = true;
      try {
        history.pushState({ mihrabGuard: 2, g: Date.now() }, '');
      } catch (e) {
        // تجاهل
      }
    };
    ['pointerdown', 'touchstart', 'click'].forEach((ev) => {
      window.addEventListener(ev, armGuardOnGesture, { capture: true, passive: true });
    });

    // 1. حدث popstate للمتصفح و WebView
    window.addEventListener('popstate', () => {
      if (exitingViaHistory) return;
      gestureGuardPushed = false;
      stepBackOneLevelWithoutExit();
      ensureHistoryGuardState();
    });

    // 2. حدث backbutton القياسي لـ Cordova / WebView (مع منع الإغلاق التلقائي)
    document.addEventListener(
      'backbutton',
      (e) => {
        if (e && typeof e.preventDefault === 'function') {
          e.preventDefault();
        }
        stepBackOneLevelWithoutExit();
        ensureHistoryGuardState();
      },
      false
    );

    // نسخة على window أيضاً (بعض نسخ WebView تُطلق الحدث على window)
    window.addEventListener(
      'backbutton',
      (e) => {
        if (e && typeof e.preventDefault === 'function') {
          e.preventDefault();
        }
        stepBackOneLevelWithoutExit();
        ensureHistoryGuardState();
      },
      false
    );

    // 3. ربط @capacitor/app backButton مع إعادة المحاولة إن تأخر تهيئة الجسر
    if (!bindCapacitorWithDiagnostics()) {
      document.addEventListener('deviceready', bindCapacitorWithDiagnostics, false);
      [300, 800, 1500, 3000, 6000].forEach((ms) => setTimeout(bindCapacitorWithDiagnostics, ms));
      // تنبيه تشخيصي واحد: إن لم يُربط مكوّن Capacitor App بعد 7 ثوانٍ
      setTimeout(() => {
        if (!capacitorBackBound && !capacitorBindWarned) {
          capacitorBindWarned = true;
          try {
            showToast('تنبيه: مكوّن @capacitor/app غير متاح، زر الرجوع يعمل بالوضع الاحتياطي فقط', 'warn');
          } catch (e) {
            // تجاهل
          }
        }
      }, 7000);
    }
  }

  // تفعيل زر الرجوع فوراً عند تحميل الملف (دون انتظار بقية التهيئة حتى لا يوقفه أي خطأ سابق)
  try {
    initHardwareBackButton();
  } catch (e) {
    // سيُعاد المحاولة داخل initAppShell
  }

  // ==================== محرك GPS والموقع الجغرافي ====================
  const locationState = {
    lat: 21.4225,
    lon: 39.8262,
    city: 'مكة المكرمة (افتراضي)',
    isAccurate: false
  };

  async function reverseGeocode(lat, lon) {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&accept-language=ar`;
      const res = await fetch(url, {
        headers: {
          Accept: 'application/json',
          'User-Agent': 'MihrabIslamicApp/5.0 (com.mihrab.islamic)'
        }
      });
      if (!res.ok) throw new Error('فشل جلب اسم المدينة');
      const data = await res.json();
      const addr = data.address || {};
      const place =
        addr.city ||
        addr.town ||
        addr.village ||
        addr.suburb ||
        addr.state ||
        addr.country;
      return place || `${lat.toFixed(3)}, ${lon.toFixed(3)}`;
    } catch (e) {
      return `${lat.toFixed(3)}, ${lon.toFixed(3)}`;
    }
  }

  async function getCoordinatesNativeOrWeb() {
    const capGeo = window.Capacitor?.Plugins?.Geolocation;
    if (capGeo) {
      try {
        await capGeo.requestPermissions();
      } catch (e) {
        // تجاهل إذا كانت الصلاحية ممنوحة مسبقاً
      }
      const pos = await capGeo.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000
      });
      return {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude
      };
    }

    if (!('geolocation' in navigator)) {
      throw new Error('المتصفح لا يدعم تحديد الموقع GPS');
    }

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
          });
        },
        (err) => reject(err),
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000
        }
      );
    });
  }

  function updateLocationUI() {
    const headerLoc = document.getElementById('headerLocationText');
    if (headerLoc) {
      headerLoc.textContent = locationState.city;
    }
  }

  // آخر مدينة وإحداثيات ناجحة: تُعرض فوراً عند الفتح ولا تُستبدل عند تعذر GPS
  function readSavedLocation() {
    const isValid = (c) => c && Number.isFinite(c.lat) && Number.isFinite(c.lon);
    const last = storage.get('mihrab_last_coords');
    if (isValid(last)) return last;
    const coords = storage.get('mihrab_saved_coords');
    if (!isValid(coords)) return null;
    return { lat: coords.lat, lon: coords.lon, city: storage.get('mihrab_saved_city') };
  }

  async function refreshLocation(showFeedback = false) {
    const headerLoc = document.getElementById('headerLocationText');
    // «جاري التحديد...» فقط عند الضغط اليدوي أو عند عدم وجود مدينة محفوظة
    if (headerLoc && (showFeedback || !readSavedLocation()?.city)) {
      headerLoc.textContent = 'جاري التحديد...';
    }

    try {
      const coords = await getCoordinatesNativeOrWeb();
      locationState.lat = coords.lat;
      locationState.lon = coords.lon;
      locationState.isAccurate = true;
      let city = await reverseGeocode(coords.lat, coords.lon);
      // reverseGeocode يعيد أرقام الإحداثيات عند تعذر جلب الاسم (بلا إنترنت)
      if (city === `${coords.lat.toFixed(3)}, ${coords.lon.toFixed(3)}`) {
        const savedCity = storage.get('mihrab_saved_city');
        const savedCoords = storage.get('mihrab_saved_coords');
        if (savedCity && savedCoords && haversineDistanceKm(coords.lat, coords.lon, savedCoords.lat, savedCoords.lon) < 25) {
          city = savedCity;
        }
      } else {
        storage.set('mihrab_saved_city', city);
        storage.set('mihrab_saved_coords', { lat: coords.lat, lon: coords.lon });
      }
      locationState.city = city;

      storage.set('mihrab_last_coords', {
        lat: locationState.lat,
        lon: locationState.lon,
        city: locationState.city,
        updatedAt: Date.now()
      });

      updateLocationUI();
      window.dispatchEvent(new CustomEvent('mihrab:locationupdated', { detail: { ...locationState } }));

      if (showFeedback) {
        showToast(`تم تحديث الموقع: ${locationState.city}`, 'success');
      }
    } catch (err) {
      const cached = readSavedLocation();
      if (cached) {
        locationState.lat = cached.lat;
        locationState.lon = cached.lon;
        locationState.city = cached.city || 'آخر موقع محفوظ';
        locationState.isAccurate = true;
      } else {
        locationState.city = 'مكة المكرمة (افتراضي)';
      }

      updateLocationUI();
      window.dispatchEvent(new CustomEvent('mihrab:locationupdated', { detail: { ...locationState } }));

      if (showFeedback) {
        showToast('تعذر الوصول إلى GPS، تأكد من تفعيل الموقع والصلاحيات', 'warn');
      }
    }
  }

  // ==================== التهيئة الأولية ====================
  function initAppShell() {
    initHardwareBackButton();
    try { initThemeModal(); } catch (e) { /* تجاهل */ }
    try { updateHeaderDates(); } catch (e) { /* تجاهل */ }

    const cached = readSavedLocation();
    if (cached) {
      locationState.lat = cached.lat;
      locationState.lon = cached.lon;
      locationState.city = cached.city || 'موقع محفوظ';
      locationState.isAccurate = true;
    }
    updateLocationUI();

    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
      });
    });

    document.querySelectorAll('.quick-card[data-goto]').forEach((card) => {
      card.addEventListener('click', () => {
        switchTab(card.dataset.goto);
      });
    });

    const gpsBtn = document.getElementById('gpsRefreshBtn');
    if (gpsBtn) {
      gpsBtn.addEventListener('click', () => refreshLocation(true));
    }

    const quickMomBtn = document.getElementById('quickMomBtn');
    if (quickMomBtn) {
      quickMomBtn.addEventListener('click', () => {
        switchTab('quran');
        if (window.MihrabQuran && typeof window.MihrabQuran.activateMomModeAndResume === 'function') {
          window.MihrabQuran.activateMomModeAndResume();
        }
      });
    }

    ['btnShareAppHome', 'btnShareAppSettings'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', shareMihrabApp);
      }
    });

    bindResumeRefresh();
    refreshLocation(false);
    try { initAnnouncements(); } catch (e) { /* تجاهل */ }
    // فحص التحديثات بعد ٣ ثوانٍ حتى لا يبطئ فتح التطبيق
    setTimeout(checkForAppUpdate, 3000);
  }

  // ==================== فاحص التحديثات التلقائي (www/version.json) ====================
  // رقم النسخة المثبتة window.APP_BUILD_NUMBER يحقنه build.yml في أول هذا الملف قبل تجميع الـ APK
  const VERSION_URL =
    'https://raw.githubusercontent.com/hassoaosoulukman-bit/mihrab-app/main/www/version.json';
  const RELEASES_URL_PREFIX = 'https://github.com/hassoaosoulukman-bit/mihrab-app/releases/';

  async function checkForAppUpdate() {
    const installed = Number(window.APP_BUILD_NUMBER);
    if (!Number.isInteger(installed) || installed <= 0) return; // نسخة تجريبية بلا رقم بناء
    try {
      const res = await fetch(`${VERSION_URL}?t=` + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !(Number(data.versionCode) > installed)) return;
      // لا نقبل إلا رابطاً من صفحة إصدارات التطبيق نفسه
      const url =
        typeof data.url === 'string' && data.url.startsWith(RELEASES_URL_PREFIX) ? data.url : DIRECT_APK_URL;
      showUpdateDialog(String(data.versionName || ''), url);
    } catch (e) {
      // بلا إنترنت: نعيد الفحص عند فتح التطبيق مرة أخرى
    }
  }

  function showUpdateDialog(versionName, url) {
    if (document.getElementById('appUpdateModal')) return;
    const modal = document.createElement('div');
    modal.id = 'appUpdateModal';
    modal.className = 'modal-backdrop'; // زر رجوع أندرويد يغلقها مثل بقية النوافذ
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'appUpdateTitle');
    modal.innerHTML = `
      <div class="modal-card" style="text-align:center;">
        <h3 id="appUpdateTitle" class="card-title-gold" style="line-height:1.8;">✨ يتوفر تحديث جديد لتطبيق مِحراب</h3>
        <p class="small-muted" data-version></p>
        <button type="button" class="btn-royal-gold" data-update style="width:100%;">⬇️ تحديث التطبيق الآن</button>
        <button type="button" class="btn-outline-gold" data-later style="width:100%;">لاحقاً</button>
      </div>
    `;
    modal.querySelector('[data-version]').textContent = versionName
      ? `الإصدار الجديد: ${versionName} — يُثبَّت فوق النسخة الحالية`
      : 'يُثبَّت فوق النسخة الحالية';
    modal.querySelector('[data-update]').addEventListener('click', () => {
      // _system: يفتح الرابط في المتصفح الخارجي لتنزيل الـ APK
      window.open(url, '_system');
      modal.remove();
    });
    modal.querySelector('[data-later]').addEventListener('click', () => modal.remove());
    document.body.appendChild(modal);
  }

  // ==================== إشعارات التحديثات والإضافات (www/announcements.json) ====================
  const ANNOUNCEMENTS_URL =
    'https://raw.githubusercontent.com/hassoaosoulukman-bit/mihrab-app/main/www/announcements.json';
  const ANNOUNCEMENTS_CACHE_KEY = 'mihrab_announcements_v1';
  const ANNOUNCEMENTS_SEEN_KEY = 'mihrab_announcements_seen_v1';
  const ANNOUNCEMENT_SECTIONS = ['home', 'quran', 'adhan', 'mosques', 'qibla', 'tafsir', 'azkar'];
  let announcementsSyncedAt = 0;

  function cleanAnnouncements(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter((a) => a && typeof a.id === 'string' && typeof a.title === 'string' && a.title.trim())
      .map((a) => ({
        id: a.id,
        title: a.title,
        details: typeof a.details === 'string' ? a.details : '',
        date: typeof a.date === 'string' ? a.date : '',
        section: ANNOUNCEMENT_SECTIONS.includes(a.section) ? a.section : ''
      }));
  }

  function readAnnouncementsCache() {
    const saved = storage.get(ANNOUNCEMENTS_CACHE_KEY, null) || {};
    return { items: cleanAnnouncements(saved.items), holdUntil: Number(saved.holdUntil) || 0 };
  }

  function getSeenAnnouncements() {
    const seen = storage.get(ANNOUNCEMENTS_SEEN_KEY, []);
    return new Set(Array.isArray(seen) ? seen : []);
  }

  function updateAnnouncementsBadge() {
    const badge = document.getElementById('announcementsBadge');
    if (!badge) return;
    const seen = getSeenAnnouncements();
    const count = readAnnouncementsCache().items.filter((a) => !seen.has(a.id)).length;
    badge.textContent = count > 9 ? '+٩' : toArabicDigits(count);
    badge.classList.toggle('hidden', count === 0);
  }

  function formatAnnouncementDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('ar-EG-u-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
    } catch (e) {
      return date.toLocaleDateString();
    }
  }

  // يعرض القائمة ويعلّم كل ما ظهر فيها مقروءاً
  function renderAnnouncements() {
    const box = document.getElementById('announcementsList');
    const modal = document.getElementById('announcementsModal');
    if (!box || !modal) return;
    const { items } = readAnnouncementsCache();
    const seen = getSeenAnnouncements();
    box.innerHTML = '';
    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'small-muted';
      empty.textContent = 'لا توجد إشعارات حالياً.';
      box.appendChild(empty);
    }
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = seen.has(item.id) ? 'ann-item' : 'ann-item is-new';
      const add = (tag, text) => {
        if (!text) return;
        const el = document.createElement(tag);
        el.textContent = text;
        card.appendChild(el);
      };
      add('strong', item.title);
      add('p', item.details);
      add('small', formatAnnouncementDate(item.date));
      if (item.section) {
        const go = document.createElement('button');
        go.type = 'button';
        go.className = 'pill-action-btn';
        go.textContent = 'انتقال للقسم';
        go.addEventListener('click', () => {
          modal.classList.add('hidden');
          switchTab(item.section);
        });
        card.appendChild(go);
      }
      box.appendChild(card);
    });
    storage.set(ANNOUNCEMENTS_SEEN_KEY, items.map((a) => a.id));
    updateAnnouncementsBadge();
  }

  // published = القائمة كتبها هذا الهاتف للتو: نتجاهل نسخة GitHub المؤقتة القديمة لبضع دقائق
  function adoptAnnouncements(list, published = false) {
    const items = cleanAnnouncements(list);
    const holdUntil = published ? Date.now() + 6 * 60 * 1000 : 0;
    const changed = JSON.stringify(items) !== JSON.stringify(readAnnouncementsCache().items);
    storage.set(ANNOUNCEMENTS_CACHE_KEY, { items, holdUntil });
    if (!changed) return;
    const modal = document.getElementById('announcementsModal');
    if (modal && !modal.classList.contains('hidden')) renderAnnouncements();
    else updateAnnouncementsBadge();
    window.dispatchEvent(new CustomEvent('mihrab:announcements'));
  }

  async function syncAnnouncements(force = false) {
    if (!force && Date.now() - announcementsSyncedAt < 60 * 1000) return;
    announcementsSyncedAt = Date.now();
    try {
      const res = await fetch(`${ANNOUNCEMENTS_URL}?t=` + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && Date.now() >= readAnnouncementsCache().holdUntil) adoptAnnouncements(data);
    } catch (e) {
      // بلا إنترنت: تبقى النسخة المحفوظة
    }
  }

  function initAnnouncements() {
    const bell = document.getElementById('btnAnnouncements');
    const modal = document.getElementById('announcementsModal');
    const closeBtn = document.getElementById('btnCloseAnnouncements');
    if (!bell || !modal) return;
    bell.addEventListener('click', () => {
      modal.classList.remove('hidden');
      renderAnnouncements();
      syncAnnouncements(true);
    });
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') syncAnnouncements();
    });
    setInterval(() => {
      if (document.visibilityState === 'visible') syncAnnouncements();
    }, 10 * 60 * 1000);
    updateAnnouncementsBadge();
    syncAnnouncements(true);
  }

  window.MihrabApp = {
    storage,
    audioDB,
    fileDB: audioDB,
    locationState,
    switchTab,
    getCurrentTab: () => currentTab,
    refreshLocation,
    applyAppTheme,
    shareMihrabApp,
    announcements: { adopt: adoptAnnouncements, getItems: () => readAnnouncementsCache().items },
    showToast,
    refreshSelectedMosquesViews,
    toArabicDigits,
    normalizeArabic,
    formatSeconds,
    haversineDistanceKm,
    bearingDegrees,
    bearingToArabicDirection
  };

  document.addEventListener('DOMContentLoaded', initAppShell);
})();
