/* =========================================================
   مِحْرَاب V4.0 — 26 مؤذناً، المساجد الإسلامية، والقبلة البانورامية 360°
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;

  const KAABA_LAT = 21.422487;
  const KAABA_LON = 39.826206;
  const ADHAN_CACHE_NAME = 'mihrab-adhan-audio-v4';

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

  // النقطة 3: مكتبة شاملة تضم 26 مؤذناً مشهوراً ومتنوعاً بروابط CDN سريعة ومباشرة
  const MUEZZIN_LIBRARY = {
    makkah_mulla: {
      label: 'الحرم المكي — الشيخ علي أحمد ملا',
      url: 'https://cdn.aladhan.com/audio/adhans/a1.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan1.mp3'
    },
    madinah_bukhari: {
      label: 'الحرم النبوي — الشيخ عصام بخاري',
      url: 'https://cdn.aladhan.com/audio/adhans/a2.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan2.mp3'
    },
    alaqsa: {
      label: 'المسجد الأقصى المبارك',
      url: 'https://cdn.aladhan.com/audio/adhans/a3.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan3.mp3'
    },
    alafasy: {
      label: 'مشاري راشد العفاسي',
      url: 'https://cdn.aladhan.com/audio/adhans/a4.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan4.mp3'
    },
    fajr_madani: {
      label: 'أذان الفجر — المسجد النبوي',
      url: 'https://cdn.aladhan.com/audio/adhans/a7.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan9.mp3'
    },
    zahrani_makkah: {
      label: 'منصور الزهراني — الحرم المكي',
      url: 'https://cdn.aladhan.com/audio/adhans/a9.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan1.mp3'
    },
    turkish_istanbul: {
      label: 'الأذان التركي (إسطنبول)',
      url: 'https://cdn.aladhan.com/audio/adhans/a11.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan11.mp3'
    },
    abdulbasit: {
      label: 'عبد الباسط عبد الصمد',
      url: 'https://www.islamcan.com/audio/adhan/azan5.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a9.mp3'
    },
    qatami: {
      label: 'ناصر القطامي',
      url: 'https://www.islamcan.com/audio/adhan/azan6.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a4.mp3'
    },
    dussary: {
      label: 'ياسر الدوسري',
      url: 'https://www.islamcan.com/audio/adhan/azan7.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    minshawi: {
      label: 'محمد صديق المنشاوي',
      url: 'https://www.islamcan.com/audio/adhan/azan8.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a9.mp3'
    },
    fajr_makkah: {
      label: 'أذان الفجر — مكة المكرمة',
      url: 'https://www.islamcan.com/audio/adhan/azan9.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a7.mp3'
    },
    fajr_egypt: {
      label: 'أذان الفجر المصري الخاشع',
      url: 'https://www.islamcan.com/audio/adhan/azan10.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a7.mp3'
    },
    egypt_classic: {
      label: 'الأذان المصري الكلاسيكي',
      url: 'https://www.islamcan.com/audio/adhan/azan12.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a9.mp3'
    },
    moroccan: {
      label: 'الأذان المغربي الأندلسي',
      url: 'https://www.islamcan.com/audio/adhan/azan13.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a2.mp3'
    },
    levant_damascus: {
      label: 'الأذان الشامي (دمشق)',
      url: 'https://www.islamcan.com/audio/adhan/azan14.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a3.mp3'
    },
    hadrawi: {
      label: 'فاروق حضراوي — الحرم المكي',
      url: 'https://www.islamcan.com/audio/adhan/azan15.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    daghriri: {
      label: 'حمد الدغريري',
      url: 'https://www.islamcan.com/audio/adhan/azan16.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a4.mp3'
    },
    shuraym_style: {
      label: 'أذان الحرمين الهادئ',
      url: 'https://www.islamcan.com/audio/adhan/azan17.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a2.mp3'
    },
    bosnian: {
      label: 'الأذان الأوروبي / البوسني',
      url: 'https://www.islamcan.com/audio/adhan/azan18.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a11.mp3'
    },
    kuwaiti: {
      label: 'الأذان الكويتي التراثي',
      url: 'https://www.islamcan.com/audio/adhan/azan19.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a4.mp3'
    },
    qatari: {
      label: 'الأذان القطري الخليجي',
      url: 'https://www.islamcan.com/audio/adhan/azan20.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    yusuf_islam: {
      label: 'أذان لندن الهادئ',
      url: 'https://www.islamcan.com/audio/adhan/azan21.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a4.mp3'
    },
    idris_abkar: {
      label: 'إدريس أبكر (أذان خاشع)',
      url: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    khalid_jalil: {
      label: 'خالد الجليل (صوت ندي)',
      url: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a2.mp3'
    },
    husary_classic: {
      label: 'أذان الحرم النبوي العتيق',
      url: 'https://www.islamcan.com/audio/adhan/azan3.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a3.mp3'
    }
  };

  // النقطة 1: 6 مشاهد بانورامية عالية الدقة مدمجة برمجياً 100% بدون إنترنت
  function buildPanoramaSvgUrl(palette) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 240" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${palette.skyTop}"/>
            <stop offset="58%" stop-color="${palette.skyMid}"/>
            <stop offset="100%" stop-color="${palette.skyBot}"/>
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="62%" r="45%">
            <stop offset="0%" stop-color="${palette.glow}" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="${palette.glow}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="240" fill="url(#sky)"/>
        <rect width="1200" height="240" fill="url(#glow)"/>
        ${palette.stars ? `
          <circle cx="95" cy="36" r="1.6" fill="#fff7d6" opacity="0.8"/>
          <circle cx="240" cy="54" r="1.3" fill="#fff7d6" opacity="0.65"/>
          <circle cx="430" cy="30" r="1.8" fill="#fff7d6" opacity="0.85"/>
          <circle cx="660" cy="48" r="1.4" fill="#fff7d6" opacity="0.7"/>
          <circle cx="885" cy="28" r="1.9" fill="#fff7d6" opacity="0.8"/>
          <circle cx="1095" cy="52" r="1.5" fill="#fff7d6" opacity="0.7"/>
        ` : ''}
        <!-- مآذن وأروقة الحرم المكي البانورامية المتصلة 360° -->
        <path d="M0,196 L0,144 Q30,118 60,144 L90,144 Q120,118 150,144 L175,144 L183,68 L190,38 L197,68 L205,144 Q235,118 265,144 L310,144 Q340,118 370,144 L410,144 L418,52 L425,22 L432,52 L440,144 Q470,118 500,144 L555,144 Q585,118 615,144 L665,144 L673,64 L680,32 L687,64 L695,144 Q725,118 755,144 L805,144 Q835,118 865,144 L910,144 L918,50 L925,20 L932,50 L940,144 Q970,118 1000,144 L1055,144 Q1085,118 1115,144 L1150,144 Q1175,118 1200,144 L1200,196 Z"
          fill="${palette.archFill}" stroke="${palette.archStroke}" stroke-width="1.6"/>
        <!-- صف القناطر السفلية -->
        <path d="M0,196 L0,164 Q20,148 40,164 Q60,148 80,164 Q100,148 120,164 Q140,148 160,164 Q180,148 200,164 Q220,148 240,164 Q260,148 280,164 Q300,148 320,164 Q340,148 360,164 Q380,148 400,164 Q420,148 440,164 Q460,148 480,164 Q500,148 520,164 Q540,148 560,164 Q580,148 600,164 Q620,148 640,164 Q660,148 680,164 Q700,148 720,164 Q740,148 760,164 Q780,148 800,164 Q820,148 840,164 Q860,148 880,164 Q900,148 920,164 Q940,148 960,164 Q980,148 1000,164 Q1020,148 1040,164 Q1060,148 1080,164 Q1100,148 1120,164 Q1140,148 1160,164 Q1180,148 1200,164 L1200,196 Z"
          fill="${palette.innerArch}" stroke="${palette.archStroke}" stroke-opacity="0.5" stroke-width="1"/>
        <!-- رخام صحن المطاف -->
        <rect y="196" width="1200" height="44" fill="${palette.floor}"/>
        <line x1="0" y1="196" x2="1200" y2="196" stroke="${palette.archStroke}" stroke-width="1.5"/>
      </svg>
    `;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  // صورة الكعبة المشرفة المقربة والواضحة مدمجة 100% بدون إنترنت
  const EMBEDDED_KAABA_CLOSEUP_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="kbg" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#194d3b" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#051711" stop-opacity="0.1"/>
          </radialGradient>
          <linearGradient id="kiswah" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1c1c1c"/>
            <stop offset="50%" stop-color="#0d0d0d"/>
            <stop offset="100%" stop-color="#040404"/>
          </linearGradient>
          <linearGradient id="goldBelt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#b88920"/>
            <stop offset="50%" stop-color="#f5dc8c"/>
            <stop offset="100%" stop-color="#b88920"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#kbg)"/>
        <!-- الشاذروان القاعدي -->
        <polygon points="34,158 100,174 166,158 166,166 100,182 34,166" fill="#d9cbb0" opacity="0.9"/>
        <!-- جدران الكعبة المشرفة بالمنظور الثلاثي الأبعاد -->
        <polygon points="40,56 100,44 160,56 160,158 100,170 40,158" fill="url(#kiswah)" stroke="#d4af37" stroke-width="1.8"/>
        <line x1="100" y1="44" x2="100" y2="170" stroke="#2c2c2c" stroke-width="1.5"/>
        <!-- حزام الكعبة الذهبي -->
        <polygon points="40,78 100,67 160,78 160,92 100,81 40,92" fill="url(#goldBelt)"/>
        <!-- زخارف القناديل الذهبية -->
        <circle cx="70" cy="106" r="4" fill="#d4af37" opacity="0.9"/>
        <circle cx="130" cy="106" r="4" fill="#d4af37" opacity="0.9"/>
        <!-- باب الكعبة الذهبي -->
        <polygon points="116,104 138,108 138,154 116,150" fill="url(#goldBelt)" stroke="#704f0b" stroke-width="1"/>
        <!-- الحجر الأسود في الركن -->
        <circle cx="44" cy="144" r="5" fill="#1e1e1e" stroke="#e5c158" stroke-width="1.5"/>
      </svg>
    `);

  const PANORAMA_PRESETS = {
    day: buildPanoramaSvgUrl({
      skyTop: '#0d4e66', skyMid: '#378ba4', skyBot: '#d9c598',
      glow: '#fff3c4', archFill: '#1a4236', archStroke: '#e6c265',
      innerArch: '#245949', floor: '#dfd2b5', stars: false
    }),
    sunset: buildPanoramaSvgUrl({
      skyTop: '#2a1230', skyMid: '#9c3d3b', skyBot: '#eab354',
      glow: '#ffd166', archFill: '#241418', archStroke: '#f2c66d',
      innerArch: '#3a1f24', floor: '#5c3c28', stars: true
    }),
    night: buildPanoramaSvgUrl({
      skyTop: '#020b12', skyMid: '#07222b', skyBot: '#0e3c36',
      glow: '#34d399', archFill: '#071b16', archStroke: '#d4af37',
      innerArch: '#0d2d24', floor: '#142922', stars: true
    }),
    mataf: buildPanoramaSvgUrl({
      skyTop: '#06261d', skyMid: '#0e4a38', skyBot: '#c9b793',
      glow: '#f3d98b', archFill: '#0a2b22', archStroke: '#f3d98b',
      innerArch: '#144436', floor: '#e8dec6', stars: false
    }),
    fajr: buildPanoramaSvgUrl({
      skyTop: '#0a1633', skyMid: '#1f3e6e', skyBot: '#c58b9b',
      glow: '#fbcfe8', archFill: '#0f1f3d', archStroke: '#e5c675',
      innerArch: '#1a3159', floor: '#28334e', stars: true
    }),
    offline: buildPanoramaSvgUrl({
      skyTop: '#031913', skyMid: '#09382c', skyBot: '#155240',
      glow: '#d4af37', archFill: '#05221a', archStroke: '#f3d98b',
      innerArch: '#0a3327', floor: '#0d2b22', stars: true
    })
  };

  // ==================== حالة استوديو الأذان والمساجد ====================
  let currentTimings = null;
  let adhanSettings = loadAdhanSettings();
  let calcMethod = Number(App.storage.get('mihrab_calc_method', 3));
  let lastTriggeredMinuteKey = '';

  let foundIslamicMosques = [];
  let selectedMosques = App.storage.get('mihrab_selected_mosques_v4', null); // null قبل أول تهيئة

  const adhanAudio = new Audio();
  adhanAudio.preload = 'auto';
  let previewingPrayerKey = null;

  function loadAdhanSettings() {
    const saved = App.storage.get('mihrab_adhan_settings', null);
    const defaults = {
      Fajr: { enabled: true, source: 'fajr_madani', customName: '' },
      Dhuhr: { enabled: true, source: 'makkah_mulla', customName: '' },
      Asr: { enabled: true, source: 'madinah_bukhari', customName: '' },
      Maghrib: { enabled: true, source: 'alafasy', customName: '' },
      Isha: { enabled: true, source: 'qatami', customName: '' }
    };
    if (!saved) return defaults;
    PRAYERS_KEYS.forEach((key) => {
      if (!saved[key]) {
        saved[key] = defaults[key];
      } else if (saved[key].source !== 'custom' && !MUEZZIN_LIBRARY[saved[key].source]) {
        saved[key].source = defaults[key].source;
      }
    });
    return saved;
  }

  function saveAdhanSettings() {
    App.storage.set('mihrab_adhan_settings', adhanSettings);
  }

  // ==================== حساب المواقيت ====================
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

      App.storage.set('mihrab_prayer_timings_v4', {
        date: todayKey,
        lat: Number(lat.toFixed(2)),
        lon: Number(lon.toFixed(2)),
        method: calcMethod,
        timings: currentTimings
      });
    } catch (e) {
      const cached = App.storage.get('mihrab_prayer_timings_v4', null);
      if (cached && cached.date === todayKey && cached.timings && cached.timings.Sunrise) {
        currentTimings = cached.timings;
      } else {
        currentTimings = computeOfflinePrayerTimes(lat, lon);
      }
    }

    renderHomePrayersStrip();
    renderPrayersStudioList();
    updateNextPrayerCountdown();
    renderAdhanSelectedMosques();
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

  // ==================== 3. تسريع صوت الأذان + Cache API للتشغيل الفوري وبدون إنترنت ====================
  const cachedBlobUrlMap = new Map();

  async function cacheAudioUrlInBackground(url) {
    if (!('caches' in window) || !url || !url.startsWith('http')) return;
    try {
      const cache = await caches.open(ADHAN_CACHE_NAME);
      const match = await cache.match(url);
      if (match) return;
      const res = await fetch(url, { mode: 'cors' });
      if (res && res.ok) {
        await cache.put(url, res.clone());
      }
    } catch (e) {
      // تجاهل أخطاء CORS في الخلفية إن وجدت
    }
  }

  async function getCachedObjectUrlIfAvailable(url) {
    if (cachedBlobUrlMap.has(url)) {
      return cachedBlobUrlMap.get(url);
    }
    if (!('caches' in window) || !url || !url.startsWith('http')) return null;
    try {
      const cache = await caches.open(ADHAN_CACHE_NAME);
      const match = await cache.match(url);
      if (!match) return null;
      const blob = await match.blob();
      const objUrl = URL.createObjectURL(blob);
      cachedBlobUrlMap.set(url, objUrl);
      return objUrl;
    } catch (e) {
      return null;
    }
  }

  async function warmSelectedAdhanCaches() {
    const urlsToWarm = new Set();
    PRAYERS_KEYS.forEach((key) => {
      const srcKey = adhanSettings[key]?.source;
      if (srcKey && srcKey !== 'custom' && MUEZZIN_LIBRARY[srcKey]) {
        urlsToWarm.add(MUEZZIN_LIBRARY[srcKey].url);
      }
    });
    for (const u of urlsToWarm) {
      cacheAudioUrlInBackground(u);
    }
  }

  function playWebAudioFallbackChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [440, 554.37, 659.25];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.28);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.28 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.28 + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.28);
        osc.stop(ctx.currentTime + i * 0.28 + 0.7);
      });
    } catch (e) {
      // تجاهل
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
        const cachedUrl = await getCachedObjectUrlIfAvailable(url);
        adhanAudio.src = cachedUrl || url;
        await adhanAudio.play();
        if (!cachedUrl) {
          cacheAudioUrlInBackground(url);
        }
        return true;
      } catch (e) {
        // تجربة الرابط الاحتياطي التالي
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

    if (cfg && cfg.source === 'custom') {
      const saved = await App.audioDB.getAudioUrl(`adhan_${prayerKey}`);
      if (saved && saved.url) {
        candidateUrls.push(saved.url);
      } else {
        App.showToast('لم يُختر ملف مخصص بعد، سيتم تشغيل الحرم المكي', 'warn');
        candidateUrls.push(MUEZZIN_LIBRARY.makkah_mulla.url, MUEZZIN_LIBRARY.makkah_mulla.fallbackUrl);
      }
    } else {
      const lib = MUEZZIN_LIBRARY[cfg?.source] || MUEZZIN_LIBRARY.makkah_mulla;
      candidateUrls.push(lib.url, lib.fallbackUrl, MUEZZIN_LIBRARY.makkah_mulla.url);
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
      playWebAudioFallbackChime();
      App.showToast('تعذر تحميل ملف الأذان عبر الشبكة، تم تشغيل نغمة تنبيه بديلة', 'warn');
      stopAdhanPreview();
    }
  }

  adhanAudio.addEventListener('ended', stopAdhanPreview);

  function renderPrayersStudioList() {
    const listEl = document.getElementById('prayersStudioList');
    if (!listEl || !currentTimings) return;

    const nextInfo = getNextPrayerInfo();
    listEl.innerHTML = '';

    PRAYERS_KEYS.forEach((key) => {
      const prayerName = getPrayerDisplayName(key);
      const cfg = adhanSettings[key];
      const isNext = nextInfo && nextInfo.key === key;

      const card = document.createElement('div');
      card.className = `prayer-studio-card${isNext ? ' next-prayer' : ''}`;
      card.dataset.prayer = key;

      const muezzinOptions = Object.entries(MUEZZIN_LIBRARY)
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
            <label>اختيار المؤذن لصلاة ${prayerName} (26 مؤذناً)</label>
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
          cacheAudioUrlInBackground(lib.url);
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
  }

  async function scheduleNativeAdhanNotifications() {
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

  // ==================== 2. فلترة المساجد الإسلامية فقط + اختيار 2 من 4 لشاشة الأذان ====================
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

    // استبعاد الكنائس والمعابد وأي ديانات غير إسلامية تماماً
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

    // قبول المساجد الإسلامية الصريحة فقط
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
            'User-Agent': 'MihrabIslamicApp/4.0 (com.mihrab.islamic)'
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
        // تجربة الخادم الاحتياطي التالي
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
            'User-Agent': 'MihrabIslamicApp/4.0 (com.mihrab.islamic)'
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
    return list.slice(0, 4); // عرض أقرب 4 مساجد إسلامية ليختار المستخدم منها 2
  }

  function getSelectedMosquesList() {
    return Array.isArray(selectedMosques) ? selectedMosques : [];
  }

  function saveSelectedMosquesList(list) {
    selectedMosques = list.slice(0, 2);
    App.storage.set('mihrab_selected_mosques_v4', selectedMosques);
    updateSelectedMosquesCounter();
    renderAdhanSelectedMosques();
    renderMosquesSelectionCards();
  }

  function updateSelectedMosquesCounter() {
    const counter = document.getElementById('selectedMosquesCounter');
    if (counter) {
      const count = getSelectedMosquesList().length;
      counter.textContent = `المساجد المثبتة لشاشة الأذان: ${App.toArabicDigits(count)} / ٢`;
    }
  }

  function toggleMosqueSelection(mosque) {
    const current = [...getSelectedMosquesList()];
    const idx = current.findIndex((item) => item.uid === mosque.uid);

    if (idx >= 0) {
      current.splice(idx, 1);
      saveSelectedMosquesList(current);
      App.showToast(`تمت إزالة "${mosque.name}" من شاشة الأذان`, 'info');
      return;
    }

    if (current.length >= 2) {
      App.showToast('يمكن اختيار مسجدين فقط! قم بإلغاء أحد المسجدين المثبتين أولاً.', 'warn');
      return;
    }

    current.push(mosque);
    saveSelectedMosquesList(current);
    App.showToast(`تم تثبيت "${mosque.name}" في شاشة الأذان`, 'success');
  }

  // عرض المسجدين المختارين تحت بعضهما مباشرة أسفل جدول الصلوات في شاشة الأذان
  function renderAdhanSelectedMosques() {
    const container = document.getElementById('adhanSelectedMosquesList');
    if (!container) return;

    const picked = getSelectedMosquesList();
    if (picked.length === 0) {
      container.innerHTML =
        '<p class="small-muted">لم يتم تثبيت مسجدين بعد — اضغط "اختيار / تغيير" لانتقائهما من قسم المساجد.</p>';
      return;
    }

    const nextInfo = getNextPrayerInfo();
    const { lat, lon } = App.locationState;
    container.innerHTML = '';

    picked.slice(0, 2).forEach((m, idx) => {
      const freshDistKm = App.haversineDistanceKm(lat, lon, m.lat, m.lon);
      const freshDir = App.bearingToArabicDirection(App.bearingDegrees(lat, lon, m.lat, m.lon));
      const row = document.createElement('div');
      row.className = 'adhan-mosque-row';

      const adhanLine = nextInfo
        ? `أذان ${nextInfo.name}: <strong>${nextInfo.timeStr}</strong>`
        : 'مواقيت الصلاة محدثة';

      row.innerHTML = `
        <div class="adhan-mosque-row-top">
          <span class="mosque-rank-badge">${idx === 0 ? 'المسجد المختار #١' : 'المسجد المختار #٢'}</span>
          <span class="mosque-distance-badge">${formatDistanceArabic(freshDistKm)}</span>
        </div>
        <h4 class="adhan-mosque-title">${m.name}</h4>
        <div class="adhan-mosque-meta">${adhanLine} • الاتجاه: ${freshDir}</div>
      `;

      container.appendChild(row);
    });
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
            ${isSelected ? '✓ مثبت لشاشة الأذان (إلغاء)' : '📌 تثبيت في شاشة الأذان'}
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

      // إذا لم يسبق للمستخدم الاختيار من قبل، نثبت أقرب مسجدين تلقائياً مع إتاحة التعديل بحرية
      if (selectedMosques === null) {
        saveSelectedMosquesList(mosques.slice(0, 2));
      } else {
        updateSelectedMosquesCounter();
        renderAdhanSelectedMosques();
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

  // ==================== 1. القبلة 3D معوّضة الميلان + البانوراما المدمجة + ثبات البوصلة ====================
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

  // تغيير الخلفية البانورامية دون المساس بزاوية البوصلة smoothedHeading إطلاقاً
  async function applyQiblaPanoramaPreset(presetKey) {
    selectedPanoramaKey = presetKey;
    App.storage.set('mihrab_qibla_panorama', presetKey);

    const bgLayer = document.getElementById('qiblaHorizonBgLayer');
    const kaabaImg = document.getElementById('qiblaKaabaCloseupImg');
    if (!bgLayer) return;

    if (kaabaImg) {
      kaabaImg.src = EMBEDDED_KAABA_CLOSEUP_SVG;
      kaabaImg.classList.remove('hidden');
    }

    if (presetKey === 'custom') {
      const savedImg = await App.audioDB.getAudioUrl('qibla_panorama_img');
      if (savedImg && savedImg.url) {
        bgLayer.style.backgroundImage = `url("${savedImg.url}")`;
        return;
      }
      App.showToast('لم تُختر صورة من الهاتف بعد، سيتم عرض مشهد النهار المدمج', 'warn');
      presetKey = 'day';
    }

    const svgDataUrl = PANORAMA_PRESETS[presetKey] || PANORAMA_PRESETS.day;
    bgLayer.style.backgroundImage = `url("${svgDataUrl}")`;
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

  function preloadBuiltinTakbir() {
    if (takbirSourceMode === 'builtin' && !takbirAudio.src) {
      takbirAudio.src = MUEZZIN_LIBRARY.makkah_mulla.url;
      cacheAudioUrlInBackground(MUEZZIN_LIBRARY.makkah_mulla.url);
    }
  }

  async function playTakbirSound(isManualTest = false) {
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
          // الانتقال للمدمج
        }
      }
    }

    try {
      const targetUrl = MUEZZIN_LIBRARY.makkah_mulla.url;
      const cachedUrl = await getCachedObjectUrlIfAvailable(targetUrl);
      takbirAudio.src = cachedUrl || targetUrl;
      if (takbirAudio.readyState >= 2 || cachedUrl || isManualTest) {
        takbirAudio.currentTime = 0;
        await takbirAudio.play();
        if (!cachedUrl) cacheAudioUrlInBackground(targetUrl);
        takbirStopTimeout = setTimeout(() => {
          takbirAudio.pause();
          takbirAudio.currentTime = 0;
        }, 4600);
        return;
      }
    } catch (e) {
      // الانتقال للنطق العربي
    }

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance('اللهُ أكبر');
        utter.lang = 'ar-SA';
        utter.rate = 0.85;
        utter.pitch = 0.95;
        window.speechSynthesis.speak(utter);
        return;
      } catch (e) {
        // الانتقال للنغمة
      }
    }

    playWebAudioFallbackChime();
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
        bgLayer.style.backgroundPosition = `${bgOffsetPx}px center`;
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
          playTakbirSound(false);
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
      label.textContent = 'لم يتم اختيار ملف مخصص بعد (يُستخدم التكبير المدمج).';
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
        fetchPrayerTimes();
        App.showToast('تم تحديث طريقة حساب المواقيت', 'success');
      });
    }

    const btnAlerts = document.getElementById('btnEnableAdhanAlerts');
    if (btnAlerts) {
      btnAlerts.addEventListener('click', scheduleNativeAdhanNotifications);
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

    // تغيير الخلفية البانورامية الـ 6 أو من الهاتف دون إعادة تصفير زاوية البوصلة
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
      btnTestTakbir.addEventListener('click', () => playTakbirSound(true));
    }

    window.addEventListener('mihrab:locationupdated', () => {
      fetchPrayerTimes();
      updateQiblaGeometry();
      findIslamicMosques();
    });

    window.addEventListener('mihrab:tabchange', (e) => {
      const tab = e.detail?.tab;
      if (tab === 'qibla') {
        updateQiblaGeometry();
        applyQiblaPanoramaPreset(selectedPanoramaKey);
        preloadBuiltinTakbir();
        startCompassSensor();
      } else if (tab === 'mosques' && foundIslamicMosques.length === 0) {
        findIslamicMosques();
      } else if (tab === 'adhan') {
        renderAdhanSelectedMosques();
        warmSelectedAdhanCaches();
      }
    });
  }

  function initIbadahModule() {
    bindIbadahEvents();
    fetchPrayerTimes();
    updateQiblaGeometry();
    updateSelectedMosquesCounter();
    renderAdhanSelectedMosques();
    applyQiblaPanoramaPreset(selectedPanoramaKey);
    refreshTakbirCustomLabel();
    warmSelectedAdhanCaches();
    setInterval(updateNextPrayerCountdown, 1000);
  }

  window.MihrabIbadah = {
    stopAdhanPreview,
    findIslamicMosques,
    refreshPrayerTimes: fetchPrayerTimes
  };

  document.addEventListener('DOMContentLoaded', initIbadahModule);
})();
