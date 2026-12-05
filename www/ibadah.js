/* =========================================================
   مِحْرَاب V3.0 — المساجد (3 خوادم)، الأذان الحقيقي، والقبلة 360° 3D
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;

  const KAABA_LAT = 21.422487;
  const KAABA_LON = 39.826206;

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

  // النقطة 5: روابط MP3 مباشرة وموثوقة + روابط احتياطية لكل مؤذن بالاسم
  const MUEZZIN_LIBRARY = {
    alafasy: {
      label: 'مشاري راشد العفاسي',
      url: 'https://cdn.aladhan.com/audio/adhans/a4.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan4.mp3'
    },
    makkah: {
      label: 'الحرم المكي — الشيخ علي أحمد ملا',
      url: 'https://cdn.aladhan.com/audio/adhans/a1.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan1.mp3'
    },
    madinah: {
      label: 'الحرم النبوي — الشيخ عصام بخاري',
      url: 'https://cdn.aladhan.com/audio/adhans/a2.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan2.mp3'
    },
    alaqsa: {
      label: 'المسجد الأقصى المبارك',
      url: 'https://cdn.aladhan.com/audio/adhans/a3.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan3.mp3'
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
    fajr: {
      label: 'أذان الفجر الخاشع',
      url: 'https://cdn.aladhan.com/audio/adhans/a7.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan9.mp3'
    },
    turkish: {
      label: 'الأذان التركي (إسطنبول)',
      url: 'https://cdn.aladhan.com/audio/adhans/a11.mp3',
      fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan11.mp3'
    },
    classic_zahrani: {
      label: 'منصور الزهراني (أذان مكي)',
      url: 'https://cdn.aladhan.com/audio/adhans/a9.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    egyptian: {
      label: 'الأذان المصري الكلاسيكي',
      url: 'https://www.islamcan.com/audio/adhan/azan12.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a9.mp3'
    },
    moroccan: {
      label: 'الأذان المغربي الأندلسي',
      url: 'https://www.islamcan.com/audio/adhan/azan13.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a2.mp3'
    },
    levant: {
      label: 'الأذان الشامي (دمشق)',
      url: 'https://www.islamcan.com/audio/adhan/azan14.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a3.mp3'
    },
    hadrawi: {
      label: 'فاروق حضراوي (الحرم المكي)',
      url: 'https://www.islamcan.com/audio/adhan/azan15.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    daghriri: {
      label: 'حمد الدغريري',
      url: 'https://www.islamcan.com/audio/adhan/azan16.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a4.mp3'
    }
  };

  // النقطة 3: 6 مشاهد بانورامية عالية الدقة + بانوراما SVG للعمل بدون إنترنت
  const OFFLINE_HARAM_PANORAMA_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 220" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#031b14"/>
            <stop offset="65%" stop-color="#0a3b2e"/>
            <stop offset="100%" stop-color="#04150f"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="220" fill="url(#sky)"/>
        <circle cx="150" cy="40" r="1.5" fill="#f3d98b" opacity="0.7"/>
        <circle cx="380" cy="28" r="1.8" fill="#f3d98b" opacity="0.6"/>
        <circle cx="710" cy="44" r="1.5" fill="#f3d98b" opacity="0.7"/>
        <circle cx="980" cy="30" r="2" fill="#f3d98b" opacity="0.65"/>
        <path d="M0,185 L0,135 Q40,105 80,135 L120,135 Q160,105 200,135 L240,135 L252,55 L260,35 L268,55 L280,135 Q320,105 360,135 L420,135 Q460,105 500,135 L580,135 L592,48 L600,26 L608,48 L620,135 Q660,105 700,135 L780,135 Q820,105 860,135 L920,135 L932,55 L940,35 L948,55 L960,135 Q1000,105 1040,135 L1120,135 Q1160,105 1200,135 L1200,185 Z" fill="#0d4a3a" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1.5"/>
        <rect y="185" width="1200" height="35" fill="#06281f"/>
      </svg>
    `);

  const PANORAMA_PRESETS = {
    day: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Masjid_al-Haram_panorama.JPG/1280px-Masjid_al-Haram_panorama.JPG',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Kaaba_mirror_edit_jj.jpg/480px-Kaaba_mirror_edit_jj.jpg'
    },
    sunset: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Masjid_Al-Haram_Sunset.jpg/1280px-Masjid_Al-Haram_Sunset.jpg',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Kaaba_mirror_edit_jj.jpg/480px-Kaaba_mirror_edit_jj.jpg'
    },
    night: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Al-Masjid_al-Haram_at_night.jpg/1280px-Al-Masjid_al-Haram_at_night.jpg',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Kaaba_Masjid_Haraam_Makkah.jpg/480px-Kaaba_Masjid_Haraam_Makkah.jpg'
    },
    mataf: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Masjid_al-Haram_Makkah.jpg/1280px-Masjid_al-Haram_Makkah.jpg',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Kaaba_Masjid_Haraam_Makkah.jpg/480px-Kaaba_Masjid_Haraam_Makkah.jpg'
    },
    fajr: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Masjid_al-Haram_dawn.jpg/1280px-Masjid_al-Haram_dawn.jpg',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Kaaba_mirror_edit_jj.jpg/480px-Kaaba_mirror_edit_jj.jpg'
    },
    offline: {
      bgUrl: OFFLINE_HARAM_PANORAMA_SVG,
      kaabaUrl: ''
    }
  };

  // ==================== حالة استوديو الأذان ====================
  let currentTimings = null; // { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha }
  let adhanSettings = loadAdhanSettings();
  let calcMethod = Number(App.storage.get('mihrab_calc_method', 3));
  let lastTriggeredMinuteKey = '';
  let lastKnownTwoMosques = [];

  const adhanAudio = new Audio();
  adhanAudio.preload = 'none';
  let previewingPrayerKey = null;

  function loadAdhanSettings() {
    const saved = App.storage.get('mihrab_adhan_settings', null);
    const defaults = {
      Fajr: { enabled: true, source: 'fajr', customName: '' },
      Dhuhr: { enabled: true, source: 'makkah', customName: '' },
      Asr: { enabled: true, source: 'madinah', customName: '' },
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

  // ==================== حساب فلكي بديل مع وقت الشروق ====================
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

      App.storage.set('mihrab_prayer_timings_v3', {
        date: todayKey,
        lat: Number(lat.toFixed(2)),
        lon: Number(lon.toFixed(2)),
        method: calcMethod,
        timings: currentTimings
      });
    } catch (e) {
      const cached = App.storage.get('mihrab_prayer_timings_v3', null);
      if (cached && cached.date === todayKey && cached.timings && cached.timings.Sunrise) {
        currentTimings = cached.timings;
      } else {
        currentTimings = computeOfflinePrayerTimes(lat, lon);
      }
    }

    renderHomePrayersStrip();
    renderPrayersStudioList();
    updateNextPrayerCountdown();

    if (lastKnownTwoMosques.length > 0) {
      renderAdhanNearestMosques(lastKnownTwoMosques);
    }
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

  // النقطة 10 و 11: شريط الشروق والصلوات الخمس + تمييز القادمة بالذهبي + الجمعة يوم الجمعة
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

  // ==================== تشغيل أصوات المؤذنين الحقيقية ====================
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

  async function tryPlayUrlList(audioEl, urls) {
    for (const url of urls) {
      if (!url) continue;
      try {
        audioEl.src = url;
        audioEl.load();
        await audioEl.play();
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
        App.showToast('لم يُختر ملف مخصص لهذه الصلاة بعد، سيتم تشغيل أذان الحرم المكي', 'warn');
        candidateUrls.push(MUEZZIN_LIBRARY.makkah.url, MUEZZIN_LIBRARY.makkah.fallbackUrl);
      }
    } else {
      const lib = MUEZZIN_LIBRARY[cfg?.source] || MUEZZIN_LIBRARY.makkah;
      candidateUrls.push(lib.url, lib.fallbackUrl, MUEZZIN_LIBRARY.makkah.url);
    }

    previewingPrayerKey = prayerKey;
    const stopBtn = document.getElementById('btnStopAdhanPreview');
    if (stopBtn) stopBtn.classList.remove('hidden');

    const activeBtn = document.querySelector(`.prayer-preview-btn[data-prayer="${prayerKey}"]`);
    if (activeBtn) {
      activeBtn.classList.add('playing');
      activeBtn.textContent = '⏹ إيقاف';
    }

    const ok = await tryPlayUrlList(adhanAudio, candidateUrls);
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
            <label>اختيار المؤذن لصلاة ${prayerName}</label>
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
        const label = MUEZZIN_LIBRARY[sel.value]?.label || 'ملف مخصص';
        App.showToast(`تم اختيار المؤذن: ${label}`, 'success');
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

  // ==================== 1. مكتشف أقرب مسجدين (3 خوادم Overpass + Nominatim) ====================
  const OVERPASS_SERVERS = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.private.coffee/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter'
  ];

  async function queryOverpassWithServers(lat, lon, radiusMeters) {
    const ql = `
      [out:json][timeout:18];
      (
        node["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${lat},${lon});
        way["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${lat},${lon});
        relation["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusMeters},${lat},${lon});
        node["amenity"="mosque"](around:${radiusMeters},${lat},${lon});
        way["amenity"="mosque"](around:${radiusMeters},${lat},${lon});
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
            'User-Agent': 'MihrabIslamicApp/3.0 (com.mihrab.islamic)'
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
        // الانتقال للخادم الاحتياطي التالي
      }
    }

    // خادم Nominatim الاحتياطي في حال انشغال خوادم Overpass الثلاثة
    return queryNominatimMosquesFallback(lat, lon);
  }

  async function queryNominatimMosquesFallback(lat, lon) {
    const dLat = 0.27; // قرابة 30 كم
    const dLon = 0.4;
    const viewbox = `${lon - dLon},${lat + dLat},${lon + dLon},${lat - dLat}`;
    const queries = ['mosque', 'Moschee', 'مسجد'];
    const collected = [];

    for (const q of queries) {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&viewbox=${encodeURIComponent(viewbox)}&bounded=1&limit=20&accept-language=ar`;
        const res = await fetch(url, {
          headers: {
            Accept: 'application/json',
            'User-Agent': 'MihrabIslamicApp/3.0 (com.mihrab.islamic)'
          }
        });
        if (!res.ok) continue;
        const arr = await res.json();
        if (Array.isArray(arr)) {
          arr.forEach((item) => {
            collected.push({
              type: item.osm_type || 'node',
              id: item.osm_id || Math.random(),
              lat: Number(item.lat),
              lon: Number(item.lon),
              tags: {
                name: item.name || (item.display_name ? item.display_name.split(',')[0] : 'مسجد قريب'),
                'addr:city': item.display_name || ''
              }
            });
          });
        }
        if (collected.length >= 4) break;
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

  function parseNearestTwoMosques(elements, userLat, userLon) {
    const seenIds = new Set();
    const list = [];

    elements.forEach((el) => {
      const uid = `${el.type}_${el.id}`;
      if (seenIds.has(uid)) return;
      seenIds.add(uid);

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
        'مسجد / مصلى قريب (OpenStreetMap)';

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
        name,
        street,
        lat: mLat,
        lon: mLon,
        distKm,
        direction: App.bearingToArabicDirection(bearing)
      });
    });

    list.sort((a, b) => a.distKm - b.distKm);
    return list.slice(0, 2); // أقرب مسجدين فقط
  }

  // عرض الجامع الأول والجامع الثاني تحت بعضهما مباشرة أسفل جدول أوقات الصلاة في شاشة الأذان
  function renderAdhanNearestMosques(mosques) {
    const container = document.getElementById('adhanNearestMosquesList');
    if (!container) return;

    if (!mosques || mosques.length === 0) {
      container.innerHTML = '<p class="small-muted">لم يُعثر على مساجد مسجلة ضمن 30 كم حالياً.</p>';
      return;
    }

    const nextInfo = getNextPrayerInfo();
    container.innerHTML = '';

    mosques.slice(0, 2).forEach((m, idx) => {
      const row = document.createElement('div');
      row.className = 'adhan-mosque-row';

      const adhanLine = nextInfo
        ? `أذان ${nextInfo.name}: <strong>${nextInfo.timeStr}</strong>`
        : 'مواقيت الصلاة محدثة';

      row.innerHTML = `
        <div class="adhan-mosque-row-top">
          <span class="mosque-rank-badge">${idx === 0 ? 'الجامع الأقرب #١' : 'الجامع الثاني #٢'}</span>
          <span class="mosque-distance-badge">${formatDistanceArabic(m.distKm)}</span>
        </div>
        <h4 class="adhan-mosque-title">${m.name}</h4>
        <div class="adhan-mosque-meta">${adhanLine} • الاتجاه: ${m.direction}</div>
      `;

      container.appendChild(row);
    });
  }

  async function findNearestTwoMosques() {
    const statusEl = document.getElementById('mosquesStatus');
    const resultEl = document.getElementById('mosquesResultList');
    const coordsBadge = document.getElementById('mosquesCoordsBadge');
    const adhanMosquesBox = document.getElementById('adhanNearestMosquesList');

    const { lat, lon, city } = App.locationState;
    if (coordsBadge) {
      coordsBadge.textContent = `نطاق البحث: ${city} (${lat.toFixed(4)}, ${lon.toFixed(4)}) • حتى 30 كم`;
    }

    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.textContent = 'جاري البحث عبر خوادم OpenStreetMap عن أقرب مسجدين...';
    }
    if (adhanMosquesBox && lastKnownTwoMosques.length === 0) {
      adhanMosquesBox.innerHTML = '<p class="small-muted">جاري البحث عن أقرب جامعين لموقعك...</p>';
    }
    if (resultEl) resultEl.innerHTML = '';

    try {
      let elements = await queryOverpassWithServers(lat, lon, 8000);
      let mosques = parseNearestTwoMosques(elements, lat, lon);

      if (mosques.length < 2) {
        if (statusEl) {
          statusEl.textContent = 'توسيع نطاق البحث إلى 30 كيلومتراً للعثور على أقرب مسجدين...';
        }
        elements = await queryOverpassWithServers(lat, lon, 30000);
        mosques = parseNearestTwoMosques(elements, lat, lon);
      }

      lastKnownTwoMosques = mosques;
      renderAdhanNearestMosques(mosques);

      if (mosques.length === 0) {
        if (statusEl) {
          statusEl.textContent = 'لم يتم العثور على مساجد مسجلة ضمن 30 كيلومتراً.';
        }
        return;
      }

      if (statusEl) statusEl.classList.add('hidden');

      const timings = currentTimings || computeOfflinePrayerTimes(lat, lon);
      const nextInfo = getNextPrayerInfo();

      mosques.forEach((m, idx) => {
        const card = document.createElement('article');
        card.className = 'mosque-card';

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
            <span class="mosque-rank-badge">${idx === 0 ? 'المسجد الأقرب #١' : 'المسجد الثاني #٢'}</span>
            <span class="mosque-distance-badge">يبعد ${formatDistanceArabic(m.distKm)} • ${m.direction}</span>
          </div>

          <div>
            <h3 class="mosque-name">${m.name}</h3>
            <p class="mosque-address">${m.street || `الإحداثيات: ${m.lat.toFixed(5)}, ${m.lon.toFixed(5)}`}</p>
          </div>

          <div class="small-muted">
            توقيت الصلوات في المسجد ${nextInfo ? `(القادمة: ${nextInfo.name} الساعة ${nextInfo.timeStr})` : ''}:
          </div>
          <div class="mosque-timings-strip">${timingsStrip}</div>

          <div class="mosque-actions-row">
            <span class="small-muted">المصدر: OpenStreetMap</span>
            <a class="btn-royal-gold btn-sm" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
              🗺️ فتح الاتجاهات
            </a>
          </div>
        `;

        resultEl.appendChild(card);
      });
    } catch (err) {
      if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.textContent = 'تعذر الاتصال بخوادم OpenStreetMap حالياً، أعد المحاولة بعد لحظات.';
      }
      if (adhanMosquesBox) {
        adhanMosquesBox.innerHTML = '<p class="small-muted">تعذر جلب المساجد الآن، اضغط "تحديث" لإعادة المحاولة.</p>';
      }
      App.showToast('تعذر الاتصال بخدمة OpenStreetMap', 'warn');
    }
  }

  // ==================== 2 و 3 و 4. القبلة 3D معوّضة الميلان + البانوراما 360° + Hysteresis 25° ====================
  let qiblaAngle = 135;
  let targetHeading = 0;
  let smoothedHeading = 0;
  let hasSensorReading = false;
  let hasAbsoluteSensor = false;
  let sensorStartedAt = 0;
  let compassListening = false;
  let animationFrameId = null;

  // قفل Hysteresis لمنع تكرار التكبير إلا بعد الابتعاد > 25°
  let takbirHysteresisLocked = false;

  const LOW_PASS_ALPHA = 0.11;
  const takbirAudio = new Audio();
  takbirAudio.preload = 'auto';
  let takbirSourceMode = App.storage.get('mihrab_takbir_source', 'builtin');
  let selectedPanoramaKey = App.storage.get('mihrab_qibla_panorama', 'day');
  let takbirStopTimeout = null;

  // معادلة تعويض ميلان الهاتف ثلاثية الأبعاد (Tilt-Compensated Compass)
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

    // إذا كان الهاتف مرفوعاً عمودياً/مائلاً (> 45°) نستخدم متجه ظهر الهاتف (-Z)، وإلا متجه أعلى الهاتف (+Y)
    if (Math.abs(betaDeg || 0) > 45 || Math.abs(gammaDeg || 0) > 45) {
      Vx = -cA * sG - sA * sB * cG;
      Vy = -sA * sG + cA * sB * cG;
    } else {
      Vx = -sA * cB;
      Vy = cA * cB;
    }

    let heading = (Math.atan2(Vx, Vy) * 180) / Math.PI;
    return (heading + 360) % 360;
  }

  async function applyQiblaPanoramaPreset(presetKey) {
    selectedPanoramaKey = presetKey;
    App.storage.set('mihrab_qibla_panorama', presetKey);

    const bgLayer = document.getElementById('qiblaHorizonBgLayer');
    const kaabaImg = document.getElementById('qiblaKaabaCloseupImg');
    if (!bgLayer) return;

    if (presetKey === 'custom') {
      const savedImg = await App.audioDB.getAudioUrl('qibla_panorama_img');
      if (savedImg && savedImg.url) {
        bgLayer.style.backgroundImage = `url("${savedImg.url}")`;
        if (kaabaImg) {
          kaabaImg.src = PANORAMA_PRESETS.day.kaabaUrl;
          kaabaImg.classList.remove('hidden');
        }
        return;
      }
      App.showToast('لم تُختر صورة من الهاتف بعد، سيتم عرض مشهد النهار', 'warn');
      presetKey = 'day';
    }

    const preset = PANORAMA_PRESETS[presetKey] || PANORAMA_PRESETS.day;
    bgLayer.style.backgroundImage = `url("${preset.bgUrl}")`;

    if (kaabaImg) {
      if (preset.kaabaUrl) {
        kaabaImg.src = preset.kaabaUrl;
        kaabaImg.classList.remove('hidden');
      } else {
        kaabaImg.classList.add('hidden');
      }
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

  function preloadBuiltinTakbir() {
    if (takbirSourceMode === 'builtin' && !takbirAudio.src) {
      takbirAudio.src = MUEZZIN_LIBRARY.makkah.url;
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
      if (!takbirAudio.src || !takbirAudio.src.includes('a1.mp3')) {
        takbirAudio.src = MUEZZIN_LIBRARY.makkah.url;
      }
      if (takbirAudio.readyState >= 2 || isManualTest) {
        takbirAudio.currentTime = 0;
        await takbirAudio.play();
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

      // حركة بانورامية متصلة 360° بتناسب طردي 1:1 مع دوران الهاتف
      if (bgLayer) {
        const bgOffsetPx = -smoothedHeading * 3; // 360° = 1080px حركة مستمرة
        bgLayer.style.backgroundPosition = `${bgOffsetPx}px center`;
      }

      // حركة الكعبة المشرفة 1:1 أفقياً بحيث تستقر في المنتصف تماماً عند 0°
      if (kaabaTrack) {
        const viewportW = kaabaTrack.parentElement?.clientWidth || 320;
        const pxPerDegree = viewportW / 95;
        const offsetPx = angleError * pxPerDegree;
        kaabaTrack.style.transform = `translate(calc(-50% + ${offsetPx}px), -50%)`;
        kaabaTrack.style.opacity = absError > 75 ? '0.15' : '1';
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

      // النقطة 4: قفل Hysteresis يمنع تكرار التكبير إلا بعد الابتعاد بأكثر من 25 درجة
      if (isAligned) {
        if (!takbirHysteresisLocked) {
          takbirHysteresisLocked = true;
          if (navigator.vibrate) {
            navigator.vibrate([70, 40, 110]);
          }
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

  // ==================== ربط الأحداث والبدء ====================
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

    const btnFindMosques = document.getElementById('btnFindMosques');
    if (btnFindMosques) {
      btnFindMosques.addEventListener('click', findNearestTwoMosques);
    }

    const btnRefreshAdhanMosques = document.getElementById('btnRefreshAdhanMosques');
    if (btnRefreshAdhanMosques) {
      btnRefreshAdhanMosques.addEventListener('click', findNearestTwoMosques);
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

    // اختيار إحدى الصور البانورامية الـ 6 أو من الهاتف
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
        kaabaCloseup.classList.add('hidden');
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
      findNearestTwoMosques();
    });

    window.addEventListener('mihrab:tabchange', (e) => {
      const tab = e.detail?.tab;
      if (tab === 'qibla') {
        updateQiblaGeometry();
        applyQiblaPanoramaPreset(selectedPanoramaKey);
        preloadBuiltinTakbir();
        startCompassSensor();
      } else if ((tab === 'mosques' || tab === 'adhan') && lastKnownTwoMosques.length === 0) {
        findNearestTwoMosques();
      }
    });
  }

  function initIbadahModule() {
    bindIbadahEvents();
    fetchPrayerTimes();
    updateQiblaGeometry();
    applyQiblaPanoramaPreset(selectedPanoramaKey);
    refreshTakbirCustomLabel();
    setInterval(updateNextPrayerCountdown, 1000);
  }

  window.MihrabIbadah = {
    stopAdhanPreview,
    findNearestTwoMosques,
    refreshPrayerTimes: fetchPrayerTimes
  };

  document.addEventListener('DOMContentLoaded', initIbadahModule);
})();
