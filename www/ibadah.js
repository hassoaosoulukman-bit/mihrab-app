/* =========================================================
   مِحْرَاب V5.0 — البانوراما الفوتوغرافية، التكبير البشري، و34 مؤذناً
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;

  const KAABA_LAT = 21.422487;
  const KAABA_LON = 39.826206;
  const ADHAN_CACHE_NAME = 'mihrab-adhan-audio-v5';
  const PANORAMA_CACHE_NAME = 'mihrab-panorama-img-v5';

  function isFridayToday() {
    return new Date().getDay() === 5;
  }

  function getPrayerDisplayName(key) {
    if (key === 'Dhuhr' && isFridayToday()) return 'الجمعة';
    const map = {
      Fajr: 'الفجر',
      Sunrise: 'الشروق',
      Dhuhr: 'الظهر',
      Asr: 'العصر',
      Maghrib: 'المغرب',
      Isha: 'العشاء'
    };
    return map[key] || key;
  }

  const PRAYERS_KEYS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const HOME_STRIP_KEYS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  // قائمة المؤذنين: كل اسم مرتبط برابط المصدر نفسه (islamweb.net) الذي يحمل عنوان المؤذن ذاته — ولا يوجد رابط احتياطي لمؤذن آخر.
  // لإضافة مؤذن جديد: لا تضفه إلا برابط مباشر مؤكد باسمه، وجرّبه بزر "تجربة الأذان" قبل اعتماده.
  const MUEZZIN_LIBRARY = {
    makkah_mulla: {
      label: 'الحرم المكي — أذان الملا',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=122648'
    },
    makkah_haram_1: {
      label: 'الحرم المكي — أذان ١',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=1'
    },
    makkah_haram_2: {
      label: 'الحرم المكي — أذان ٢',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=2'
    },
    makkah_haram_3: {
      label: 'الحرم المكي — أذان ٣',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=3'
    },
    makkah_haram_4: {
      label: 'الحرم المكي — أذان ٤',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=85149'
    },
    makkah_haram_5: {
      label: 'الحرم المكي — أذان ٥',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=85158'
    },
    makkah_haram_6: {
      label: 'الحرم المكي — أذان ٦',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=85173'
    },
    makkah_haram_7: {
      label: 'الحرم المكي — أذان ٧',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=4'
    },
    madinah_haram_1: {
      label: 'المسجد النبوي — أذان',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=5'
    },
    abdulbasit_1: {
      label: 'عبد الباسط عبد الصمد — أذان ١',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=88633'
    },
    abdulbasit_2: {
      label: 'عبد الباسط عبد الصمد — أذان ٢',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=88634'
    },
    abdulbasit_cairo: {
      label: 'عبد الباسط عبد الصمد — القاهرة',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=122664'
    },
    mustafa_ismail: {
      label: 'الشيخ مصطفى إسماعيل',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=176760'
    },
    minshawi: {
      label: 'محمد صديق المنشاوي',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=88639'
    },
    nuaina: {
      label: 'أحمد النعينع',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=88640'
    },
    nuaina_cairo: {
      label: 'النعينع — القاهرة',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=122663'
    },
    abu_aynayn: {
      label: 'أبو العينين شعيشع — القاهرة',
      url: 'https://audio.islamweb.net/audio/downloadmp3.php?audioid=122662'
    },
    // مؤذنون إضافيون: لا يظهرون في القائمة إلا إذا نجح build.yml في تضمين ملفهم داخل التطبيق (sounds/adhan/<المفتاح>.mp3)
    mishary_alafasy: {
      label: 'مشاري العفاسي — أذان',
      url: ''
    },
    aqsa_qazzaz: {
      label: 'المسجد الأقصى (القدس) — ناجي قزاز',
      url: ''
    }
  };

  // كل مؤذن له ملف محلي مضمّن داخل التطبيق (يضعه build.yml) يُجرَّب أولاً، ثم الرابط الاحتياطي عبر الشبكة
  const LOCAL_ADHAN_DIR = 'sounds/adhan';
  const LOCAL_TAKBIR_FILE = 'sounds/takbir.mp3';
  Object.keys(MUEZZIN_LIBRARY).forEach((k) => {
    MUEZZIN_LIBRARY[k].file = `${LOCAL_ADHAN_DIR}/${k}.mp3`;
  });

  // قائمة الملفات المحلية الفعلية التي نجح تنزيلها أثناء البناء (sounds/manifest.json)
  let soundsManifest = null;
  const soundsManifestPromise = (async function loadSoundsManifest() {
    try {
      const res = await fetch('sounds/manifest.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('no manifest');
      const json = await res.json();
      if (json && Array.isArray(json.adhan)) {
        soundsManifest = { adhan: json.adhan, takbir: json.takbir !== false };
      }
    } catch (e) {
      soundsManifest = null; // بيئة المتصفح/التطوير: نعتمد على الروابط الاحتياطية
    }
    return soundsManifest;
  })();

  function hasLocalAdhan(key) {
    return !!(soundsManifest && soundsManifest.adhan.includes(key));
  }

  // الروابط المرشحة لمؤذن واحد فقط (محلي أولاً ثم الاحتياطي) — لا يُستبدل أبداً بمؤذن آخر
  function getAdhanCandidateUrls(key) {
    const lib = MUEZZIN_LIBRARY[key];
    if (!lib) return [];
    const list = [];
    if (!soundsManifest || hasLocalAdhan(key)) list.push(lib.file);
    if (lib.url) list.push(lib.url);
    (lib.fallbackUrls || []).forEach((u) => { if (u) list.push(u); });
    return list;
  }

  // المؤذنون الظاهرون في القائمة: من لهم ملف محلي مضمّن أو رابط احتياطي
  function getAvailableMuezzinEntries() {
    return Object.entries(MUEZZIN_LIBRARY).filter(([k, item]) => hasLocalAdhan(k) || !!item.url);
  }

  // صورة احتياطية مدمجة 100% تعمل بدون إنترنت
  const OFFLINE_FALLBACK_PANORAMA =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 240" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#031913"/>
            <stop offset="60%" stop-color="#0a3b2e"/>
            <stop offset="100%" stop-color="#04150f"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="240" fill="url(#sky)"/>
        <circle cx="140" cy="38" r="1.6" fill="#f3d98b" opacity="0.7"/>
        <circle cx="390" cy="26" r="1.8" fill="#f3d98b" opacity="0.6"/>
        <circle cx="720" cy="42" r="1.5" fill="#f3d98b" opacity="0.7"/>
        <circle cx="990" cy="30" r="2" fill="#f3d98b" opacity="0.65"/>
        <path d="M0,196 L0,144 Q30,118 60,144 L90,144 Q120,118 150,144 L175,144 L183,68 L190,38 L197,68 L205,144 Q235,118 265,144 L310,144 Q340,118 370,144 L410,144 L418,52 L425,22 L432,52 L440,144 Q470,118 500,144 L555,144 Q585,118 615,144 L665,144 L673,64 L680,32 L687,64 L695,144 Q725,118 755,144 L805,144 Q835,118 865,144 L910,144 L918,50 L925,20 L932,50 L940,144 Q970,118 1000,144 L1055,144 Q1085,118 1115,144 L1150,144 Q1175,118 1200,144 L1200,196 Z" fill="#0d4a3a" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1.6"/>
        <rect y="196" width="1200" height="44" fill="#06281f"/>
      </svg>
    `);

  const OFFLINE_FALLBACK_KAABA_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <polygon points="40,56 100,44 160,56 160,158 100,170 40,158" fill="#111111" stroke="#d4af37" stroke-width="2"/>
        <polygon points="40,78 100,67 160,78 160,92 100,81 40,92" fill="#d4af37"/>
        <polygon points="116,104 138,108 138,154 116,150" fill="#d4af37"/>
      </svg>
    `);

  // صور فوتوغرافية حقيقية من ويكيميديا كومنز (أسماء ملفات موجودة فعلاً). نستخدم Special:FilePath لأنه
  // يحلّ مسار الملف الصحيح تلقائياً ويعيد نسخة بعرض مناسب، فلا تتعطل الروابط بسبب مسارات التجزئة (hash) الخاطئة.
  function commonsFile(fileName, width) {
    const safe = encodeURIComponent(fileName.replace(/ /g, '_'));
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${safe}${width ? `?width=${width}` : ''}`;
  }

  // الكعبة عن قرب (تُجرَّب بالترتيب حتى تنجح إحداها، ثم الرسم الاحتياطي المدمج)
  const KAABA_CLOSEUP_CANDIDATES = [
    commonsFile('Kaaba mirror edit jj.jpg', 640),
    commonsFile('The Kaaba during Hajj.jpg', 640),
    commonsFile('Masjid Al Haram. Mecca, Saudi Arabia.jpg', 640)
  ];
  const PHOTO_KAABA_CLOSEUP = KAABA_CLOSEUP_CANDIDATES[0];

  // كل مشهد: قائمة صور مرشحة (الأعرض أولاً) + فلتر لوني خفيف لمحاكاة وقت اليوم عند الحاجة
  const PANORAMA_PRESETS = {
    day: {
      bgUrls: [
        commonsFile('Masjid al-Haram panorama.JPG', 2400),
        commonsFile('A Panorama Image of Mecca.JPG', 2400),
        commonsFile('Makkah Panorama.jpg', 2400)
      ],
      filter: 'none'
    },
    sunset: {
      bgUrls: [
        commonsFile('A Panorama Image of Mecca.JPG', 2400),
        commonsFile('Masjid al-Haram panorama.JPG', 2400),
        commonsFile('Makkah Panorama.jpg', 2400)
      ],
      filter: 'sepia(0.55) saturate(1.5) hue-rotate(-12deg) brightness(0.92)'
    },
    night: {
      bgUrls: [
        commonsFile('Makkah Panorama.jpg', 2400),
        commonsFile('Masjid al-Haram panorama.JPG', 2400),
        commonsFile('A Panorama Image of Mecca.JPG', 2400)
      ],
      filter: 'brightness(0.42) saturate(0.85) hue-rotate(185deg) contrast(1.1)'
    },
    mataf: {
      bgUrls: [
        commonsFile('The Kaaba during Hajj.jpg', 2400),
        commonsFile('Masjid Al Haram. Mecca, Saudi Arabia.jpg', 2400),
        commonsFile('Mosquée Masjid el Haram à la Mecque.jpg', 2400)
      ],
      filter: 'none'
    },
    fajr: {
      bgUrls: [
        commonsFile('Masjid Al Haram. Mecca, Saudi Arabia.jpg', 2400),
        commonsFile('Mosquée Masjid el Haram à la Mecque.jpg', 2400),
        commonsFile('Masjid al-Haram panorama.JPG', 2400)
      ],
      filter: 'brightness(0.7) saturate(0.9) hue-rotate(160deg)'
    },
    offline: {
      bgUrls: [OFFLINE_FALLBACK_PANORAMA],
      filter: 'none'
    }
  };

  // ==================== حالة استوديو الأذان والمساجد ====================
  let currentTimings = null; // المواقيت بعد تطبيق تعديل الدقائق لكل صلاة
  let rawTimings = null; // المواقيت الأصلية كما وردت من الحساب (قبل التعديل)
  let adhanSettings = loadAdhanSettings();
  let calcMethod = Number(App.storage.get('mihrab_calc_method', 3));
  let lastTriggeredMinuteKey = '';

  let foundIslamicMosques = [];
  let selectedMosques = App.storage.get('mihrab_selected_mosques_v5', App.storage.get('mihrab_selected_mosques_v4', null));

  const adhanAudio = new Audio();
  adhanAudio.preload = 'auto';
  let previewingPrayerKey = null;

  function loadAdhanSettings() {
    const saved = App.storage.get('mihrab_adhan_settings', null);
    const defaults = {
      Fajr: { enabled: true, source: 'madinah_haram_1', customName: '', volume: 80 },
      Dhuhr: { enabled: true, source: 'makkah_mulla', customName: '', volume: 80 },
      Asr: { enabled: true, source: 'makkah_haram_1', customName: '', volume: 80 },
      Maghrib: { enabled: true, source: 'abdulbasit_1', customName: '', volume: 80 },
      Isha: { enabled: true, source: 'minshawi', customName: '', volume: 80 }
    };
    if (!saved) return defaults;
    PRAYERS_KEYS.forEach((key) => {
      if (!saved[key]) {
        saved[key] = defaults[key];
      } else if (saved[key].source !== 'custom' && !MUEZZIN_LIBRARY[saved[key].source]) {
        saved[key].source = defaults[key].source;
      }
      // درجة صوت الأذان (0–100) — قيمة افتراضية ٨٠٪ للإعدادات القديمة المحفوظة
      const vol = Number(saved[key].volume);
      saved[key].volume = Number.isFinite(vol) ? Math.max(0, Math.min(100, Math.round(vol))) : 80;
      // تعديل توقيت الأذان بالدقائق (-60 إلى +60) — الافتراضي 0
      const offRaw = Math.round(Number(saved[key].offset));
      saved[key].offset = Number.isFinite(offRaw) ? Math.max(-60, Math.min(60, offRaw)) : 0;
    });
    return saved;
  }

  function saveAdhanSettings() {
    App.storage.set('mihrab_adhan_settings', adhanSettings);
  }

  // ==================== تعديل توقيت الأذان (-60 إلى +60 دقيقة) لكل صلاة ====================
  const OFFSET_MIN = -60;
  const OFFSET_MAX = 60;

  function clampOffset(value) {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return 0;
    return Math.max(OFFSET_MIN, Math.min(OFFSET_MAX, n));
  }

  function getPrayerOffsetMinutes(prayerKey) {
    return clampOffset(adhanSettings[prayerKey]?.offset);
  }

  function formatOffsetLabel(minutes) {
    const m = clampOffset(minutes);
    if (m === 0) return '0 د';
    return `${m > 0 ? '+' : '-'}${Math.abs(m)} د`;
  }

  function shiftHHMM(hhmm, deltaMinutes) {
    const match = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
    if (!match) return hhmm;
    const total = Number(match[1]) * 60 + Number(match[2]) + deltaMinutes;
    const norm = ((total % 1440) + 1440) % 1440;
    return `${String(Math.floor(norm / 60)).padStart(2, '0')}:${String(norm % 60).padStart(2, '0')}`;
  }

  // يطبّق تعديل الدقائق المحفوظ على الصلوات الخمس (الشروق يبقى كما هو)
  function applyAdhanOffsets(raw) {
    if (!raw) return raw;
    const adjusted = { ...raw };
    PRAYERS_KEYS.forEach((key) => {
      const off = getPrayerOffsetMinutes(key);
      if (off !== 0 && adjusted[key]) adjusted[key] = shiftHHMM(adjusted[key], off);
    });
    return adjusted;
  }

  // تحديث كل ما يعرض الأوقات بعد حفظ تعديل جديد (بطاقات الصلوات، الشريط الرئيسي، العد التنازلي، المساجد)
  function refreshDisplayedTimesAfterOffsetChange() {
    if (!rawTimings) return;
    currentTimings = applyAdhanOffsets(rawTimings);

    document.querySelectorAll('.prayer-studio-card').forEach((card) => {
      const k = card.dataset.prayer;
      const el = card.querySelector('.prayer-time-display');
      if (el && currentTimings[k]) el.textContent = currentTimings[k];
    });

    renderHomePrayersStrip();
    updateNextPrayerCountdown();
    renderSelectedMosquesEverywhere();
    renderMosquesSelectionCards();
  }

  function getPrayerVolumeFraction(prayerKey) {
    const v = Number(adhanSettings[prayerKey]?.volume);
    const pct = Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : 80;
    return pct / 100;
  }

  // ==================== حساب مواقيت الصلاة ====================
  function computeOfflinePrayerTimes(lat, lon, date = new Date()) {
    const rad = Math.PI / 180;
    const deg = 180 / Math.PI;
    const tzOffset = -date.getTimezoneOffset() / 60;

    const start = new Date(date.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((date - start) / 86400000);
    const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);

    const eqTime =
      229.18 *
      (0.000075 +
        0.001868 * Math.cos(gamma) -
        0.032077 * Math.sin(gamma) -
        0.014615 * Math.cos(2 * gamma) -
        0.040849 * Math.sin(2 * gamma));

    const decl =
      0.006918 -
      0.399912 * Math.cos(gamma) +
      0.070257 * Math.sin(gamma) -
      0.006758 * Math.cos(2 * gamma) +
      0.000907 * Math.sin(2 * gamma) -
      0.002697 * Math.cos(3 * gamma) +
      0.00148 * Math.sin(3 * gamma);

    const solarNoonMin = 720 - 4 * lon - eqTime + tzOffset * 60;

    function hourAngle(zenithDeg) {
      const cosHa =
        (Math.cos(zenithDeg * rad) / (Math.cos(lat * rad) * Math.cos(decl))) -
        Math.tan(lat * rad) * Math.tan(decl);
      const clamped = Math.max(-0.999, Math.min(0.999, cosHa));
      return Math.acos(clamped) * deg;
    }

    function asrHourAngle() {
      const shadowRatio = 1 + Math.tan(Math.abs(lat * rad - decl));
      const alt = Math.atan(1 / shadowRatio);
      const cosHa =
        (Math.sin(alt) - Math.sin(lat * rad) * Math.sin(decl)) /
        (Math.cos(lat * rad) * Math.cos(decl));
      const clamped = Math.max(-0.999, Math.min(0.999, cosHa));
      return Math.acos(clamped) * deg;
    }

    function toHHMM(minutes) {
      const norm = ((Math.round(minutes) % 1440) + 1440) % 1440;
      const h = Math.floor(norm / 60);
      const m = norm % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    const fajrHa = hourAngle(108);
    const sunHa = hourAngle(90.833);
    const ishaHa = hourAngle(107);
    const asrHa = asrHourAngle();

    return {
      Fajr: toHHMM(solarNoonMin - 4 * fajrHa),
      Sunrise: toHHMM(solarNoonMin - 4 * sunHa),
      Dhuhr: toHHMM(solarNoonMin + 2),
      Asr: toHHMM(solarNoonMin + 4 * asrHa),
      Maghrib: toHHMM(solarNoonMin + 4 * sunHa),
      Isha: toHHMM(solarNoonMin + 4 * ishaHa)
    };
  }

  function cleanHHMM(raw) {
    if (!raw) return '00:00';
    const match = String(raw).match(/(\d{1,2}):(\d{2})/);
    if (!match) return '00:00';
    return `${match[1].padStart(2, '0')}:${match[2]}`;
  }

  async function fetchPrayerTimes() {
    const { lat, lon, city } = App.locationState;

    const locLabel = document.getElementById('adhanLocationLabel');
    if (locLabel) locLabel.textContent = city;

    const datesLabel = document.getElementById('adhanDatesLabel');
    if (datesLabel) {
      datesLabel.textContent = new Date().toLocaleDateString('ar-SA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }

    const todayKey = new Date().toISOString().slice(0, 10);

    try {
      const ts = Math.floor(Date.now() / 1000);
      const url = `https://api.aladhan.com/v1/timings/${ts}?latitude=${lat}&longitude=${lon}&method=${calcMethod}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('فشل جلب المواقيت');
      const json = await res.json();
      if (json.code !== 200 || !json.data || !json.data.timings) {
        throw new Error('بيانات المواقيت غير مكتملة');
      }

      const t = json.data.timings;
      currentTimings = {
        Fajr: cleanHHMM(t.Fajr),
        Sunrise: cleanHHMM(t.Sunrise),
        Dhuhr: cleanHHMM(t.Dhuhr),
        Asr: cleanHHMM(t.Asr),
        Maghrib: cleanHHMM(t.Maghrib),
        Isha: cleanHHMM(t.Isha)
      };

      App.storage.set('mihrab_prayer_timings_v5', {
        date: todayKey,
        lat: Number(lat.toFixed(2)),
        lon: Number(lon.toFixed(2)),
        method: calcMethod,
        timings: currentTimings
      });
    } catch (e) {
      const cached = App.storage.get('mihrab_prayer_timings_v5', null);
      if (cached && cached.date === todayKey && cached.timings && cached.timings.Sunrise) {
        currentTimings = cached.timings;
      } else {
        currentTimings = computeOfflinePrayerTimes(lat, lon);
      }
    }

    // حفظ المواقيت الأصلية ثم تطبيق تعديل الدقائق المحفوظ لكل صلاة
    rawTimings = { ...currentTimings };
    currentTimings = applyAdhanOffsets(rawTimings);

    renderHomePrayersStrip();
    renderPrayersStudioList();
    updateNextPrayerCountdown();
    renderSelectedMosquesEverywhere();
  }

  function getNextPrayerInfo() {
    if (!currentTimings) return null;
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    for (const key of PRAYERS_KEYS) {
      const [h, m] = currentTimings[key].split(':').map(Number);
      const targetSec = h * 3600 + m * 60;
      if (targetSec > nowSec) {
        return {
          key,
          name: getPrayerDisplayName(key),
          timeStr: currentTimings[key],
          diffSec: targetSec - nowSec
        };
      }
    }

    const [fh, fm] = currentTimings.Fajr.split(':').map(Number);
    const fajrNextSec = 86400 + fh * 3600 + fm * 60;
    return {
      key: 'Fajr',
      name: getPrayerDisplayName('Fajr'),
      timeStr: currentTimings.Fajr,
      diffSec: fajrNextSec - nowSec
    };
  }

  function formatCountdownHMS(totalSec) {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderHomePrayersStrip() {
    const strip = document.getElementById('homePrayersStrip');
    if (!strip || !currentTimings) return;

    const nextInfo = getNextPrayerInfo();
    strip.innerHTML = HOME_STRIP_KEYS.map((key) => {
      const isNext = nextInfo && nextInfo.key === key;
      return `
        <div class="home-prayer-chip ${isNext ? 'next' : ''}" data-home-prayer="${key}">
          <span class="p-label">${getPrayerDisplayName(key)}</span>
          <span class="p-time">${currentTimings[key] || '--:--'}</span>
        </div>
      `;
    }).join('');
  }

  function updateNextPrayerCountdown() {
    const info = getNextPrayerInfo();
    if (!info) return;

    const hms = formatCountdownHMS(info.diffSec);

    const homeName = document.getElementById('homeNextPrayerName');
    const homeTime = document.getElementById('homeNextPrayerTime');
    const homeCd = document.getElementById('homeNextPrayerCountdown');
    if (homeName) homeName.textContent = `صلاة ${info.name}`;
    if (homeTime) homeTime.textContent = info.timeStr;
    if (homeCd) homeCd.textContent = `المتبقي ${hms}`;

    document.querySelectorAll('#homePrayersStrip .home-prayer-chip').forEach((chip) => {
      chip.classList.toggle('next', chip.dataset.homePrayer === info.key);
    });

    const adhanTitle = document.getElementById('nextPrayerTitle');
    const adhanCd = document.getElementById('nextPrayerCountdown');
    if (adhanTitle) adhanTitle.textContent = `صلاة ${info.name} (${info.timeStr})`;
    if (adhanCd) adhanCd.textContent = hms;

    document.querySelectorAll('.prayer-studio-card').forEach((card) => {
      card.classList.toggle('next-prayer', card.dataset.prayer === info.key);
    });

    document.querySelectorAll('.mq-time[data-prayer]').forEach((el) => {
      el.classList.toggle('mq-next', el.dataset.prayer === info.key);
    });

    checkLiveAdhanTrigger();
  }

  function checkLiveAdhanTrigger() {
    if (!currentTimings) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const minuteKey = `${now.toDateString()}_${hhmm}`;
    if (minuteKey === lastTriggeredMinuteKey) return;

    for (const key of PRAYERS_KEYS) {
      if (currentTimings[key] === hhmm && adhanSettings[key]?.enabled) {
        lastTriggeredMinuteKey = minuteKey;
        App.showToast(`حان الآن موعد أذان ${getPrayerDisplayName(key)}`, 'success');
        playAdhanForPrayer(key, false);
        break;
      }
    }
  }

  // ==================== Cache API للأذان والصور البانورامية ====================
  const cachedBlobUrlMap = new Map();

  async function cacheUrlInBackground(cacheName, url) {
    if (!('caches' in window) || !url || !url.startsWith('http')) return;
    try {
      const cache = await caches.open(cacheName);
      const match = await cache.match(url);
      if (match) return;
      const res = await fetch(url, { mode: 'cors' });
      if (res && res.ok) {
        await cache.put(url, res.clone());
      }
    } catch (e) {
      // تجاهل قيود CORS الخلفية
    }
  }

  async function getCachedObjectUrl(cacheName, url) {
    if (!url) return null;
    const mapKey = `${cacheName}::${url}`;
    if (cachedBlobUrlMap.has(mapKey)) {
      return cachedBlobUrlMap.get(mapKey);
    }
    if (!('caches' in window) || !url.startsWith('http')) return null;
    try {
      const cache = await caches.open(cacheName);
      const match = await cache.match(url);
      if (!match) return null;
      const blob = await match.blob();
      const objUrl = URL.createObjectURL(blob);
      cachedBlobUrlMap.set(mapKey, objUrl);
      return objUrl;
    } catch (e) {
      return null;
    }
  }

  async function warmSelectedAdhanCaches() {
    const urls = new Set();
    const wantedKeys = ['makkah_mulla'];
    PRAYERS_KEYS.forEach((key) => {
      const srcKey = adhanSettings[key]?.source;
      if (srcKey && srcKey !== 'custom' && MUEZZIN_LIBRARY[srcKey]) wantedKeys.push(srcKey);
    });
    wantedKeys.forEach((k) => {
      if (hasLocalAdhan(k)) return; // الملف المحلي مضمّن، لا حاجة للتخزين عبر الشبكة
      const u = MUEZZIN_LIBRARY[k]?.url;
      if (u) urls.add(u);
    });
    for (const u of urls) {
      cacheUrlInBackground(ADHAN_CACHE_NAME, u);
    }
  }

  async function warmPanoramaImagesCache() {
    const urls = new Set();
    Object.values(PANORAMA_PRESETS).forEach((p) => {
      (p.bgUrls || []).slice(0, 1).forEach((u) => { if (u.startsWith('http')) urls.add(u); });
    });
    KAABA_CLOSEUP_CANDIDATES.slice(0, 1).forEach((u) => urls.add(u));
    for (const u of urls) {
      cacheUrlInBackground(PANORAMA_CACHE_NAME, u);
    }
  }

  function stopAdhanPreview() {
    if (!adhanAudio.paused) {
      adhanAudio.pause();
      adhanAudio.currentTime = 0;
    }
    previewingPrayerKey = null;
    const stopBtn = document.getElementById('btnStopAdhanPreview');
    if (stopBtn) stopBtn.classList.add('hidden');

    document.querySelectorAll('.prayer-preview-btn').forEach((btn) => {
      btn.classList.remove('playing');
      btn.textContent = '▶ تجربة الأذان';
    });
  }

  async function tryFastPlayAdhanUrls(urls) {
    for (const url of urls) {
      if (!url) continue;
      try {
        const cachedUrl = await getCachedObjectUrl(ADHAN_CACHE_NAME, url);
        adhanAudio.src = cachedUrl || url;
        await adhanAudio.play();
        if (!cachedUrl) {
          cacheUrlInBackground(ADHAN_CACHE_NAME, url);
        }
        return true;
      } catch (e) {
        // تجربة الرابط التالي
      }
    }
    return false;
  }

  async function playAdhanForPrayer(prayerKey, isPreview = true) {
    if (isPreview && previewingPrayerKey === prayerKey && !adhanAudio.paused) {
      stopAdhanPreview();
      return;
    }

    stopAdhanPreview();
    if (window.MihrabQuran && typeof window.MihrabQuran.stopAllQuranAudio === 'function') {
      window.MihrabQuran.stopAllQuranAudio();
    }

    const cfg = adhanSettings[prayerKey];
    const candidateUrls = [];

    // تطبيق درجة الصوت المختارة لهذه الصلاة (عند التجربة وعند وقت الأذان الفعلي)
    adhanAudio.volume = getPrayerVolumeFraction(prayerKey);

    if (cfg && cfg.source === 'custom') {
      const saved = await App.audioDB.getAudioUrl(`adhan_${prayerKey}`);
      if (saved && saved.url) {
        candidateUrls.push(saved.url);
      } else {
        App.showToast('لم يُختر ملف مخصص بعد، سيتم تشغيل الحرم المكي', 'warn');
        candidateUrls.push(...getAdhanCandidateUrls('makkah_mulla'));
      }
    } else {
      const chosenKey = MUEZZIN_LIBRARY[cfg?.source] ? cfg.source : 'makkah_mulla';
      // الملف المحلي المضمّن أولاً ثم الرابط الاحتياطي لنفس المؤذن فقط — لا يُشغَّل مؤذن آخر بديلاً
      candidateUrls.push(...getAdhanCandidateUrls(chosenKey));
    }

    previewingPrayerKey = prayerKey;
    const stopBtn = document.getElementById('btnStopAdhanPreview');
    if (stopBtn) stopBtn.classList.remove('hidden');

    const activeBtn = document.querySelector(`.prayer-preview-btn[data-prayer="${prayerKey}"]`);
    if (activeBtn) {
      activeBtn.classList.add('playing');
      activeBtn.textContent = '⏹ إيقاف';
    }

    const ok = await tryFastPlayAdhanUrls(candidateUrls);
    if (!ok) {
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance('اللهُ أكبر اللهُ أكبر، أشهد أن لا إله إلا الله');
          utter.lang = 'ar-SA';
          utter.rate = 0.86;
          window.speechSynthesis.speak(utter);
        } catch (e) {
          // تجاهل
        }
      }
      App.showToast('تعذر تشغيل ملف الأذان لهذا المؤذن (الملف المضمّن والرابط الاحتياطي)', 'warn');
      stopAdhanPreview();
    }
  }

  adhanAudio.addEventListener('ended', stopAdhanPreview);

  function renderPrayersStudioList() {
    const listEl = document.getElementById('prayersStudioList');
    if (!listEl || !currentTimings) return;

    const nextInfo = getNextPrayerInfo();
    listEl.innerHTML = '';

    const availableMuezzin = getAvailableMuezzinEntries();
    const muezzinCountArabic = App.toArabicDigits(availableMuezzin.length);

    PRAYERS_KEYS.forEach((key) => {
      const prayerName = getPrayerDisplayName(key);
      const cfg = adhanSettings[key];
      const isNext = nextInfo && nextInfo.key === key;

      const card = document.createElement('div');
      card.className = `prayer-studio-card${isNext ? ' next-prayer' : ''}`;
      card.dataset.prayer = key;

      // إن كان المؤذن المحفوظ غير متاح (لم يُضمَّن ملفه) نرجع للمؤذن الافتراضي لهذه الصلاة
      if (cfg.source !== 'custom' && !availableMuezzin.some(([k]) => k === cfg.source)) {
        const fb = NATIVE_FALLBACK_SOUND[key];
        cfg.source = availableMuezzin.some(([k]) => k === fb) ? fb : (availableMuezzin[0]?.[0] || cfg.source);
        saveAdhanSettings();
      }

      const muezzinOptions = availableMuezzin
        .map(
          ([k, item]) =>
            `<option value="${k}" ${cfg.source === k ? 'selected' : ''}>${item.label}</option>`
        )
        .join('');

      const customOption = `<option value="custom" ${cfg.source === 'custom' ? 'selected' : ''}>📁 ملف صوتي مخصص من الهاتف</option>`;

      card.innerHTML = `
        <div class="prayer-card-head">
          <div class="prayer-name-wrap">
            <label class="switch" title="تفعيل أو تعطيل الأذان">
              <input type="checkbox" class="prayer-enable-toggle" data-prayer="${key}" ${cfg.enabled ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
            <span class="prayer-ar-name">صلاة ${prayerName}</span>
          </div>
          <span class="prayer-time-display">${currentTimings[key]}</span>
        </div>

        <div class="prayer-controls-grid">
          <div class="select-group">
            <label>اختيار المؤذن لصلاة ${prayerName} (${muezzinCountArabic} صوتاً)</label>
            <select class="luxury-select prayer-muezzin-select" data-prayer="${key}">
              ${muezzinOptions}
              ${customOption}
            </select>
          </div>

          <div class="prayer-upload-row">
            <label class="file-upload-btn">
              <span>📁 استيراد صوت من الهاتف</span>
              <input type="file" accept="audio/*" class="prayer-file-input" data-prayer="${key}" hidden />
            </label>

            <button type="button" class="prayer-preview-btn" data-prayer="${key}">
              ▶ تجربة الأذان
            </button>
          </div>

          <div class="custom-file-badge" id="custom-badge-${key}">
            ${cfg.customName ? `الملف المحفوظ: ${cfg.customName}` : 'لم يُستورد ملف مخصص بعد'}
          </div>

          <div class="prayer-volume-row">
            <label class="prayer-volume-label" for="vol-slider-${key}">🔊 درجة صوت الأذان</label>
            <div class="prayer-volume-control">
              <input
                id="vol-slider-${key}"
                type="range"
                min="0"
                max="100"
                step="1"
                value="${cfg.volume}"
                class="prayer-volume-slider"
                data-prayer="${key}"
                aria-label="درجة صوت أذان ${prayerName}"
              />
              <span class="prayer-volume-value" id="vol-label-${key}">${cfg.volume}%</span>
            </div>
          </div>

          <div class="prayer-offset-row">
            <span class="prayer-offset-title">⏱️ تعديل التوقيت (دقيقة)</span>
            <div class="prayer-offset-control" dir="ltr">
              <button type="button" class="offset-btn offset-minus" data-prayer="${key}" aria-label="إنقاص دقيقة من توقيت ${prayerName}">−</button>
              <span class="prayer-offset-value" id="offset-label-${key}" data-offset="${getPrayerOffsetMinutes(key)}">${formatOffsetLabel(getPrayerOffsetMinutes(key))}</span>
              <button type="button" class="offset-btn offset-plus" data-prayer="${key}" aria-label="زيادة دقيقة على توقيت ${prayerName}">+</button>
            </div>
          </div>

          <div class="prayer-save-row">
            <button type="button" class="btn-royal-gold btn-sm prayer-save-btn" data-prayer="${key}">
              💾 حفظ الإعدادات
            </button>
            <span class="prayer-save-state" id="save-state-${key}"></span>
          </div>
        </div>
      `;

      listEl.appendChild(card);
    });

    listEl.querySelectorAll('.prayer-enable-toggle').forEach((input) => {
      input.addEventListener('change', () => {
        const key = input.dataset.prayer;
        adhanSettings[key].enabled = input.checked;
        saveAdhanSettings();
        App.showToast(
          input.checked ? 'تم تفعيل تنبيه الصلاة' : 'تم كتم تنبيه الصلاة',
          'info'
        );
      });
    });

    listEl.querySelectorAll('.prayer-muezzin-select').forEach((sel) => {
      sel.addEventListener('change', () => {
        const key = sel.dataset.prayer;
        adhanSettings[key].source = sel.value;
        saveAdhanSettings();
        const lib = MUEZZIN_LIBRARY[sel.value];
        if (lib && lib.url) {
          cacheUrlInBackground(ADHAN_CACHE_NAME, lib.url);
        }
        App.showToast(`تم اختيار المؤذن: ${lib?.label || 'ملف مخصص'}`, 'success');
      });
    });

    listEl.querySelectorAll('.prayer-file-input').forEach((fileInput) => {
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const key = fileInput.dataset.prayer;

        try {
          const saved = await App.audioDB.saveAudioFile(`adhan_${key}`, file);
          adhanSettings[key].source = 'custom';
          adhanSettings[key].customName = saved.name;
          saveAdhanSettings();

          const sel = listEl.querySelector(`.prayer-muezzin-select[data-prayer="${key}"]`);
          if (sel) sel.value = 'custom';

          const badge = document.getElementById(`custom-badge-${key}`);
          if (badge) badge.textContent = `الملف المحفوظ: ${saved.name}`;

          App.showToast(`تم حفظ صوت الأذان المخصص: ${saved.name}`, 'success');
        } catch (err) {
          App.showToast('تعذر حفظ الملف الصوتي من الهاتف', 'warn');
        }
      });
    });

    listEl.querySelectorAll('.prayer-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playAdhanForPrayer(btn.dataset.prayer, true);
      });
    });

    // شريط درجة صوت الأذان: تحديث فوري للنسبة وللصوت الجاري تشغيله أثناء التجربة
    listEl.querySelectorAll('.prayer-volume-slider').forEach((slider) => {
      slider.addEventListener('input', () => {
        const key = slider.dataset.prayer;
        const pct = Math.max(0, Math.min(100, Number(slider.value) || 0));
        adhanSettings[key].volume = pct;

        const label = document.getElementById(`vol-label-${key}`);
        if (label) label.textContent = `${pct}%`;

        if (previewingPrayerKey === key && !adhanAudio.paused) {
          adhanAudio.volume = pct / 100;
        }

        const state = document.getElementById(`save-state-${key}`);
        if (state) {
          state.textContent = 'تغييرات غير محفوظة';
          state.classList.add('unsaved');
          state.classList.remove('saved');
        }
      });

      slider.addEventListener('change', () => {
        saveAdhanSettings();
      });
    });

    // أزرار تعديل التوقيت (- / +): تغيّر القيمة المعروضة فقط، ولا تُحفظ ولا تُطبّق إلا عند "حفظ الإعدادات"
    listEl.querySelectorAll('.offset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.prayer;
        const label = document.getElementById(`offset-label-${key}`);
        if (!label) return;
        const delta = btn.classList.contains('offset-plus') ? 1 : -1;
        const next = clampOffset(Number(label.dataset.offset) + delta);
        label.dataset.offset = String(next);
        label.textContent = formatOffsetLabel(next);

        const state = document.getElementById(`save-state-${key}`);
        if (state) {
          state.textContent = 'تغييرات غير محفوظة';
          state.classList.add('unsaved');
          state.classList.remove('saved');
        }
      });
    });

    // زر "حفظ الإعدادات" لكل صلاة: يحفظ (المؤذن، الصوت المستورد، التفعيل، درجة الصوت) ويعيد الجدولة فوراً
    listEl.querySelectorAll('.prayer-save-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.dataset.prayer;
        const card = btn.closest('.prayer-studio-card');
        if (!card) return;

        const enableInput = card.querySelector('.prayer-enable-toggle');
        const muezzinSel = card.querySelector('.prayer-muezzin-select');
        const volSlider = card.querySelector('.prayer-volume-slider');

        if (enableInput) adhanSettings[key].enabled = enableInput.checked;
        if (muezzinSel) adhanSettings[key].source = muezzinSel.value;
        if (volSlider) {
          adhanSettings[key].volume = Math.max(0, Math.min(100, Number(volSlider.value) || 0));
        }

        const offsetLabelEl = card.querySelector('.prayer-offset-value');
        if (offsetLabelEl) {
          adhanSettings[key].offset = clampOffset(offsetLabelEl.dataset.offset);
        }

        saveAdhanSettings();

        // تحديث الوقت المعروض في البطاقة وفي الشريط العلوي للصلاة القادمة قبل إعادة الجدولة
        refreshDisplayedTimesAfterOffsetChange();

        const lib = MUEZZIN_LIBRARY[adhanSettings[key].source];
        if (lib && lib.url) cacheUrlInBackground(ADHAN_CACHE_NAME, lib.url);

        const originalText = btn.textContent;
        btn.disabled = true;
        btn.textContent = '⏳ جارٍ الحفظ والجدولة...';

        const result = await scheduleNativeAdhanNotifications();

        btn.disabled = false;
        btn.textContent = originalText;

        const state = document.getElementById(`save-state-${key}`);
        if (result.ok) {
          App.showToast('تم الحفظ وجدولة الأذان بنجاح', 'success');
          if (state) {
            state.textContent = '✓ تم الحفظ';
            state.classList.add('saved');
            state.classList.remove('unsaved');
          }
        } else if (state) {
          state.textContent = 'حُفظت الإعدادات لكن تعذرت الجدولة';
          state.classList.add('unsaved');
          state.classList.remove('saved');
        }
      });
    });
  }

  // ==================== جدولة الأذان الحقيقية في أندرويد (تعمل والتطبيق مغلق) ====================
  const ADHAN_SCHEDULE_DAYS = 7;
  const ADHAN_NOTIF_BASE_ID = 1000;
  const ADHAN_CHANNEL_VERSION = 'v1';
  // أصوات الأذان المضمّنة داخل APK في مجلد res/raw (يضمّنها build.yml) — الأسماء = مفاتيح MUEZZIN_LIBRARY
  let BUNDLED_NATIVE_SOUNDS = [
    'makkah_mulla',
    'makkah_haram_1',
    'madinah_haram_1',
    'abdulbasit_1',
    'mustafa_ismail',
    'minshawi',
    'nuaina',
    'abu_aynayn'
  ];
  const NATIVE_FALLBACK_SOUND = {
    Fajr: 'madinah_haram_1',
    Dhuhr: 'makkah_mulla',
    Asr: 'makkah_haram_1',
    Maghrib: 'abdulbasit_1',
    Isha: 'minshawi'
  };
  // بعد تحميل manifest نعتمد الأصوات التي نجح تضمينها فعلاً في res/raw
  soundsManifestPromise.then((m) => {
    if (m && m.adhan.length) BUNDLED_NATIVE_SOUNDS = m.adhan.slice();
  });
  const ADHAN_AUTO_RESCHEDULE_KEY = 'mihrab_adhan_native_enabled';
  const ADHAN_LAST_SCHEDULE_KEY = 'mihrab_adhan_last_schedule_day';

  function getLocalNotificationsPlugin() {
    return window.Capacitor?.Plugins?.LocalNotifications || null;
  }

  function getPrayerNameForDate(key, date) {
    if (key === 'Dhuhr') return date.getDay() === 5 ? 'الجمعة' : 'الظهر';
    return getPrayerDisplayName(key);
  }

  function resolveNativeSoundKey(prayerKey) {
    const src = adhanSettings[prayerKey]?.source;
    if (src && BUNDLED_NATIVE_SOUNDS.includes(src)) return src;
    return NATIVE_FALLBACK_SOUND[prayerKey] || 'makkah_mulla';
  }

  function getAdhanChannelId(soundKey) {
    return `adhan_${soundKey}_${ADHAN_CHANNEL_VERSION}`;
  }

  async function ensureAdhanChannels(localNotifs) {
    const needed = new Set();
    PRAYERS_KEYS.forEach((key) => {
      if (adhanSettings[key]?.enabled) needed.add(resolveNativeSoundKey(key));
    });
    for (const soundKey of needed) {
      try {
        await localNotifs.createChannel({
          id: getAdhanChannelId(soundKey),
          name: `الأذان — ${MUEZZIN_LIBRARY[soundKey]?.label || soundKey}`,
          description: 'تنبيهات الأذان في أوقات الصلوات الخمس',
          importance: 5,
          visibility: 1,
          sound: `${soundKey}.mp3`,
          vibration: true,
          lights: true
        });
      } catch (e) {
        // القناة موجودة مسبقاً أو المنصة لا تدعمها
      }
    }
  }

  // طلب إذن الإشعارات (أندرويد 13+) وإذن المنبه الدقيق (أندرويد 12+) فعلياً
  async function ensureNativeAdhanPermissions(localNotifs) {
    let notifGranted = false;
    try {
      let perm = await localNotifs.checkPermissions();
      if (perm.display !== 'granted') {
        perm = await localNotifs.requestPermissions();
      }
      notifGranted = perm.display === 'granted';
    } catch (e) {
      notifGranted = false;
    }

    if (!notifGranted) {
      App.showToast('يرجى السماح بصلاحية الإشعارات من إعدادات الهاتف ثم أعد المحاولة', 'warn');
      return false;
    }

    try {
      if (typeof localNotifs.checkExactNotificationSetting === 'function') {
        let exact = await localNotifs.checkExactNotificationSetting();
        if (exact && exact.exact_alarm && exact.exact_alarm !== 'granted') {
          App.showToast('فعّل "المنبهات والتذكيرات" لتطبيق مِحْرَاب ليرنّ الأذان في وقته بدقة', 'warn');
          if (typeof localNotifs.changeExactNotificationSetting === 'function') {
            exact = await localNotifs.changeExactNotificationSetting();
          }
        }
      }
    } catch (e) {
      // الإصدارات الأقدم من أندرويد 12 لا تحتاج هذا الإذن
    }

    return true;
  }

  async function getTimingsForDate(date, lat, lon) {
    const isToday = date.toDateString() === new Date().toDateString();
    if (isToday && currentTimings) return currentTimings;

    try {
      const ts = Math.floor(date.getTime() / 1000);
      const url = `https://api.aladhan.com/v1/timings/${ts}?latitude=${lat}&longitude=${lon}&method=${calcMethod}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('timings fetch failed');
      const json = await res.json();
      const t = json?.data?.timings;
      if (json.code !== 200 || !t) throw new Error('timings incomplete');
      return applyAdhanOffsets({
        Fajr: cleanHHMM(t.Fajr),
        Sunrise: cleanHHMM(t.Sunrise),
        Dhuhr: cleanHHMM(t.Dhuhr),
        Asr: cleanHHMM(t.Asr),
        Maghrib: cleanHHMM(t.Maghrib),
        Isha: cleanHHMM(t.Isha)
      });
    } catch (e) {
      return applyAdhanOffsets(computeOfflinePrayerTimes(lat, lon, date));
    }
  }

  async function cancelAllAdhanNotifications(localNotifs) {
    try {
      const pending = await localNotifs.getPending();
      const ids = (pending.notifications || [])
        .filter((n) => (n.id >= ADHAN_NOTIF_BASE_ID && n.id < ADHAN_NOTIF_BASE_ID + 1000) || (n.id >= 101 && n.id <= 105))
        .map((n) => ({ id: n.id }));
      if (ids.length) await localNotifs.cancel({ notifications: ids });
    } catch (e) {
      try {
        const legacy = PRAYERS_KEYS.map((_, idx) => ({ id: 101 + idx }));
        await localNotifs.cancel({ notifications: legacy });
      } catch (e2) {
        // تجاهل
      }
    }
  }

  // الدالة الرئيسية: تطلب الأذونات ثم تجدول أذان الصلوات الخمس المفعّلة لـ 7 أيام قادمة
  // options.silent = true : إعادة جدولة تلقائية دون رسائل ودون طلب أذونات جديدة
  async function scheduleNativeAdhanNotifications(options = {}) {
    const silent = options.silent === true;

    if (!currentTimings) {
      if (!silent) App.showToast('انتظر حتى يتم حساب مواقيت الصلاة', 'warn');
      return { ok: false, native: false, count: 0, reason: 'no-timings' };
    }

    const localNotifs = getLocalNotificationsPlugin();
    if (!localNotifs) {
      if (!silent) {
        App.showToast('الجدولة في الخلفية تعمل داخل تطبيق الأندرويد (APK) فقط — داخل المتصفح يرنّ الأذان والتطبيق مفتوح', 'warn');
      }
      return { ok: true, native: false, count: 0, reason: 'no-plugin' };
    }

    try {
      if (silent) {
        const perm = await localNotifs.checkPermissions();
        if (perm.display !== 'granted') {
          return { ok: false, native: true, count: 0, reason: 'no-permission' };
        }
      } else {
        const allowed = await ensureNativeAdhanPermissions(localNotifs);
        if (!allowed) return { ok: false, native: true, count: 0, reason: 'no-permission' };
      }

      await ensureAdhanChannels(localNotifs);
      await cancelAllAdhanNotifications(localNotifs);

      const { lat, lon } = App.locationState;
      const now = new Date();
      const dayDates = [];
      for (let d = 0; d < ADHAN_SCHEDULE_DAYS; d += 1) {
        dayDates.push(new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, 12, 0, 0));
      }

      const dayTimings = await Promise.all(dayDates.map((dt) => getTimingsForDate(dt, lat, lon)));
      const notifications = [];

      dayDates.forEach((dayDate, dayIdx) => {
        const timings = dayTimings[dayIdx];
        PRAYERS_KEYS.forEach((key, prayerIdx) => {
          if (!adhanSettings[key]?.enabled) return;
          const [h, m] = String(timings[key] || '').split(':').map(Number);
          if (!Number.isFinite(h) || !Number.isFinite(m)) return;

          const at = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate(), h, m, 0, 0);
          if (at.getTime() <= Date.now() + 3000) return;

          const pName = getPrayerNameForDate(key, dayDate);
          const soundKey = resolveNativeSoundKey(key);

          notifications.push({
            id: ADHAN_NOTIF_BASE_ID + dayIdx * 10 + prayerIdx,
            title: `حان الآن موعد أذان ${pName}`,
            body: `توقيت صلاة ${pName} (${timings[key]}) — تطبيق مِحْرَاب`,
            channelId: getAdhanChannelId(soundKey),
            sound: `${soundKey}.mp3`,
            schedule: { at, allowWhileIdle: true },
            extra: { prayer: key, volume: adhanSettings[key]?.volume ?? 80 }
          });
        });
      });

      if (notifications.length === 0) {
        App.storage.set(ADHAN_AUTO_RESCHEDULE_KEY, true);
        if (!silent) App.showToast('جميع الصلوات معطلة حالياً — فعّل صلاة واحدة على الأقل', 'warn');
        return { ok: true, native: true, count: 0, reason: 'none-enabled' };
      }

      await localNotifs.schedule({ notifications });
      App.storage.set(ADHAN_AUTO_RESCHEDULE_KEY, true);
      App.storage.set(ADHAN_LAST_SCHEDULE_KEY, new Date().toDateString());
      return { ok: true, native: true, count: notifications.length };
    } catch (err) {
      if (!silent) App.showToast('تعذر جدولة إشعارات النظام، تحقق من أذونات التطبيق', 'warn');
      return { ok: false, native: true, count: 0, reason: 'error' };
    }
  }

  // الزر العام "تفعيل وجدولة الأذان"
  async function handleEnableAdhanAlertsClick() {
    const result = await scheduleNativeAdhanNotifications();
    if (result.ok && result.native && result.count > 0) {
      App.showToast(
        `تم تفعيل الأذان وجدولة ${App.toArabicDigits(result.count)} تنبيهاً للأيام القادمة — يرنّ حتى والتطبيق مغلق`,
        'success'
      );
    } else if (result.ok && !result.native) {
      App.showToast('تم تفعيل تنبيهات الأذان داخل التطبيق (الجدولة بالخلفية تعمل في نسخة APK)', 'success');
    }
  }

  // إعادة جدولة تلقائية صامتة مرة يومياً عند فتح التطبيق للحفاظ على نافذة الـ 7 أيام متجددة
  async function autoRescheduleAdhanIfNeeded(force = false) {
    if (!getLocalNotificationsPlugin()) return;
    if (!App.storage.get(ADHAN_AUTO_RESCHEDULE_KEY, false)) return;
    const last = App.storage.get(ADHAN_LAST_SCHEDULE_KEY, '');
    if (!force && last === new Date().toDateString()) return;
    await scheduleNativeAdhanNotifications({ silent: true });
  }

  // إن وصل الإشعار والتطبيق مفتوح: نزيل الإشعار (فيتوقف صوته) ونترك الأذان الكامل يُشغَّل داخل التطبيق بدرجة الصوت المختارة
  function bindNativeNotificationListeners() {
    const localNotifs = getLocalNotificationsPlugin();
    if (!localNotifs || typeof localNotifs.addListener !== 'function') return;

    try {
      localNotifs.addListener('localNotificationReceived', async (notification) => {
        if (document.visibilityState !== 'visible') return;
        try {
          await localNotifs.removeDeliveredNotifications({ notifications: [{ id: notification.id }] });
        } catch (e) {
          // تجاهل
        }
        const prayerKey = notification?.extra?.prayer;
        if (prayerKey && adhanSettings[prayerKey]?.enabled) {
          const now = new Date();
          const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
          const minuteKey = `${now.toDateString()}_${hhmm}`;
          if (minuteKey !== lastTriggeredMinuteKey) {
            lastTriggeredMinuteKey = minuteKey;
            playAdhanForPrayer(prayerKey, false);
          }
        }
      });

    } catch (e) {
      // تجاهل
    }
  }

  async function legacyScheduleNativeAdhanNotifications_unused() {
    if (!currentTimings) {
      App.showToast('انتظر حتى يتم حساب مواقيت الصلاة', 'warn');
      return;
    }

    const localNotifs = window.Capacitor?.Plugins?.LocalNotifications;
    if (!localNotifs) {
      App.showToast('تم تفعيل تنبيهات الأذان داخل التطبيق (الجدولة بالخلفية تعمل تلقائياً في نسخة APK)', 'success');
      return;
    }

    try {
      const perm = await localNotifs.requestPermissions();
      if (perm.display !== 'granted') {
        App.showToast('يرجى السماح بصلاحية الإشعارات من إعدادات الهاتف', 'warn');
        return;
      }

      const idsToCancel = PRAYERS_KEYS.map((_, idx) => ({ id: 101 + idx }));
      await localNotifs.cancel({ notifications: idsToCancel });

      const now = new Date();
      const notifications = [];

      PRAYERS_KEYS.forEach((key, idx) => {
        if (!adhanSettings[key]?.enabled) return;
        const [h, m] = currentTimings[key].split(':').map(Number);
        const scheduleAt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
        if (scheduleAt <= now) {
          scheduleAt.setDate(scheduleAt.getDate() + 1);
        }

        const pName = getPrayerDisplayName(key);
        notifications.push({
          id: 101 + idx,
          title: `حان الآن موعد أذان ${pName}`,
          body: `توقيت صلاة ${pName} (${currentTimings[key]}) — تطبيق مِحْرَاب`,
          schedule: { at: scheduleAt, allowWhileIdle: true },
          sound: undefined
        });
      });

      if (notifications.length > 0) {
        await localNotifs.schedule({ notifications });
        App.showToast(`تمت جدولة ${notifications.length} تنبيهات للصلوات القادمة`, 'success');
      } else {
        App.showToast('جميع الصلوات معطلة حالياً', 'warn');
      }
    } catch (err) {
      App.showToast('تعذر جدولة إشعارات النظام', 'warn');
    }
  }

  // ==================== 2. المساجد الإسلامية + عرض المسجدين المثبتين في الرئيسية وشاشة الأذان ====================
  const OVERPASS_SERVERS = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.private.coffee/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter'
  ];

  const NON_MUSLIM_REGEX =
    /kirche|church|chapel|kapelle|cathedral|kathedrale|pfarr|evangel|kathol|protestant|luther|orthodox|synagog|temple|kloster|abtei|basilika|st\.\s|sankt\s|baptist|christ|krematorium|friedhofskapelle/i;

  const MUSLIM_KEYWORD_REGEX =
    /moschee|mosque|masjid|mesjid|camii|cami|ditib|igmg|vikz|islam|muslim|salah|sunnah|ummah|tawhid|rahman|rahim|al-?noor|fatih|eyüp|sultan|mevlana|bilal|omar|uthman|abu bakr|ayub|quba|imam|جامع|مسجد|مصلى/i;

  function isStrictlyIslamicMosque(el) {
    const tags = el.tags || {};
    const religion = String(tags.religion || '').toLowerCase();
    const denomination = String(tags.denomination || '').toLowerCase();
    const building = String(tags.building || '').toLowerCase();
    const combinedName = [
      tags['name:ar'],
      tags.name,
      tags['name:de'],
      tags['name:en'],
      tags.official_name,
      tags.operator
    ]
      .filter(Boolean)
      .join(' ');

    if (religion && religion !== 'muslim') return false;
    if (
      denomination &&
      /(catholic|protestant|evangelical|lutheran|orthodox|christian|jewish|reformed|baptist|anglican)/i.test(
        denomination
      )
    ) {
      return false;
    }
    if (NON_MUSLIM_REGEX.test(combinedName)) return false;

    if (religion === 'muslim') return true;
    if (building === 'mosque') return true;
    if (MUSLIM_KEYWORD_REGEX.test(combinedName)) return true;

    return false;
  }

  async function queryIslamicMosquesOverpass(lat, lon, radiusMeters) {
    const ql = `
      [out:json][timeout:18];
      (
        node["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${lat},${lon});
        way["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${lat},${lon});
        relation["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${lat},${lon});
        node["building"="mosque"](around:${radiusMeters},${lat},${lon});
        way["building"="mosque"](around:${radiusMeters},${lat},${lon});
      );
      out center tags;
    `.trim();

    const body = `data=${encodeURIComponent(ql)}`;

    for (const endpoint of OVERPASS_SERVERS) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 14000);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            'User-Agent': 'MihrabIslamicApp/5.0 (com.mihrab.islamic)'
          },
          body,
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!res.ok) continue;
        const json = await res.json();
        if (Array.isArray(json.elements)) {
          return json.elements;
        }
      } catch (e) {
        // تجربة الخادم الاحتياطي
      }
    }

    return queryNominatimIslamicMosques(lat, lon);
  }

  async function queryNominatimIslamicMosques(lat, lon) {
    const dLat = 0.27;
    const dLon = 0.4;
    const viewbox = `${lon - dLon},${lat + dLat},${lon + dLon},${lat - dLat}`;
    const islamicQueries = ['Moschee', 'Masjid', 'Camii', 'DITIB', 'IGMG', 'مسجد'];
    const collected = [];

    for (const q of islamicQueries) {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&viewbox=${encodeURIComponent(viewbox)}&bounded=1&limit=15&accept-language=ar`;
        const res = await fetch(url, {
          headers: {
            Accept: 'application/json',
            'User-Agent': 'MihrabIslamicApp/5.0 (com.mihrab.islamic)'
          }
        });
        if (!res.ok) continue;
        const arr = await res.json();
        if (Array.isArray(arr)) {
          arr.forEach((item) => {
            const rawName = item.name || (item.display_name ? item.display_name.split(',')[0] : '');
            collected.push({
              type: item.osm_type || 'node',
              id: item.osm_id || Math.random(),
              lat: Number(item.lat),
              lon: Number(item.lon),
              tags: {
                religion: MUSLIM_KEYWORD_REGEX.test(rawName) ? 'muslim' : '',
                name: rawName,
                'addr:city': item.display_name || ''
              }
            });
          });
        }
      } catch (e) {
        // تجاهل
      }
    }

    if (collected.length === 0) {
      throw new Error('تعذر جلب المساجد من خوادم OpenStreetMap');
    }
    return collected;
  }

  function formatDistanceArabic(km) {
    const meters = km * 1000;
    if (meters < 1000) {
      return `${Math.round(meters)} متر`;
    }
    return `${km.toFixed(2)} كم`;
  }

  function parseTopFourIslamicMosques(elements, userLat, userLon) {
    const seenIds = new Set();
    const list = [];

    elements.forEach((el) => {
      const uid = `${el.type}_${el.id}`;
      if (seenIds.has(uid)) return;
      seenIds.add(uid);

      if (!isStrictlyIslamicMosque(el)) return;

      const mLat = el.lat ?? el.center?.lat;
      const mLon = el.lon ?? el.center?.lon;
      if (!Number.isFinite(mLat) || !Number.isFinite(mLon)) return;

      const tags = el.tags || {};
      const name =
        tags['name:ar'] ||
        tags.name ||
        tags['name:de'] ||
        tags['name:en'] ||
        tags['official_name'] ||
        'مسجد إسلامي قريب';

      const street = [
        tags['addr:street'] ? `${tags['addr:street']} ${tags['addr:housenumber'] || ''}`.trim() : '',
        tags['addr:postcode'],
        tags['addr:city'] || tags['addr:suburb']
      ]
        .filter(Boolean)
        .join(' • ');

      const distKm = App.haversineDistanceKm(userLat, userLon, mLat, mLon);
      if (distKm > 32) return;

      const bearing = App.bearingDegrees(userLat, userLon, mLat, mLon);

      const isDuplicateSpot = list.some(
        (existing) => App.haversineDistanceKm(existing.lat, existing.lon, mLat, mLon) < 0.035
      );
      if (isDuplicateSpot) return;

      list.push({
        uid,
        name,
        street,
        lat: mLat,
        lon: mLon,
        distKm,
        direction: App.bearingToArabicDirection(bearing)
      });
    });

    list.sort((a, b) => a.distKm - b.distKm);
    return list.slice(0, 4);
  }

  function getSelectedMosquesList() {
    return Array.isArray(selectedMosques) ? selectedMosques : [];
  }

  function saveSelectedMosquesList(list) {
    selectedMosques = list.slice(0, 2);
    App.storage.set('mihrab_selected_mosques_v5', selectedMosques);
    updateSelectedMosquesCounter();
    renderSelectedMosquesEverywhere();
    renderMosquesSelectionCards();
  }

  function updateSelectedMosquesCounter() {
    const counter = document.getElementById('selectedMosquesCounter');
    if (counter) {
      const count = getSelectedMosquesList().length;
      counter.textContent = `المساجد المثبتة لشاشة الأذان والرئيسية: ${App.toArabicDigits(count)} / ٢`;
    }
  }

  function toggleMosqueSelection(mosque) {
    const current = [...getSelectedMosquesList()];
    const idx = current.findIndex((item) => item.uid === mosque.uid);

    if (idx >= 0) {
      current.splice(idx, 1);
      saveSelectedMosquesList(current);
      App.showToast(`تمت إزالة "${mosque.name}"`, 'info');
      return;
    }

    if (current.length >= 2) {
      App.showToast('يمكن اختيار مسجدين فقط! قم بإلغاء أحد المسجدين المثبتين أولاً.', 'warn');
      return;
    }

    current.push(mosque);
    saveSelectedMosquesList(current);
    App.showToast(`تم تثبيت "${mosque.name}" في الرئيسية والأذان`, 'success');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // أنماط بطاقتي المسجدين (مضمّنة هنا لتعمل دون الاعتماد على style.css)
  function ensureMosquePairStyles() {
    if (document.getElementById('mihrabMosquePairStyle')) return;
    const st = document.createElement('style');
    st.id = 'mihrabMosquePairStyle';
    st.textContent = `
      .mq-pair { display: grid; grid-template-columns: 1fr; gap: 12px; }
      .mq-card { border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; padding: 12px; background: rgba(255,255,255,0.04); }
      .mq-card.mq-empty { border-style: dashed; opacity: 0.8; text-align: center; }
      .mq-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 6px; }
      .mq-rank { font-size: 0.72rem; font-weight: 800; padding: 2px 10px; border-radius: 999px; background: rgba(212,175,55,0.18); color: #d4af37; }
      .mq-dist { font-size: 0.74rem; opacity: 0.85; }
      .mq-name { margin: 2px 0 4px; font-size: 1rem; font-weight: 800; line-height: 1.5; }
      .mq-addr { margin: 0 0 8px; font-size: 0.74rem; opacity: 0.75; }
      .mq-times { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
      .mq-time { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 2px; border-radius: 10px; background: rgba(255,255,255,0.05); font-size: 0.72rem; }
      .mq-time strong { font-size: 0.86rem; direction: ltr; }
      .mq-time.mq-next { background: rgba(212,175,55,0.22); outline: 1px solid rgba(212,175,55,0.7); color: #d4af37; }
      .mq-actions { display: flex; justify-content: flex-end; margin-top: 8px; }
      .mq-nav { font-size: 0.76rem; text-decoration: none; color: #d4af37; border: 1px solid rgba(212,175,55,0.5); padding: 4px 12px; border-radius: 999px; }
      @media (min-width: 760px) { .mq-pair { grid-template-columns: 1fr 1fr; } }
    `;
    document.head.appendChild(st);
  }

  function ensureHomeMosquesCardExists() {
    ensureMosquePairStyles();
    let listEl = document.getElementById('homeSelectedMosquesList');
    if (listEl) return listEl;

    const homeView = document.getElementById('view-home');
    if (!homeView) return null;

    const card = document.createElement('div');
    card.id = 'homeSelectedMosquesCard';
    card.className = 'card adhan-mosques-card';
    card.innerHTML = `
      <div class="adhan-mosques-header">
        <div>
          <span class="badge-emerald">مسجداك المثبتان</span>
          <h3 class="card-title-gold">أوقات الصلاة في مسجديك</h3>
        </div>
        <button id="btnHomeManageMosques" class="btn-outline-gold btn-sm" type="button">
          📍 اختيار / تغيير
        </button>
      </div>
      <div id="homeSelectedMosquesList" class="adhan-nearest-mosques-list"></div>
    `;

    const quickGrid = homeView.querySelector('.quick-grid');
    if (quickGrid) {
      quickGrid.insertAdjacentElement('afterend', card);
    } else {
      homeView.appendChild(card);
    }

    const manageBtn = card.querySelector('#btnHomeManageMosques');
    if (manageBtn) {
      manageBtn.addEventListener('click', () => App.switchTab('mosques'));
    }

    return card.querySelector('#homeSelectedMosquesList');
  }

  // يبني بطاقتي المسجدين (#١ و #٢) معاً: الاسم والمسافة والاتجاه وجدول الصلوات الخمس مع تمييز القادمة
  function buildTwoMosquesHtmlNodes(container) {
    if (!container) return;
    ensureMosquePairStyles();
    const picked = getSelectedMosquesList().slice(0, 2);

    const { lat, lon } = App.locationState;
    const timings = currentTimings || computeOfflinePrayerTimes(lat, lon);
    const nextInfo = getNextPrayerInfo();

    const cards = [0, 1].map((idx) => {
      const m = picked[idx];
      const rankLabel = idx === 0 ? 'المسجد #١' : 'المسجد #٢';

      if (!m) {
        return `
          <div class="mq-card mq-empty">
            <div class="mq-top"><span class="mq-rank">${rankLabel}</span></div>
            <p class="small-muted" style="margin:6px 0 0;">لم يُثبَّت بعد — اضغط "اختيار / تغيير" لانتقاء المسجد.</p>
          </div>
        `;
      }

      const distKm = App.haversineDistanceKm(lat, lon, m.lat, m.lon);
      const dir = App.bearingToArabicDirection(App.bearingDegrees(lat, lon, m.lat, m.lon));
      const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}`;

      const timesHtml = PRAYERS_KEYS.map((key) => {
        const isNext = nextInfo && nextInfo.key === key;
        return `
          <div class="mq-time${isNext ? ' mq-next' : ''}" data-prayer="${key}">
            <span>${getPrayerDisplayName(key)}</span>
            <strong>${escapeHtml(timings[key])}</strong>
          </div>
        `;
      }).join('');

      return `
        <div class="mq-card">
          <div class="mq-top">
            <span class="mq-rank">${rankLabel}</span>
            <span class="mq-dist">${formatDistanceArabic(distKm)} • ${dir}</span>
          </div>
          <h4 class="mq-name">${escapeHtml(m.name)}</h4>
          ${m.street ? `<p class="mq-addr">${escapeHtml(m.street)}</p>` : ''}
          <div class="mq-times">${timesHtml}</div>
          <div class="mq-actions">
            <a class="mq-nav" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">🗺️ الاتجاهات</a>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `<div class="mq-pair">${cards}</div>`;
  }

  // عرض كلا المسجدين المثبتين معاً في الواجهة الرئيسية وفي شاشة الأذان
  function renderSelectedMosquesEverywhere() {
    const adhanContainer = document.getElementById('adhanSelectedMosquesList');
    buildTwoMosquesHtmlNodes(adhanContainer);

    const homeContainer = ensureHomeMosquesCardExists();
    buildTwoMosquesHtmlNodes(homeContainer);
  }

  function renderMosquesSelectionCards() {
    const resultEl = document.getElementById('mosquesResultList');
    if (!resultEl || foundIslamicMosques.length === 0) return;

    const { lat, lon } = App.locationState;
    const timings = currentTimings || computeOfflinePrayerTimes(lat, lon);
    const nextInfo = getNextPrayerInfo();
    const picked = getSelectedMosquesList();

    resultEl.innerHTML = '';

    foundIslamicMosques.forEach((m, idx) => {
      const isSelected = picked.some((item) => item.uid === m.uid);
      const card = document.createElement('article');
      card.className = `mosque-card${isSelected ? ' selected-for-adhan' : ''}`;

      const timingsStrip = PRAYERS_KEYS.map((key) => {
        const isNext = nextInfo && nextInfo.key === key;
        return `
          <div class="mosque-timing-chip ${isNext ? 'active' : ''}">
            <span>${getPrayerDisplayName(key)}</span>
            <strong>${timings[key]}</strong>
          </div>
        `;
      }).join('');

      const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}`;

      card.innerHTML = `
        <div class="mosque-rank-row">
          <span class="mosque-rank-badge">مسجد إسلامي #${App.toArabicDigits(idx + 1)}</span>
          <span class="mosque-distance-badge">يبعد ${formatDistanceArabic(m.distKm)} • ${m.direction}</span>
        </div>

        <div>
          <h3 class="mosque-name">${m.name}</h3>
          <p class="mosque-address">${m.street || `الإحداثيات: ${m.lat.toFixed(5)}, ${m.lon.toFixed(5)}`}</p>
        </div>

        <div class="mosque-timings-strip">${timingsStrip}</div>

        <div class="mosque-actions-row">
          <button type="button" class="mosque-pin-btn ${isSelected ? 'pinned' : ''}">
            ${isSelected ? '✓ مثبت في الرئيسية والأذان (إلغاء)' : '📌 تثبيت في الرئيسية والأذان'}
          </button>

          <a class="btn-royal-gold btn-sm" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
            🗺️ فتح الاتجاهات
          </a>
        </div>
      `;

      const pinBtn = card.querySelector('.mosque-pin-btn');
      if (pinBtn) {
        pinBtn.addEventListener('click', () => toggleMosqueSelection(m));
      }

      resultEl.appendChild(card);
    });
  }

  async function findIslamicMosques() {
    const statusEl = document.getElementById('mosquesStatus');
    const resultEl = document.getElementById('mosquesResultList');
    const coordsBadge = document.getElementById('mosquesCoordsBadge');

    const { lat, lon, city } = App.locationState;
    if (coordsBadge) {
      coordsBadge.textContent = `نطاق البحث: ${city} (${lat.toFixed(4)}, ${lon.toFixed(4)}) • مساجد إسلامية حتى 30 كم`;
    }

    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.textContent = 'جاري البحث عن المساجد الإسلامية القريبة (نطاق 10 كم)...';
    }
    if (resultEl) resultEl.innerHTML = '';

    try {
      let elements = await queryIslamicMosquesOverpass(lat, lon, 10000);
      let mosques = parseTopFourIslamicMosques(elements, lat, lon);

      if (mosques.length < 4) {
        if (statusEl) {
          statusEl.textContent = 'توسيع نطاق البحث إلى 30 كيلومتراً لجلب أقرب 4 مساجد إسلامية...';
        }
        elements = await queryIslamicMosquesOverpass(lat, lon, 30000);
        mosques = parseTopFourIslamicMosques(elements, lat, lon);
      }

      foundIslamicMosques = mosques;

      if (mosques.length === 0) {
        if (statusEl) {
          statusEl.textContent = 'لم يتم العثور على مساجد إسلامية مسجلة ضمن 30 كيلومتراً.';
        }
        return;
      }

      if (selectedMosques === null) {
        saveSelectedMosquesList(mosques.slice(0, 2));
      } else {
        updateSelectedMosquesCounter();
        renderSelectedMosquesEverywhere();
      }

      if (statusEl) statusEl.classList.add('hidden');
      renderMosquesSelectionCards();
    } catch (err) {
      if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.textContent = 'تعذر الاتصال بخوادم OpenStreetMap حالياً، أعد المحاولة بعد لحظات.';
      }
      App.showToast('تعذر الاتصال بخدمة OpenStreetMap', 'warn');
    }
  }

  // ==================== 1. القبلة 3D + 6 صور فوتوغرافية حقيقية + التكبير البشري الحقيقي ====================
  let qiblaAngle = 135;
  let targetHeading = 0;
  let smoothedHeading = 0;
  let hasSensorReading = false;
  let hasAbsoluteSensor = false;
  let sensorStartedAt = 0;
  let compassListening = false;
  let animationFrameId = null;
  let takbirHysteresisLocked = false;

  const LOW_PASS_ALPHA = 0.11;
  const takbirAudio = new Audio();
  takbirAudio.preload = 'auto';
  let takbirSourceMode = App.storage.get('mihrab_takbir_source', 'builtin');
  let selectedPanoramaKey = App.storage.get('mihrab_qibla_panorama', 'day');
  let takbirStopTimeout = null;

  function computeTiltCompensatedHeading(alphaDeg, betaDeg, gammaDeg) {
    const d2r = Math.PI / 180;
    const alpha = (alphaDeg || 0) * d2r;
    const beta = (betaDeg || 0) * d2r;
    const gamma = (gammaDeg || 0) * d2r;

    const cA = Math.cos(alpha);
    const sA = Math.sin(alpha);
    const cB = Math.cos(beta);
    const sB = Math.sin(beta);
    const cG = Math.cos(gamma);
    const sG = Math.sin(gamma);

    let Vx = 0;
    let Vy = 0;

    if (Math.abs(betaDeg || 0) > 45 || Math.abs(gammaDeg || 0) > 45) {
      Vx = -cA * sG - sA * sB * cG;
      Vy = -sA * sG + cA * sB * cG;
    } else {
      Vx = -sA * cB;
      Vy = cA * cB;
    }

    const heading = (Math.atan2(Vx, Vy) * 180) / Math.PI;
    return (heading + 360) % 360;
  }

  // اختبار تحميل صورة فعلياً (يعيد أبعادها) قبل اعتمادها كخلفية
  function probeImage(src, timeoutMs = 15000) {
    return new Promise((resolve) => {
      const img = new Image();
      const timer = setTimeout(() => { img.onload = img.onerror = null; resolve(null); }, timeoutMs);
      img.onload = () => {
        clearTimeout(timer);
        resolve(img.naturalWidth > 20 && img.naturalHeight > 20 ? { w: img.naturalWidth, h: img.naturalHeight } : null);
      };
      img.onerror = () => { clearTimeout(timer); resolve(null); };
      img.src = src;
    });
  }

  // أول رابط يعمل من القائمة (من الـ Cache أولاً ثم الشبكة)
  async function loadFirstWorkingImage(urls, cacheName) {
    for (const url of urls) {
      let src = url;
      let fromCache = false;
      if (url.startsWith('http')) {
        const cached = await getCachedObjectUrl(cacheName, url);
        if (cached) { src = cached; fromCache = true; }
      }
      const dim = await probeImage(src);
      if (dim) {
        if (!fromCache && url.startsWith('http')) cacheUrlInBackground(cacheName, url);
        return { src, url, w: dim.w, h: dim.h };
      }
    }
    return null;
  }

  // تحجيم الصورة دون تشويه: تغطي ارتفاع الشريط وعرضها ≥ ١٫٦ من عرضه ليكون التمرير الأفقي سلساً، وتتكرر أفقياً عند اللزوم
  function paintPanoramaBackground(bgLayer, img) {
    const viewport = bgLayer.parentElement;
    const vw = (viewport && viewport.clientWidth) || 360;
    const vh = (viewport && viewport.clientHeight) || 240;
    const scale = Math.max(vh / img.h, (vw * 1.6) / img.w);
    bgLayer.style.backgroundImage = `url("${img.src}")`;
    bgLayer.style.backgroundSize = `${Math.round(img.w * scale)}px ${Math.round(img.h * scale)}px`;
    bgLayer.style.backgroundRepeat = 'repeat-x';
    bgLayer.style.willChange = 'background-position';
  }

  let panoApplyToken = 0;

  // تطبيق الصور الفوتوغرافية الحقيقية مع Cache API وصورة احتياطية دون تغيير زاوية البوصلة
  async function applyQiblaPanoramaPreset(presetKey) {
    selectedPanoramaKey = presetKey;
    App.storage.set('mihrab_qibla_panorama', presetKey);
    const token = ++panoApplyToken;

    const bgLayer = document.getElementById('qiblaHorizonBgLayer');
    const kaabaImg = document.getElementById('qiblaKaabaCloseupImg');
    if (!bgLayer) return;

    // صورة الكعبة الصغيرة داخل الدائرة
    if (kaabaImg) {
      kaabaImg.classList.remove('hidden');
      if (presetKey === 'offline') {
        kaabaImg.src = OFFLINE_FALLBACK_KAABA_SVG;
      } else {
        loadFirstWorkingImage(KAABA_CLOSEUP_CANDIDATES, PANORAMA_CACHE_NAME).then((k) => {
          if (token !== panoApplyToken) return;
          kaabaImg.src = k ? k.src : OFFLINE_FALLBACK_KAABA_SVG;
        });
      }
    }

    // صورة من استوديو الهاتف
    if (presetKey === 'custom') {
      const savedImg = await App.audioDB.getAudioUrl('qibla_panorama_img');
      if (savedImg && savedImg.url) {
        const dim = await probeImage(savedImg.url);
        if (token !== panoApplyToken) return;
        if (dim) {
          bgLayer.style.filter = 'none';
          paintPanoramaBackground(bgLayer, { src: savedImg.url, w: dim.w, h: dim.h });
          return;
        }
      }
      App.showToast('لم تُختر صورة من الهاتف بعد، سيتم عرض مشهد النهار', 'warn');
      presetKey = 'day';
      selectedPanoramaKey = 'day';
    }

    const preset = PANORAMA_PRESETS[presetKey] || PANORAMA_PRESETS.day;
    bgLayer.style.filter = preset.filter || 'none';

    // الرسم الاحتياطي يظهر فوراً حتى تُحمَّل الصورة الحقيقية
    paintPanoramaBackground(bgLayer, { src: OFFLINE_FALLBACK_PANORAMA, w: 1200, h: 240 });

    const found = await loadFirstWorkingImage(preset.bgUrls, PANORAMA_CACHE_NAME);
    if (token !== panoApplyToken) return;
    if (found) {
      paintPanoramaBackground(bgLayer, found);
    } else {
      App.showToast('تعذر تحميل صورة البانوراما من الشبكة، يُعرض المشهد المدمج', 'warn');
    }
  }

  function updateQiblaGeometry() {
    const { lat, lon } = App.locationState;
    qiblaAngle = App.bearingDegrees(lat, lon, KAABA_LAT, KAABA_LON);
    const distKm = Math.round(App.haversineDistanceKm(lat, lon, KAABA_LAT, KAABA_LON));

    const targetEl = document.getElementById('qiblaTargetAngle');
    const distEl = document.getElementById('qiblaDistanceKm');
    const pointerEl = document.getElementById('qiblaKaabaPointer');

    if (targetEl) targetEl.textContent = `${Math.round(qiblaAngle)}°`;
    if (distEl) distEl.textContent = `${distKm.toLocaleString('ar-EG')} كم`;
    if (pointerEl) {
      pointerEl.style.transform = `rotate(${qiblaAngle}deg)`;
    }
  }

  async function preloadBuiltinTakbir() {
    await soundsManifestPromise;
    if (soundsManifest && soundsManifest.takbir) {
      if (takbirSourceMode === 'builtin') takbirAudio.src = LOCAL_TAKBIR_FILE;
      return;
    }

    const primaryUrl = MUEZZIN_LIBRARY.makkah_mulla.url;
    cacheUrlInBackground(ADHAN_CACHE_NAME, primaryUrl);
    cacheUrlInBackground(ADHAN_CACHE_NAME, MUEZZIN_LIBRARY.makkah_haram_1.url);

    if (takbirSourceMode === 'builtin') {
      const cached = await getCachedObjectUrl(ADHAN_CACHE_NAME, primaryUrl);
      if (!takbirAudio.src || takbirAudio.src !== (cached || primaryUrl)) {
        takbirAudio.src = cached || primaryUrl;
      }
    }
  }

  // إعادة صوت التكبير البشري الحقيقي ("الله أكبر، الله أكبر") بدلاً من النغمة الإلكترونية
  async function playHumanTakbirSound(isManualTest = false) {
    if (takbirStopTimeout) {
      clearTimeout(takbirStopTimeout);
      takbirStopTimeout = null;
    }

    if (takbirSourceMode === 'custom') {
      const custom = await App.audioDB.getAudioUrl('qibla_takbir');
      if (custom && custom.url) {
        takbirAudio.src = custom.url;
        takbirAudio.currentTime = 0;
        try {
          await takbirAudio.play();
          return;
        } catch (e) {
          // الانتقال للتكبير البشري المدمج
        }
      }
    }

    await soundsManifestPromise;
    // الأولوية: ملف التكبير البشري المضمّن (sounds/takbir.mp3)، ثم أوائل أذان الحرم المكي المحلي، ثم روابط الشبكة
    const humanTakbirCandidates = [];
    if (!soundsManifest || soundsManifest.takbir) humanTakbirCandidates.push(LOCAL_TAKBIR_FILE);
    ['makkah_mulla', 'makkah_haram_1', 'makkah_haram_2'].forEach((k) => {
      getAdhanCandidateUrls(k).forEach((u) => humanTakbirCandidates.push(u));
    });

    for (const url of humanTakbirCandidates) {
      try {
        const cached = await getCachedObjectUrl(ADHAN_CACHE_NAME, url);
        takbirAudio.src = cached || url;
        takbirAudio.currentTime = 0;
        await takbirAudio.play();
        if (!cached) cacheUrlInBackground(ADHAN_CACHE_NAME, url);

        // إيقاف تلقائي مهذب بعد نطق التكبيرتين الأوليين ("الله أكبر، الله أكبر")
        takbirStopTimeout = setTimeout(() => {
          if (!takbirAudio.paused) {
            takbirAudio.pause();
            takbirAudio.currentTime = 0;
          }
        }, 6500);
        return;
      } catch (e) {
        // تجربة المصدر البشري التالي
      }
    }

    // بديل صوتي بشري ناطق في حال انقطاع الشبكة وعدم التخزين المسبق
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance('اللهُ أكبر، اللهُ أكبر');
        utter.lang = 'ar-SA';
        utter.rate = 0.82;
        utter.pitch = 0.92;
        window.speechSynthesis.speak(utter);
        return;
      } catch (e) {
        // تجاهل
      }
    }

    if (isManualTest) {
      App.showToast('تعذر تشغيل صوت التكبير، تحقق من اتصال الإنترنت أو اختر ملفاً من الهاتف', 'warn');
    }
  }

  function renderQiblaFrame() {
    if (App.getCurrentTab() !== 'qibla') {
      animationFrameId = null;
      return;
    }

    if (hasSensorReading) {
      const deltaStep = ((targetHeading - smoothedHeading + 540) % 360) - 180;
      if (Math.abs(deltaStep) > 0.12) {
        smoothedHeading = (smoothedHeading + deltaStep * LOW_PASS_ALPHA + 360) % 360;
      }

      const dial = document.getElementById('compassDial');
      const headingEl = document.getElementById('deviceHeadingAngle');
      const bgLayer = document.getElementById('qiblaHorizonBgLayer');
      const kaabaTrack = document.getElementById('qiblaKaabaTrack');
      const alignedCircle = document.getElementById('qiblaAlignedCircle');
      const guideThumb = document.getElementById('qiblaGuideThumb');
      const aura = document.getElementById('qiblaGlowAura');
      const statusBadge = document.getElementById('qiblaStatusBadge');

      if (dial) {
        dial.style.transform = `rotate(${-smoothedHeading}deg)`;
      }
      if (headingEl) {
        headingEl.textContent = `${Math.round(smoothedHeading)}°`;
      }

      const angleError = ((qiblaAngle - smoothedHeading + 540) % 360) - 180;
      const absError = Math.abs(angleError);

      if (bgLayer) {
        const bgOffsetPx = -smoothedHeading * 3.33;
        bgLayer.style.backgroundPosition = `${bgOffsetPx.toFixed(1)}px center`;
      }

      if (kaabaTrack) {
        const viewportW = kaabaTrack.parentElement?.clientWidth || 320;
        const pxPerDegree = viewportW / 95;
        const offsetPx = angleError * pxPerDegree;
        kaabaTrack.style.transform = `translate(calc(-50% + ${offsetPx}px), -50%)`;
        kaabaTrack.style.opacity = absError > 75 ? '0.18' : '1';
      }

      if (guideThumb) {
        const clampedGuide = Math.max(-90, Math.min(90, angleError));
        const guideLeftPct = 50 + (clampedGuide / 90) * 43;
        guideThumb.style.left = `${guideLeftPct}%`;
      }

      const isAligned = absError <= 3.5;

      if (alignedCircle) alignedCircle.classList.toggle('aligned', isAligned);
      if (guideThumb) guideThumb.classList.toggle('aligned', isAligned);
      if (aura) aura.classList.toggle('aligned', isAligned);

      if (statusBadge) {
        statusBadge.classList.toggle('aligned', isAligned);
        if (isAligned) {
          statusBadge.textContent = '✨ اتجاه القبلة متطابق ١٠٠٪ — الله أكبر!';
        } else if (angleError > 0) {
          statusBadge.textContent = `أدر الهاتف لليمين بمقدار ${Math.round(absError)}°`;
        } else {
          statusBadge.textContent = `أدر الهاتف لليسار بمقدار ${Math.round(absError)}°`;
        }
      }

      if (isAligned) {
        if (!takbirHysteresisLocked) {
          takbirHysteresisLocked = true;
          if (navigator.vibrate) navigator.vibrate([70, 40, 110]);
          playHumanTakbirSound(false);
        }
      } else if (absError > 25) {
        takbirHysteresisLocked = false;
      }
    }

    animationFrameId = requestAnimationFrame(renderQiblaFrame);
  }

  function updateSensorBanner(isAbs) {
    const banner = document.getElementById('qiblaCalibrationAlert');
    const txt = document.getElementById('qiblaSensorModeText');
    if (!banner || !txt) return;

    if (isAbs) {
      banner.classList.add('ok');
      txt.textContent = '🧭 بوصلة 3D مطلقة معوّضة الميلان نشطة — حرّك الهاتف ∞ عند اللزوم';
    } else {
      banner.classList.remove('ok');
      txt.textContent = '⚠️ مستشعر نسبي: حرّك الهاتف بشكل ∞ لمعايرة البوصلة بدقة 100%';
    }
  }

  function handleAbsoluteOrientation(event) {
    if (App.getCurrentTab() !== 'qibla') return;

    let heading = null;
    if (typeof event.webkitCompassHeading === 'number' && !Number.isNaN(event.webkitCompassHeading)) {
      heading = event.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
      heading = computeTiltCompensatedHeading(event.alpha, event.beta, event.gamma);
    }

    if (heading !== null) {
      hasAbsoluteSensor = true;
      if (!hasSensorReading) smoothedHeading = heading;
      targetHeading = heading;
      hasSensorReading = true;
      updateSensorBanner(true);
    }
  }

  function handleRelativeOrientationFallback(event) {
    if (App.getCurrentTab() !== 'qibla') return;

    if (event.absolute === true || typeof event.webkitCompassHeading === 'number') {
      handleAbsoluteOrientation(event);
      return;
    }
    if (hasAbsoluteSensor) return;
    if (Date.now() - sensorStartedAt < 1400) return;

    if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
      const heading = computeTiltCompensatedHeading(event.alpha, event.beta, event.gamma);
      if (!hasSensorReading) smoothedHeading = heading;
      targetHeading = heading;
      hasSensorReading = true;
      updateSensorBanner(false);
    }
  }

  async function startCompassSensor() {
    if (!sensorStartedAt) sensorStartedAt = Date.now();

    if (
      !compassListening &&
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      const btnEnable = document.getElementById('btnEnableCompass');
      try {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') {
          if (btnEnable) btnEnable.classList.remove('hidden');
          return;
        }
      } catch (e) {
        if (btnEnable) btnEnable.classList.remove('hidden');
        return;
      }
    }

    if (!compassListening) {
      if ('ondeviceorientationabsolute' in window) {
        window.addEventListener('deviceorientationabsolute', handleAbsoluteOrientation, true);
      }
      window.addEventListener('deviceorientation', handleRelativeOrientationFallback, true);
      compassListening = true;
    }

    if (!animationFrameId) {
      animationFrameId = requestAnimationFrame(renderQiblaFrame);
    }
  }

  async function refreshTakbirCustomLabel() {
    const label = document.getElementById('takbirCustomLabel');
    if (!label) return;
    const meta = await App.audioDB.getAudioMeta('qibla_takbir');
    if (meta && meta.name) {
      label.textContent = `ملف التكبير المحفوظ: ${meta.name}`;
    } else {
      label.textContent = 'لم يتم اختيار ملف مخصص بعد (يُستخدم التكبير البشري المدمج).';
    }
  }

  // ==================== ربط الأحداث والتهيئة ====================
  function bindIbadahEvents() {
    const methodSel = document.getElementById('calcMethodSelect');
    if (methodSel) {
      methodSel.value = String(calcMethod);
      methodSel.addEventListener('change', () => {
        calcMethod = Number(methodSel.value);
        App.storage.set('mihrab_calc_method', calcMethod);
        fetchPrayerTimes().then(() => autoRescheduleAdhanIfNeeded(true));
        App.showToast('تم تحديث طريقة حساب المواقيت', 'success');
      });
    }

    const btnAlerts = document.getElementById('btnEnableAdhanAlerts');
    if (btnAlerts) {
      btnAlerts.addEventListener('click', handleEnableAdhanAlertsClick);
    }

    const btnStopPreview = document.getElementById('btnStopAdhanPreview');
    if (btnStopPreview) {
      btnStopPreview.addEventListener('click', stopAdhanPreview);
    }

    const btnManageMosques = document.getElementById('btnManageSelectedMosques');
    if (btnManageMosques) {
      btnManageMosques.addEventListener('click', () => {
        App.switchTab('mosques');
      });
    }

    const btnFindMosques = document.getElementById('btnFindMosques');
    if (btnFindMosques) {
      btnFindMosques.addEventListener('click', findIslamicMosques);
    }

    const btnEnableCompass = document.getElementById('btnEnableCompass');
    if (btnEnableCompass) {
      btnEnableCompass.addEventListener('click', () => {
        startCompassSensor();
        btnEnableCompass.classList.add('hidden');
      });
    }

    const btnCalibrate = document.getElementById('btnCalibrateHint');
    if (btnCalibrate) {
      btnCalibrate.addEventListener('click', () => {
        App.showToast('حرّك الهاتف في الهواء بشكل رقم 8 (∞) لمدة 5 ثوانٍ لمعايرة البوصلة 3D بدقة', 'info');
      });
    }

    const panoSelect = document.getElementById('qiblaPanoramaSelect');
    if (panoSelect) {
      panoSelect.value = selectedPanoramaKey;
      panoSelect.addEventListener('change', () => {
        applyQiblaPanoramaPreset(panoSelect.value);
      });
    }

    const panoFileInput = document.getElementById('qiblaPanoramaFileInput');
    if (panoFileInput) {
      panoFileInput.addEventListener('change', async () => {
        const file = panoFileInput.files && panoFileInput.files[0];
        if (!file) return;
        try {
          await App.audioDB.saveAudioFile('qibla_panorama_img', file);
          if (panoSelect) panoSelect.value = 'custom';
          await applyQiblaPanoramaPreset('custom');
          App.showToast('تم تعيين الصورة البانورامية من استوديو الهاتف بنجاح', 'success');
        } catch (err) {
          App.showToast('تعذر حفظ الصورة المختارة', 'warn');
        }
      });
    }

    const kaabaCloseup = document.getElementById('qiblaKaabaCloseupImg');
    if (kaabaCloseup) {
      kaabaCloseup.addEventListener('error', () => {
        if (kaabaCloseup.src !== OFFLINE_FALLBACK_KAABA_SVG) {
          kaabaCloseup.src = OFFLINE_FALLBACK_KAABA_SVG;
        }
      });

      // فتح قفل تشغيل الصوت: أول لمسة من المستخدم تهيّئ مشغّل التكبير حتى يعمل تلقائياً لاحقاً عند التطابق
      const unlockTakbirAudio = () => {
        window.removeEventListener('pointerdown', unlockTakbirAudio, true);
        window.removeEventListener('touchstart', unlockTakbirAudio, true);
        try {
          takbirAudio.muted = true;
          const pr = takbirAudio.play();
          const restore = () => { takbirAudio.pause(); takbirAudio.currentTime = 0; takbirAudio.muted = false; };
          if (pr && typeof pr.then === 'function') pr.then(restore).catch(() => { takbirAudio.muted = false; });
          else restore();
        } catch (e) {
          takbirAudio.muted = false;
        }
      };
      window.addEventListener('pointerdown', unlockTakbirAudio, true);
      window.addEventListener('touchstart', unlockTakbirAudio, true);
    }

    const takbirSelect = document.getElementById('takbirSourceSelect');
    if (takbirSelect) {
      takbirSelect.value = takbirSourceMode;
      takbirSelect.addEventListener('change', () => {
        takbirSourceMode = takbirSelect.value;
        App.storage.set('mihrab_takbir_source', takbirSourceMode);
      });
    }

    const takbirFile = document.getElementById('takbirFileInput');
    if (takbirFile) {
      takbirFile.addEventListener('change', async () => {
        const file = takbirFile.files && takbirFile.files[0];
        if (!file) return;
        try {
          const saved = await App.audioDB.saveAudioFile('qibla_takbir', file);
          takbirSourceMode = 'custom';
          App.storage.set('mihrab_takbir_source', 'custom');
          if (takbirSelect) takbirSelect.value = 'custom';
          await refreshTakbirCustomLabel();
          App.showToast(`تم حفظ صوت التكبير: ${saved.name}`, 'success');
        } catch (err) {
          App.showToast('تعذر حفظ ملف التكبير', 'warn');
        }
      });
    }

    const btnTestTakbir = document.getElementById('btnTestTakbir');
    if (btnTestTakbir) {
      btnTestTakbir.addEventListener('click', () => playHumanTakbirSound(true));
    }

    window.addEventListener('mihrab:locationupdated', () => {
      fetchPrayerTimes().then(() => autoRescheduleAdhanIfNeeded(true));
      updateQiblaGeometry();
      findIslamicMosques();
    });

    window.addEventListener('mihrab:tabchange', (e) => {
      const tab = e.detail?.tab;
      if (tab === 'qibla') {
        updateQiblaGeometry();
        applyQiblaPanoramaPreset(selectedPanoramaKey);
        preloadBuiltinTakbir();
        warmPanoramaImagesCache();
        startCompassSensor();
      } else if (tab === 'mosques' && foundIslamicMosques.length === 0) {
        findIslamicMosques();
      } else if (tab === 'adhan') {
        renderSelectedMosquesEverywhere();
        warmSelectedAdhanCaches();
      } else if (tab === 'home') {
        renderSelectedMosquesEverywhere();
      }
    });
  }

  function initIbadahModule() {
    bindIbadahEvents();
    bindNativeNotificationListeners();
    fetchPrayerTimes().then(() => autoRescheduleAdhanIfNeeded(false));
    soundsManifestPromise.then(() => {
      if (currentTimings) renderPrayersStudioList();
    });
    updateQiblaGeometry();
    updateSelectedMosquesCounter();
    renderSelectedMosquesEverywhere();
    applyQiblaPanoramaPreset(selectedPanoramaKey);
    refreshTakbirCustomLabel();
    warmSelectedAdhanCaches();
    warmPanoramaImagesCache();
    preloadBuiltinTakbir();
    setInterval(updateNextPrayerCountdown, 1000);
  }

  window.MihrabIbadah = {
    stopAdhanPreview,
    findIslamicMosques,
    refreshPrayerTimes: fetchPrayerTimes,
    renderSelectedMosques: renderSelectedMosquesEverywhere
  };

  document.addEventListener('DOMContentLoaded', initIbadahModule);
})();
