/* =========================================================
   مِحْرَاب — القرآن الكريم، وضع الوالدة الذكي، وبطاقة آية اليوم
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;
  const API_BASE = 'https://api.alquran.cloud/v1';

  // بيانات السور الـ 114: [الاسم، عدد الآيات، النوع]
  const SURAHS_META = [
    ['الفاتحة', 7, 'مكية'],
    ['البقرة', 286, 'مدنية'],
    ['آل عمران', 200, 'مدنية'],
    ['النساء', 176, 'مدنية'],
    ['المائدة', 120, 'مدنية'],
    ['الأنعام', 165, 'مكية'],
    ['الأعراف', 206, 'مكية'],
    ['الأنفال', 75, 'مدنية'],
    ['التوبة', 129, 'مدنية'],
    ['يونس', 109, 'مكية'],
    ['هود', 123, 'مكية'],
    ['يوسف', 111, 'مكية'],
    ['الرعد', 43, 'مدنية'],
    ['إبراهيم', 52, 'مكية'],
    ['الحجر', 99, 'مكية'],
    ['النحل', 128, 'مكية'],
    ['الإسراء', 111, 'مكية'],
    ['الكهف', 110, 'مكية'],
    ['مريم', 98, 'مكية'],
    ['طه', 135, 'مكية'],
    ['الأنبياء', 112, 'مكية'],
    ['الحج', 78, 'مدنية'],
    ['المؤمنون', 118, 'مكية'],
    ['النور', 64, 'مدنية'],
    ['الفرقان', 77, 'مكية'],
    ['الشعراء', 227, 'مكية'],
    ['النمل', 93, 'مكية'],
    ['القصص', 88, 'مكية'],
    ['العنكبوت', 69, 'مكية'],
    ['الروم', 60, 'مكية'],
    ['لقمان', 34, 'مكية'],
    ['السجدة', 30, 'مكية'],
    ['الأحزاب', 73, 'مدنية'],
    ['سبأ', 54, 'مكية'],
    ['فاطر', 45, 'مكية'],
    ['يس', 83, 'مكية'],
    ['الصافات', 182, 'مكية'],
    ['ص', 88, 'مكية'],
    ['الزمر', 75, 'مكية'],
    ['غافر', 85, 'مكية'],
    ['فصلت', 54, 'مكية'],
    ['الشورى', 53, 'مكية'],
    ['الزخرف', 89, 'مكية'],
    ['الدخان', 59, 'مكية'],
    ['الجاثية', 37, 'مكية'],
    ['الأحقاف', 35, 'مكية'],
    ['محمد', 38, 'مدنية'],
    ['الفتح', 29, 'مدنية'],
    ['الحجرات', 18, 'مدنية'],
    ['ق', 45, 'مكية'],
    ['الذاريات', 60, 'مكية'],
    ['الطور', 49, 'مكية'],
    ['النجم', 62, 'مكية'],
    ['القمر', 55, 'مكية'],
    ['الرحمن', 78, 'مدنية'],
    ['الواقعة', 96, 'مكية'],
    ['الحديد', 29, 'مدنية'],
    ['المجادلة', 22, 'مدنية'],
    ['الحشر', 24, 'مدنية'],
    ['الممتحنة', 13, 'مدنية'],
    ['الصف', 14, 'مدنية'],
    ['الجمعة', 11, 'مدنية'],
    ['المنافقون', 11, 'مدنية'],
    ['التغابن', 18, 'مدنية'],
    ['الطلاق', 12, 'مدنية'],
    ['التحريم', 12, 'مدنية'],
    ['الملك', 30, 'مكية'],
    ['القلم', 52, 'مكية'],
    ['الحاقة', 52, 'مكية'],
    ['المعارج', 44, 'مكية'],
    ['نوح', 28, 'مكية'],
    ['الجن', 28, 'مكية'],
    ['المزمل', 20, 'مكية'],
    ['المدثر', 56, 'مكية'],
    ['القيامة', 40, 'مكية'],
    ['الإنسان', 31, 'مدنية'],
    ['المرسلات', 50, 'مكية'],
    ['النبأ', 40, 'مكية'],
    ['النازعات', 46, 'مكية'],
    ['عبس', 42, 'مكية'],
    ['التكوير', 29, 'مكية'],
    ['الانفطار', 19, 'مكية'],
    ['المطففين', 36, 'مكية'],
    ['الانشقاق', 25, 'مكية'],
    ['البروج', 22, 'مكية'],
    ['الطارق', 17, 'مكية'],
    ['الأعلى', 19, 'مكية'],
    ['الغاشية', 26, 'مكية'],
    ['الفجر', 30, 'مكية'],
    ['البلد', 20, 'مكية'],
    ['الشمس', 15, 'مكية'],
    ['الليل', 21, 'مكية'],
    ['الضحى', 11, 'مكية'],
    ['الشرح', 8, 'مكية'],
    ['التين', 8, 'مكية'],
    ['العلق', 19, 'مكية'],
    ['القدر', 5, 'مكية'],
    ['البينة', 8, 'مدنية'],
    ['الزلزلة', 8, 'مدنية'],
    ['العاديات', 11, 'مكية'],
    ['القارعة', 11, 'مكية'],
    ['التكاثر', 8, 'مكية'],
    ['العصر', 3, 'مكية'],
    ['الهمزة', 9, 'مكية'],
    ['الفيل', 5, 'مكية'],
    ['قريش', 4, 'مكية'],
    ['الماعون', 7, 'مكية'],
    ['الكوثر', 3, 'مكية'],
    ['الكافرون', 6, 'مكية'],
    ['النصر', 3, 'مدنية'],
    ['المسد', 5, 'مكية'],
    ['الإخلاص', 4, 'مكية'],
    ['الفلق', 5, 'مكية'],
    ['الناس', 6, 'مكية']
  ];

  // باقة مختارة من الآيات الكاملة المتجددة يومياً
  const DAILY_AYAH_POOL = [
    '2:152', '2:186', '2:255', '2:286', '3:8', '3:139', '3:159', '3:173',
    '3:200', '5:2', '6:54', '7:56', '7:156', '8:46', '9:40', '9:51',
    '10:57', '10:62', '11:88', '12:64', '12:87', '13:28', '14:7', '14:40',
    '15:49', '16:97', '16:128', '17:9', '17:23', '17:80', '18:10', '18:46',
    '20:25', '20:114', '21:87', '21:89', '23:118', '24:35', '25:63', '25:74',
    '26:80', '27:19', '28:24', '29:69', '31:17', '33:41', '33:56', '35:2',
    '39:10', '39:53', '40:60', '41:30', '42:19', '48:4', '49:13', '51:55',
    '55:60', '57:4', '59:18', '65:2', '65:3', '67:2', '73:8', '93:5', '94:5'
  ];

  // ==================== الحالة الداخلية ====================
  const surahCache = new Map();
  let currentSurahNum = 1;
  let currentReciter = App.storage.get('mihrab_reciter', 'ar.alafasy');
  let currentAyahs = []; // [{ numberInSurah, text, audio }]
  let activeAyahIndex = -1;
  let momModeActive = Boolean(App.storage.get('mihrab_mom_mode', false));
  let quranFontSize = Number(App.storage.get('mihrab_quran_font_size', 26));
  let lastProgressSaveTime = 0;
  let pendingSeekTime = 0;

  const quranAudio = new Audio();
  quranAudio.preload = 'auto';
  const preloadAudio = new Audio();
  preloadAudio.preload = 'auto';

  const dailyAudio = new Audio();
  dailyAudio.preload = 'none';
  let currentDailyAudioUrl = '';

  // ==================== أدوات مساعدة قرآنية ====================
  function stripLeadingBasmala(surahNum, ayahNumInSurah, text) {
    if (surahNum === 1 || surahNum === 9 || ayahNumInSurah !== 1) {
      return text;
    }
    const clean = text.trim();
    const basmalaPrefixRegex = /^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/u;
    if (basmalaPrefixRegex.test(clean)) {
      const stripped = clean.replace(basmalaPrefixRegex, '').trim();
      return stripped.length > 0 ? stripped : clean;
    }
    // احتياط لاختلافات الترميز البسيطة
    const words = clean.split(/\s+/);
    if (words.length > 4 && words[0].includes('بِسْمِ') && words[3].includes('ٱلرَّحِيمِ')) {
      return words.slice(4).join(' ').trim();
    }
    return clean;
  }

  function getSavedResume() {
    const saved = App.storage.get('mihrab_quran_resume', null);
    if (saved && saved.surahNumber >= 1 && saved.surahNumber <= 114) {
      return saved;
    }
    return {
      surahNumber: 1,
      surahName: 'الفاتحة',
      ayahIndex: 0,
      ayahNumberInSurah: 1,
      second: 0,
      reciter: currentReciter,
      updatedAt: Date.now()
    };
  }

  function persistResumeState(forceToast = false) {
    if (activeAyahIndex < 0 || !currentAyahs[activeAyahIndex]) return;

    const ayahObj = currentAyahs[activeAyahIndex];
    const meta = SURAHS_META[currentSurahNum - 1];
    const currentSec = Number.isFinite(quranAudio.currentTime) ? quranAudio.currentTime : 0;

    const payload = {
      surahNumber: currentSurahNum,
      surahName: meta[0],
      ayahIndex: activeAyahIndex,
      ayahNumberInSurah: ayahObj.numberInSurah,
      second: Number(currentSec.toFixed(2)),
      reciter: currentReciter,
      updatedAt: Date.now()
    };

    App.storage.set('mihrab_quran_resume', payload);
    updateResumeBadges(payload);

    if (forceToast) {
      App.showToast(
        `تم حفظ التوقف: سورة ${meta[0]} • آية ${ayahObj.numberInSurah} (${App.formatSeconds(currentSec)})`,
        'success'
      );
    }
  }

  function updateResumeBadges(saved = getSavedResume()) {
    const timeText = App.formatSeconds(saved.second || 0);
    const summaryText = `سورة ${saved.surahName} • الآية ${App.toArabicDigits(saved.ayahNumberInSurah)} • الثانية ${timeText}`;

    const homeSummary = document.getElementById('momResumeSummary');
    if (homeSummary) {
      homeSummary.textContent = `آخر موضع محفوظ: ${summaryText}`;
    }

    const quranBadge = document.getElementById('savedPositionBadge');
    if (quranBadge) {
      quranBadge.textContent = `الموضع المحفوظ: ${summaryText}`;
    }
  }

  // ==================== جلب السورة بالرسم العثماني والصوت ====================
  async function fetchSurahEdition(surahNum, reciter) {
    const cacheKey = `${surahNum}_${reciter}`;
    if (surahCache.has(cacheKey)) {
      return surahCache.get(cacheKey);
    }

    const localKey = `mihrab_surah_cache_${cacheKey}`;
    const cachedLocal = App.storage.get(localKey, null);

    try {
      const url = `${API_BASE}/surah/${surahNum}/editions/quran-uthmani,${encodeURIComponent(reciter)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('فشل الاتصال بخادم القرآن الكريم');
      const json = await res.json();
      if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 2) {
        throw new Error('بيانات السورة غير مكتملة');
      }

      const textEdition = json.data[0];
      const audioEdition = json.data[1];

      const ayahs = textEdition.ayahs.map((item, idx) => {
        const audioItem = audioEdition.ayahs[idx] || {};
        return {
          numberInSurah: item.numberInSurah,
          text: stripLeadingBasmala(surahNum, item.numberInSurah, item.text),
          audio: audioItem.audio || (audioItem.audioSecondary && audioItem.audioSecondary[0]) || ''
        };
      });

      const result = {
        surahNumber: surahNum,
        name: textEdition.name,
        ayahs
      };

      surahCache.set(cacheKey, result);
      // تخزين خفيف للسورة الحالية للعمل عند ضعف الإنترنت
      try {
        localStorage.setItem(localKey, JSON.stringify(result));
      } catch (e) {
        // تجاهل امتلاء التخزين المحلي للنسخ الاحتياطي
      }
      return result;
    } catch (err) {
      if (cachedLocal && Array.isArray(cachedLocal.ayahs)) {
        surahCache.set(cacheKey, cachedLocal);
        return cachedLocal;
      }
      throw err;
    }
  }

  // ==================== عرض السورة والآيات ====================
  function renderSurahHeader(surahNum) {
    const meta = SURAHS_META[surahNum - 1];
    const titleEl = document.getElementById('activeSurahName');
    const metaEl = document.getElementById('activeSurahMeta');
    const basmalaEl = document.getElementById('surahBasmala');

    if (titleEl) titleEl.textContent = `سورة ${meta[0]}`;
    if (metaEl) metaEl.textContent = `${meta[2]} • ${App.toArabicDigits(meta[1])} آيات`;
    if (basmalaEl) {
      basmalaEl.classList.toggle('hidden', surahNum === 1 || surahNum === 9);
    }
  }

  function renderAyahsList() {
    const container = document.getElementById('ayahsContainer');
    if (!container) return;

    const saved = getSavedResume();
    container.innerHTML = '';

    const fragment = document.createDocumentFragment();
    currentAyahs.forEach((ayah, idx) => {
      const card = document.createElement('article');
      card.className = 'ayah-card';
      card.dataset.index = String(idx);
      card.id = `ayah-card-${idx}`;

      if (saved.surahNumber === currentSurahNum && saved.ayahIndex === idx) {
        card.classList.add('saved-ayah');
      }
      if (activeAyahIndex === idx) {
        card.classList.add('active-ayah');
      }

      const line = document.createElement('div');
      line.className = 'ayah-text-line uthmani-text';
      line.innerHTML = `${ayah.text} <span class="ayah-num-ornament">${App.toArabicDigits(ayah.numberInSurah)}</span>`;

      const actionRow = document.createElement('div');
      actionRow.className = 'ayah-action-row';
      actionRow.innerHTML = `
        <span class="ayah-play-chip">▶ استماع من الآية ${App.toArabicDigits(ayah.numberInSurah)}</span>
        <span class="small-muted">${SURAHS_META[currentSurahNum - 1][0]}</span>
      `;

      card.appendChild(line);
      card.appendChild(actionRow);

      card.addEventListener('click', () => {
        playAyahAtIndex(idx, 0, true);
      });

      fragment.appendChild(card);
    });

    container.appendChild(fragment);
  }

  async function loadSurah(surahNum, options = {}) {
    const {
      targetAyahIndex = 0,
      targetSecond = 0,
      autoPlay = false,
      scrollToTarget = true
    } = options;

    currentSurahNum = Number(surahNum);
    const surahSelect = document.getElementById('surahSelect');
    if (surahSelect) surahSelect.value = String(currentSurahNum);

    renderSurahHeader(currentSurahNum);

    const container = document.getElementById('ayahsContainer');
    if (container) {
      container.innerHTML = '<div class="loading-state">جاري تحميل النص العثماني المعتمد...</div>';
    }

    try {
      const data = await fetchSurahEdition(currentSurahNum, currentReciter);
      currentAyahs = data.ayahs;

      const safeIndex = Math.max(0, Math.min(targetAyahIndex, currentAyahs.length - 1));
      activeAyahIndex = safeIndex;
      renderAyahsList();
      prepareAyahAudio(safeIndex, targetSecond);

      if (scrollToTarget) {
        setTimeout(() => scrollToAyahIndex(safeIndex, 'center'), 120);
      }

      if (autoPlay) {
        await playAyahAtIndex(safeIndex, targetSecond, false);
      }
    } catch (err) {
      if (container) {
        container.innerHTML = '<div class="loading-state">تعذر تحميل السورة، تحقق من اتصال الإنترنت ثم أعد المحاولة.</div>';
      }
      App.showToast('تعذر جلب السورة من الخادم', 'warn');
    }
  }

  // ==================== محرك الصوت والتمرير التلقائي ====================
  function updatePlayerIcons(isPlaying) {
    const playIcon = document.getElementById('quranPlayIcon');
    const pauseIcon = document.getElementById('quranPauseIcon');
    if (playIcon && pauseIcon) {
      playIcon.classList.toggle('hidden', isPlaying);
      pauseIcon.classList.toggle('hidden', !isPlaying);
    }
  }

  function highlightActiveAyah(index, shouldScroll = true) {
    document.querySelectorAll('#ayahsContainer .ayah-card.active-ayah').forEach((el) => {
      el.classList.remove('active-ayah');
    });

    const targetCard = document.getElementById(`ayah-card-${index}`);
    if (targetCard) {
      targetCard.classList.add('active-ayah');
      const autoScroll = document.getElementById('autoScrollToggle');
      if (shouldScroll && (!autoScroll || autoScroll.checked)) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function scrollToAyahIndex(index, blockPos = 'center') {
    const card = document.getElementById(`ayah-card-${index}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: blockPos });
    }
  }

  function prepareAyahAudio(index, startSecond = 0) {
    if (!currentAyahs[index]) return;
    activeAyahIndex = index;
    const ayah = currentAyahs[index];

    const nowLabel = document.getElementById('playerNowPlaying');
    if (nowLabel) {
      nowLabel.textContent = `سورة ${SURAHS_META[currentSurahNum - 1][0]} • الآية ${App.toArabicDigits(ayah.numberInSurah)}`;
    }

    pendingSeekTime = Number(startSecond) || 0;

    if (ayah.audio && quranAudio.src !== ayah.audio) {
      quranAudio.src = ayah.audio;
    } else if (pendingSeekTime > 0 && quranAudio.readyState >= 1) {
      quranAudio.currentTime = Math.min(pendingSeekTime, quranAudio.duration || pendingSeekTime);
      pendingSeekTime = 0;
    }

    // التحميل المسبق للآية التالية لتشغيل متصل دون انقطاع
    const nextAyah = currentAyahs[index + 1];
    if (nextAyah && nextAyah.audio) {
      preloadAudio.src = nextAyah.audio;
    }

    highlightActiveAyah(index, false);
  }

  async function playAyahAtIndex(index, startSecond = 0, shouldScroll = true) {
    if (!currentAyahs[index]) return;

    // إيقاف تلاوة آية اليوم أو معاينة الأذان إن كانت تعمل
    stopDailyAudio();
    if (window.MihrabIbadah && typeof window.MihrabIbadah.stopAdhanPreview === 'function') {
      window.MihrabIbadah.stopAdhanPreview();
    }

    const ayah = currentAyahs[index];
    if (!ayah.audio) {
      App.showToast('لا يتوفر ملف صوتي لهذه الآية حالياً', 'warn');
      return;
    }

    activeAyahIndex = index;
    pendingSeekTime = Number(startSecond) || 0;

    const nowLabel = document.getElementById('playerNowPlaying');
    if (nowLabel) {
      nowLabel.textContent = `سورة ${SURAHS_META[currentSurahNum - 1][0]} • الآية ${App.toArabicDigits(ayah.numberInSurah)}`;
    }

    highlightActiveAyah(index, shouldScroll);

    if (quranAudio.src !== ayah.audio) {
      quranAudio.src = ayah.audio;
    }

    try {
      await quranAudio.play();
      if (pendingSeekTime > 0 && quranAudio.readyState >= 1) {
        quranAudio.currentTime = Math.min(pendingSeekTime, quranAudio.duration || pendingSeekTime);
        pendingSeekTime = 0;
      }
      updatePlayerIcons(true);
      persistResumeState(false);
    } catch (err) {
      updatePlayerIcons(false);
      App.showToast('اضغط على زر التشغيل لبدء الصوت', 'warn');
    }

    const nextAyah = currentAyahs[index + 1];
    if (nextAyah && nextAyah.audio) {
      preloadAudio.src = nextAyah.audio;
    }
  }

  function setupQuranAudioEvents() {
    quranAudio.addEventListener('loadedmetadata', () => {
      const durEl = document.getElementById('playerDuration');
      if (durEl) durEl.textContent = App.formatSeconds(quranAudio.duration);

      if (pendingSeekTime > 0 && Number.isFinite(quranAudio.duration)) {
        quranAudio.currentTime = Math.min(pendingSeekTime, Math.max(0, quranAudio.duration - 0.3));
        pendingSeekTime = 0;
      }
    });

    quranAudio.addEventListener('timeupdate', () => {
      const curEl = document.getElementById('playerCurrentTime');
      const durEl = document.getElementById('playerDuration');
      const seekBar = document.getElementById('playerSeekBar');

      const cur = quranAudio.currentTime || 0;
      const dur = quranAudio.duration || 0;

      if (curEl) curEl.textContent = App.formatSeconds(cur);
      if (durEl && dur > 0) durEl.textContent = App.formatSeconds(dur);
      if (seekBar && dur > 0) {
        seekBar.value = String((cur / dur) * 100);
      }

      const now = Date.now();
      if (now - lastProgressSaveTime >= 1000) {
        lastProgressSaveTime = now;
        persistResumeState(false);
      }
    });

    quranAudio.addEventListener('pause', () => {
      updatePlayerIcons(false);
      persistResumeState(false);
    });

    quranAudio.addEventListener('play', () => {
      updatePlayerIcons(true);
    });

    quranAudio.addEventListener('ended', () => {
      if (activeAyahIndex + 1 < currentAyahs.length) {
        playAyahAtIndex(activeAyahIndex + 1, 0, true);
      } else if (currentSurahNum < 114) {
        // الانتقال التلقائي للسورة التالية
        loadSurah(currentSurahNum + 1, {
          targetAyahIndex: 0,
          targetSecond: 0,
          autoPlay: true,
          scrollToTarget: true
        });
      } else {
        updatePlayerIcons(false);
        persistResumeState(false);
        App.showToast('تم ختم السورة بحمد الله', 'success');
      }
    });

    const seekBar = document.getElementById('playerSeekBar');
    if (seekBar) {
      seekBar.addEventListener('input', () => {
        if (quranAudio.duration > 0) {
          quranAudio.currentTime = (Number(seekBar.value) / 100) * quranAudio.duration;
          persistResumeState(false);
        }
      });
    }
  }

  // ==================== وضع الوالدة الذكي والتحكم بالحجم ====================
  function applyMomModeUI() {
    document.body.classList.toggle('mom-mode-active', momModeActive);
    const btn = document.getElementById('btnToggleMomMode');
    if (btn) {
      btn.classList.toggle('active', momModeActive);
      btn.innerHTML = momModeActive
        ? '<span>🌙 وضع الوالدة: مفعّل</span>'
        : '<span>🌙 وضع الوالدة: مغلق</span>';
    }
  }

  function applyQuranFontSize() {
    document.documentElement.style.setProperty('--quran-font-size', `${quranFontSize}px`);
    App.storage.set('mihrab_quran_font_size', quranFontSize);
  }

  async function resumeSavedPosition(enableMomMode = false) {
    if (enableMomMode) {
      momModeActive = true;
      App.storage.set('mihrab_mom_mode', true);
      applyMomModeUI();
    }

    const saved = getSavedResume();
    if (saved.reciter && saved.reciter !== currentReciter) {
      currentReciter = saved.reciter;
      App.storage.set('mihrab_reciter', currentReciter);
      const recSel = document.getElementById('reciterSelect');
      if (recSel) recSel.value = currentReciter;
    }

    App.switchTab('quran');

    if (currentSurahNum === saved.surahNumber && currentAyahs.length > 0) {
      await playAyahAtIndex(saved.ayahIndex, saved.second || 0, true);
    } else {
      await loadSurah(saved.surahNumber, {
        targetAyahIndex: saved.ayahIndex,
        targetSecond: saved.second || 0,
        autoPlay: true,
        scrollToTarget: true
      });
    }
  }

  // ==================== بطاقة آية اليوم (متجددة يومياً أو مثبتة) ====================
  function getTodayDailyAyahKey() {
    const now = new Date();
    const daySeed =
      now.getFullYear() * 10000 +
      (now.getMonth() + 1) * 100 +
      now.getDate();
    const index = daySeed % DAILY_AYAH_POOL.length;
    return DAILY_AYAH_POOL[index];
  }

  function stopDailyAudio() {
    if (!dailyAudio.paused) {
      dailyAudio.pause();
    }
    const listenBtn = document.getElementById('btnListenDailyAyah');
    if (listenBtn) {
      listenBtn.innerHTML = `
        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        <span>استماع للآية</span>
      `;
    }
  }

  async function loadDailyAyahCard() {
    const mode = App.storage.get('mihrab_daily_mode', 'daily'); // 'daily' | 'pinned'
    const pinnedRef = App.storage.get('mihrab_pinned_ayah', '2:255');
    const targetRef = mode === 'pinned' ? pinnedRef : getTodayDailyAyahKey();

    const titleEl = document.getElementById('dailyAyahCardTitle');
    const toggleBtn = document.getElementById('btnToggleAyahMode');
    const modeLabel = document.getElementById('dailyAyahModeLabel');
    const textEl = document.getElementById('dailyAyahText');
    const metaEl = document.getElementById('dailyAyahMeta');

    if (mode === 'pinned') {
      if (titleEl) titleEl.textContent = 'الآية المثبتة';
      if (modeLabel) modeLabel.textContent = 'آية مثبتة';
      if (toggleBtn) toggleBtn.classList.add('pinned');
    } else {
      if (titleEl) titleEl.textContent = 'آية اليوم';
      if (modeLabel) modeLabel.textContent = 'تتجدد يومياً';
      if (toggleBtn) toggleBtn.classList.remove('pinned');
    }

    try {
      const url = `${API_BASE}/ayah/${targetRef}/editions/quran-uthmani,${encodeURIComponent(currentReciter)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('فشل جلب آية اليوم');
      const json = await res.json();
      if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 2) {
        throw new Error('استجابة غير صالحة');
      }

      const uthmani = json.data[0];
      const audioEd = json.data[1];
      const surahNum = uthmani.surah.number;
      const surahName = SURAHS_META[surahNum - 1][0];
      const cleanText = stripLeadingBasmala(surahNum, uthmani.numberInSurah, uthmani.text);

      if (textEl) textEl.textContent = cleanText;
      if (metaEl) {
        metaEl.textContent = `سورة ${surahName} • الآية ${App.toArabicDigits(uthmani.numberInSurah)}`;
      }
      currentDailyAudioUrl = audioEd.audio || '';

      App.storage.set('mihrab_cached_daily_ayah', {
        ref: targetRef,
        text: cleanText,
        meta: `سورة ${surahName} • الآية ${App.toArabicDigits(uthmani.numberInSurah)}`,
        audio: currentDailyAudioUrl
      });
    } catch (e) {
      const cached = App.storage.get('mihrab_cached_daily_ayah', null);
      if (cached) {
        if (textEl) textEl.textContent = cached.text;
        if (metaEl) metaEl.textContent = cached.meta;
        currentDailyAudioUrl = cached.audio || '';
      } else if (textEl) {
        textEl.textContent = 'ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ';
        if (metaEl) metaEl.textContent = 'سورة البقرة • الآية ٢٥٥';
      }
    }
  }

  // ==================== نافذة اختيار وتثبيت آية ====================
  function populateSurahDropdowns() {
    const mainSelect = document.getElementById('surahSelect');
    const modalSurahSelect = document.getElementById('modalPinSurahSelect');

    const optionsHtml = SURAHS_META.map(
      (s, idx) => `<option value="${idx + 1}">${App.toArabicDigits(idx + 1)}. سورة ${s[0]} (${App.toArabicDigits(s[1])})</option>`
    ).join('');

    if (mainSelect) mainSelect.innerHTML = optionsHtml;
    if (modalSurahSelect) modalSurahSelect.innerHTML = optionsHtml;
  }

  function populateModalAyahNumbers(surahNum) {
    const ayahSelect = document.getElementById('modalPinAyahSelect');
    if (!ayahSelect) return;
    const count = SURAHS_META[surahNum - 1][1];
    let html = '';
    for (let i = 1; i <= count; i++) {
      html += `<option value="${i}">الآية ${App.toArabicDigits(i)}</option>`;
    }
    ayahSelect.innerHTML = html;
  }

  async function updatePinModalPreview() {
    const surahSelect = document.getElementById('modalPinSurahSelect');
    const ayahSelect = document.getElementById('modalPinAyahSelect');
    const previewEl = document.getElementById('modalPinPreview');
    if (!surahSelect || !ayahSelect || !previewEl) return;

    const surahNum = Number(surahSelect.value);
    const ayahNum = Number(ayahSelect.value);
    previewEl.textContent = 'جاري جلب الآية بالرسم العثماني...';

    try {
      const res = await fetch(`${API_BASE}/ayah/${surahNum}:${ayahNum}/quran-uthmani`);
      const json = await res.json();
      if (json.code === 200 && json.data) {
        previewEl.textContent = stripLeadingBasmala(surahNum, ayahNum, json.data.text);
      } else {
        previewEl.textContent = 'تعذر عرض المعاينة';
      }
    } catch (e) {
      previewEl.textContent = 'تحقق من الاتصال بالإنترنت للمعاينة';
    }
  }

  function openPinModal() {
    const modal = document.getElementById('pinAyahModal');
    const surahSelect = document.getElementById('modalPinSurahSelect');
    const ayahSelect = document.getElementById('modalPinAyahSelect');
    if (!modal || !surahSelect || !ayahSelect) return;

    const pinnedRef = App.storage.get('mihrab_pinned_ayah', '2:255');
    const [sStr, aStr] = String(pinnedRef).split(':');
    const sNum = Number(sStr) || 2;
    const aNum = Number(aStr) || 255;

    surahSelect.value = String(sNum);
    populateModalAyahNumbers(sNum);
    ayahSelect.value = String(aNum);

    modal.classList.remove('hidden');
    updatePinModalPreview();
  }

  function closePinModal() {
    const modal = document.getElementById('pinAyahModal');
    if (modal) modal.classList.add('hidden');
  }

  // ==================== ربط الأحداث والتهيئة ====================
  function bindEvents() {
    const surahSelect = document.getElementById('surahSelect');
    if (surahSelect) {
      surahSelect.addEventListener('change', () => {
        loadSurah(Number(surahSelect.value), {
          targetAyahIndex: 0,
          targetSecond: 0,
          autoPlay: false,
          scrollToTarget: true
        });
      });
    }

    const reciterSelect = document.getElementById('reciterSelect');
    if (reciterSelect) {
      reciterSelect.value = currentReciter;
      reciterSelect.addEventListener('change', async () => {
        currentReciter = reciterSelect.value;
        App.storage.set('mihrab_reciter', currentReciter);
        const wasPlaying = !quranAudio.paused;
        const keepIndex = Math.max(0, activeAyahIndex);
        const keepSec = quranAudio.currentTime || 0;
        await loadSurah(currentSurahNum, {
          targetAyahIndex: keepIndex,
          targetSecond: keepSec,
          autoPlay: wasPlaying,
          scrollToTarget: false
        });
        loadDailyAyahCard();
      });
    }

    const btnPlayPause = document.getElementById('btnPlayPauseQuran');
    if (btnPlayPause) {
      btnPlayPause.addEventListener('click', () => {
        if (currentAyahs.length === 0) return;
        if (quranAudio.paused) {
          const idx = activeAyahIndex >= 0 ? activeAyahIndex : 0;
          playAyahAtIndex(idx, quranAudio.currentTime || pendingSeekTime || 0, true);
        } else {
          quranAudio.pause();
        }
      });
    }

    const btnPrev = document.getElementById('btnPrevAyah');
    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (activeAyahIndex > 0) {
          playAyahAtIndex(activeAyahIndex - 1, 0, true);
        }
      });
    }

    const btnNext = document.getElementById('btnNextAyah');
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        if (activeAyahIndex + 1 < currentAyahs.length) {
          playAyahAtIndex(activeAyahIndex + 1, 0, true);
        }
      });
    }

    const btnSave = document.getElementById('btnSaveExactMoment');
    if (btnSave) {
      btnSave.addEventListener('click', () => persistResumeState(true));
    }

    const btnScrollCur = document.getElementById('btnScrollToCurrent');
    if (btnScrollCur) {
      btnScrollCur.addEventListener('click', () => {
        if (activeAyahIndex >= 0) scrollToAyahIndex(activeAyahIndex, 'center');
      });
    }

    const btnMomToggle = document.getElementById('btnToggleMomMode');
    if (btnMomToggle) {
      btnMomToggle.addEventListener('click', () => {
        momModeActive = !momModeActive;
        App.storage.set('mihrab_mom_mode', momModeActive);
        applyMomModeUI();
        if (momModeActive) {
          App.showToast('تم تفعيل وضع الوالدة (خط كبير وتباين عالٍ)', 'success');
          if (activeAyahIndex >= 0) scrollToAyahIndex(activeAyahIndex, 'center');
        }
      });
    }

    const btnPlus = document.getElementById('btnFontPlus');
    if (btnPlus) {
      btnPlus.addEventListener('click', () => {
        quranFontSize = Math.min(44, quranFontSize + 2);
        applyQuranFontSize();
      });
    }

    const btnMinus = document.getElementById('btnFontMinus');
    if (btnMinus) {
      btnMinus.addEventListener('click', () => {
        quranFontSize = Math.max(18, quranFontSize - 2);
        applyQuranFontSize();
      });
    }

    const btnHomeMomResume = document.getElementById('btnHomeMomResume');
    if (btnHomeMomResume) {
      btnHomeMomResume.addEventListener('click', () => resumeSavedPosition(true));
    }

    const btnResumeSaved = document.getElementById('btnResumeSavedAyah');
    if (btnResumeSaved) {
      btnResumeSaved.addEventListener('click', () => resumeSavedPosition(false));
    }

    // آية اليوم: التبديل بين متجددة يومياً / مثبتة
    const btnToggleMode = document.getElementById('btnToggleAyahMode');
    if (btnToggleMode) {
      btnToggleMode.addEventListener('click', () => {
        const currentMode = App.storage.get('mihrab_daily_mode', 'daily');
        if (currentMode === 'daily') {
          if (!App.storage.get('mihrab_pinned_ayah', null)) {
            openPinModal();
            return;
          }
          App.storage.set('mihrab_daily_mode', 'pinned');
          loadDailyAyahCard();
          App.showToast('تم التحويل إلى الآية المثبتة', 'success');
        } else {
          App.storage.set('mihrab_daily_mode', 'daily');
          loadDailyAyahCard();
          App.showToast('تم التحويل إلى آية اليوم المتجددة', 'success');
        }
      });
    }

    const btnOpenPin = document.getElementById('btnOpenPinAyahModal');
    if (btnOpenPin) btnOpenPin.addEventListener('click', openPinModal);

    const btnClosePin = document.getElementById('btnClosePinModal');
    if (btnClosePin) btnClosePin.addEventListener('click', closePinModal);

    const modalSurah = document.getElementById('modalPinSurahSelect');
    const modalAyah = document.getElementById('modalPinAyahSelect');
    if (modalSurah) {
      modalSurah.addEventListener('change', () => {
        populateModalAyahNumbers(Number(modalSurah.value));
        updatePinModalPreview();
      });
    }
    if (modalAyah) {
      modalAyah.addEventListener('change', updatePinModalPreview);
    }

    const btnConfirmPin = document.getElementById('btnConfirmPinAyah');
    if (btnConfirmPin) {
      btnConfirmPin.addEventListener('click', () => {
        const sNum = modalSurah ? modalSurah.value : '2';
        const aNum = modalAyah ? modalAyah.value : '255';
        App.storage.set('mihrab_pinned_ayah', `${sNum}:${aNum}`);
        App.storage.set('mihrab_daily_mode', 'pinned');
        closePinModal();
        loadDailyAyahCard();
        App.showToast('تم تثبيت الآية بنجاح في الواجهة الرئيسية', 'success');
      });
    }

    // الاستماع لآية اليوم
    const btnListenDaily = document.getElementById('btnListenDailyAyah');
    if (btnListenDaily) {
      btnListenDaily.addEventListener('click', async () => {
        if (!currentDailyAudioUrl) {
          App.showToast('جاري تجهيز الصوت، حاول بعد لحظة', 'warn');
          return;
        }
        if (!dailyAudio.paused) {
          stopDailyAudio();
          return;
        }
        if (!quranAudio.paused) quranAudio.pause();
        if (window.MihrabIbadah && typeof window.MihrabIbadah.stopAdhanPreview === 'function') {
          window.MihrabIbadah.stopAdhanPreview();
        }
        dailyAudio.src = currentDailyAudioUrl;
        try {
          await dailyAudio.play();
          btnListenDaily.innerHTML = '<span>⏸ إيقاف التلاوة</span>';
        } catch (e) {
          App.showToast('تعذر تشغيل صوت الآية', 'warn');
        }
      });
    }

    dailyAudio.addEventListener('ended', stopDailyAudio);

    // الحفظ التلقائي عند مغادرة الصفحة أو تصغير التطبيق
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        persistResumeState(false);
      }
    });
    window.addEventListener('pagehide', () => persistResumeState(false));
  }

  function initQuranModule() {
    populateSurahDropdowns();
    applyQuranFontSize();
    applyMomModeUI();
    setupQuranAudioEvents();
    bindEvents();

    const saved = getSavedResume();
    updateResumeBadges(saved);

    // تحميل السورة المحفوظة تلقائياً عند فتح التطبيق لتكون جاهزة بضغطة واحدة
    loadSurah(saved.surahNumber, {
      targetAyahIndex: saved.ayahIndex || 0,
      targetSecond: saved.second || 0,
      autoPlay: false,
      scrollToTarget: false
    });

    loadDailyAyahCard();
  }

  window.MihrabQuran = {
    activateMomModeAndResume: () => resumeSavedPosition(true),
    stopAllQuranAudio: () => {
      if (!quranAudio.paused) quranAudio.pause();
      stopDailyAudio();
    }
  };

  document.addEventListener('DOMContentLoaded', initQuranModule);
})();
