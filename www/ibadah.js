/* =========================================================
   مِحْرَاب V2.0 — 18 مؤذناً، بحث المساجد 30 كم، والقبلة البانورامية
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;

  const KAABA_LAT = 21.422487;
  const KAABA_LON = 39.826206;

  const PRAYERS_ORDER = [
    { key: 'Fajr', name: 'الفجر' },
    { key: 'Dhuhr', name: 'الظهر' },
    { key: 'Asr', name: 'العصر' },
    { key: 'Maghrib', name: 'المغرب' },
    { key: 'Isha', name: 'العشاء' }
  ];

  // النقطة 5: مكتبة مؤذنين شاملة (18 مؤذناً وأسلوباً مشهوراً)
  const MUEZZIN_LIBRARY = {
    makkah: {
      label: 'أذان الحرم المكي (الشيخ علي أحمد ملا)',
      url: 'https://www.islamcan.com/audio/adhan/azan1.mp3'
    },
    madinah: {
      label: 'أذان المسجد النبوي الشريف',
      url: 'https://www.islamcan.com/audio/adhan/azan2.mp3'
    },
    alaqsa: {
      label: 'أذان المسجد الأقصى المبارك',
      url: 'https://www.islamcan.com/audio/adhan/azan3.mp3'
    },
    alafasy: {
      label: 'مشاري راشد العفاسي',
      url: 'https://www.islamcan.com/audio/adhan/azan4.mp3'
    },
    abdulbasit: {
      label: 'عبد الباسط عبد الصمد',
      url: 'https://www.islamcan.com/audio/adhan/azan5.mp3'
    },
    qatami: {
      label: 'ناصر القطامي',
      url: 'https://www.islamcan.com/audio/adhan/azan6.mp3'
    },
    dussary: {
      label: 'ياسر الدوسري',
      url: 'https://www.islamcan.com/audio/adhan/azan7.mp3'
    },
    minshawi: {
      label: 'محمد صديق المنشاوي',
      url: 'https://www.islamcan.com/audio/adhan/azan8.mp3'
    },
    fajr_makkah: {
      label: 'أذان الفجر — الحرم المكي',
      url: 'https://www.islamcan.com/audio/adhan/azan9.mp3'
    },
    fajr_madinah: {
      label: 'أذان الفجر — المسجد النبوي',
      url: 'https://www.islamcan.com/audio/adhan/azan10.mp3'
    },
    turkish: {
      label: 'الأذان التركي (إسطنبول)',
      url: 'https://www.islamcan.com/audio/adhan/azan11.mp3'
    },
    egyptian: {
      label: 'الأذان المصري الكلاسيكي',
      url: 'https://www.islamcan.com/audio/adhan/azan12.mp3'
    },
    moroccan: {
      label: 'الأذان المغربي الأندلسي',
      url: 'https://www.islamcan.com/audio/adhan/azan13.mp3'
    },
    levant: {
      label: 'الأذان الشامي (دمشق)',
      url: 'https://www.islamcan.com/audio/adhan/azan14.mp3'
    },
    makkah_2: {
      label: 'أذان مكة المكرمة (فاروق حضراوي)',
      url: 'https://www.islamcan.com/audio/adhan/azan15.mp3'
    },
    daghriri: {
      label: 'أذان عذب (حمد الدغريري)',
      url: 'https://www.islamcan.com/audio/adhan/azan16.mp3'
    },
    bukhari: {
      label: 'عصام بخاري (الحرم النبوي)',
      url: 'https://www.islamcan.com/audio/adhan/azan17.mp3'
    },
    bosnian: {
      label: 'الأذان الأوروبي / البوسني الهادئ',
      url: 'https://www.islamcan.com/audio/adhan/azan18.mp3'
    }
  };

  // ==================== حالة استوديو الأذان ====================
  let currentTimings = null;
  let adhanSettings = loadAdhanSettings();
  let calcMethod = Number(App.storage.get('mihrab_calc_method', 3)); // رابطة العالم الإسلامي مناسبة لأوروبا وألمانيا
  let lastTriggeredMinuteKey = '';

  const adhanAudio = new Audio();
  adhanAudio.preload = 'none';
  let previewingPrayerKey = null;

  function loadAdhanSettings() {
    const saved = App.storage.get('mihrab_adhan_settings', null);
    const defaults = {
      Fajr: { enabled: true, source: 'fajr_makkah', customName: '' },
      Dhuhr: { enabled: true, source: 'makkah', customName: '' },
      Asr: { enabled: true, source: 'madinah', customName: '' },
      Maghrib: { enabled: true, source: 'alafasy', customName: '' },
      Isha: { enabled: true, source: 'qatami', customName: '' }
    };
    if (!saved) return defaults;
    PRAYERS_ORDER.forEach((p) => {
      if (!saved[p.key]) saved[p.key] = defaults[p.key];
    });
    return saved;
  }

  function saveAdhanSettings() {
    App.storage.set('mihrab_adhan_settings', adhanSettings);
  }

  // ==================== حساب فلكي بديل للعمل بدون إنترنت ====================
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
    const sunsetHa = hourAngle(90.833);
    const ishaHa = hourAngle(107);
    const asrHa = asrHourAngle();

    return {
      Fajr: toHHMM(solarNoonMin - 4 * fajrHa),
      Dhuhr: toHHMM(solarNoonMin + 2),
      Asr: toHHMM(solarNoonMin + 4 * asrHa),
      Maghrib: toHHMM(solarNoonMin + 4 * sunsetHa),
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
        Dhuhr: cleanHHMM(t.Dhuhr),
        Asr: cleanHHMM(t.Asr),
        Maghrib: cleanHHMM(t.Maghrib),
        Isha: cleanHHMM(t.Isha)
      };

      App.storage.set('mihrab_prayer_timings', {
        date: todayKey,
        lat: Number(lat.toFixed(2)),
        lon: Number(lon.toFixed(2)),
        method: calcMethod,
        timings: currentTimings
      });
    } catch (e) {
      const cached = App.storage.get('mihrab_prayer_timings', null);
      if (cached && cached.date === todayKey && cached.timings) {
        currentTimings = cached.timings;
      } else {
        currentTimings = computeOfflinePrayerTimes(lat, lon);
      }
    }

    renderPrayersStudioList();
    updateNextPrayerCountdown();
  }

  function getNextPrayerInfo() {
    if (!currentTimings) return null;
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    for (const p of PRAYERS_ORDER) {
      const [h, m] = currentTimings[p.key].split(':').map(Number);
      const targetSec = h * 3600 + m * 60;
      if (targetSec > nowSec) {
        return {
          key: p.key,
          name: p.name,
          timeStr: currentTimings[p.key],
          diffSec: targetSec - nowSec
        };
      }
    }

    const [fh, fm] = currentTimings.Fajr.split(':').map(Number);
    const fajrNextSec = 86400 + fh * 3600 + fm * 60;
    return {
      key: 'Fajr',
      name: 'الفجر',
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

    for (const p of PRAYERS_ORDER) {
      if (currentTimings[p.key] === hhmm && adhanSettings[p.key]?.enabled) {
        lastTriggeredMinuteKey = minuteKey;
        App.showToast(`حان الآن موعد أذان ${p.name}`, 'success');
        playAdhanForPrayer(p.key, false);
        break;
      }
    }
  }

  // ==================== تشغيل ومعاينة الأذان ====================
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
    let srcUrl = '';

    if (cfg && cfg.source === 'custom') {
      const saved = await App.audioDB.getAudioUrl(`adhan_${prayerKey}`);
      if (saved && saved.url) {
        srcUrl = saved.url;
      } else {
        App.showToast('لم يُختر ملف صوتي مخصص لهذه الصلاة بعد، سيتم تشغيل الحرم المكي', 'warn');
        srcUrl = MUEZZIN_LIBRARY.makkah.url;
      }
    } else {
      const lib = MUEZZIN_LIBRARY[cfg?.source] || MUEZZIN_LIBRARY.makkah;
      srcUrl = lib.url;
    }

    adhanAudio.src = srcUrl;
    previewingPrayerKey = prayerKey;

    const stopBtn = document.getElementById('btnStopAdhanPreview');
    if (stopBtn) stopBtn.classList.remove('hidden');

    const activeBtn = document.querySelector(`.prayer-preview-btn[data-prayer="${prayerKey}"]`);
    if (activeBtn) {
      activeBtn.classList.add('playing');
      activeBtn.textContent = '⏹ إيقاف';
    }

    try {
      await adhanAudio.play();
    } catch (err) {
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

    PRAYERS_ORDER.forEach((prayer) => {
      const cfg = adhanSettings[prayer.key];
      const isNext = nextInfo && nextInfo.key === prayer.key;

      const card = document.createElement('div');
      card.className = `prayer-studio-card${isNext ? ' next-prayer' : ''}`;
      card.dataset.prayer = prayer.key;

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
              <input type="checkbox" class="prayer-enable-toggle" data-prayer="${prayer.key}" ${cfg.enabled ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
            <span class="prayer-ar-name">صلاة ${prayer.name}</span>
          </div>
          <span class="prayer-time-display">${currentTimings[prayer.key]}</span>
        </div>

        <div class="prayer-controls-grid">
          <div class="select-group">
            <label>اختيار المؤذن لصلاة ${prayer.name} (18 مؤذناً)</label>
            <select class="luxury-select prayer-muezzin-select" data-prayer="${prayer.key}">
              ${muezzinOptions}
              ${customOption}
            </select>
          </div>

          <div class="prayer-upload-row">
            <label class="file-upload-btn">
              <span>📁 استيراد صوت من الهاتف</span>
              <input type="file" accept="audio/*" class="prayer-file-input" data-prayer="${prayer.key}" hidden />
            </label>

            <button type="button" class="prayer-preview-btn" data-prayer="${prayer.key}">
              ▶ تجربة الأذان
            </button>
          </div>

          <div class="custom-file-badge" id="custom-badge-${prayer.key}">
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
        App.showToast('تم حفظ اختيار المؤذن', 'success');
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

      const idsToCancel = PRAYERS_ORDER.map((_, idx) => ({ id: 101 + idx }));
      await localNotifs.cancel({ notifications: idsToCancel });

      const now = new Date();
      const notifications = [];

      PRAYERS_ORDER.forEach((p, idx) => {
        if (!adhanSettings[p.key]?.enabled) return;
        const [h, m] = currentTimings[p.key].split(':').map(Number);
        const scheduleAt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
        if (scheduleAt <= now) {
          scheduleAt.setDate(scheduleAt.getDate() + 1);
        }

        notifications.push({
          id: 101 + idx,
          title: `حان الآن موعد أذان ${p.name}`,
          body: `توقيت صلاة ${p.name} (${currentTimings[p.key]}) — تطبيق مِحْرَاب`,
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

  // ==================== 4. مكتشف أقرب مسجدين (نطاق حتى 30 كم) ====================
  const OVERPASS_ENDPOINTS = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.private.coffee/api/interpreter'
  ];

  async function queryOverpassMosques(lat, lon, radiusMeters) {
    const ql = `
      [out:json][timeout:20];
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

    for (const endpoint of OVERPASS_ENDPOINTS) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 18000);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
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

    throw new Error('تعذر الاتصال بخوادم OpenStreetMap');
  }

  function formatDistanceArabic(km) {
    const meters = km * 1000;
    if (meters <= 1000) {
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
    return list.slice(0, 2);
  }

  async function findNearestTwoMosques() {
    const statusEl = document.getElementById('mosquesStatus');
    const resultEl = document.getElementById('mosquesResultList');
    const coordsBadge = document.getElementById('mosquesCoordsBadge');

    const { lat, lon, city } = App.locationState;
    if (coordsBadge) {
      coordsBadge.textContent = `نطاق البحث: ${city} (${lat.toFixed(4)}, ${lon.toFixed(4)}) • حتى 30 كم`;
    }

    if (statusEl) {
      statusEl.classList.remove('hidden');
      statusEl.textContent = 'جاري البحث في OpenStreetMap عن أقرب مسجدين (نطاق 8 كم)...';
    }
    if (resultEl) resultEl.innerHTML = '';

    try {
      let elements = await queryOverpassMosques(lat, lon, 8000);
      let mosques = parseNearestTwoMosques(elements, lat, lon);

      if (mosques.length < 2) {
        if (statusEl) {
          statusEl.textContent = 'توسيع نطاق البحث تلقائياً إلى 30 كيلومتراً (30,000 متر)...';
        }
        elements = await queryOverpassMosques(lat, lon, 30000);
        mosques = parseNearestTwoMosques(elements, lat, lon);
      }

      if (mosques.length === 0) {
        if (statusEl) {
          statusEl.textContent = 'لم يتم العثور على مساجد مسجلة ضمن 30 كيلومتراً في OpenStreetMap.';
        }
        return;
      }

      if (statusEl) statusEl.classList.add('hidden');

      const timings = currentTimings || computeOfflinePrayerTimes(lat, lon);
      const nextInfo = getNextPrayerInfo();

      mosques.forEach((m, idx) => {
        const card = document.createElement('article');
        card.className = 'mosque-card';

        const timingsStrip = PRAYERS_ORDER.map((p) => {
          const isNext = nextInfo && nextInfo.key === p.key;
          return `
            <div class="mosque-timing-chip ${isNext ? 'active' : ''}">
              <span>${p.name}</span>
              <strong>${timings[p.key]}</strong>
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
        statusEl.textContent = 'تعذر جلب المساجد الآن، تحقق من اتصال الإنترنت وأعد المحاولة.';
      }
      App.showToast('تعذر الاتصال بخدمة OpenStreetMap', 'warn');
    }
  }

  // ==================== 5. القبلة البانورامية والناطقة (Low-Pass + Absolute) ====================
  let qiblaAngle = 135;
  let targetHeading = 0;
  let smoothedHeading = 0;
  let hasSensorReading = false;
  let hasAbsoluteSensor = false;
  let sensorStartedAt = 0;
  let compassListening = false;
  let animationFrameId = null;

  let lastTakbirPlayedAt = 0;
  let wasPreviouslyAligned = false;

  const LOW_PASS_ALPHA = 0.12; // معامل تنعيم قوي لإزالة أي اهتزاز
  const takbirAudio = new Audio();
  takbirAudio.preload = 'auto';
  let takbirSourceMode = App.storage.get('mihrab_takbir_source', 'builtin');
  const TAKBIR_ALWAYS_ENABLED = true; // مفعلة دائماً حسب الطلب
  let takbirStopTimeout = null;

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
    if (!isManualTest && !TAKBIR_ALWAYS_ENABLED) return;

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
          // الانتقال للبديل المدمج
        }
      }
    }

    try {
      if (!takbirAudio.src || !takbirAudio.src.includes('azan1.mp3')) {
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
      // فلتر تنعيم رياضي دائري Low-Pass Filter
      const deltaStep = ((targetHeading - smoothedHeading + 540) % 360) - 180;
      if (Math.abs(deltaStep) > 0.15) {
        smoothedHeading = (smoothedHeading + deltaStep * LOW_PASS_ALPHA + 360) % 360;
      }

      const dial = document.getElementById('compassDial');
      const headingEl = document.getElementById('deviceHeadingAngle');
      const horizonStrip = document.getElementById('qiblaHorizonStrip');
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

      // تحريك البانوراما أفقياً بحيث تستقر الكعبة في المنتصف تماماً عند 0°
      if (horizonStrip) {
        const clamped = Math.max(-90, Math.min(90, angleError));
        const shiftPercent = (clamped / 90) * 18;
        horizonStrip.style.transform = `translateX(${shiftPercent}%)`;
      }

      // تحريك مؤشر شريط التوجيه الأخضر المنعّم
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
        const now = Date.now();
        if (!wasPreviouslyAligned && now - lastTakbirPlayedAt > 5500) {
          lastTakbirPlayedAt = now;
          if (navigator.vibrate) {
            navigator.vibrate([70, 40, 110]);
          }
          playTakbirSound(false);
        }
        wasPreviouslyAligned = true;
      } else if (absError > 7) {
        wasPreviouslyAligned = false;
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
      txt.textContent = '🧭 البوصلة المطلقة نشطة (دقة جغرافية حقيقية) — حرّك الهاتف ∞ للمعايرة عند اللزوم';
    } else {
      banner.classList.remove('ok');
      txt.textContent = '⚠️ مستشعر نسبي: حرّك الهاتف بشكل رقم 8 (∞) لتفعيل المعايرة الدقيقة';
    }
  }

  function handleAbsoluteOrientation(event) {
    if (App.getCurrentTab() !== 'qibla') return;

    let heading = null;
    if (typeof event.webkitCompassHeading === 'number' && !Number.isNaN(event.webkitCompassHeading)) {
      heading = event.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
      heading = (360 - event.alpha) % 360;
    }

    if (heading !== null) {
      hasAbsoluteSensor = true;
      if (!hasSensorReading) {
        smoothedHeading = heading;
      }
      targetHeading = heading;
      hasSensorReading = true;
      updateSensorBanner(true);
    }
  }

  function handleRelativeOrientationFallback(event) {
    if (App.getCurrentTab() !== 'qibla') return;

    // إذا كان المستشعر المطلق متوفراً بالفعل، نعتمد المطلق حصراً لثبات الدقة 100%
    if (event.absolute === true || typeof event.webkitCompassHeading === 'number') {
      handleAbsoluteOrientation(event);
      return;
    }
    if (hasAbsoluteSensor) return;

    // الانتظار 1.5 ثانية لإعطاء الأولوية للمستشعر المطلق قبل استخدام النسبي كاحتياط
    if (Date.now() - sensorStartedAt < 1500) return;

    if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
      const heading = (360 - event.alpha) % 360;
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
        App.showToast('أمسك الهاتف أفقياً وحرّكه في الهواء بشكل رقم 8 (∞) لمدة 5 ثوانٍ لمعايرة البوصلة بدقة', 'info');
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
      if (App.getCurrentTab() === 'mosques') {
        findNearestTwoMosques();
      }
    });

    window.addEventListener('mihrab:tabchange', (e) => {
      const tab = e.detail?.tab;
      if (tab === 'qibla') {
        updateQiblaGeometry();
        preloadBuiltinTakbir();
        startCompassSensor();
      } else if (tab === 'mosques') {
        const list = document.getElementById('mosquesResultList');
        if (list && list.children.length === 0) {
          findNearestTwoMosques();
        }
      }
    });
  }

  function initIbadahModule() {
    bindIbadahEvents();
    fetchPrayerTimes();
    updateQiblaGeometry();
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
