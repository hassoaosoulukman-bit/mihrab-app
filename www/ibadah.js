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

  // مكتبة المؤذنين: كل مفتاح = ملف صوتي واحد بعينه، واسم المؤذن في label منقول من اسم التسجيل نفسه.
  // كل رابط هنا ملف .mp3 مباشر ومختلف عن غيره (لا يوجد رابطان متطابقان) وليس صفحة PHP، ولا يُستعمل أي ملف مؤذن آخر كبديل (fallbackUrl = نفس الملف).
  // 5 أصوات أساسية فقط مدمجة داخل التطبيق (BUNDLED_NATIVE_SOUNDS) وتعمل فوراً بلا إنترنت؛ الباقي يحمّله المستخدم بزر «⬇️ تحميل الصوت»
  // إلى ذاكرة التطبيق المحلية (IndexedDB) فيعمل بعدها بلا إنترنت.
  const MUEZZIN_LIBRARY = {
    makkah_mulla: {
      label: 'الحرم المكي — المؤذن الملا (Athan - Al Mulla - Mecca)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Makkah.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Makkah.mp3'
    },
    madinah_haram_1: {
      label: 'الحرم النبوي (Haram Athan - Medina)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Mansoor%20Az-Zahrani.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Mansoor%20Az-Zahrani.mp3'
    },
    alafasy: {
      label: 'مشاري العفاسي (Alafasy)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/051-1.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/051-1.mp3'
    },
    qatami: {
      label: 'ناصر القطامي (Shaykh Naser Al-Qitaami)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Nasser%20Alqatami.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Nasser%20Alqatami.mp3'
    },
    abdulbasit: {
      label: 'عبد الباسط عبد الصمد (Abdul Baset)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Abed%20Albase6.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Abed%20Albase6.mp3'
    },
    mustafa_ismail: {
      label: 'الشيخ مصطفى إسماعيل (Mustafa Ismaaeel)',
      url: 'https://cdn.aladhan.com/audio/adhans/a1.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a1.mp3'
    },
    menshawi: {
      label: 'محمد صدّيق المنشاوي (Mohad. Al Menshawi)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Mohammad%20Almenshawy.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Mohammad%20Almenshawy.mp3'
    },
    refaat_cairo: {
      label: 'محمد رفعت — القاهرة (Athan - Mohammed Refaat - Cairo)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Mohammad%20Ref3at.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Mohammad%20Ref3at.mp3'
    },
    hosari_cairo: {
      label: 'الحصري — القاهرة (Athan - Al hosari - Cairo)',
      url: 'https://cdn.aladhan.com/audio/adhans/a2.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a2.mp3'
    },
    shuaisha_cairo: {
      label: 'أبو عنين شعيشع — القاهرة (Athan - Shuaisha - Cairo)',
      url: 'https://cdn.aladhan.com/audio/adhans/a3.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a3.mp3'
    },
    ahmed_noina: {
      label: 'أحمد نعينع (Ahmed Noina)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Ahmad%20Nuyne3.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Ahmad%20Nuyne3.mp3'
    },
    banna_cairo: {
      label: 'محمد البنا — القاهرة (Athan - Mohammed Al banna - Cairo)',
      url: 'https://cdn.aladhan.com/audio/adhans/a4.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a4.mp3'
    },
    naji_qazzaz_aqsa: {
      label: 'ناجي قزاز — المسجد الأقصى (Al-Aqsa Mosque/ Naaji Qazzaaz 1)',
      url: 'https://cdn.aladhan.com/audio/adhans/a5.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a5.mp3'
    },
    imadi_qatar: {
      label: 'أحمد العمادي — قطر (Ahmed Al Imadi - Qatar)',
      url: 'https://cdn.aladhan.com/audio/adhans/a6.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a6.mp3'
    },
    metwalli_lebanon: {
      label: 'السيد متولي — لبنان (Athan - Al Sayed Metwalli - Lebanon)',
      url: 'https://cdn.aladhan.com/audio/adhans/a7.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a7.mp3'
    },
    abdulrazak_lebanon: {
      label: 'عبد الرزاق صالح — لبنان (Athan - AbdulRazak Saleh - Lebanon)',
      url: 'https://cdn.aladhan.com/audio/adhans/a8.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a8.mp3'
    },
    hamdan_maliki: {
      label: 'حمدان المالكي (Hamdan Maliki)',
      url: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Hamdan%20Almalki.mp3',
      fallbackUrl: 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Hamdan%20Almalki.mp3'
    },
    mahdi_beeshi: {
      label: 'مهدي البيشي (Mahdi Al-Beeshi)',
      url: 'https://cdn.aladhan.com/audio/adhans/a9.mp3',
      fallbackUrl: 'https://cdn.aladhan.com/audio/adhans/a9.mp3'
    },
    zuhair_taresh: {
      label: 'زهير طريش (Zuhair Taresh)',
      url: 'https://archive.org/download/Islamic_Tape-34_uP_bY_mUSLEm/139_uP_bY_mUSLEm.Ettounssi.mp3',
      fallbackUrl: 'https://archive.org/download/Islamic_Tape-34_uP_bY_mUSLEm/139_uP_bY_mUSLEm.Ettounssi.mp3'
    },
    hamza_halabi: {
      label: 'حمزة الحلبي (hamza al halabeyah)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/147.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/147.mp3'
    },
    abdulkareem_gbary: {
      label: 'عبد الكريم جباري (abdulkareemGbary)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/149.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/149.mp3'
    },
    albhloal: {
      label: 'البهلول (Albhloal)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/040-1.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/040-1.mp3'
    },
    damardash_hail: {
      label: 'محمد الدمرداش — جامع الملك فهد بحائل (Muhammad Ad-Damardaash - King Fahd Mosque - Hail)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/054-2.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/054-2.mp3'
    },
    abu_makarim: {
      label: 'طارق فتحي أحمد (Tariq Fathi Ahmad)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/100-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/100-3.mp3'
    },
    yasser_houri: {
      label: 'ياسر الدوسري (Yasser Al-Dosari)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/084-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/084-3.mp3'
    },
    ahmad_batal: {
      label: 'أحمد البطل (Ahmad Al-Batal)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/077-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/077-3.mp3'
    },
    riyad_jazairi: {
      label: 'رياض الجزائري (Cheikh Ryad al-Jazairi)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/078-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/078-3.mp3'
    },
    said_mahr: {
      label: 'أحمد فخرو — قطر (Ahmed Fakhro - Qatar)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/039-13.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/039-13.mp3'
    },
    ibrahim_jabar: {
      label: 'إبراهيم جبر (Ibraheem Jabar)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/080-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/080-3.mp3'
    },
    mustapha_waleed: {
      label: 'مصطفى وليد (Mustapha Waleed)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/069-2.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/069-2.mp3'
    },
    muhammad_tookhi: {
      label: 'محمود الطوخي — أذان الجمعة بمسجد الرفاعي (Mahmoud El-Tookhi)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/070-2.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/070-2.mp3'
    },
    maroosh_morocco: {
      label: 'كمال محمد المروش — المغرب (Kamal Muhammad Al-Maroosh (Morocco))',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/071-2.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/071-2.mp3'
    },
    adam_bousakhra: {
      label: 'آدم بوصخرة (Adam Bousakhra)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/072-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/072-3.mp3'
    },
    ahmad_ali_murtadha: {
      label: 'أحمد علي مرتضى (Ahmad Ali Murtadha)',
      url: 'https://archive.org/download/Athan_Mawsoa_mp3/075-3.mp3',
      fallbackUrl: 'https://archive.org/download/Athan_Mawsoa_mp3/075-3.mp3'
    }
  };


  // الأصوات الأساسية المدمجة داخل التطبيق (www/audio/{المفتاح}.mp3 ونسخة res/raw للإشعار الأصلي). يقرؤها .github/scripts/fetch-audio.js من هنا مباشرة
  // فهذه القائمة هي مصدر الحقيقة الوحيد لما يُنزَّل أثناء البناء: الحرم المكي الملا، الحرم النبوي، مشاري العفاسي، عبد الباسط عبد الصمد، ناصر القطامي
  const BUNDLED_NATIVE_SOUNDS = [
    'makkah_mulla',
    'madinah_haram_1',
    'alafasy',
    'abdulbasit',
    'qatami'
  ];

  function isBundledMuezzin(key) {
    return BUNDLED_NATIVE_SOUNDS.includes(key);
  }

  // ==================== مكتبة المؤذنين السحابية (www/muezzins.json) ====================
  // القائمة المنشورة في GitHub هي المرجع لكل المشتركين، وتُحفظ نسخة منها في localStorage للعمل بدون إنترنت.
  // MUEZZIN_LIBRARY أعلاه تبقى القائمة المدمجة الاحتياطية (أول تشغيل بلا إنترنت) ويقرأ منها fetch-audio.js أثناء البناء.
  // الأصوات الأساسية الخمسة محمية: لا تُحذف ولا يتغير رابطها من السحابة لأنها داخل التطبيق ويعتمد عليها الإشعار والتكبير.
  const CLOUD_REPO = 'hassoaosoulukman-bit/mihrab-app';
  const CLOUD_BRANCH = 'main';
  const CLOUD_LIST_PATH = 'www/muezzins.json';
  const CLOUD_AUDIO_PATH = 'www/audio/muezzins/';
  const CLOUD_LIST_URL = `https://raw.githubusercontent.com/${CLOUD_REPO}/${CLOUD_BRANCH}/${CLOUD_LIST_PATH}`;
  const CLOUD_CACHE_KEY = 'mihrab_cloud_muezzins_v1';
  const BUILTIN_MUEZZINS = Object.assign({}, MUEZZIN_LIBRARY);
  let cloudUpdatedAt = 0;
  let cloudSyncPromise = null;
  const muezzinTimings = new Map(); // مفتاح المؤذن ← { duration, starts } التي ضبطها المشرف
  const muezzinPublished = new Set(); // مؤذنون نشر المشرف كتابة أذانهم للمشتركين (published: true)

  // 12 عبارة، أو 14 إن تضمن التسجيل «الصلاة خير من النوم»
  function cleanAdhanTiming(t) {
    if (!t || !Array.isArray(t.starts) || (t.starts.length !== 12 && t.starts.length !== 14)) return null;
    const duration = Number(t.duration);
    if (!(duration > 0)) return null;
    const starts = t.starts.map(Number);
    const ok = starts.every((v, i) => Number.isFinite(v) && v >= 0 && v < duration && (i === 0 || v > starts[i - 1]));
    return ok ? { duration, starts } : null;
  }

  function cleanMuezzinName(value) {
    return String(value == null ? '' : value).replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
  }

  function isCleanAudioUrl(url) {
    return typeof url === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(url) && !/\.php(\?|$)/i.test(url);
  }

  // يتحقق من ملف القائمة ويعيد { updatedAt, muezzins } أو null إن كان تالفاً أو فارغاً
  function parseCloudList(data) {
    if (!data || !Array.isArray(data.muezzins)) return null;
    const seen = new Set();
    const muezzins = [];
    data.muezzins.forEach((item) => {
      if (!item || !/^[a-z0-9_]{2,60}$/i.test(item.key) || item.key === 'custom' || seen.has(item.key)) return;
      if (item.key in Object.prototype) return;
      const label = cleanMuezzinName(item.label);
      if (!label || !isCleanAudioUrl(item.url)) return;
      seen.add(item.key);
      const entry = { key: item.key, label, url: item.url, fallbackUrl: isCleanAudioUrl(item.fallbackUrl) ? item.fallbackUrl : item.url };
      if (typeof item.file === 'string' && item.file.startsWith(CLOUD_AUDIO_PATH) && !item.file.includes('..')) entry.file = item.file;
      const timing = cleanAdhanTiming(item.timing);
      if (timing) entry.timing = timing;
      if (item.published === true) entry.published = true;
      muezzins.push(entry);
    });
    if (!muezzins.length) return null;
    return { updatedAt: Number(data.updatedAt) || 0, muezzins };
  }

  // يعيد بناء MUEZZIN_LIBRARY من القائمة السحابية ويُرجع مفاتيح المؤذنين الذين حُذفوا
  function applyCloudList(list) {
    const before = Object.keys(MUEZZIN_LIBRARY);
    const next = {};
    muezzinTimings.clear();
    muezzinPublished.clear();
    list.muezzins.forEach((item) => {
      if (item.timing) muezzinTimings.set(item.key, item.timing);
      if (item.published) muezzinPublished.add(item.key);
      next[item.key] = isBundledMuezzin(item.key)
        ? BUILTIN_MUEZZINS[item.key]
        : { label: item.label, url: item.url, fallbackUrl: item.fallbackUrl };
    });
    BUNDLED_NATIVE_SOUNDS.forEach((key) => {
      if (!next[key]) next[key] = BUILTIN_MUEZZINS[key];
    });
    before.forEach((key) => delete MUEZZIN_LIBRARY[key]);
    Object.assign(MUEZZIN_LIBRARY, next);
    cloudUpdatedAt = list.updatedAt;
    return before.filter((key) => !next[key]);
  }

  // تطبيق النسخة المحفوظة فوراً (قبل قراءة إعدادات الأذان كي لا يضيع اختيار مؤذن مضاف من السحابة)
  (function applyCachedCloudList() {
    const cached = parseCloudList(App.storage.get(CLOUD_CACHE_KEY, null));
    if (cached) applyCloudList(cached);
  })();

  // يعتمد قائمة جديدة: يحفظها، ينظف ما حُذف، ويحدّث الشاشة إن تغير شيء
  async function adoptCloudList(list) {
    // نسخة أقدم من المحفوظة (كاش GitHub بعد النشر بدقائق): تُتجاهل
    if (list.updatedAt && list.updatedAt < cloudUpdatedAt) return;
    const signature = JSON.stringify(MUEZZIN_LIBRARY);
    const removed = applyCloudList(list);
    App.storage.set(CLOUD_CACHE_KEY, list);
    if (signature === JSON.stringify(MUEZZIN_LIBRARY)) return;

    let settingsChanged = false;
    PRAYERS_KEYS.forEach((key) => {
      const src = adhanSettings[key].source;
      if (src !== 'custom' && !MUEZZIN_LIBRARY[src]) {
        if (previewingPrayerKey === key) stopAdhanPreview();
        adhanSettings[key].source = NATIVE_FALLBACK_SOUND[key];
        settingsChanged = true;
      }
    });
    if (settingsChanged) saveAdhanSettings();

    for (const key of removed) {
      if (!loadMuezzinDownloadIndex()[key]) continue;
      try {
        await App.audioDB.deleteAudioFile(`${MUEZZIN_DL_PREFIX}${key}`);
      } catch (e) {
        // الملف غير موجود أصلاً
      }
      setMuezzinDownloaded(key, null);
    }

    rerenderStudioKeepingPanel();
    if (settingsChanged) autoRescheduleAdhanIfNeeded(true);
  }

  function rerenderStudioKeepingPanel() {
    const panel = document.querySelector('.muezzin-library-panel');
    const wasOpen = !!(panel && panel.open);
    renderPrayersStudioList();
    const next = document.querySelector('.muezzin-library-panel');
    if (next && wasOpen) next.open = true;
  }

  function syncCloudMuezzins() {
    if (cloudSyncPromise) return cloudSyncPromise;
    cloudSyncPromise = (async () => {
      try {
        const res = await fetch(`${CLOUD_LIST_URL}?t=` + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const list = parseCloudList(await res.json());
        if (list) await adoptCloudList(list);
      } catch (e) {
        // بلا إنترنت: تبقى النسخة المحفوظة
      } finally {
        cloudSyncPromise = null;
      }
    })();
    return cloudSyncPromise;
  }

  // ==================== وضع المشرف (النشر لجميع المشتركين عبر GitHub REST API) ====================
  // رمز المشرف يُخفي الأدوات فقط؛ الحماية الفعلية هي مفتاح GitHub المحفوظ في هاتف المشرف وحده.
  const ADMIN_DEFAULT_PIN = '144826';
  const ADMIN_PIN_KEY = 'mihrab_admin_pin_v1';
  const ADMIN_TOKEN_KEY = 'mihrab_admin_gh_token_v1';
  const ADMIN_MAX_FILE_BYTES = 15 * 1024 * 1024;
  let adminMode = false;
  let adminBusy = false;
  let adminTapCount = 0;
  let adminLastTapAt = 0;

  function getAdminToken() {
    return String(App.storage.get(ADMIN_TOKEN_KEY, '') || '');
  }

  function ensureAdminStyles() {
    if (document.getElementById('mihrabAdminStyle')) return;
    const st = document.createElement('style');
    st.id = 'mihrabAdminStyle';
    st.textContent = `
      .mz-admin-card { border: 1px dashed rgba(212,175,55,0.8); border-radius: 14px; padding: 12px; margin: 10px 0; display: flex; flex-direction: column; gap: 8px; }
      .mz-admin-card strong { color: #d4af37; }
      .mz-admin-input { width: 100%; box-sizing: border-box; padding: 9px 10px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.45); background: rgba(255,255,255,0.08); color: inherit; font-family: inherit; }
      .mz-admin-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
      .mz-admin-del { border: 1px solid rgba(230,90,90,0.7); background: rgba(230,90,90,0.15); color: #ff8f8f; border-radius: 999px; padding: 3px 10px; font-family: inherit; font-weight: 800; font-size: 0.72rem; cursor: pointer; }
      .mz-modal { position: fixed; inset: 0; z-index: 99999; background: rgba(0,0,0,0.75); display: flex; align-items: center; justify-content: center; padding: 16px; }
      .mz-modal.hidden { display: none !important; }
      .mz-style-preview { height: 260px; width: 160px; align-self: center; display: flex; justify-content: center; padding: 14px 6px; box-sizing: border-box; border-radius: 14px; background: #06281f center / cover; text-align: center; }
      .mz-style-preview span { font-size: 1.15rem; font-weight: 700; line-height: 1.8; text-shadow: 0 0 2px #000, 0 2px 3px #000, 0 0 10px #000, 0 0 20px #000; }
      .mz-sync-box .mz-sync-top { position: sticky; top: -16px; z-index: 1; background: #06281f; padding: 8px 0; display: flex; flex-direction: column; gap: 6px; }
      .mz-sync-box .mz-sync-top > * { flex: 0 0 auto; }
      .mz-sync-live { height: 76px; display: flex; align-items: center; justify-content: center; text-align: center; border-radius: 12px; background: #020d0a center / cover; overflow: hidden; }
      .mz-sync-live span { font-size: 1.25rem; font-weight: 700; line-height: 1.7; padding: 0 6px; text-shadow: 0 0 2px #000, 0 2px 3px #000, 0 0 10px #000, 0 0 20px #000; }
      @media (max-height: 560px) { .mz-sync-box .mz-sync-top { position: static; } }
      .mz-sync-box > .mz-admin-row:last-child { position: sticky; bottom: -16px; background: #06281f; padding: 8px 0; }
      .mz-sync-row { padding: 6px; border-radius: 10px; border: 1px solid transparent; border-bottom-color: rgba(212,175,55,0.2); }
      .mz-sync-row.cursor { border-color: #d4af37; border-style: dashed; }
      .mz-sync-row.now { background: rgba(212,175,55,0.22); }
      .mz-sync-text { background: none; border: 0; color: inherit; font-family: inherit; font-size: 0.95rem; font-weight: 700; padding: 2px 0; width: 100%; text-align: right; cursor: pointer; }
      .mz-sync-row .mz-admin-row { justify-content: center; flex-wrap: nowrap; }
      .mz-sync-time { width: 78px !important; text-align: center; }
      .mz-theme { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; }
      .mz-theme-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
      .mz-theme-grid figure { margin: 0; display: flex; flex-direction: column; gap: 4px; align-items: center; }
      .mz-theme-grid img { width: 100%; height: 84px; object-fit: cover; border-radius: 8px; background: rgba(255,255,255,0.08); }
      .mz-modal-box { width: 100%; max-width: 360px; max-height: 90vh; overflow: auto; background: #06281f; color: #f5efe0; border: 1px solid #d4af37; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 10px; direction: rtl; }
    `;
    document.head.appendChild(st);
  }

  // نافذة داخل التطبيق: onOk يُرجع false لإبقائها مفتوحة. تُرجع true عند التأكيد و false عند الإلغاء
  function openAdminModal({ title, bodyHtml, okText, onOk }) {
    ensureAdminStyles();
    return new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'mz-modal';
      wrap.setAttribute('role', 'dialog');
      wrap.innerHTML = `
        <div class="mz-modal-box" aria-modal="true">
          <strong>${escapeHtml(title)}</strong>
          ${bodyHtml}
          <div class="mz-admin-row">
            <button type="button" class="btn-royal-gold btn-sm" data-ok>${escapeHtml(okText)}</button>
            <button type="button" class="btn-outline-gold btn-sm" data-cancel>إلغاء</button>
          </div>
        </div>
      `;
      document.body.appendChild(wrap);
      const okBtn = wrap.querySelector('[data-ok]');
      const cancelBtn = wrap.querySelector('[data-cancel]');
      const close = (result) => {
        wrap.remove();
        resolve(result);
      };
      cancelBtn.addEventListener('click', () => close(false));
      okBtn.addEventListener('click', async () => {
        okBtn.disabled = true;
        cancelBtn.disabled = true;
        const result = onOk ? await onOk(wrap) : true;
        if (result === false) {
          okBtn.disabled = false;
          cancelBtn.disabled = false;
          return;
        }
        close(true);
      });
    });
  }

  function askAdminPin() {
    openAdminModal({
      title: 'رمز المشرف',
      bodyHtml: '<input class="mz-admin-input" data-pin type="password" inputmode="numeric" maxlength="6" autocomplete="off" />',
      okText: 'دخول',
      onOk: (wrap) => {
        const pin = wrap.querySelector('[data-pin]').value.trim();
        if (pin !== String(App.storage.get(ADMIN_PIN_KEY, ADMIN_DEFAULT_PIN))) {
          App.showToast('رمز غير صحيح', 'warn');
          return false;
        }
        setAdminMode(true);
        return true;
      }
    });
  }

  // 5 ضغطات متتالية على عنوان شاشة الأذان
  function bindAdminTitleTaps() {
    document.addEventListener('click', (e) => {
      const target = e.target && e.target.closest ? e.target.closest('h1, h2, h3, .card-title-gold, .section-title, .screen-title') : null;
      if (!target || adminMode || App.getCurrentTab() !== 'adhan') return;
      if (target.id === 'nextPrayerTitle' || target.closest('.prayer-studio-card, .mq-card, .muezzin-library-panel, .mz-modal')) return;
      const now = Date.now();
      adminTapCount = now - adminLastTapAt < 1500 ? adminTapCount + 1 : 1;
      adminLastTapAt = now;
      if (adminTapCount >= 5) {
        adminTapCount = 0;
        askAdminPin();
      }
    });
  }

  function setAdminMode(on) {
    adminMode = on;
    window.dispatchEvent(new CustomEvent('mihrab:adminchange', { detail: { on } }));
    renderAdminCard();
    rerenderStudioKeepingPanel();
    const panel = document.querySelector('.muezzin-library-panel');
    if (panel && on) panel.open = true;
    App.showToast(on ? 'تم تفعيل وضع المشرف' : 'تم الخروج من وضع المشرف', 'info');
  }

  function renderAdminCard() {
    const old = document.getElementById('mzAdminCard');
    if (old) old.remove();
    const listEl = document.getElementById('prayersStudioList');
    if (!adminMode || !listEl || !listEl.parentNode) return;
    ensureAdminStyles();

    const hasToken = !!getAdminToken();
    const card = document.createElement('div');
    card.id = 'mzAdminCard';
    card.className = 'mz-admin-card';
    card.innerHTML = `
      <strong>🔐 وضع المشرف</strong>
      ${
        hasToken
          ? '<div class="mz-admin-row"><span>✓ مفتاح الربط السحابي محفوظ على هذا الهاتف</span><button type="button" class="btn-outline-gold btn-sm" data-forget>تغيير المفتاح</button></div>'
          : '<input class="mz-admin-input" data-token type="password" dir="ltr" autocomplete="off" placeholder="GitHub Token" /><button type="button" class="btn-outline-gold btn-sm" data-save-token>حفظ المفتاح</button>'
      }
      <button type="button" class="btn-royal-gold btn-sm" data-upload>➕ رفع صوت مؤذن من هاتفي للجميع</button>
      <span class="small-muted">زر الحذف من الجميع تجده بجانب كل مؤذن في مكتبة المؤذنين أسفل الصلوات.</span>
      <div class="mz-admin-row">
        <input class="mz-admin-input" data-new-pin type="password" inputmode="numeric" maxlength="6" placeholder="رمز جديد (4–6 أرقام، لهذا الهاتف)" />
        <button type="button" class="btn-outline-gold btn-sm" data-save-pin>تغيير الرمز</button>
        <button type="button" class="btn-outline-gold btn-sm" data-exit>خروج</button>
      </div>
    `;
    listEl.parentNode.insertBefore(card, listEl);

    const on = (selector, handler) => {
      const el = card.querySelector(selector);
      if (el) el.addEventListener('click', handler);
    };
    on('[data-save-token]', () => {
      const token = card.querySelector('[data-token]').value.trim();
      if (token.length < 20 || /\s/.test(token)) {
        App.showToast('المفتاح غير صالح', 'warn');
        return;
      }
      App.storage.set(ADMIN_TOKEN_KEY, token);
      App.showToast('تم حفظ المفتاح على هذا الهاتف', 'success');
      renderAdminCard();
    });
    on('[data-forget]', () => {
      App.storage.set(ADMIN_TOKEN_KEY, '');
      renderAdminCard();
    });
    on('[data-save-pin]', () => {
      const pin = card.querySelector('[data-new-pin]').value.trim();
      if (!/^\d{4,6}$/.test(pin)) {
        App.showToast('الرمز يجب أن يكون من 4 إلى 6 أرقام', 'warn');
        return;
      }
      App.storage.set(ADMIN_PIN_KEY, pin);
      App.showToast('تم تغيير رمز المشرف على هذا الهاتف', 'success');
    });
    on('[data-exit]', () => setAdminMode(false));
    on('[data-upload]', openUploadDialog);
    appendAnnouncementsAdmin(card);
    appendAdhanStyleAdmin(card);

    const themes = document.createElement('details');
    themes.id = 'mzThemesAdmin';
    themes.open = adhanThemesAdminOpen;
    themes.innerHTML = '<summary><strong>🖼️ إدارة صور شاشة الأذان (للجميع)</strong></summary><div data-themes></div>';
    card.appendChild(themes);
    themes.addEventListener('toggle', () => {
      adhanThemesAdminOpen = themes.open;
      if (!themes.open) return;
      renderAdhanThemesAdmin();
      syncAdhanThemes();
    });
    themes.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.themeDel !== undefined) confirmDeleteAdhanImage(Number(btn.dataset.themeDel), btn.dataset.url);
      else if (btn.dataset.themeAdd !== undefined) openAdhanImagesDialog(Number(btn.dataset.themeAdd));
    });
    renderAdhanThemesAdmin();
  }

  // ----- الإشعارات للجميع (www/announcements.json) -----
  const ANNOUNCEMENTS_PATH = 'www/announcements.json';
  const ANNOUNCEMENT_SECTION_OPTIONS = [
    ['', 'بدون زر انتقال'],
    ['home', 'الرئيسية'],
    ['quran', 'القرآن'],
    ['adhan', 'الأذان'],
    ['mosques', 'المساجد'],
    ['qibla', 'القبلة'],
    ['tafsir', 'التفسير'],
    ['azkar', 'جميع الأذكار']
  ];
  let announcementsAdminOpen = false;
  let repoWriteQueue = Promise.resolve();

  // يقرأ ملف قائمة من GitHub ويعدّله ثم يكتبه؛ الكتابات تتم بالتتابع، مع محاولة ثانية عند التعارض
  function updateRepoArray(path, mutate, message) {
    const job = repoWriteQueue.then(async () => {
      for (let attempt = 0; ; attempt++) {
        let sha;
        let current = [];
        try {
          const file = await githubRequest('GET', path);
          sha = file.sha;
          const bytes = Uint8Array.from(atob(String(file.content || '').replace(/\s/g, '')), (c) => c.charCodeAt(0));
          try {
            current = JSON.parse(new TextDecoder('utf-8').decode(bytes));
          } catch (e) {
            current = null;
          }
          // ملف موجود لكنه تالف: لا نكتب فوقه
          if (!Array.isArray(current)) throw new Error(`ملف ${path} في المستودع تالف، أصلحه أولاً`);
        } catch (e) {
          if (e.status !== 404) throw e;
        }
        const next = mutate(current);
        try {
          await githubRequest('PUT', path, {
            message: `${message} [skip ci]`,
            branch: CLOUD_BRANCH,
            sha,
            content: bytesToBase64(new TextEncoder().encode(`${JSON.stringify(next, null, 2)}\n`))
          });
          return next;
        } catch (e) {
          if (attempt > 0 || (e.status !== 409 && e.status !== 422)) throw e;
        }
      }
    });
    repoWriteQueue = job.catch(() => {});
    return job;
  }

  // ينشر إشعاراً في أعلى القائمة. لا يعمل إلا على هاتف المشرف (فيه مفتاح GitHub)، ولا يُفشل العملية التي استدعته
  async function publishAnnouncement({ title, details, section }) {
    if (!getAdminToken()) return false;
    const item = {
      id: `n${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
      title: String(title || '').trim().slice(0, 120),
      details: String(details || '').trim().slice(0, 1500),
      date: new Date().toISOString(),
      section: section || ''
    };
    if (!item.title) return false;
    try {
      const next = await updateRepoArray(ANNOUNCEMENTS_PATH, (list) => [item, ...list].slice(0, 50), 'إشعار جديد');
      App.announcements.adopt(next, true);
      App.showToast('🔔 نُشر الإشعار للجميع', 'success');
      return true;
    } catch (e) {
      App.showToast(`تعذر نشر الإشعار: ${e.message}`, 'warn');
      return false;
    }
  }

  function renderAnnouncementsAdminList() {
    const box = document.querySelector('#mzAnnouncementsAdmin [data-ann-list]');
    if (!box || !adminMode || !announcementsAdminOpen) return;
    const items = App.announcements.getItems();
    box.innerHTML = items.length
      ? items
          .map(
            (a) => `<div class="mz-admin-row" style="justify-content:space-between;flex-wrap:nowrap;">
              <span>${escapeHtml(a.title)}${a.details ? ` — <span class="small-muted">${escapeHtml(a.details.slice(0, 60))}</span>` : ''}</span>
              <button type="button" class="mz-admin-del" data-ann-del="${escapeHtml(a.id)}">🗑️ حذف</button>
            </div>`
          )
          .join('')
      : '<span class="small-muted">لا توجد إشعارات منشورة.</span>';
  }

  function confirmDeleteAnnouncement(id) {
    if (!adminMode || !getAdminToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
      return;
    }
    const item = App.announcements.getItems().find((a) => a.id === id);
    if (!item) return;
    openAdminModal({
      title: '⚠️ حذف إشعار من الجميع',
      bodyHtml: `<p>${escapeHtml(item.title)}</p>`,
      okText: 'نعم، احذف',
      onOk: async () => {
        try {
          const next = await updateRepoArray(ANNOUNCEMENTS_PATH, (list) => list.filter((a) => a && a.id !== id), 'حذف إشعار');
          App.announcements.adopt(next, true);
          renderAnnouncementsAdminList();
          App.showToast('✓ حُذف الإشعار', 'success');
          return true;
        } catch (e) {
          App.showToast(`تعذر الحذف: ${e.message}`, 'warn');
          return false;
        }
      }
    });
  }

  function appendAnnouncementsAdmin(card) {
    const panel = document.createElement('details');
    panel.id = 'mzAnnouncementsAdmin';
    panel.open = announcementsAdminOpen;
    panel.innerHTML = `
      <summary><strong>🔔 إشعارات التحديثات (للجميع)</strong></summary>
      <div class="mz-theme">
        <input class="mz-admin-input" data-ann-title type="text" maxlength="120" placeholder="عنوان الإشعار" />
        <textarea class="mz-admin-input" data-ann-details rows="3" maxlength="1500" placeholder="التفاصيل"></textarea>
        <select class="mz-admin-input" data-ann-section style="background:#06281f;">
          ${ANNOUNCEMENT_SECTION_OPTIONS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}
        </select>
        <button type="button" class="btn-royal-gold btn-sm" data-ann-publish>📣 نشر الإشعار للجميع</button>
        <div data-ann-list style="display:flex;flex-direction:column;gap:8px;"></div>
      </div>
    `;
    card.appendChild(panel);
    panel.addEventListener('toggle', () => {
      announcementsAdminOpen = panel.open;
      renderAnnouncementsAdminList();
    });
    panel.addEventListener('click', async (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.annDel !== undefined) {
        confirmDeleteAnnouncement(btn.dataset.annDel);
        return;
      }
      if (btn.dataset.annPublish === undefined) return;
      if (!getAdminToken()) {
        App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
        return;
      }
      const titleInput = panel.querySelector('[data-ann-title]');
      const detailsInput = panel.querySelector('[data-ann-details]');
      if (!titleInput.value.trim()) {
        App.showToast('اكتب عنوان الإشعار', 'warn');
        return;
      }
      btn.disabled = true;
      const ok = await publishAnnouncement({
        title: titleInput.value,
        details: detailsInput.value,
        section: panel.querySelector('[data-ann-section]').value
      });
      btn.disabled = false;
      if (ok) {
        titleInput.value = '';
        detailsInput.value = '';
        renderAnnouncementsAdminList();
      }
    });
    renderAnnouncementsAdminList();
  }

  window.addEventListener('mihrab:announcements', renderAnnouncementsAdminList);

  // ذكر جديد من هاتف المشرف (azkar.js): يُنشر نصه في إشعار بعد نجاح الحفظ فقط
  document.addEventListener(
    'click',
    (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('#azkarAddModal .azkar-save') : null;
      if (!btn || !getAdminToken()) return;
      const modal = document.getElementById('azkarAddModal');
      const text = modal.querySelector('textarea').value.trim();
      const section = (document.getElementById('azkarReaderTitle') || {}).textContent || '';
      setTimeout(() => {
        // النافذة تبقى مفتوحة إن رُفض الحفظ
        if (!text || !modal.classList.contains('hidden')) return;
        publishAnnouncement({
          title: `📿 ذكر جديد${section.trim() ? ` — ${section.trim()}` : ''}`,
          details: text,
          section: 'azkar'
        });
      }, 0);
    },
    true
  );

  // أدوات المشرف التي يستعملها quran.js
  window.MihrabAdmin = {
    isOn: () => adminMode,
    hasToken: () => !!getAdminToken(),
    updateRepoArray,
    announce: publishAnnouncement,
    openModal: openAdminModal
  };

  // ----- مظهر عبارة الأذان: الموضع والخط واللون -----
  function appendAdhanStyleAdmin(card) {
    let draft = getAdhanStyle();
    const panel = document.createElement('details');
    panel.innerHTML = '<summary><strong>✍️ مظهر عبارة الأذان: الموضع والخط واللون (للجميع)</strong></summary><div class="mz-theme" data-style></div>';
    card.appendChild(panel);
    const box = panel.querySelector('[data-style]');
    const button = (attr, value, label, active, extra = '') =>
      `<button type="button" class="${active ? 'btn-royal-gold' : 'btn-outline-gold'} btn-sm" data-${attr}="${value}" aria-pressed="${active}" ${extra}>${label}</button>`;

    const render = () => {
      const image = getAdhanThemes().scenes[0].images[0];
      const align = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }[draft.position];
      box.innerHTML = `
        <span>موضع الكتابة</span>
        <div class="mz-admin-row">${ADHAN_POSITIONS.map(([v, l]) => button('pos', v, l, draft.position === v)).join('')}</div>
        <span>الخط</span>
        <div class="mz-admin-row">${ADHAN_FONTS.map(([v, l]) => button('font', v, l, draft.font === v, `style="font-family:${adhanFontStack(v)}"`)).join('')}</div>
        <span>اللون</span>
        <div class="mz-admin-row">${ADHAN_COLORS.map(([v, l]) => button('color', v, `<span style="display:inline-block;width:12px;height:12px;border-radius:50%;border:1px solid #000;background:${v}"></span> ${l}`, draft.color === v)).join('')}</div>
        <div class="mz-style-preview" style="align-items:${align};${image ? `background-image:url('${escapeHtml(image.url.replace('?width=1280', '?width=330'))}')` : ''}">
          <span style="color:${draft.color};font-family:${adhanFontStack(draft.font)}">${getAdhanPhrases('Dhuhr')[4][0]}</span>
        </div>
        <button type="button" class="btn-royal-gold btn-sm" data-save-style>💾 حفظ المظهر للجميع</button>
      `;
    };

    panel.addEventListener('toggle', async () => {
      if (!panel.open) return;
      draft = getAdhanStyle();
      render();
      await syncAdhanThemes();
      draft = getAdhanStyle();
      render();
      ADHAN_FONTS.forEach(([id]) => loadAdhanFont(id));
    });
    box.addEventListener('click', async (e) => {
      const btn = e.target.closest('button');
      if (!btn || adminBusy) return;
      if (btn.dataset.pos) draft.position = btn.dataset.pos;
      else if (btn.dataset.font) draft.font = btn.dataset.font;
      else if (btn.dataset.color) draft.color = btn.dataset.color;
      else if (btn.hasAttribute('data-save-style')) {
        if (!getAdminToken()) {
          App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
          return;
        }
        adminBusy = true;
        btn.disabled = true;
        try {
          const style = { ...draft };
          await updateAdhanThemes((scenes, data) => {
            data.style = style;
          }, 'تحديث مظهر عبارة الأذان');
          App.showToast('✓ حُفظ المظهر لجميع المشتركين (قد يظهر عندهم خلال دقائق)', 'success');
        } catch (err) {
          App.showToast(`تعذر الحفظ: ${err.message}`, 'warn');
        } finally {
          adminBusy = false;
          btn.disabled = false;
        }
        return;
      }
      render();
    });
  }

  // ----- التحليل الذكي لمحرر التزامن -----
  // يعتمد تحليل الوقفات، وإن لم تكفِ (مؤذن يصل الجمل أو صدى قوي) يوزّع زمن الصوت المسموع وحده على العبارات
  function smartAdhanStarts(samples, sampleRate, weights) {
    const byPauses = findAdhanLineStarts(samples, sampleRate, weights);
    if (byPauses) return { starts: byPauses, method: 'pauses' };
    const FRAME = 0.05;
    const size = Math.max(1, Math.round(sampleRate * FRAME));
    const count = Math.floor(samples.length / size);
    if (count < 100) return null;
    const db = new Array(count);
    for (let f = 0; f < count; f++) {
      let sum = 0;
      for (let i = f * size; i < (f + 1) * size; i++) sum += samples[i] * samples[i];
      db[f] = 10 * Math.log10(sum / size + 1e-10);
    }
    const sorted = db.slice().sort((a, b) => a - b);
    const loud = sorted[Math.floor(count * 0.9)];
    // الحد لا يقترب من مستوى الصوت نفسه حتى لو خلا التسجيل من الصمت
    const threshold = Math.max(loud - 20, Math.min(sorted[Math.floor(count * 0.05)] + 3, loud - 6));
    const voiced = [];
    db.forEach((v, f) => {
      if (v > threshold) voiced.push(f);
    });
    if (voiced.length < weights.length * 10) return null; // صمت شبه كامل أو ملف غير صالح
    const total = weights.reduce((sum, w) => sum + w, 0);
    let passed = 0;
    const starts = weights.map((w) => {
      const at = voiced[Math.floor((voiced.length * passed) / total)] * FRAME;
      passed += w;
      return at;
    });
    return { starts, method: 'voice' };
  }

  async function decodeAdhanSamples(bytes) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Ctx) throw new Error('هذا الهاتف لا يدعم تحليل الصوت');
    const ctx = new Ctx(1, 1, 22050);
    const buffer = await new Promise((resolve, reject) => {
      const p = ctx.decodeAudioData(bytes.slice(0), resolve, reject);
      if (p && typeof p.catch === 'function') p.catch(() => {});
    });
    return { samples: buffer.getChannelData(0), sampleRate: buffer.sampleRate };
  }

  // ----- محرر تزامن العبارات مع صوت المؤذن -----
  async function openAdhanSyncEditor(key) {
    const item = MUEZZIN_LIBRARY[key];
    if (!adminMode || adminBusy || !item || document.querySelector('.mz-sync-box')) return;
    stopAdhanPreview();
    if (window.MihrabQuran && typeof window.MihrabQuran.stopAllQuranAudio === 'function') window.MihrabQuran.stopAllQuranAudio();

    await localAudioReady;
    const sources = [];
    const downloaded = await getDownloadedMuezzinUrl(key);
    if (downloaded) sources.push(downloaded);
    sources.push(...getAdhanUrlCandidates(key));
    await syncCloudMuezzins(); // نبدأ من أحدث توقيت منشور

    const saved = muezzinTimings.get(key);
    let starts = saved ? saved.starts.slice() : null;
    let cursor = 1; // العبارة التي يسجَّل وقتها بالضغطة التالية
    let touched = false;
    let ready = false;
    let published = muezzinPublished.has(key); // مخفي افتراضياً

    const done = openAdminModal({
      title: `⏱️ تزامن: ${item.label}`,
      bodyHtml: `
        <div class="mz-sync-top">
          <div class="mz-sync-live" aria-live="off"><span data-live></span></div>
          <audio data-player controls preload="auto" style="width:100%"></audio>
          <div class="mz-admin-row">
            <button type="button" class="btn-royal-gold btn-sm" data-auto>✨ تحليل وضبط تلقائي ذكي للصوت</button>
            <button type="button" class="btn-outline-gold btn-sm hidden" data-undo>↩️ تراجع</button>
          </div>
          <button type="button" class="btn-outline-gold btn-sm" data-next>⏺ انتقل للجملة التالية أثناء التشغيل</button>
        </div>
        <span class="small-muted">1) اضغط التحليل التلقائي. 2) اضغط على أي عبارة لسماعها من بدايتها. 3) صحّح بـ -1s أو +1s ثم احفظ.</span>
        <label class="mz-admin-row"><input type="checkbox" data-fajr ${saved && saved.starts.length === 14 ? 'checked' : ''} /> التسجيل يتضمن «الصلاة خير من النوم»</label>
        <button type="button" data-publish></button>
        <span class="small-muted">عند الإخفاء يرى المشتركون الصور وصوت المؤذن وعنوان الصلاة فقط. يُطبَّق الاختيار بعد الضغط على «حفظ التعديل للجميع».</span>
        <div data-rows><span class="small-muted">جاري تحميل الصوت...</span></div>
      `,
      okText: '💾 حفظ التعديل للجميع',
      onOk: async () => {
        if (!ready) {
          App.showToast('انتظر تحميل الصوت', 'warn');
          return false;
        }
        const timing = cleanAdhanTiming({ duration: Math.round(player.duration * 100) / 100, starts });
        if (!timing) {
          App.showToast('الأوقات يجب أن تتصاعد من جملة إلى التي بعدها وألا تتجاوز نهاية الصوت', 'warn');
          return false;
        }
        if (!getAdminToken()) {
          App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
          return false;
        }
        adminBusy = true;
        try {
          await updateCloudList((list) => {
            const full = list.some((m) => m.key === key)
              ? list
              : list.concat({ key, label: item.label, url: item.url, fallbackUrl: item.fallbackUrl });
            return full.map((m) => (m.key === key ? { ...m, timing, published } : m));
          }, `ضبط تزامن الأذان: ${item.label} [skip ci]`);
          refreshMuezzinDownloadUI();
          App.showToast(`✓ حُفظ التزامن، والكتابة ${published ? 'منشورة للمشتركين' : 'مخفية عنهم'} (قد يصلهم ذلك خلال دقائق)`, 'success');
          return true;
        } catch (e) {
          App.showToast(`تعذر الحفظ: ${e.message}`, 'warn');
          return false;
        } finally {
          adminBusy = false;
        }
      }
    });

    const box = Array.from(document.querySelectorAll('.mz-modal-box')).pop();
    const wrap = box.parentNode;
    box.classList.add('mz-sync-box');
    const player = box.querySelector('[data-player]');
    const rows = box.querySelector('[data-rows]');
    const fajr = box.querySelector('[data-fajr]');
    const publishBtn = box.querySelector('[data-publish]');
    const paintPublish = () => {
      publishBtn.className = `${published ? 'btn-royal-gold' : 'btn-outline-gold'} btn-sm`;
      publishBtn.setAttribute('aria-pressed', String(published));
      publishBtn.textContent = `👁️ نشر كتابة هذا الأذان للمشتركين: ${published ? 'مفعّل ✅' : 'مخفي 🙈'}`;
    };
    publishBtn.addEventListener('click', () => {
      published = !published;
      paintPublish();
    });
    paintPublish();
    const phrases = () => getAdhanPhrases(fajr.checked ? 'Fajr' : 'Dhuhr');
    const tenth = (v) => Math.round(v * 10) / 10;
    const limit = (v) => tenth(Math.max(0, Math.min(Math.floor((player.duration - 0.1) * 10) / 10, Number(v) || 0)));

    const live = box.querySelector('[data-live]');
    const autoBtn = box.querySelector('[data-auto]');
    const undoBtn = box.querySelector('[data-undo]');
    let audioBytes = null;
    let blobUrl = '';
    let closed = false;
    let before = null; // الأوقات قبل آخر تحليل تلقائي
    let ticker = 0;

    // شريط المعاينة بنفس الخط واللون المعتمدين على شاشة الأذان
    const style = getAdhanStyle();
    loadAdhanFont(style.font);
    live.style.color = style.color;
    live.style.fontFamily = adhanFontStack(style.font);
    const scene = getAdhanThemes().scenes[0].images[0];
    if (scene) live.parentNode.style.backgroundImage = `url("${scene.url.replace('?width=1280', '?width=330')}")`;

    const mark = () => {
      let now = -1;
      if (!starts) return;
      if (!player.paused || player.currentTime > 0) starts.forEach((v, i) => { if (player.currentTime + 0.15 >= v) now = i; });
      const text = now >= 0 ? phrases()[now][0] : '';
      if (live.textContent !== text) live.textContent = text;
      rows.querySelectorAll('.mz-sync-row').forEach((row, i) => {
        row.classList.toggle('now', i === now);
        row.classList.toggle('cursor', i === cursor);
      });
    };
    const render = () => {
      rows.innerHTML = phrases()
        .map(
          (p, i) => `
            <div class="mz-sync-row" data-i="${i}">
              <button type="button" class="mz-sync-text" data-pick>${App.toArabicDigits(i + 1)}. ${p[0]}</button>
              <div class="mz-admin-row" dir="ltr">
                <button type="button" class="btn-outline-gold btn-sm" data-step="-1">-1s</button>
                <input class="mz-admin-input mz-sync-time" type="number" min="0" step="0.1" inputmode="decimal" value="${starts[i]}" aria-label="ثانية بدء العبارة ${i + 1}" />
                <span>s</span>
                <button type="button" class="btn-outline-gold btn-sm" data-step="1">+1s</button>
              </div>
            </div>`
        )
        .join('');
      mark();
    };
    const estimate = () => {
      const list = phrases();
      const total = list.reduce((sum, p) => sum + p[1], 0);
      let passed = 0;
      return list.map((p) => {
        const at = tenth((passed / total) * player.duration);
        passed += p[1];
        return at;
      });
    };

    player.addEventListener('loadedmetadata', () => {
      if (ready || !Number.isFinite(player.duration) || player.duration <= 0) return;
      ready = true;
      const known = findKnownAdhanTiming(player.duration);
      if (!starts && known) starts = known.starts.slice();
      if (starts) {
        fajr.checked = starts.length === 14;
        render();
        return;
      }
      starts = estimate();
      render();
      runAnalysis(false); // اقتراح أولي، ما لم يكن المشرف قد بدأ التعديل
    });

    const runAnalysis = async (byButton) => {
      if (!ready) {
        if (byButton) App.showToast('انتظر تحميل الصوت', 'warn');
        return;
      }
      autoBtn.disabled = true;
      autoBtn.textContent = '⏳ جاري تحليل موجات الصوت...';
      const count = starts.length;
      try {
        let found = null;
        const known = findKnownAdhanTiming(player.duration);
        if (known && known.starts.length === count) {
          found = { starts: known.starts, method: 'known' };
        } else {
          if (!audioBytes) audioBytes = await readAdhanAudioBytes(player.currentSrc);
          if (!audioBytes) throw new Error('تعذر قراءة ملف الصوت، تحقق من الإنترنت');
          const audio = await decodeAdhanSamples(audioBytes);
          found = smartAdhanStarts(audio.samples, audio.sampleRate, phrases().map((p) => p[1]));
        }
        if (closed || starts.length !== count || (!byButton && touched)) return;
        if (!found) throw new Error('لم أستطع تمييز الأذان في هذا الملف، اضبطه بزر الجملة التالية');
        const next = found.starts.map(limit);
        if (byButton) {
          before = starts.slice();
          undoBtn.classList.remove('hidden');
          touched = true;
          player.pause();
          player.currentTime = 0;
          cursor = 1;
        }
        starts = next;
        render();
        if (byButton) {
          if (found.method === 'voice') App.showToast('الوقفات غير واضحة: وُزعت الأوقات تقريبياً، راجع كل عبارة', 'warn');
          else App.showToast('✓ تم الضبط، اضغط على أي عبارة للتأكد ثم احفظ', 'success');
        }
      } catch (e) {
        if (byButton && !closed) App.showToast((e && /[\u0600-\u06FF]/.test(e.message) && e.message) || 'تعذر تحليل هذا الملف، اضبطه يدوياً', 'warn');
      } finally {
        autoBtn.disabled = false;
        autoBtn.textContent = '✨ تحليل وضبط تلقائي ذكي للصوت';
      }
    };
    autoBtn.addEventListener('click', () => runAnalysis(true));
    undoBtn.addEventListener('click', () => {
      if (!before) return;
      starts = before;
      before = null;
      fajr.checked = starts.length === 14;
      undoBtn.classList.add('hidden');
      render();
    });

    // القفز إلى بداية العبارة وتشغيلها
    const playFrom = (i) => {
      player.currentTime = starts[i];
      cursor = Math.max(1, i + 1);
      const p = player.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      mark();
    };
    let sourceIndex = 0;
    player.addEventListener('error', () => {
      if (closed) return;
      sourceIndex += 1;
      audioBytes = null;
      if (sourceIndex < sources.length) player.src = sources[sourceIndex];
      else rows.innerHTML = '<span class="small-muted">تعذر تحميل صوت هذا المؤذن، تحقق من الإنترنت أو حمّله أولاً.</span>';
    });
    player.addEventListener('timeupdate', () => ready && mark());
    player.addEventListener('seeked', () => ready && mark());
    player.addEventListener('play', () => {
      clearInterval(ticker);
      ticker = setInterval(() => ready && mark(), 100);
    });
    player.addEventListener('pause', () => clearInterval(ticker));

    // نحمّل الملف كاملاً في الذاكرة: القفز يصير فورياً (حتى مع خوادم لا تدعمه) ويُعاد استعماله في التحليل
    (async () => {
      for (let n = 0; n < sources.length; n++) {
        let bytes = null;
        try {
          bytes = await readAdhanAudioBytes(sources[n]);
        } catch (e) {
          // الرابط التالي
        }
        if (closed) return;
        if (bytes && bytes.byteLength > 20000) {
          audioBytes = bytes;
          sourceIndex = n - 1; // إن رفض المشغّل النسخة المحمّلة نرجع إلى الرابط نفسه
          blobUrl = URL.createObjectURL(new Blob([bytes]));
          player.src = blobUrl;
          return;
        }
      }
      player.src = sources[0];
    })();

    fajr.addEventListener('change', () => {
      if (!ready) return;
      touched = true;
      if (fajr.checked && starts.length === 12) {
        const from = starts[9];
        const gap = (starts[10] - from) / 3;
        starts.splice(10, 0, tenth(from + gap), tenth(from + gap * 2));
      } else if (!fajr.checked && starts.length === 14) {
        starts.splice(10, 2);
      }
      cursor = Math.min(cursor, starts.length);
      render();
    });
    box.querySelector('[data-next]').addEventListener('click', () => {
      if (!ready || player.paused) {
        App.showToast('شغّل الصوت أولاً', 'warn');
        return;
      }
      if (cursor >= starts.length) {
        App.showToast('سُجلت كل العبارات، اضغط على أي عبارة لإعادتها', 'info');
        return;
      }
      touched = true;
      starts[cursor] = limit(player.currentTime);
      rows.querySelectorAll('.mz-sync-time')[cursor].value = starts[cursor];
      cursor++;
      mark();
      const next = rows.querySelectorAll('.mz-sync-row')[cursor];
      if (next) next.scrollIntoView({ block: 'nearest' });
    });
    rows.addEventListener('click', (e) => {
      const row = e.target.closest('.mz-sync-row');
      const btn = e.target.closest('button');
      if (!row || !btn) return;
      const i = Number(row.dataset.i);
      if (!btn.hasAttribute('data-pick')) {
        touched = true;
        starts[i] = limit(starts[i] + Number(btn.dataset.step));
        row.querySelector('.mz-sync-time').value = starts[i];
      }
      playFrom(i); // نسمع النتيجة مباشرة
    });
    rows.addEventListener('change', (e) => {
      const row = e.target.closest('.mz-sync-row');
      if (!row) return;
      const i = Number(row.dataset.i);
      touched = true;
      starts[i] = limit(e.target.value);
      e.target.value = starts[i];
      mark();
    });

    // الإغلاق أو زر الرجوع في أندرويد (يضيف hidden): نوقف الصوت ونزيل النافذة
    const release = () => {
      closed = true;
      clearInterval(ticker);
      observer.disconnect();
      player.pause();
      player.removeAttribute('src');
      player.load();
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      audioBytes = null;
    };
    const observer = new MutationObserver(() => {
      if (!wrap.classList.contains('hidden')) return;
      release();
      wrap.remove();
    });
    observer.observe(wrap, { attributes: true, attributeFilter: ['class'] });
    done.then(release);
  }

  // ----- إدارة صور شاشة الأذان -----
  let adhanThemesAdminOpen = false;

  function renderAdhanThemesAdmin() {
    const box = document.querySelector('#mzThemesAdmin [data-themes]');
    if (!box || !adminMode || !adhanThemesAdminOpen) return;
    box.innerHTML = getAdhanThemes()
      .scenes.map(
        (scene, i) => `
          <div class="mz-theme">
            <strong>${i + 1}. ${escapeHtml(ADHAN_SCENES[i].title)} (${scene.images.length})</strong>
            <div class="mz-theme-grid">
              ${scene.images
                .map(
                  (img, n) => `
                    <figure>
                      <img loading="lazy" alt="صورة ${n + 1}" src="${escapeHtml(img.url.replace('?width=1280', '?width=330'))}" />
                      <button type="button" class="mz-admin-del" data-theme-del="${i}" data-url="${escapeHtml(img.url)}">🗑️ حذف</button>
                    </figure>`
                )
                .join('')}
            </div>
            <button type="button" class="btn-outline-gold btn-sm" data-theme-add="${i}">➕ رفع صور من هاتفي (يدعم اختيار عدة صور معاً)</button>
          </div>`
      )
      .join('');
  }

  // مثل قائمة المؤذنين: نقرأ الملف من GitHub، نعدّله، ثم نكتبه، مع محاولة ثانية عند التعارض
  async function updateAdhanThemes(mutate, message) {
    for (let attempt = 0; attempt < 2; attempt++) {
      let sha;
      let current = null;
      try {
        const file = await githubRequest('GET', ADHAN_THEMES_PATH);
        sha = file.sha;
        const bytes = Uint8Array.from(atob(String(file.content || '').replace(/\s/g, '')), (c) => c.charCodeAt(0));
        current = parseAdhanThemes(JSON.parse(new TextDecoder('utf-8').decode(bytes)));
        if (!current) throw new Error('ملف adhan-themes.json في المستودع تالف، أصلحه أولاً');
      } catch (e) {
        if (e.status !== 404) throw e;
      }
      if (!current) current = JSON.parse(JSON.stringify(getAdhanThemes()));
      mutate(current.scenes, current);
      const next = { updatedAt: Math.max(Date.now(), current.updatedAt + 1, getAdhanThemes().updatedAt + 1), scenes: current.scenes, style: current.style };
      try {
        await githubRequest('PUT', ADHAN_THEMES_PATH, {
          message: `${message} [skip ci]`,
          branch: CLOUD_BRANCH,
          sha,
          content: bytesToBase64(new TextEncoder().encode(`${JSON.stringify(next, null, 2)}\n`))
        });
        adoptAdhanThemes(next);
        return;
      } catch (e) {
        if (attempt > 0 || (e.status !== 409 && e.status !== 422)) throw e;
      }
    }
  }

  // العرض حتى 1440 بكسل، والصور الأفقية تبقى حتى 1920 (الشاشة طولية فتحتاج ارتفاعاً كافياً)، JPEG بجودة 0.90
  async function compressAdhanImage(file) {
    const src = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('صيغة الصورة غير مدعومة'));
        el.src = src;
      });
      if (img.naturalWidth < 800 && img.naturalHeight < 800) throw new Error('الصورة صغيرة جداً (أقل من 800 بكسل)');
      // نضمن ألا يقل العرض عن 800 كي لا ترفضها شاشة الأذان
      const fit = Math.max(1440 / img.naturalWidth, 1920 / Math.max(img.naturalWidth, img.naturalHeight));
      const scale = Math.max(Math.min(1, fit), Math.min(1, 800 / img.naturalWidth));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(800, Math.round(img.naturalWidth * scale));
      canvas.height = Math.round((img.naturalHeight * canvas.width) / img.naturalWidth);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      if (!blob) throw new Error('تعذر ضغط الصورة');
      return new Uint8Array(await blob.arrayBuffer());
    } finally {
      URL.revokeObjectURL(src);
    }
  }

  async function removeAdhanImageFile(path, sha) {
    const fileSha = sha || (await githubRequest('GET', path)).sha;
    await githubRequest('DELETE', path, { message: 'حذف صورة من شاشة الأذان [skip ci]', branch: CLOUD_BRANCH, sha: fileSha });
  }

  async function publishAdhanImages(sceneIndex, files, onProgress) {
    const uploaded = [];
    const failed = [];
    for (let n = 0; n < files.length; n++) {
      onProgress(n + 1);
      try {
        const bytes = await compressAdhanImage(files[n]);
        const path = `${ADHAN_UPLOAD_DIR}${ADHAN_SCENE_IDS[sceneIndex]}_${Date.now().toString(36)}_${n}.jpg`;
        const res = await githubRequest('PUT', path, {
          message: 'إضافة صورة لشاشة الأذان [skip ci]',
          branch: CLOUD_BRANCH,
          content: bytesToBase64(bytes)
        });
        uploaded.push({ url: `https://raw.githubusercontent.com/${CLOUD_REPO}/${CLOUD_BRANCH}/${path}`, file: path, sha: res.content.sha });
      } catch (e) {
        failed.push(`${files[n].name}: ${e.message}`);
        if (e.status === 401 || e.status === 403) break;
      }
    }
    if (!uploaded.length) throw new Error(failed[0] || 'لم تُرفع أي صورة');
    try {
      await updateAdhanThemes((scenes) => {
        uploaded.forEach(({ url, file }) => scenes[sceneIndex].images.push({ url, file }));
      }, `تحديث صور الأذان: إضافة ${uploaded.length}`);
    } catch (e) {
      // فشل تحديث القائمة: لا نترك ملفات يتيمة في المستودع
      for (const item of uploaded) {
        try {
          await removeAdhanImageFile(item.file, item.sha);
        } catch (e2) {
          // يبقى الملف غير مستعمل
        }
      }
      throw e;
    }
    return { count: uploaded.length, failed };
  }

  function openAdhanImagesDialog(sceneIndex) {
    if (!adminMode || adminBusy) return;
    if (!getAdminToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
      return;
    }
    openAdminModal({
      title: `رفع صور: ${ADHAN_SCENES[sceneIndex].title}`,
      bodyHtml: `
        <input class="mz-admin-input" data-images type="file" accept="image/*" multiple />
        <span class="small-muted" data-status>الصور تُنشر في مستودع عام ويراها الجميع. ارفع ما لك حق نشره.</span>
      `,
      okText: 'نشر للجميع',
      onOk: async (wrap) => {
        const files = Array.from(wrap.querySelector('[data-images]').files || []);
        if (!files.length) {
          App.showToast('اختر صورة واحدة على الأقل', 'warn');
          return false;
        }
        const status = wrap.querySelector('[data-status]');
        adminBusy = true;
        try {
          const result = await publishAdhanImages(sceneIndex, files, (n) => {
            status.textContent = `جاري رفع الصورة ${n} من ${files.length}... لا تغلق التطبيق`;
          });
          if (result.failed.length) App.showToast(`نُشرت ${result.count} وتعذرت ${result.failed.length}: ${result.failed[0]}`, 'warn');
          else App.showToast(`✓ نُشرت ${result.count} صورة للجميع (قد تظهر عندهم خلال دقائق)`, 'success');
          publishAnnouncement({
            title: '🖼️ صور جديدة في شاشة الأذان',
            details: `أُضيفت ${result.count} صورة إلى واجهة «${ADHAN_SCENES[sceneIndex].title}».`,
            section: 'adhan'
          });
          return true;
        } catch (e) {
          App.showToast(`تعذر النشر: ${e.message}`, 'warn');
          return false;
        } finally {
          adminBusy = false;
        }
      }
    });
  }

  async function confirmDeleteAdhanImage(sceneIndex, url) {
    if (!adminMode || adminBusy) return;
    if (!getAdminToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
      return;
    }
    const image = getAdhanThemes().scenes[sceneIndex].images.find((img) => img.url === url);
    if (!image) return;
    await openAdminModal({
      title: '⚠️ حذف صورة من الجميع',
      bodyHtml: `<img alt="" style="width:100%;border-radius:10px;" src="${escapeHtml(url.replace('?width=1280', '?width=330'))}" /><p>ستُحذف هذه الصورة من شاشة الأذان عند <b>جميع المشتركين</b>.</p>`,
      okText: 'نعم، احذف',
      onOk: async () => {
        adminBusy = true;
        try {
          await updateAdhanThemes((scenes) => {
            scenes[sceneIndex].images = scenes[sceneIndex].images.filter((img) => img.url !== url);
          }, 'تحديث صور الأذان: حذف صورة');
          if (image.file) {
            try {
              await removeAdhanImageFile(image.file);
            } catch (e) {
              App.showToast('حُذفت من القائمة، وتعذر حذف الملف من المستودع', 'warn');
              return true;
            }
          }
          App.showToast('✓ تم الحذف للجميع', 'success');
          return true;
        } catch (e) {
          App.showToast(`تعذر الحذف: ${e.message}`, 'warn');
          return false;
        } finally {
          adminBusy = false;
        }
      }
    });
  }

  async function githubRequest(method, path, body) {
    const token = getAdminToken();
    if (!token) throw new Error('احفظ مفتاح GitHub أولاً');
    const query = method === 'GET' ? `?ref=${CLOUD_BRANCH}&t=${Date.now()}` : '';
    const res = await fetch(`https://api.github.com/repos/${CLOUD_REPO}/contents/${path}${query}`, {
      method,
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) {
      const reasons = {
        401: 'مفتاح GitHub غير صحيح أو منتهي',
        403: 'المفتاح لا يملك صلاحية الكتابة على المستودع',
        404: 'غير موجود أو المفتاح لا يصل إلى المستودع',
        409: 'تعارض مع تعديل آخر، أعد المحاولة',
        422: 'رفض GitHub الطلب، أعد المحاولة'
      };
      const err = new Error(reasons[res.status] || `خطأ من GitHub (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  function bytesToBase64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin);
  }

  // يقرأ القائمة الحالية من GitHub (لا من الكاش)، يطبق التعديل، ثم يكتبها. عند التعارض يعيد المحاولة مرة
  async function updateCloudList(mutate, message) {
    for (let attempt = 0; attempt < 2; attempt++) {
      let sha;
      let current = null;
      try {
        const file = await githubRequest('GET', CLOUD_LIST_PATH);
        sha = file.sha;
        const bytes = Uint8Array.from(atob(String(file.content || '').replace(/\s/g, '')), (c) => c.charCodeAt(0));
        current = parseCloudList(JSON.parse(new TextDecoder('utf-8').decode(bytes)));
        // ملف موجود لكنه تالف: لا نكتب فوقه
        if (!current) throw new Error('ملف muezzins.json في المستودع تالف، أصلحه أولاً');
      } catch (e) {
        if (e.status !== 404) throw e;
      }
      if (!current) {
        current = {
          updatedAt: 0,
          muezzins: Object.entries(MUEZZIN_LIBRARY).map(([key, item]) => ({ key, label: item.label, url: item.url, fallbackUrl: item.fallbackUrl, timing: muezzinTimings.get(key), published: muezzinPublished.has(key) }))
        };
      }
      const next = {
        updatedAt: Math.max(Date.now(), current.updatedAt + 1, cloudUpdatedAt + 1),
        muezzins: mutate(current.muezzins)
      };
      try {
        await githubRequest('PUT', CLOUD_LIST_PATH, {
          message,
          branch: CLOUD_BRANCH,
          sha,
          content: bytesToBase64(new TextEncoder().encode(`${JSON.stringify(next, null, 2)}\n`))
        });
        await adoptCloudList(next);
        return;
      } catch (e) {
        if (attempt > 0 || (e.status !== 409 && e.status !== 422)) throw e;
      }
    }
  }

  function detectAudioExtension(bytes) {
    if (!looksLikeAudioBytes(bytes, 20000)) return null;
    if (bytes[0] === 0x4f) return 'ogg';
    if (bytes[4] === 0x66 && bytes[5] === 0x74) return 'm4a';
    return 'mp3';
  }

  async function publishMuezzin(name, file) {
    if (file.size > ADMIN_MAX_FILE_BYTES) throw new Error('الملف أكبر من 15 ميغابايت');
    const bytes = new Uint8Array(await file.arrayBuffer());
    const ext = detectAudioExtension(bytes);
    if (!ext) throw new Error('الملف ليس صوتاً مدعوماً (mp3 / m4a / ogg)');

    const key = `cloud_${Date.now().toString(36)}`;
    const path = `${CLOUD_AUDIO_PATH}${key}.${ext}`;
    const uploaded = await githubRequest('PUT', path, {
      message: `إضافة أذان: ${name}`,
      branch: CLOUD_BRANCH,
      content: bytesToBase64(bytes)
    });
    const rawUrl = `https://raw.githubusercontent.com/${CLOUD_REPO}/${CLOUD_BRANCH}/${path}`;
    const commit = uploaded && uploaded.commit && uploaded.commit.sha;
    // jsDelivr يرسل نوع الملف الصوتي الصحيح، ورابط raw احتياطي
    const url = commit ? `https://cdn.jsdelivr.net/gh/${CLOUD_REPO}@${commit}/${path}` : rawUrl;
    try {
      await updateCloudList(
        (list) => list.concat({ key, label: name, url, fallbackUrl: rawUrl, file: path }),
        `تحديث قائمة المؤذنين: إضافة ${name}`
      );
    } catch (e) {
      // فشل تحديث القائمة: لا نترك ملفاً يتيماً في المستودع
      try {
        await githubRequest('DELETE', path, { message: `تراجع عن رفع: ${name}`, branch: CLOUD_BRANCH, sha: uploaded.content.sha });
      } catch (e2) {
        // يبقى الملف غير مستعمل
      }
      throw e;
    }
  }

  function openUploadDialog() {
    if (adminBusy) return;
    if (!getAdminToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
      return;
    }
    openAdminModal({
      title: 'رفع صوت مؤذن للجميع',
      bodyHtml: `
        <input class="mz-admin-input" data-name type="text" maxlength="80" placeholder="اسم المؤذن" />
        <input class="mz-admin-input" data-file type="file" accept=".mp3,audio/*" />
        <span class="small-muted">ارفع ملفاً نظيفاً بلا إعلانات ولك الحق في نشره.</span>
      `,
      okText: 'نشر للجميع',
      onOk: async (wrap) => {
        const name = cleanMuezzinName(wrap.querySelector('[data-name]').value);
        const file = wrap.querySelector('[data-file]').files[0];
        if (!name || !file) {
          App.showToast('اكتب اسم المؤذن واختر ملف الصوت', 'warn');
          return false;
        }
        adminBusy = true;
        App.showToast('جاري الرفع والنشر... لا تغلق التطبيق', 'info');
        try {
          await publishMuezzin(name, file);
          App.showToast('✓ تم النشر لجميع المشتركين (قد يظهر عندهم خلال دقائق)', 'success');
          publishAnnouncement({
            title: '🕌 صوت أذان جديد',
            details: `أُضيف المؤذن «${name}» إلى مكتبة المؤذنين.`,
            section: 'adhan'
          });
          return true;
        } catch (e) {
          App.showToast(`تعذر النشر: ${e.message}`, 'warn');
          return false;
        } finally {
          adminBusy = false;
        }
      }
    });
  }

  async function confirmDeleteCloudMuezzin(key) {
    const item = MUEZZIN_LIBRARY[key];
    if (!adminMode || adminBusy || !item || isBundledMuezzin(key)) return;
    if (!getAdminToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً', 'warn');
      return;
    }
    await openAdminModal({
      title: '⚠️ تأكيد الحذف من الجميع',
      bodyHtml: `<p>سيُحذف «${escapeHtml(item.label)}» من قائمة <b>جميع المشتركين</b>، ويُحذف ملفه المرفوع من المستودع إن وُجد. لا يمكن التراجع من داخل التطبيق.</p>`,
      okText: 'نعم، احذف',
      onOk: async () => {
        adminBusy = true;
        try {
          let filePath = null;
          await updateCloudList((list) => {
            const found = list.find((m) => m.key === key);
            filePath = (found && found.file) || null;
            return list.filter((m) => m.key !== key);
          }, `تحديث قائمة المؤذنين: حذف ${item.label}`);
          if (filePath) {
            try {
              const file = await githubRequest('GET', filePath);
              await githubRequest('DELETE', filePath, { message: `حذف ملف أذان: ${item.label}`, branch: CLOUD_BRANCH, sha: file.sha });
            } catch (e) {
              App.showToast('حُذف من القائمة، وتعذر حذف الملف من المستودع', 'warn');
              return true;
            }
          }
          App.showToast('✓ تم الحذف من قائمة جميع المشتركين', 'success');
          return true;
        } catch (e) {
          App.showToast(`تعذر الحذف: ${e.message}`, 'warn');
          return false;
        } finally {
          adminBusy = false;
        }
      }
    });
  }

  // أزرار صف مؤذن في لوحة المكتبة: التحميل كالمعتاد، ومعه زر الحذف من الجميع في وضع المشرف فقط
  function muezzinLibraryActionsHtml(key) {
    const controls = muezzinDownloadControlsHtml(key);
    if (!adminMode) return controls;
    const sync = `<button type="button" class="btn-outline-gold btn-sm" data-mz-admin-sync="${key}">⏱️ ضبط / تعديل التزامن${muezzinTimings.has(key) ? ' ✓' : ''} ${muezzinPublished.has(key) ? '👁️ منشور' : '🙈 مخفي'}</button>`;
    if (isBundledMuezzin(key)) return `${controls} ${sync}`;
    return `${controls} ${sync} <button type="button" class="mz-admin-del" data-mz-admin-del="${key}">🗑️ حذف من الجميع</button>`;
  }

  // ==================== الصوت المحلي داخل التطبيق (www/audio/) ====================
  // يُنزّل build.yml الأصوات الأساسية الخمسة (BUNDLED_NATIVE_SOUNDS) وصوت التكبير أثناء البناء ويحفظها في www/audio/{المفتاح}.mp3 مع manifest.json،
  // فتُشغَّل من داخل التطبيق فوراً وبلا إنترنت. باقي المؤذنين يحمّلهم المستخدم بزر «تحميل» إلى IndexedDB. الروابط البعيدة في MUEZZIN_LIBRARY تبقى احتياطاً فقط
  // (مثل المعاينة في المتصفح حيث لا يوجد المجلد المحلي).
  const LOCAL_AUDIO_DIR = 'audio/';
  const LOCAL_TAKBEER_FILE = `${LOCAL_AUDIO_DIR}takbeer.mp3`;
  let localAudioManifest = null; // { adhan: Set(مفاتيح), takbeer: boolean, remote: {مفتاح: رابط مباشر نجح وقت البناء} } أو null إن لم يوجد manifest

  async function loadLocalAudioManifest() {
    try {
      const res = await fetch(`${LOCAL_AUDIO_DIR}manifest.json`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && Array.isArray(data.adhan)) {
        const remote = {};
        if (data.remote && typeof data.remote === 'object') {
          Object.keys(data.remote).forEach((k) => {
            const u = data.remote[k];
            if (typeof u === 'string' && /^https:\/\//i.test(u)) remote[k] = u;
          });
        }
        localAudioManifest = { adhan: new Set(data.adhan), takbeer: data.takbeer === true, remote };
      }
    } catch (e) {
      localAudioManifest = null;
    }
  }
  const localAudioReady = loadLocalAudioManifest();

  function localAdhanUrl(key) {
    return `${LOCAL_AUDIO_DIR}${key}.mp3`;
  }

  // true = الملف المحلي موجود، false = غير موجود، null = غير معروف (لا manifest، نجرّبه ثم نعود للرابط البعيد)
  function isLocalAdhanKnown(key) {
    if (!localAudioManifest) return null;
    return localAudioManifest.adhan.has(key);
  }

  function isLocalTakbeerKnown() {
    if (!localAudioManifest) return null;
    return localAudioManifest.takbeer === true;
  }

  // ملفات mp3 مباشرة (لا صفحات PHP) لكل مؤذن بعينه، تُجرَّب بعد الملف المحلي وقبل رابط المؤذن في المكتبة: { مفتاح_المؤذن: ['https://....mp3'] }
  // لا يوجد رابط احتياطي موحّد لكل المؤذنين (كان a1.mp3 يجعل الصوت يبدو ثابتاً مهما اختار المستخدم)،
  // فلا يُضاف هنا إلا ملف يخص المؤذن المسمّى فعلاً.
  const MUEZZIN_DIRECT_MP3_URLS = {};
  // ملفات mp3 مباشرة لصوت التكبير البشري (بعد الملف المحلي)
  const TAKBIR_DIRECT_MP3_URLS = [
    'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds/Athan%20Makkah.mp3',
    'https://archive.org/download/Athan_Mawsoa_mp3/051-1.mp3',
    'https://cdn.aladhan.com/audio/adhans/a1.mp3'
  ];

  // روابط تشغيل أذان مؤذن: للأصوات الأساسية المدمجة الملف المحلي داخل audio/ أولاً دائماً (حتى لو غاب manifest.json أو لم يذكره)،
  // ثم رابط المؤذن البعيد، ثم الروابط المباشرة الاحتياطية. أما المؤذن غير المدمج فملفه المحمّل في IndexedDB يُضاف أولاً في playAdhanForPrayer
  // ثم الروابط البعيدة (بلا محاولة ملف محلي غير موجود أصلاً)
  function getAdhanUrlCandidates(key) {
    const realKey = MUEZZIN_LIBRARY[key] ? key : 'makkah_mulla';
    const lib = MUEZZIN_LIBRARY[realKey];
    const out = [];
    if (isBundledMuezzin(realKey)) out.push(localAdhanUrl(realKey));
    (MUEZZIN_DIRECT_MP3_URLS[realKey] || []).forEach((u) => {
      if (u && !out.includes(u)) out.push(u);
    });
    out.push(lib.url);
    // الرابط المباشر (https) الذي نجح تنزيله فعلاً أثناء البناء لهذا المؤذن بالذات — مسجّل في manifest.json
    const verifiedRemote = localAudioManifest && localAudioManifest.remote ? localAudioManifest.remote[realKey] : null;
    if (verifiedRemote && !out.includes(verifiedRemote)) out.push(verifiedRemote);
    if (lib.fallbackUrl && !out.includes(lib.fallbackUrl)) out.push(lib.fallbackUrl);
    return out;
  }

  // ==================== تحميل المؤذنين غير المدمجين إلى ذاكرة التطبيق (IndexedDB) ====================
  // زر «⬇️ تحميل الصوت» يحفظ ملف المؤذن في IndexedDB (بالمعرّف muezzin_{المفتاح}) فيعمل بعدها بلا إنترنت،
  // ويتحول الزر إلى «✓ محمّل (يعمل بدون إنترنت)» مع زر حذف. فهرس صغير في localStorage يتتبّع المحمّل دون قراءة الملفات الكبيرة.
  const MUEZZIN_DL_INDEX_KEY = 'mihrab_muezzin_downloads_v1';
  const MUEZZIN_DL_PREFIX = 'muezzin_';
  const muezzinDownloading = new Set();

  function loadMuezzinDownloadIndex() {
    const raw = App.storage.get(MUEZZIN_DL_INDEX_KEY, {});
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  }

  // مؤذنون تغيّر ملفهم (كان المصدر القديم يحوي إعلاناً): أي نسخة حُمّلت من الرابط القديم لا تُعتمد، ويظهر زر التحميل من جديد
  const REPLACED_SOURCE_KEYS = [
    'zuhair_taresh', 'hamza_halabi', 'abdulkareem_gbary', 'albhloal', 'damardash_hail', 'abu_makarim', 'yasser_houri',
    'ahmad_batal', 'riyad_jazairi', 'said_mahr', 'ibrahim_jabar', 'mustapha_waleed', 'muhammad_tookhi',
    'maroosh_morocco', 'adam_bousakhra', 'ahmad_ali_murtadha'
  ];

  function isMuezzinDownloaded(key) {
    if (isBundledMuezzin(key)) return false;
    const info = loadMuezzinDownloadIndex()[key];
    if (!info) return false;
    if (REPLACED_SOURCE_KEYS.includes(key) && info.url !== MUEZZIN_LIBRARY[key]?.url) return false;
    return true;
  }

  function setMuezzinDownloaded(key, info) {
    const idx = loadMuezzinDownloadIndex();
    if (info) idx[key] = info;
    else delete idx[key];
    App.storage.set(MUEZZIN_DL_INDEX_KEY, idx);
  }

  // بايتات الملف الصوتي: CapacitorHttp الأصلي أولاً (بلا CORS وبترويسات صحيحة) ثم fetch احتياطاً
  async function fetchAudioBytesForDownload(url) {
    if (!url || !/^https?:\/\//i.test(url)) return null;
    const http = getCapacitorHttpPlugin();
    if (http && typeof http.get === 'function') {
      try {
        let referer = 'https://cdn.jsdelivr.net/';
        try {
          referer = `${new URL(url).origin}/`;
        } catch (e) {
          // نُبقي المرجع الافتراضي
        }
        const res = await http.get({
          url,
          responseType: 'blob',
          headers: { 'User-Agent': NATIVE_AUDIO_UA, Accept: 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8', Referer: referer },
          connectTimeout: 20000,
          readTimeout: 120000
        });
        if (res && typeof res.status === 'number' && res.status >= 200 && res.status < 300 && typeof res.data === 'string' && res.data.length > 100) {
          const bin = atob(res.data.replace(/^data:[^,]*,/, ''));
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          if (looksLikeAudioBytes(bytes, 20000)) return bytes;
        }
      } catch (e) {
        // ننتقل إلى fetch
      }
    }
    try {
      const res = await fetch(url, { mode: 'cors' });
      if (res && res.ok) {
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (looksLikeAudioBytes(bytes, 20000)) return bytes;
      }
    } catch (e) {
      // فشل هذا الرابط
    }
    return null;
  }

  async function downloadMuezzinAudio(key) {
    const lib = MUEZZIN_LIBRARY[key];
    if (!lib || isBundledMuezzin(key) || muezzinDownloading.has(key)) return false;
    muezzinDownloading.add(key);
    refreshMuezzinDownloadUI();
    App.showToast(`جاري تحميل صوت: ${lib.label}`, 'info');
    try {
      const urls = [lib.url];
      if (lib.fallbackUrl && lib.fallbackUrl !== lib.url) urls.push(lib.fallbackUrl);
      let bytes = null;
      for (const u of urls) {
        bytes = await fetchAudioBytesForDownload(u);
        if (bytes) break;
      }
      if (!bytes) {
        App.showToast('تعذّر تحميل هذا الصوت، تحقق من الإنترنت وأعد المحاولة', 'warn');
        return false;
      }
      const blob = new Blob([bytes], { type: 'audio/mpeg' });
      let file;
      try {
        file = new File([blob], `${key}.mp3`, { type: 'audio/mpeg' });
      } catch (e) {
        file = blob;
        file.name = `${key}.mp3`;
      }
      await App.audioDB.saveAudioFile(`${MUEZZIN_DL_PREFIX}${key}`, file);
      setMuezzinDownloaded(key, { bytes: bytes.length, at: Date.now(), url: lib.url });
      App.showToast('✓ تم تحميل الصوت وهو يعمل الآن بدون إنترنت', 'success');
      return true;
    } catch (e) {
      App.showToast('تعذّر حفظ الصوت في ذاكرة التطبيق', 'warn');
      return false;
    } finally {
      muezzinDownloading.delete(key);
      refreshMuezzinDownloadUI();
    }
  }

  async function deleteDownloadedMuezzin(key) {
    try {
      await App.audioDB.deleteAudioFile(`${MUEZZIN_DL_PREFIX}${key}`);
    } catch (e) {
      // لا ملف محفوظ: نمسح الفهرس فقط
    }
    setMuezzinDownloaded(key, null);
    if (previewingPrayerKey && adhanSettings[previewingPrayerKey]?.source === key) stopAdhanPreview();
    App.showToast('تم حذف الصوت المحمّل من ذاكرة التطبيق', 'info');
    refreshMuezzinDownloadUI();
  }

  // رابط الملف المحمّل (Blob محلي من IndexedDB) أو null
  async function getDownloadedMuezzinUrl(key) {
    if (!isMuezzinDownloaded(key)) return null;
    try {
      const saved = await App.audioDB.getAudioUrl(`${MUEZZIN_DL_PREFIX}${key}`);
      if (saved && saved.url) return saved.url;
    } catch (e) {
      // السجل مفقود
    }
    // الفهرس يقول محمّل لكن الملف غير موجود فعلاً: نصحّح الفهرس
    setMuezzinDownloaded(key, null);
    return null;
  }

  function muezzinOptionLabel(key, item) {
    if (isBundledMuezzin(key)) return `✓ ${item.label} — مدمج`;
    if (isMuezzinDownloaded(key)) return `✓ ${item.label} — محمّل`;
    return `⬇️ ${item.label}`;
  }

  // حالة وأزرار مؤذن واحد (للبطاقة وللوحة المكتبة)
  function muezzinDownloadControlsHtml(key) {
    if (isBundledMuezzin(key)) {
      return '<span class="mz-state ok">✓ مدمج داخل التطبيق (يعمل بدون إنترنت)</span>';
    }
    if (muezzinDownloading.has(key)) {
      return '<span class="mz-state">⏳ جارٍ التحميل...</span> <button type="button" class="btn-outline-gold btn-sm" disabled>⏳ تحميل...</button>';
    }
    if (isMuezzinDownloaded(key)) {
      return `<span class="mz-state ok">✓ محمّل (يعمل بدون إنترنت)</span> <button type="button" class="btn-outline-gold btn-sm" data-mz-del="${key}">🗑 حذف</button>`;
    }
    return `<button type="button" class="btn-royal-gold btn-sm" data-mz-dl="${key}">⬇️ تحميل الصوت</button>`;
  }

  function ensureMuezzinDownloadStyles() {
    if (document.getElementById('mihrabMuezzinDlStyle')) return;
    const st = document.createElement('style');
    st.id = 'mihrabMuezzinDlStyle';
    st.textContent = `
      .muezzin-dl-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin: 6px 0; }
      .mz-state { font-size: 0.74rem; font-weight: 700; opacity: 0.85; }
      .mz-state.ok { color: #5fd38d; opacity: 1; }
      .muezzin-library-panel { margin-top: 12px; border: 1px solid rgba(212,175,55,0.35); border-radius: 14px; padding: 10px 12px; background: rgba(255,255,255,0.04); }
      .muezzin-library-panel > summary { cursor: pointer; color: #d4af37; font-weight: 800; }
      .mz-lib-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 8px 0; border-top: 1px solid rgba(255,255,255,0.08); }
      .mz-lib-item:first-of-type { border-top: 0; }
      .mz-lib-name { flex: 1 1 180px; font-size: 0.8rem; line-height: 1.5; }
      .mz-lib-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    `;
    document.head.appendChild(st);
  }

  function muezzinLibraryPanelHtml() {
    const items = Object.entries(MUEZZIN_LIBRARY)
      .map(
        ([k, item]) => `
          <div class="mz-lib-item" data-mz-key="${k}">
            <span class="mz-lib-name">${escapeHtml(item.label)}</span>
            <span class="mz-lib-actions">${muezzinLibraryActionsHtml(k)}</span>
          </div>`
      )
      .join('');
    return `
      <summary>⬇️ مكتبة المؤذنين — تحميل الأصوات للاستخدام بدون إنترنت (${App.toArabicDigits(Object.keys(MUEZZIN_LIBRARY).length)} صوتاً)</summary>
      ${items}
    `;
  }

  // يحدّث كل ما يعرض حالة التحميل: نصوص القوائم، صفوف البطاقات، ولوحة المكتبة
  function refreshMuezzinDownloadUI() {
    document.querySelectorAll('.prayer-muezzin-select').forEach((sel) => {
      Array.from(sel.options).forEach((opt) => {
        const item = MUEZZIN_LIBRARY[opt.value];
        if (item) opt.textContent = muezzinOptionLabel(opt.value, item);
      });
    });
    document.querySelectorAll('.muezzin-dl-row').forEach((row) => {
      const card = row.closest('.prayer-studio-card');
      const sel = card ? card.querySelector('.prayer-muezzin-select') : null;
      const key = sel ? sel.value : '';
      if (MUEZZIN_LIBRARY[key]) {
        row.classList.remove('hidden');
        row.innerHTML = muezzinDownloadControlsHtml(key);
      } else {
        row.classList.add('hidden');
        row.innerHTML = '';
      }
    });
    document.querySelectorAll('.mz-lib-item').forEach((row) => {
      const actions = row.querySelector('.mz-lib-actions');
      if (actions) actions.innerHTML = muezzinLibraryActionsHtml(row.dataset.mzKey);
    });
  }

  // تخزين الصوت البعيد مسبقاً لا معنى له إن كان الملف موجوداً محلياً
  function cacheAdhanRemoteIfNeeded(key) {
    const lib = MUEZZIN_LIBRARY[key];
    if (!lib || !lib.url) return;
    if (isLocalAdhanKnown(key) === true || isMuezzinDownloaded(key)) return;
    cacheUrlInBackground(ADHAN_CACHE_NAME, lib.url);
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

  // النقطة 1: 6 صور بانورامية فوتوغرافية حقيقية عالية الدقة للكعبة المشرفة والحرم المكي + نسخة احتياطية مدمجة
  const PHOTO_KAABA_CLOSEUP =
    'https://upload.wikimedia.org/wikipedia/commons/8/89/The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg';

  const PANORAMA_PRESETS = {
    day: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Masjid_al-Haram.JPG',
      kaabaUrl: PHOTO_KAABA_CLOSEUP
    },
    sunset: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/79/The_Kaaba_during_Hajj.jpg',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Kaaba%2C_Masjid_Al-Haram%2C_Mecca%2C_Saudi_Arabia_-_panoramio.jpg'
    },
    night: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/The_Kaaba_during_Hajj_%28edited%29.jpg',
      kaabaUrl: PHOTO_KAABA_CLOSEUP
    },
    mataf: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/89/The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg',
      kaabaUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Masjid_al-Haram.JPG'
    },
    fajr: {
      bgUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Kaaba%2C_Masjid_Al-Haram%2C_Mecca%2C_Saudi_Arabia_-_panoramio.jpg',
      kaabaUrl: PHOTO_KAABA_CLOSEUP
    },
    offline: {
      bgUrl: OFFLINE_FALLBACK_PANORAMA,
      kaabaUrl: OFFLINE_FALLBACK_KAABA_SVG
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
      Asr: { enabled: true, source: 'abdulbasit', customName: '', volume: 80 },
      Maghrib: { enabled: true, source: 'alafasy', customName: '', volume: 80 },
      Isha: { enabled: true, source: 'qatami', customName: '', volume: 80 }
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

  // ==================== مصدر الأذان: أحد المسجدين المثبتين (أو التوقيت الفلكي) ====================
  const ADHAN_MOSQUE_KEY = 'mihrab_adhan_mosque_uid';
  let adhanRescheduleTimer = null;

  function getAdhanMosque() {
    const uid = App.storage.get(ADHAN_MOSQUE_KEY, '');
    if (!uid) return null;
    return getSelectedMosquesList().find((m) => m && m.uid === uid) || null;
  }

  // أوقات مسجد الأذان ليوم معيّن، أو null إن لم تتوفر له أوقات Mawaqit
  function getAdhanMosqueTimes(mosque, date = new Date()) {
    const slug = mosque && mosque.mawaqit && mosque.mawaqit.slug;
    if (!slug) return null;
    const entry = loadMawaqitCache()[slug];
    if (!entry) return null;

    let day = mawaqitTimesForToday(entry, date);
    // أيام الجدولة القادمة لمسجد بلا تقويم محفوظ: نعتمد أوقات اليوم (تتجدد الجدولة يومياً)
    if (!day && date.getTime() > Date.now() && entry.tzOffset === date.getTimezoneOffset()) {
      day = mawaqitTimesForToday(entry, new Date());
    }
    if (!day || !day.times) return null;

    const times = { ...day.times };
    if (!times.Sunrise && rawTimings) times.Sunrise = rawTimings.Sunrise;
    if (date.getDay() === 5 && entry.jumua && !entry.jumuaAsDuhr) times.Dhuhr = entry.jumua;
    return times;
  }

  function getBaseTimings() {
    return getAdhanMosqueTimes(getAdhanMosque()) || rawTimings;
  }

  // يعيد حساب أوقات الأذان عند تغيّر مصدره، ويحدّث العرض ويعيد جدولة الإشعارات
  function syncAdhanSource() {
    if (App.storage.get(ADHAN_MOSQUE_KEY, '') && !getAdhanMosque()) {
      App.storage.set(ADHAN_MOSQUE_KEY, '');
    }
    if (!rawTimings) return;
    const next = applyAdhanOffsets(getBaseTimings());
    if (JSON.stringify(next) === JSON.stringify(currentTimings)) return;
    currentTimings = next;

    document.querySelectorAll('.prayer-studio-card').forEach((card) => {
      const el = card.querySelector('.prayer-time-display');
      if (el && currentTimings[card.dataset.prayer]) el.textContent = currentTimings[card.dataset.prayer];
    });
    updateNextPrayerCountdown();

    clearTimeout(adhanRescheduleTimer);
    adhanRescheduleTimer = setTimeout(() => autoRescheduleAdhanIfNeeded(true), 1500);
  }

  function updateHomeAdhanSourceLabel() {
    const el = document.getElementById('homeNextPrayerSource');
    if (!el) return;
    const m = getAdhanMosque();
    let text = 'الأذان حسب التوقيت الفلكي لموقعك';
    if (m) {
      text = getAdhanMosqueTimes(m)
        ? `الأذان على توقيت: ${m.name}`
        : '⚠ أوقات الجامع المعتمد غير متاحة الآن — الأذان على التوقيت الفلكي';
    }
    if (PRAYERS_KEYS.some((key) => getPrayerOffsetMinutes(key) !== 0)) text += ' (مع تعديلك بالدقائق)';
    if (el.textContent !== text) el.textContent = text;
  }

  function bindHomeMosqueActions() {
    document.addEventListener('click', (e) => {
      if (!e.target || !e.target.closest) return;
      if (e.target.closest('[data-mq-manage]')) {
        App.switchTab('mosques');
        return;
      }
      const btn = e.target.closest('[data-mq-adhan]');
      if (!btn) return;
      const uid = btn.getAttribute('data-mq-adhan');
      const m = getSelectedMosquesList().find((item) => item && item.uid === uid);
      if (!m) return;

      if (App.storage.get(ADHAN_MOSQUE_KEY, '') === uid) {
        App.storage.set(ADHAN_MOSQUE_KEY, '');
        App.showToast('عاد الأذان إلى التوقيت الفلكي لموقعك', 'info');
      } else {
        if (!getAdhanMosqueTimes(m)) {
          App.showToast(
            m.mawaqit && m.mawaqit.slug
              ? 'لم تصل أوقات هذا الجامع من Mawaqit بعد — أعد المحاولة بعد قليل'
              : 'هذا الجامع غير مرتبط بـ Mawaqit — اربطه من شاشة «الأذان» أولاً',
            'warn'
          );
          return;
        }
        App.storage.set(ADHAN_MOSQUE_KEY, uid);
        App.showToast(`يأذن الآن على توقيت "${m.name}"`, 'success');
      }
      renderSelectedMosquesEverywhere();
      updateHomeAdhanSourceLabel();
    });
  }

  // تحديث كل ما يعرض الأوقات بعد حفظ تعديل جديد (بطاقات الصلوات، الشريط الرئيسي، العد التنازلي، المساجد)
  function refreshDisplayedTimesAfterOffsetChange() {
    if (!rawTimings) return;
    currentTimings = applyAdhanOffsets(getBaseTimings());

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
    currentTimings = applyAdhanOffsets(getBaseTimings());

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
    updateHomeAdhanSourceLabel();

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

    // تمييز الصلاة القادمة في بطاقات المساجد يتم لكل مسجد حسب أوقاته الخاصة
    updateMosqueNextHighlights();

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
        triggerLiveAdhan(key);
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

  // ---------- تنزيل أصلي للصوت عبر CapacitorHttp ثم تشغيله كملف محلي مؤقت ----------
  // عنصر <audio> في WebView أندرويد قد يفشل مع الخوادم التي تعتمد على حماية المرجع (Referer) أو التحويلات ولا يرسل ترويسات متصفح عادي.
  // الاتصال الأصلي يرسل User-Agent وReferer صحيحين ويتبع التحويلات، فنحصل على بايتات mp3 فعلية ونشغّلها من Blob محلي.
  const nativeAudioBlobCache = new Map();
  const NATIVE_AUDIO_UA =
    'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';

  function looksLikeAudioBytes(bytes, minBytes) {
    if (!bytes || bytes.length < minBytes) return false;
    if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) return true; // ID3
    if (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0) return true; // إطار MPEG مباشر
    if (bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) return true; // OggS
    if (bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) return true; // ftyp (m4a)
    return false;
  }

  async function fetchAudioBlobUrlNative(url) {
    if (!url || !/^https?:\/\//i.test(url)) return null;
    if (nativeAudioBlobCache.has(url)) return nativeAudioBlobCache.get(url);
    const http = getCapacitorHttpPlugin();
    if (!http || typeof http.get !== 'function') return null;
    try {
      let referer = 'https://cdn.jsdelivr.net/';
      try {
        referer = `${new URL(url).origin}/`;
      } catch (e) {
        // نبقي المرجع الافتراضي
      }
      const res = await http.get({
        url,
        responseType: 'blob',
        headers: {
          'User-Agent': NATIVE_AUDIO_UA,
          Accept: 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8',
          Referer: referer
        },
        connectTimeout: 20000,
        readTimeout: 90000
      });
      if (!res || typeof res.status !== 'number' || res.status < 200 || res.status >= 300) return null;
      if (typeof res.data !== 'string' || res.data.length < 100) return null;
      const bin = atob(res.data.replace(/^data:[^,]*,/, ''));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      if (!looksLikeAudioBytes(bytes, 20000)) return null;
      const objUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
      nativeAudioBlobCache.set(url, objUrl);
      return objUrl;
    } catch (e) {
      return null;
    }
  }

  async function warmSelectedAdhanCaches() {
    await localAudioReady;
    const urls = new Set();
    // الأصوات الموجودة محلياً داخل التطبيق لا تحتاج أي تخزين مسبق من الشبكة
    if (isLocalAdhanKnown('makkah_mulla') !== true) urls.add(MUEZZIN_LIBRARY.makkah_mulla.url);
    PRAYERS_KEYS.forEach((key) => {
      const srcKey = adhanSettings[key]?.source;
      if (srcKey && srcKey !== 'custom' && MUEZZIN_LIBRARY[srcKey] && isLocalAdhanKnown(srcKey) !== true && !isMuezzinDownloaded(srcKey)) {
        urls.add(MUEZZIN_LIBRARY[srcKey].url);
      }
    });
    for (const u of urls) {
      cacheUrlInBackground(ADHAN_CACHE_NAME, u);
    }
  }

  // تخزين مسبق لمصغّرات الصور (لا الأصول كاملة الحجم) حتى تظهر البانوراما سريعاً وبلا إنترنت لاحقاً
  async function warmPanoramaImagesCache() {
    const urls = new Set();
    Object.values(PANORAMA_PRESETS).forEach((p) => {
      if (p.bgUrl && p.bgUrl.startsWith('http')) urls.add(buildWikimediaThumbCandidates(p.bgUrl, PANORAMA_THUMB_WIDTHS)[0]);
      if (p.kaabaUrl && p.kaabaUrl.startsWith('http')) urls.add(buildWikimediaThumbCandidates(p.kaabaUrl, KAABA_THUMB_WIDTHS)[0]);
    });
    for (const u of urls) {
      cacheUrlInBackground(PANORAMA_CACHE_NAME, u);
    }
  }

  // ==================== مشغّل الأذان الأصلي (أندرويد) ====================
  // أذان الإشعار العادي يُسكته أندرويد بمجرد ضغط أزرار الصوت. المشغّل الأصلي (MihrabAdhan) خدمة تشغّل الأذان على قناة
  // «المنبه» فتتحكم الأزرار بدرجة الصوت فقط، ولا يتوقف إلا بزر الإيقاف. إن لم يوجد (متصفح أو APK قديم) يبقى السلوك السابق.
  const NATIVE_ENGINE_KEY = 'mihrab_adhan_native_engine_v1';

  function getNativeAdhanPlugin() {
    return window.Capacitor?.Plugins?.MihrabAdhan || null;
  }

  async function getNativeAdhanStatus() {
    const plugin = getNativeAdhanPlugin();
    if (!plugin) return null;
    try {
      return await plugin.status();
    } catch (e) {
      return null;
    }
  }

  // وقت الأذان: إن كانت الخدمة الأصلية تشغّله نتابعه فقط، وإلا نشغّله داخل التطبيق ما دام ظاهراً
  async function triggerLiveAdhan(prayerKey) {
    const status = await getNativeAdhanStatus();
    if (status) {
      if (status.playing) {
        followNativeAdhan(status);
        return;
      }
      if (!status.appVisible) return; // في الخلفية: المنبه الأصلي هو المسؤول
      // أوقفه المستخدم من الإشعار قبل قليل: لا نعيده
      if (status.startedAt && Date.now() - status.startedAt < 90000) return;
    }
    playAdhanForPrayer(prayerKey, false);
  }

  // ==================== شاشة الأذان التفاعلية بملء الشاشة ====================
  const ADHAN_SCREEN_KEY = 'mihrab_adhan_fullscreen_v1';
  const ADHAN_SCENE_KEY = 'mihrab_adhan_scene_index_v1';
  const ADHAN_FALLBACK_DURATION = 210; // ثانية، إن لم تُعرف مدة الملف
  let adhanScreenSession = null; // { prayerKey, mode: 'web' | 'native', startedAt, position, duration, scene, line, timer }

  function isAdhanScreenEnabled() {
    return App.storage.get(ADHAN_SCREEN_KEY, true) !== false;
  }

  // رسوم مدمجة تظهر دائماً (حتى بلا إنترنت)، وفوقها الصورة الفوتوغرافية عند توفرها
  function adhanSceneArt(shapes) {
    return (
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020d1c"/><stop offset=".6" stop-color="#0d3b33"/><stop offset="1" stop-color="#04150f"/></linearGradient></defs><rect width="400" height="700" fill="url(#g)"/><g fill="#f3d98b"><circle cx="50" cy="80" r="1.5"/><circle cx="140" cy="40" r="1"/><circle cx="260" cy="110" r="1.4"/><circle cx="350" cy="60" r="2"/><circle cx="310" cy="190" r="1"/><circle cx="80" cy="200" r="1"/></g>${shapes}</svg>`
      )
    );
  }

  const COMMONS_FILE = (name) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=1280`;

  // صور كل واجهة تأتي من www/adhan-themes.json (يديرها المشرف)، والقوائم هنا نسخة أولية قبل أول مزامنة
  // تُعرض كل الصور التي تُحمَّل بنجاح، مهما كان عددها، مقسّمة على مدة الأذان
  const adhanPhotoCache = new Map(); // رقم الواجهة ← { urls, done }

  const ADHAN_SCENES = [
    {
      title: 'المسجد الحرام — مكة المكرمة',
      photos: [
        "The Ka'ba, Great Mosque of Mecca, Saudi Arabia (4).jpg",
        "Masjid al-Haram 2022.jpg",
        "Masjid al-Haram panorama.JPG",
        "Kaaba, Masjid Al Haram, Mecca.jpg",
        "Great Mosque of Mecca1.jpg",
        "Kaaba Masjid Haraam Makkah.jpg",
        "الكعبة المشرفة ليلاً.jpg",
        "Tawaf of the Kaaba.jpg"
      ],
      art: adhanSceneArt('<path d="M110 430L200 405L290 430V580L200 600L110 580Z" fill="#0b0b0b" stroke="#d4af37" stroke-width="2"/><path d="M110 462L200 440L290 462V482L200 460L110 482Z" fill="#d4af37"/><path d="M232 520l30 6v62l-30-7z" fill="#d4af37"/>')
    },
    {
      title: 'المسجد النبوي الشريف',
      photos: [
        "Masjid Nabawi The Prophet's Mosque, Madina.jpg",
        "The Green Dome, Masjid Nabawi, Madina.jpg",
        "Masjid e Nabawi Courtyard Umbrellas.jpg",
        "Al-Masjid Al-Nabawi umbrella.jpg",
        "Green dome, Masjid e Nabawi, Medina, KSA.jpg",
        "Medina Haram Piazza.jpg",
        "Medina umbrella.jpg",
        "Mescidi nebevi.JPG"
      ],
      art: adhanSceneArt('<path d="M130 500c0-70 70-80 70-130 0 50 70 60 70 130z" fill="#1f7a4d" stroke="#d4af37" stroke-width="2"/><rect x="60" y="500" width="280" height="110" fill="#d9cba3"/><g fill="#d9cba3" stroke="#d4af37"><path d="M62 610V300l10-40 10 40v310z"/><path d="M318 610V300l10-40 10 40v310z"/></g>')
    },
    {
      title: 'المسجد الأقصى المبارك',
      photos: [
        "Jerusalem Al-Aqsa Mosque BW 2010-09-21 06-38-12.JPG",
        "Jerusalem-2013-Temple Mount-Dome of the Rock & Chain 02.jpg",
        "Al-Aqsa Mosque (Jerusalem).jpg",
        "16-04-04-Felsendom-Tempelberg-Jerusalem-RalfR-WAT 6385.jpg",
        "Al-Qibli Mosque.jpg",
        "Dome of the Rock, viewed through Bab al-Mathara.jpg",
        "Al-Aqsa mosque (8682155875).jpg",
        "Al-Aqsa Mosque-Jerusalem.jpg"
      ],
      art: adhanSceneArt('<path d="M140 440c0-50 30-90 60-100 30 10 60 50 60 100z" fill="#6b7280" stroke="#d4af37" stroke-width="2"/><rect x="70" y="440" width="260" height="140" fill="#c9b58a"/><g fill="#04150f"><path d="M95 580v-60q20-30 40 0v60zM180 580v-70q20-34 40 0v70zM265 580v-60q20-30 40 0v60z"/></g>')
    },
    {
      title: 'المصحف الشريف',
      photos: [
        "The Holy Qur'an placed on a Rehal at the Abuja National Mosque.jpg",
        "Qur'an and Rehal.jpg",
        "Opened Qur'an.jpg",
        "Quran-Mus'haf Al Tajweed.jpg",
        "Open Qur'ans.jpg",
        "Holy Quran.jpg",
        "Qur'an (1).JPG",
        "Quran Macro.jpg"
      ],
      art: adhanSceneArt('<ellipse cx="200" cy="470" rx="190" ry="130" fill="#f0b45a" opacity=".18"/><path d="M200 450C160 420 90 420 55 440V540C95 520 165 525 200 550C235 525 305 520 345 540V440C310 420 240 420 200 450Z" fill="#f7eed5" stroke="#d4af37" stroke-width="3"/><path d="M200 450V550M80 460q50-12 95 8M80 485q50-12 95 8M80 510q50-12 95 8M225 468q50-20 95-8M225 493q50-20 95-8M225 518q50-20 95-8" stroke="#8a6d2f" stroke-width="2" fill="none"/><path d="M110 540L280 640M290 540L120 640" stroke="#7a4a21" stroke-width="12"/>'),
      warm: true
    },
    {
      title: 'المحراب وسجادة الصلاة',
      photos: [
        "Mezquita de Córdoba Mihrab.jpg",
        "Turkey Prayer rug.jpg",
        "Muslim Prayer Beads.jpg",
        "Fanous Ramadan.jpg",
        "Mithrab of the Sheikh Lotf Allah Mosque.jpg",
        "Masbaha.jpg",
        "Prayer rug, moia.jpg",
        "Mihrab at Jama Masjid, Fatehpur Sikri.jpg"
      ],
      art: adhanSceneArt('<path d="M90 540V330q0-70 110-130 110 60 110 130v210z" fill="#0a3b2e" stroke="#d4af37" stroke-width="5"/><path d="M125 540V345q0-50 75-95 75 45 75 95v195z" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="200" cy="340" r="14" fill="#f3d98b" opacity=".8"/><path d="M120 560h160l45 130H75z" fill="#7a1f2b" stroke="#d4af37" stroke-width="4"/><path d="M150 575h100l28 100H122z" fill="none" stroke="#d4af37" stroke-width="2"/>')
    }
  ];

  // [العبارة، وزنها من مدة الأذان]
  // التكبيرتان الأوليان 25%، الشهادتان 28%، الحيعلتان 29%، التكبيرتان الأخيرتان والتهليل 18%
  function getAdhanPhrases(prayerKey) {
    const takbir = 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ';
    const shahada1 = 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ';
    const shahada2 = 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ';
    const list = [
      [takbir, 12.5],
      [takbir, 12.5],
      [shahada1, 7],
      [shahada1, 7],
      [shahada2, 7],
      [shahada2, 7],
      ['حَيَّ عَلَى الصَّلَاةِ', 7.25],
      ['حَيَّ عَلَى الصَّلَاةِ', 7.25],
      ['حَيَّ عَلَى الْفَلَاحِ', 7.25],
      ['حَيَّ عَلَى الْفَلَاحِ', 7.25]
    ];
    if (prayerKey === 'Fajr') {
      list.push(['الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ', 7], ['الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ', 7]);
    }
    list.push([takbir, 10], ['لَا إِلَهَ إِلَّا اللَّهُ', 8]);
    return list;
  }

  function getAdhanPhraseIndex(phrases, progress) {
    const total = phrases.reduce((sum, p) => sum + p[1], 0);
    let passed = 0;
    for (let i = 0; i < phrases.length; i++) {
      passed += phrases[i][1];
      if (progress * total < passed) return i;
    }
    return phrases.length - 1;
  }

  // ===== مزامنة العبارات مع صوت المؤذن: تحليل وقفات الملف =====
  // يُحلَّل الملف مرة واحدة (نسخة مستقلة عن المشغّل) فلا يتأثر الصوت، ويعمل أيضاً مع الخدمة الأصلية
  const adhanTimingCache = new Map(); // مفتاح: الرابط وعدد العبارات ← ثواني البدايات أو null

  // يحلل الملف الصوتي كاملاً ويعيد ثانية بداية كل عبارة، أو null إن لم توجد وقفات يُعتمد عليها
  function findAdhanLineStarts(samples, sampleRate, weights) {
    const FRAME = 0.05;
    const size = Math.max(1, Math.round(sampleRate * FRAME));
    const count = Math.floor(samples.length / size);
    if (count < 100) return null;
    const db = new Array(count);
    for (let f = 0; f < count; f++) {
      let sum = 0;
      for (let i = f * size; i < (f + 1) * size; i++) sum += samples[i] * samples[i];
      db[f] = 10 * Math.log10(sum / size + 1e-10);
    }
    const sorted = db.slice().sort((a, b) => a - b);
    const loud = sorted[Math.floor(count * 0.9)];
    const floor = sorted[Math.floor(count * 0.05)];
    const lines = weights.length;
    const totalWeight = weights.reduce((s, w) => s + w, 0);

    // الوقفة = هبوط واضح عن مستوى الصوت (نَفَس المؤذن أو خفوت الصدى). البداية التالية هي لحظة عودة الصوت
    const scan = (below, minLen) => {
      const threshold = Math.max(loud - below, floor + 3);
      const voiced = db.map((v) => v > threshold);
      const first = voiced.findIndex((v, i) => v && voiced[i + 1] && voiced[i + 2]);
      const last = voiced.lastIndexOf(true);
      const pauses = [];
      let quietFrom = -1;
      let lowest = 0;
      for (let f = Math.max(0, first); f <= last; f++) {
        if (!voiced[f]) {
          if (quietFrom < 0) {
            quietFrom = f;
            lowest = db[f];
          }
          lowest = Math.min(lowest, db[f]);
        } else if (quietFrom >= 0) {
          const length = (f - quietFrom) * FRAME;
          if (length >= minLen) {
            const depth = Math.min(40, loud - lowest);
            pauses.push({ from: quietFrom * FRAME, time: f * FRAME, strength: Math.min(length, 1.5) + depth / 8 });
          }
          quietFrom = -1;
        }
      }
      return { voiced, first, last, pauses };
    };
    // الانتقال يشترط 1.3 ثانية متواصلة من الهدوء، فتُتجاهل وقفة النَّفَس داخل الجملة
    let found = scan(16, 1.3);
    // مؤذن يصل بين الجمل بوقفات أقصر (لا تكفي وقفات 1.3): نقبل الأقصر ويحمي العبارات قفلُ المدة الأدنى
    if (found.pauses.length < lines - 2) found = scan(16, 0.4);
    if (found.pauses.length < lines - 1) found = scan(16, 0.2);
    const { voiced, first, last, pauses } = found;
    if (first < 0 || last <= first) return null;
    const voiceStart = first * FRAME;
    let voiceEnd = (last + 1) * FRAME;
    // ذيل قصير متقطع بعد وقفة قرب النهاية (ليس من الأذان): يُستبعد
    for (let p = 0; p < pauses.length; p++) {
      if (voiceEnd - pauses[p].time >= 10 || pauses[p].time - pauses[p].from < 0.4) continue;
      let switches = 0;
      for (let f = Math.round(pauses[p].time / FRAME) + 1; f <= last; f++) if (voiced[f] !== voiced[f - 1]) switches++;
      if (switches >= 4) {
        voiceEnd = pauses[p].from;
        pauses.length = p;
        break;
      }
    }
    // وقفات قليلة جداً: لا يُعتمد عليها
    if (pauses.length < Math.ceil((lines - 1) * 0.6)) return null;

    // برمجة ديناميكية: نختار الوقفات التي تجعل أطوال العبارات أقرب إلى أوزانها، مع تفضيل الوقفات الأطول.
    // لكل حد مرشح «افتراضي» بغرامة، يُستعمل فقط إن لم توجد وقفة مناسبة
    const span = voiceEnd - voiceStart;
    const expected = weights.map((w) => (span * w) / totalWeight);
    const candidates = pauses.map((p) => ({ time: p.time, cost: -0.6 * p.strength, line: null }));
    let passed = 0;
    for (let k = 1; k < lines; k++) {
      passed += weights[k - 1];
      candidates.push({ time: voiceStart + (span * passed) / totalWeight, cost: 1.5, line: k });
    }
    candidates.sort((a, b) => a.time - b.time);

    // قفل المدة الأدنى: لا تنتهي العبارة قبل مضي هذا الجزء من مدتها المتوقعة
    // «محمد رسول الله» والحيعلتان (العبارات 5 إلى 10) أشدّ حماية لأنها طويلة ويتنفس المؤذن وسطها
    const minLength = expected.map((e, i) => Math.max(0.8, e * (i >= 4 && i <= 9 ? 0.55 : 0.25)));
    // العبارة الأخيرة والتي قبلها قصيرتان عند أغلب المؤذنين
    minLength[lines - 1] = 0.8;
    minLength[lines - 2] = Math.max(0.8, expected[lines - 2] * 0.3);
    const segmentCost = (length, line) => {
      const ratio = Math.log(length / expected[line]);
      return 3 * ratio * ratio;
    };
    let previous = [{ time: voiceStart, total: 0, path: [] }];
    for (let k = 1; k < lines; k++) {
      const next = [];
      for (const c of candidates) {
        if (c.line !== null && c.line !== k) continue;
        let best = null;
        for (const p of previous) {
          const length = c.time - p.time;
          if (length < minLength[k - 1]) continue;
          const total = p.total + c.cost + segmentCost(length, k - 1);
          if (!best || total < best.total) best = { time: c.time, total, path: p.path.concat(c.time) };
        }
        if (best) next.push(best);
      }
      if (!next.length) return null;
      previous = next;
    }
    let best = null;
    for (const p of previous) {
      const length = voiceEnd - p.time;
      if (length < minLength[lines - 1]) continue;
      const total = p.total + segmentCost(length, lines - 1);
      if (!best || total < best.total) best = { total, path: p.path };
    }
    return best ? [0].concat(best.path) : null;
  }

  async function readAdhanAudioBytes(url) {
    try {
      const res = await fetch(url);
      if (res && res.ok) return await res.arrayBuffer();
    } catch (e) {
      // روابط خارجية بلا CORS: نجلبها عبر CapacitorHttp
    }
    const bytes = await fetchAudioBytesForDownload(url);
    return bytes ? bytes.buffer : null;
  }

  async function analyzeAdhanAudio(url, weights) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Ctx) return null;
    const data = await readAdhanAudioBytes(url);
    if (!data) throw new Error('audio unavailable');
    const ctx = new Ctx(1, 1, 22050);
    const buffer = await new Promise((resolve, reject) => {
      const p = ctx.decodeAudioData(data, resolve, reject);
      if (p && typeof p.catch === 'function') p.catch(() => {});
    });
    const samples = buffer.getChannelData(0);
    const starts = findAdhanLineStarts(samples, buffer.sampleRate, weights);
    return starts ? { starts, duration: buffer.duration } : null;
  }

  // توقيتات ثابتة (ثانية بداية كل عبارة) لتسجيلات قيست مسبقاً، ويُعرف التسجيل بمدته
  const ADHAN_KNOWN_TIMINGS = [
    // «الله أكبر الله أكبر» المرفوع من الهاتف: 12 عبارة، بلا «الصلاة خير من النوم»
    { duration: 215.66, starts: [0, 10.9, 30.9, 49.3, 69, 90.5, 111.1, 130.7, 149.5, 170.4, 183.7, 198.7] }
  ];

  function findKnownAdhanTiming(duration) {
    return ADHAN_KNOWN_TIMINGS.find((t) => Math.abs(t.duration - duration) <= 0.3) || null;
  }

  // يعيد توقيت العبارات إن كان جاهزاً، وإلا يبدأ التحليل في الخلفية ويعيد null
  function getAdhanTiming(url, phrases) {
    if (!url) return null;
    const key = `${url}|${phrases.length}`;
    if (adhanTimingCache.has(key)) return adhanTimingCache.get(key);
    adhanTimingCache.set(key, null);
    analyzeAdhanAudio(url, phrases.map((p) => p[1]))
      .then((timing) => adhanTimingCache.set(key, timing))
      .catch(() => setTimeout(() => adhanTimingCache.delete(key), 15000)); // تعذر الجلب: محاولة لاحقة
    return null;
  }

  function ensureAdhanScreenStyles() {
    if (document.getElementById('mihrabAdhanScreenStyle')) return;
    const st = document.createElement('style');
    st.id = 'mihrabAdhanScreenStyle';
    st.textContent = `
      #mzAdhanScreen { position: fixed; inset: 0; z-index: 100050; overflow: hidden; background: #020d0a; color: #fff; direction: rtl; }
      #mzAdhanScreen.hidden, #mzAdhanPill.hidden, .mz-modal.hidden { display: none !important; }
      .mzs-layer { position: absolute; inset: 0; opacity: 0; transition: opacity 0s linear 1.8s; }
      .mzs-layer.on { opacity: 1; z-index: 1; transition: opacity 1.8s ease-in-out; }
      .mzs-img { position: absolute; inset: 0; background-size: cover; background-position: center; animation: mzsKen 36s ease-in-out infinite alternate; }
      @keyframes mzsKen { from { transform: scale(1) translate(0, 0); } to { transform: scale(1.18) translate(2.5%, -2%); } }
      .mzs-layer + .mzs-layer .mzs-img { animation-name: mzsKenBack; }
      @keyframes mzsKenBack { from { transform: scale(1.04) translate(0, 0); } to { transform: scale(1.2) translate(-2.5%, 1.5%); } }
      .mzs-shade { position: absolute; inset: 0; z-index: 2; background: linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0) 14%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.35)); }
      .mzs-shade.warm { background: linear-gradient(180deg, rgba(20,8,0,0.3), rgba(255,170,60,0.04) 30%, rgba(255,170,60,0.04) 70%, rgba(20,8,0,0.35)); }
      .mzs-content { position: relative; z-index: 3; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 10px; padding: calc(24px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom)); box-sizing: border-box; text-align: center; }
      .mzs-title { font-size: 1.25rem; font-weight: 800; color: #f3d98b; text-shadow: 0 1px 3px #000, 0 0 14px rgba(0,0,0,0.9); }
      .mzs-sub { font-size: 0.8rem; margin-top: 4px; text-shadow: 0 1px 3px #000, 0 0 10px rgba(0,0,0,0.9); }
      .mzs-phrase { width: 100%; color: var(--mzs-color, #fff); font-family: var(--mzs-font, 'Aref Ruqaa', 'Amiri', serif); font-size: clamp(2rem, 9vw, 3.6rem); line-height: 1.9; font-weight: 700; text-shadow: 0 0 2px #000, 0 2px 3px #000, 0 0 10px #000, 0 0 22px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.8); transition: opacity 0.2s ease; }
      #mzAdhanScreen[data-pos="top"] .mzs-phrase { margin-bottom: auto; }
      #mzAdhanScreen[data-pos="bottom"] .mzs-phrase { margin-top: auto; }
      .mzs-phrase.fade { opacity: 0; }
      .mzs-bar { width: min(320px, 80%); height: 4px; border-radius: 4px; background: rgba(255,255,255,0.22); overflow: hidden; margin: 0 auto 12px; }
      .mzs-bar i { display: block; height: 100%; width: 0; background: #d4af37; }
      .mzs-row { display: flex; gap: 10px; justify-content: center; align-items: center; flex-wrap: wrap; }
      .mzs-btn { padding: 11px 18px; border-radius: 999px; border: 1px solid #d4af37; background: rgba(0,0,0,0.55); color: #f3d98b; font-family: inherit; font-weight: 800; font-size: 0.9rem; cursor: pointer; }
      .mzs-btn.close { background: rgba(150,30,30,0.85); color: #fff; border-color: #ff9b9b; }
      .mzs-icon { width: 54px; height: 54px; margin: 0 9px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; border: 1px solid rgba(255,255,255,0.45); background: rgba(0,0,0,0.25); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); color: #fff; font-family: inherit; font-size: 1.35rem; line-height: 1; cursor: pointer; }
      .mzs-icon:active { transform: scale(0.92); background: rgba(255,255,255,0.18); }
      /* الأذان الحقيقي: شاشة صافية (اسم الصلاة وعبارة الأذان وأيقونتا الإغلاق والتصغير) */
      #mzAdhanScreen.mzs-live .mzs-scenes, #mzAdhanScreen.mzs-live .mzs-bar, #mzAdhanScreen.mzs-live .mzs-sub { display: none; }
      .mzs-dot { width: 12px; height: 12px; border-radius: 50%; border: 1px solid #d4af37; background: transparent; padding: 0; cursor: pointer; }
      .mzs-dot.on { background: #d4af37; }
      #mzAdhanPill { position: fixed; left: 12px; right: 12px; bottom: calc(86px + env(safe-area-inset-bottom)); z-index: 100040; display: flex; gap: 8px; justify-content: center; }
      .mz-screen-toggle { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; padding: 10px 12px; border-radius: 14px; border: 1px solid rgba(212,175,55,0.45); font-size: 0.82rem; font-weight: 700; }
    `;
    document.head.appendChild(st);
  }

  function ensureAdhanScreenDom() {
    let root = document.getElementById('mzAdhanScreen');
    if (root) return root;
    ensureAdhanScreenStyles();

    root = document.createElement('div');
    root.id = 'mzAdhanScreen';
    root.className = 'hidden';
    // role="dialog": زر الرجوع في أندرويد يضيف class="hidden" أي يصغّر الشاشة ويبقى الأذان
    root.setAttribute('role', 'dialog');
    root.innerHTML = `
      <div class="mzs-layer"><div class="mzs-img"></div></div>
      <div class="mzs-layer"><div class="mzs-img"></div></div>
      <div class="mzs-shade"></div>
      <div class="mzs-content">
        <div><div class="mzs-title"></div><div class="mzs-sub"></div></div>
        <div class="mzs-phrase" aria-live="polite"></div>
        <div>
          <div class="mzs-bar"><i></i></div>
          <div class="mzs-row mzs-scenes" style="margin-bottom:14px;">
            <button type="button" class="mzs-btn" data-scene-step="-1" aria-label="الواجهة السابقة">‹</button>
            ${ADHAN_SCENES.map((s, i) => `<button type="button" class="mzs-dot" data-scene="${i}" aria-label="${s.title}"></button>`).join('')}
            <button type="button" class="mzs-btn" data-scene-step="1" aria-label="الواجهة التالية">›</button>
          </div>
          <div class="mzs-row">
            <button type="button" class="mzs-icon" data-adhan-close aria-label="إغلاق الأذان" title="إغلاق الأذان">✕</button>
            <button type="button" class="mzs-icon" data-adhan-min aria-label="تصغير في الخلفية" title="تصغير في الخلفية">⌄</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(root);
    applyAdhanStyle();

    const pill = document.createElement('div');
    pill.id = 'mzAdhanPill';
    pill.className = 'hidden';
    pill.innerHTML = `
      <button type="button" class="mzs-btn" data-adhan-show>🕌 الأذان يعمل — عرض</button>
      <button type="button" class="mzs-btn close" data-adhan-close>⏹ إيقاف الأذان</button>
    `;
    document.body.appendChild(pill);

    const onClick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.hasAttribute('data-adhan-close')) stopAdhanPreview();
      else if (btn.hasAttribute('data-adhan-min')) root.classList.add('hidden');
      else if (btn.hasAttribute('data-adhan-show')) root.classList.remove('hidden');
      else if (btn.dataset.scene !== undefined) showAdhanScene(Number(btn.dataset.scene));
      else if (btn.dataset.sceneStep && adhanScreenSession) showAdhanScene(adhanScreenSession.scene + Number(btn.dataset.sceneStep));
    };
    root.addEventListener('click', onClick);
    pill.addEventListener('click', onClick);

    // الشريط الصغير يظهر كلما صُغّرت الشاشة (بالزر أو بزر الرجوع) ما دام الأذان يعمل
    new MutationObserver(() => {
      pill.classList.toggle('hidden', !adhanScreenSession || !root.classList.contains('hidden'));
      // صُغّرت الشاشة (بالأيقونة أو زر الرجوع): إن كان الأذان هو من فتح التطبيق نعيده إلى الخلفية
      if (adhanScreenSession && root.classList.contains('hidden')) releaseNativeAdhanScreen(true);
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
    return root;
  }

  // تلاشٍ سينمائي بين طبقتين: تُفك الصورة التالية أولاً ثم تظهر فوق السابقة، فلا وميض ولا انقطاع
  function crossfadeAdhanBackground(url) {
    const root = document.getElementById('mzAdhanScreen');
    const session = adhanScreenSession;
    if (!root || !session || session.background === url) return;
    session.background = url;
    const show = () => {
      if (adhanScreenSession !== session || session.background !== url) return;
      const layers = root.querySelectorAll('.mzs-layer');
      const next = layers[0].classList.contains('on') ? layers[1] : layers[0];
      const img = next.querySelector('.mzs-img');
      img.style.animation = 'none';
      img.style.backgroundImage = `url("${url}")`;
      void img.offsetWidth;
      img.style.animation = '';
      layers.forEach((l) => l.classList.toggle('on', l === next));
    };
    const preload = new Image();
    preload.src = url;
    if (typeof preload.decode === 'function') preload.decode().then(show, show);
    else show();
  }

  // ===== قائمة صور الواجهات السحابية =====
  const ADHAN_THEMES_PATH = 'www/adhan-themes.json';
  const ADHAN_THEMES_CACHE_KEY = 'mihrab_adhan_themes_v1';
  const ADHAN_UPLOAD_DIR = 'www/images/adhan/';
  const ADHAN_IMAGE_CACHE = 'mihrab-adhan-photos';
  const ADHAN_SCENE_IDS = ['haram', 'nabawi', 'aqsa', 'mushaf', 'mihrab'];
  const adhanBlobUrls = new Map(); // رابط الصورة ← نسخة محلية منها
  let adhanThemes = null;
  let adhanThemesPromise = null;

  function parseAdhanThemes(data) {
    if (!data || !Array.isArray(data.scenes)) return null;
    const scenes = ADHAN_SCENE_IDS.map((id) => {
      const found = data.scenes.find((s) => s && s.id === id);
      if (!found || !Array.isArray(found.images)) return null;
      const seen = new Set();
      const images = [];
      found.images.forEach((item) => {
        if (!item || typeof item.url !== 'string' || !/^https:\/\/[^\s"\\<>]+$/.test(item.url) || seen.has(item.url)) return;
        seen.add(item.url);
        const entry = { url: item.url };
        if (typeof item.file === 'string' && item.file.startsWith(ADHAN_UPLOAD_DIR) && !item.file.includes('..')) entry.file = item.file;
        images.push(entry);
      });
      return { id, images };
    });
    if (scenes.some((s) => !s)) return null;
    const parsed = { updatedAt: Number(data.updatedAt) || 0, scenes };
    if (data.style) parsed.style = parseAdhanStyle(data.style);
    return parsed;
  }

  // ===== مظهر عبارة الأذان (يضبطه المشرف للجميع) =====
  const ADHAN_POSITIONS = [['top', 'أعلى'], ['middle', 'وسط'], ['bottom', 'أسفل']];
  const ADHAN_FONTS = [
    ['amiri', 'Amiri'],
    ['scheherazade', 'Scheherazade New'],
    ['aref', 'Aref Ruqaa'],
    ['reem', 'Reem Kufi'],
    ['lateef', 'Lateef']
  ];
  const ADHAN_COLORS = [
    ['#ffd700', 'الذهبي الملكي'],
    ['#ffffff', 'الأبيض اللؤلؤي'],
    ['#6ee7b7', 'الأخضر الزمردي'],
    ['#7dd3fc', 'السماوي الهادئ'],
    ['#fdba74', 'العنبر الدافئ']
  ];
  const ADHAN_FONT_CACHE = 'mihrab-adhan-fonts';
  const adhanFontPromises = new Map();

  function parseAdhanStyle(style) {
    const pick = (list, value, fallback) => (list.some((item) => item[0] === value) ? value : fallback);
    const s = style || {};
    return {
      position: pick(ADHAN_POSITIONS, s.position, 'middle'),
      font: pick(ADHAN_FONTS, s.font, 'aref'),
      color: pick(ADHAN_COLORS, s.color, '#ffffff')
    };
  }

  function getAdhanStyle() {
    return parseAdhanStyle(getAdhanThemes().style);
  }

  function adhanFontStack(id) {
    const family = (ADHAN_FONTS.find((f) => f[0] === id) || ADHAN_FONTS[2])[1];
    return `'Mz ${family}', '${family}', 'Amiri', 'Noto Naskh Arabic', serif`;
  }

  async function fetchAdhanFontResource(url) {
    let cache = null;
    try {
      if (window.caches) cache = await window.caches.open(ADHAN_FONT_CACHE);
      const hit = cache && (await cache.match(url));
      if (hit) return hit;
    } catch (e) {
      cache = null;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error('font');
    if (cache) {
      try {
        await cache.put(url, res.clone());
      } catch (e) {
        // امتلاء التخزين: نستعمل الخط دون حفظه
      }
    }
    return res;
  }

  // ينزّل الخط من Google Fonts مرة واحدة ويحفظه على الهاتف ليعمل بعدها بلا إنترنت
  function loadAdhanFont(id) {
    const font = ADHAN_FONTS.find((f) => f[0] === id);
    if (!font || !window.FontFace || !document.fonts) return Promise.resolve();
    if (adhanFontPromises.has(id)) return adhanFontPromises.get(id);
    const task = (async () => {
      const cssUrl = `https://fonts.googleapis.com/css2?family=${font[1].replace(/ /g, '+')}:wght@700&display=swap`;
      const css = await (await fetchAdhanFontResource(cssUrl)).text();
      const blocks = css.match(/@font-face\s*\{[^}]*\}/g) || [];
      let added = 0;
      for (const block of blocks) {
        const src = block.match(/url\((https:\/\/[^)'"]+)\)/);
        const range = block.match(/unicode-range:\s*([^;}]+)/);
        if (!src || (range && !/U\+06/i.test(range[1]))) continue;
        const data = await (await fetchAdhanFontResource(src[1])).arrayBuffer();
        const face = new FontFace(`Mz ${font[1]}`, data, range ? { weight: '700', unicodeRange: range[1].trim() } : { weight: '700' });
        await face.load();
        document.fonts.add(face);
        added++;
      }
      if (!added) throw new Error('font');
    })().catch(() => {
      adhanFontPromises.delete(id); // بلا إنترنت: محاولة لاحقة
    });
    adhanFontPromises.set(id, task);
    return task;
  }

  function applyAdhanStyle() {
    const style = getAdhanStyle();
    loadAdhanFont(style.font);
    const root = document.getElementById('mzAdhanScreen');
    if (!root) return;
    root.setAttribute('data-pos', style.position);
    root.style.setProperty('--mzs-color', style.color);
    root.style.setProperty('--mzs-font', adhanFontStack(style.font));
  }

  function getAdhanThemes() {
    if (adhanThemes) return adhanThemes;
    adhanThemes = parseAdhanThemes(App.storage.get(ADHAN_THEMES_CACHE_KEY, null)) || {
      updatedAt: 0,
      scenes: ADHAN_SCENES.map((scene, i) => ({ id: ADHAN_SCENE_IDS[i], images: scene.photos.map((name) => ({ url: COMMONS_FILE(name) })) }))
    };
    return adhanThemes;
  }

  function adoptAdhanThemes(next) {
    const current = getAdhanThemes();
    // نسخة أقدم من المحفوظة (كاش GitHub بعد النشر بدقائق): تُتجاهل
    if (next.updatedAt && next.updatedAt < current.updatedAt) return;
    const changed = JSON.stringify(current.scenes) !== JSON.stringify(next.scenes);
    adhanThemes = next;
    App.storage.set(ADHAN_THEMES_CACHE_KEY, next);
    applyAdhanStyle();
    if (!changed) return;
    adhanPhotoCache.clear();
    pruneAdhanImageCache(next);
    if (adhanScreenSession) loadAdhanScenePhotos(adhanScreenSession.scene); // تبقى الصورة الحالية حتى تصل الجديدة
    renderAdhanThemesAdmin();
  }

  function syncAdhanThemes() {
    if (adhanThemesPromise) return adhanThemesPromise;
    adhanThemesPromise = (async () => {
      try {
        const res = await fetch(`https://raw.githubusercontent.com/${CLOUD_REPO}/${CLOUD_BRANCH}/${ADHAN_THEMES_PATH}?t=` + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const next = parseAdhanThemes(await res.json());
        if (next) adoptAdhanThemes(next);
        loadAdhanFont(getAdhanStyle().font);
      } catch (e) {
        // بلا إنترنت: تبقى النسخة المحفوظة
      } finally {
        adhanThemesPromise = null;
      }
    })();
    return adhanThemesPromise;
  }

  // يحفظ الصورة على الهاتف لتعمل بلا إنترنت؛ وإن منع الخادم ذلك نستعمل رابطها مباشرة
  async function getCachedAdhanImage(url) {
    if (adhanBlobUrls.has(url)) return adhanBlobUrls.get(url);
    if (!window.caches || !/^https:/.test(url)) return url;
    try {
      const cache = await window.caches.open(ADHAN_IMAGE_CACHE);
      let res = await cache.match(url);
      if (!res) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), PANORAMA_LOAD_TIMEOUT_MS);
        try {
          const fresh = await fetch(url, { mode: 'cors', signal: controller.signal });
          if (!fresh.ok || !/^image\//i.test(fresh.headers.get('content-type') || '')) return url;
          await cache.put(url, fresh.clone());
          res = fresh;
        } finally {
          clearTimeout(timer);
        }
      }
      const blobUrl = URL.createObjectURL(await res.blob());
      adhanBlobUrls.set(url, blobUrl);
      return blobUrl;
    } catch (e) {
      return url;
    }
  }

  // يحذف من ذاكرة الهاتف الصور التي لم تعد في القائمة
  async function pruneAdhanImageCache(themes) {
    if (!window.caches) return;
    try {
      const keep = new Set();
      themes.scenes.forEach((scene) => scene.images.forEach((img) => [img.url, sharpAdhanUrl(img.url)].forEach((u) => keep.add(new URL(u).href))));
      const cache = await window.caches.open(ADHAN_IMAGE_CACHE);
      for (const request of await cache.keys()) {
        if (!keep.has(request.url)) await cache.delete(request);
      }
    } catch (e) {
      // تجاهل
    }
  }

  function probeAdhanPhoto(url) {
    return new Promise((resolve) => {
      const img = new Image();
      const timer = setTimeout(() => resolve(false), PANORAMA_LOAD_TIMEOUT_MS);
      img.onload = () => {
        clearTimeout(timer);
        resolve(img.naturalWidth >= 800); // نرفض الصور ضعيفة الدقة
      };
      img.onerror = () => {
        clearTimeout(timer);
        resolve(false);
      };
      img.src = url;
    });
  }

  // صور ويكيميديا تُطلب بدقة أعلى
  function sharpAdhanUrl(url) {
    return url.replace('?width=1280', '?width=1920');
  }

  // يجهّز صور الواجهة واحدة تلو الأخرى، ويعيد المحاولة لاحقاً إن نقصت (انقطاع الإنترنت مثلاً)
  function loadAdhanScenePhotos(i) {
    const images = getAdhanThemes().scenes[i].images;
    const cached = adhanPhotoCache.get(i);
    if (cached && (!cached.done || cached.urls.length >= cached.total)) return;
    const entry = { urls: [], done: false, total: images.length };
    adhanPhotoCache.set(i, entry);
    (async () => {
      for (const image of images) {
        if (adhanPhotoCache.get(i) !== entry) return; // تغيرت القائمة أثناء التحميل
        for (const source of new Set([sharpAdhanUrl(image.url), image.url])) {
          const url = await getCachedAdhanImage(source);
          if (await probeAdhanPhoto(url)) {
            entry.urls.push(url);
            break;
          }
        }
      }
      entry.done = true;
    })();
  }

  // تتقاسم الصور مدة الأذان بالتساوي مهما كان عددها
  function showAdhanPhoto(progress) {
    const session = adhanScreenSession;
    if (!session) return;
    const entry = adhanPhotoCache.get(session.scene);
    if (!entry || !entry.urls.length) return;
    const count = entry.done ? entry.urls.length : entry.total;
    const slot = Math.min(count - 1, Math.floor(progress * count));
    let url = entry.urls[slot];
    if (!url) {
      // لم تُحمَّل بعد: نُبقي الحالية، إلا إن لم تظهر صورة من هذه الواجهة بعد
      if (entry.urls.includes(session.background)) return;
      url = entry.urls[entry.urls.length - 1];
    }
    crossfadeAdhanBackground(url);
  }

  function showAdhanScene(index) {
    const root = document.getElementById('mzAdhanScreen');
    if (!root || !adhanScreenSession) return;
    const count = ADHAN_SCENES.length;
    const i = ((index % count) + count) % count;
    const scene = ADHAN_SCENES[i];
    adhanScreenSession.scene = i;

    loadAdhanScenePhotos(i);
    if (adhanPhotoCache.get(i).urls.length) showAdhanPhoto(adhanScreenSession.progress);
    else crossfadeAdhanBackground(scene.art); // الرسمة المدمجة إلى أن تصل الصور (أو بلا إنترنت)
    root.querySelector('.mzs-shade').classList.toggle('warm', !!scene.warm);
    root.querySelector('.mzs-sub').textContent = scene.title;
    root.querySelectorAll('.mzs-dot').forEach((d, n) => d.classList.toggle('on', n === i));
  }

  function updateAdhanScreenProgress() {
    const session = adhanScreenSession;
    const root = document.getElementById('mzAdhanScreen');
    if (!session || !root) return;

    let position = 0;
    let duration = ADHAN_FALLBACK_DURATION;
    let url = '';
    if (session.mode === 'web') {
      position = adhanAudio.paused ? 0 : adhanAudio.currentTime;
      if (Number.isFinite(adhanAudio.duration) && adhanAudio.duration > 0) {
        duration = adhanAudio.duration;
        url = adhanAudio.currentSrc;
      }
    } else {
      // الخدمة الأصلية: نقدّر الموضع بين قراءتين متتاليتين
      position = session.position + (session.readAt ? Math.min(1, (performance.now() - session.readAt) / 1000) : 0);
      if (session.duration > 0) duration = session.duration;
      const soundKey = resolveNativeSoundKey(session.prayerKey);
      if (soundKey) url = `audio/${soundKey}.mp3`;
    }
    const progress = Math.max(0, Math.min(1, position / duration));
    root.querySelector('.mzs-bar i').style.width = `${(progress * 100).toFixed(1)}%`;
    session.progress = progress;
    showAdhanPhoto(progress);

    // المؤذن الذي يُشغَّل فعلاً (الملف المخصص بلا مفتاح)
    const muezzinKey = session.mode === 'web' ? session.muezzinKey : resolveNativeSoundKey(session.prayerKey);
    // الكتابة للمؤذن المنشور فقط، والمشرف يعاينها دائماً
    if (!adminMode && !muezzinPublished.has(muezzinKey)) {
      session.line = -1;
      root.querySelector('.mzs-phrase').textContent = '';
      return;
    }

    const ready = session.mode === 'web' ? Boolean(url) : session.duration > 0;
    // ننتظر معرفة مدة الملف حتى لا تظهر عبارة ثم تتبدل
    if (!ready && position <= 2) return;

    // الأولوية: توقيت المشرف لهذا المؤذن، ثم التوقيت المقيس المدمج، ثم تقدير من وقفات الملف
    let timing = muezzinTimings.get(muezzinKey) || null;
    if (timing && ready && Math.abs(timing.duration - duration) > 3) timing = null; // تغير ملف الصوت
    if (!timing) timing = findKnownAdhanTiming(duration);
    const phrases = getAdhanPhrases(timing ? (timing.starts.length === 14 ? 'Fajr' : 'Dhuhr') : session.prayerKey);
    if (!timing) {
      timing = getAdhanTiming(url, phrases);
      if (timing && session.duration > 0 && Math.abs(timing.duration - session.duration) > 3) timing = null;
    }
    let line = 0;
    if (timing) {
      if (position + 0.15 < timing.starts[0]) line = -1;
      else while (line + 1 < timing.starts.length && position + 0.15 >= timing.starts[line + 1]) line++;
    } else {
      line = getAdhanPhraseIndex(phrases, progress);
    }
    if (line === session.line) return;
    session.line = line;
    const el = root.querySelector('.mzs-phrase');
    el.classList.add('fade');
    setTimeout(() => {
      if (adhanScreenSession !== session || session.line !== line) return;
      el.textContent = line < 0 ? '' : phrases[line][0];
      el.classList.remove('fade');
    }, 200);
  }

  // isPreview: فُتحت من زر «تجربة الأذان» فتظهر أدوات اختيار الواجهة
  function openAdhanScreen(prayerKey, mode, isPreview = false) {
    closeAdhanScreen();
    const root = ensureAdhanScreenDom();
    root.classList.toggle('mzs-live', !isPreview);
    // واجهة جديدة في كل أذان
    const scene = (Number(App.storage.get(ADHAN_SCENE_KEY, -1)) + 1) % ADHAN_SCENES.length;
    App.storage.set(ADHAN_SCENE_KEY, scene);

    adhanScreenSession = { prayerKey, mode, position: 0, duration: 0, readAt: 0, scene, line: -1, timer: null, progress: 0, background: '' };
    root.querySelector('.mzs-title').textContent = `أذان ${getPrayerDisplayName(prayerKey)}`;
    root.querySelector('.mzs-phrase').textContent = '';
    applyAdhanStyle();
    showAdhanScene(scene);
    updateAdhanScreenProgress();
    syncAdhanThemes();
    syncCloudMuezzins(); // ليصل نشر المشرف أو إخفاؤه دون إعادة فتح التطبيق

    adhanScreenSession.timer = setInterval(async () => {
      const session = adhanScreenSession;
      if (!session) return;
      if (session.mode === 'native' && performance.now() - session.readAt >= 500) {
        const status = await getNativeAdhanStatus();
        if (session !== adhanScreenSession) return;
        if (!status || !status.playing) {
          stopAdhanPreview();
          return;
        }
        session.position = status.position / 1000;
        session.duration = status.duration / 1000;
        session.readAt = performance.now();
      }
      updateAdhanScreenProgress();
    }, 150);

    root.classList.toggle('hidden', !isAdhanScreenEnabled());
    document.getElementById('mzAdhanPill').classList.toggle('hidden', isAdhanScreenEnabled());
  }

  function closeAdhanScreen() {
    const session = adhanScreenSession;
    adhanScreenSession = null;
    if (session) clearInterval(session.timer);
    const root = document.getElementById('mzAdhanScreen');
    const pill = document.getElementById('mzAdhanPill');
    if (root) root.classList.add('hidden');
    if (pill) pill.classList.add('hidden');
    return session;
  }

  // الأذان يعمل في الخدمة الأصلية (فتح المستخدم التطبيق أثناءه): نعرض الشاشة متزامنة معه
  function followNativeAdhan(status) {
    if (!status || !status.playing) return;
    if (adhanScreenSession && adhanScreenSession.mode === 'native') return;
    const key = PRAYERS_KEYS.includes(status.prayer) ? status.prayer : 'Dhuhr';
    stopWebAdhanOnly();
    openAdhanScreen(key, 'native');
    const stopBtn = document.getElementById('btnStopAdhanPreview');
    if (stopBtn) stopBtn.classList.remove('hidden');
  }

  function stopWebAdhanOnly() {
    if (!adhanAudio.paused) {
      adhanAudio.pause();
      adhanAudio.currentTime = 0;
    }
    previewingPrayerKey = null;
  }

  function ensureAdhanScreenToggle() {
    if (document.getElementById('mzAdhanScreenToggle')) return;
    const view = document.getElementById('view-adhan');
    if (!view) return;
    ensureAdhanScreenStyles();
    const row = document.createElement('label');
    row.id = 'mzAdhanScreenToggle';
    row.className = 'mz-screen-toggle';
    row.innerHTML = `
      <span>تنشيط شاشة الأذان التفاعلية مع الخلفيات الدينية</span>
      <span class="switch"><input type="checkbox" ${isAdhanScreenEnabled() ? 'checked' : ''} /><span class="slider"></span></span>
    `;
    view.insertBefore(row, view.firstChild);
    row.querySelector('input').addEventListener('change', (e) => {
      App.storage.set(ADHAN_SCREEN_KEY, e.target.checked);
      syncNativeAdhanScreenPref();
      if (e.target.checked) checkAdhanScreenPermissions();
    });
  }

  // ---------- فتح شاشة الأذان تلقائياً وأذوناتها ----------
  // استدعاء آمن: لا شيء في المتصفح أو في APK أقدم لا يعرف هذه الدوال
  async function callNativeAdhan(method, args) {
    const plugin = getNativeAdhanPlugin();
    if (!plugin) return null;
    try {
      return await plugin[method](args || {});
    } catch (e) {
      return null;
    }
  }

  function releaseNativeAdhanScreen(minimize) {
    callNativeAdhan('releaseScreen', { minimize });
  }

  function syncNativeAdhanScreenPref() {
    callNativeAdhan('setScreenEnabled', { enabled: isAdhanScreenEnabled() });
  }

  // طلب الفتح يأتي من معامل الرابط ?adhanNow=1&prayer=... أو من المنبه الأصلي
  async function consumeAdhanLaunch() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('adhanNow') === '1') {
      const prayer = params.get('prayer');
      params.delete('adhanNow');
      params.delete('prayer');
      const rest = params.toString();
      window.history.replaceState(window.history.state, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash);
      return { prayer };
    }
    const launch = await callNativeAdhan('consumeLaunch');
    return launch && launch.adhanNow ? { prayer: launch.prayer } : null;
  }

  async function openAdhanFromLaunch(prayer) {
    const key = PRAYERS_KEYS.includes(prayer) ? prayer : 'Dhuhr';
    const status = await getNativeAdhanStatus();
    if (status) {
      // الخدمة الأصلية هي التي تشغّل الصوت: نتابعها فقط حتى لا يتكرر الأذان
      if (!status.playing) return;
      followNativeAdhan(status);
      const root = document.getElementById('mzAdhanScreen');
      if (root && adhanScreenSession && isAdhanScreenEnabled()) root.classList.remove('hidden');
      return;
    }
    const now = new Date();
    lastTriggeredMinuteKey = `${now.toDateString()}_${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    playAdhanForPrayer(key, false);
  }

  const ADHAN_PERMISSIONS = [
    { type: 'overlay', title: 'الظهور فوق التطبيقات الأخرى', hint: 'لتظهر شاشة الأذان وأنت تستخدم تطبيقاً آخر' },
    { type: 'fullScreen', title: 'إشعارات ملء الشاشة', hint: 'لتظهر شاشة الأذان والهاتف مقفل' }
  ];

  // تعرض نافذة صغيرة بالأذونات الناقصة فقط، وكل زر يفتح صفحة الإعداد مباشرة
  // options.onlyUpdate : تحديث النافذة المفتوحة بعد العودة من الإعدادات دون فتح نافذة جديدة
  async function checkAdhanScreenPermissions(options = {}) {
    let box = document.getElementById('mzAdhanPerms');
    if (options.onlyUpdate && !box) return;
    if (!isAdhanScreenEnabled()) return;
    const granted = await callNativeAdhan('permissions');
    if (!granted) return;
    box = document.getElementById('mzAdhanPerms');
    const missing = ADHAN_PERMISSIONS.filter((p) => !granted[p.type]);
    if (!missing.length) {
      if (box) box.remove();
      return;
    }

    if (!box) {
      box = document.createElement('div');
      box.id = 'mzAdhanPerms';
      // role="dialog": زر الرجوع في أندرويد يضيف class="hidden" فنزيل النافذة
      box.setAttribute('role', 'dialog');
      box.style.cssText = 'position:fixed;inset:0;z-index:100060;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,0.7);direction:rtl;';
      box.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn?.dataset.perm) callNativeAdhan('openPermissionSettings', { type: btn.dataset.perm });
        else if (btn || e.target === box) box.remove();
      });
      new MutationObserver(() => {
        if (box.classList.contains('hidden')) box.remove();
      }).observe(box, { attributes: true, attributeFilter: ['class'] });
      document.body.appendChild(box);
    }

    const btnStyle = 'width:100%;margin-top:10px;padding:11px 14px;border-radius:14px;border:1px solid #d4af37;font-family:inherit;font-weight:800;cursor:pointer;';
    box.innerHTML = `
      <div style="width:min(360px,100%);padding:18px;border-radius:18px;border:1px solid rgba(212,175,55,0.6);background:#042e22;color:#fff;text-align:center;">
        <div style="font-weight:800;color:#f3d98b;">لتفتح شاشة الأذان تلقائياً فعّل:</div>
        ${missing
          .map((p) => `<button type="button" data-perm="${p.type}" style="${btnStyle}background:#d4af37;color:#042e22;">${p.title}<br><small>${p.hint}</small></button>`)
          .join('')}
        <button type="button" style="${btnStyle}background:transparent;color:#f3d98b;">لاحقاً</button>
      </div>
    `;
  }

  // شريط الرئيسية: يظهر فقط إذا كان إذن «تنبيهات ملء الشاشة» غير مفعّل
  async function refreshFullScreenBanner() {
    const banner = document.getElementById('fullScreenPermBanner');
    if (!banner || !getNativeAdhanPlugin()) return;
    const granted = await callNativeAdhan('permissions');
    if (!granted) return;
    banner.classList.toggle('hidden', granted.fullScreen !== false);
  }

  function initAdhanScreen() {
    document.getElementById('fullScreenPermBanner')?.addEventListener('click', () => {
      callNativeAdhan('openPermissionSettings', { type: 'fullScreen' });
    });
    ensureAdhanScreenToggle();
    syncNativeAdhanScreenPref();
    const check = async () => {
      if (document.visibilityState !== 'visible') return;
      refreshFullScreenBanner();
      checkAdhanScreenPermissions({ onlyUpdate: true });
      const launch = await consumeAdhanLaunch();
      if (launch) openAdhanFromLaunch(launch.prayer);
      else getNativeAdhanStatus().then(followNativeAdhan);
    };
    document.addEventListener('visibilitychange', check);
    try {
      const reg = window.Capacitor?.Plugins?.App?.addListener('appStateChange', (state) => {
        if (state && state.isActive) check();
      });
      if (reg && typeof reg.catch === 'function') reg.catch(() => {});
    } catch (e) {
      // تجاهل
    }
    check();
  }

  function stopAdhanPreview() {
    // إغلاق شاشة الأذان، وإيقاف المشغّل الأصلي إن كانت تتابعه
    const screenSession = closeAdhanScreen();
    if (screenSession) releaseNativeAdhanScreen(false);
    if (screenSession && screenSession.mode === 'native') {
      getNativeAdhanPlugin()?.stop().catch(() => {});
    }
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
        // تحميل صريح للمصدر الجديد قبل التشغيل حتى لا يبقى مصدر المؤذن السابق عالقاً في WebView
        adhanAudio.load();
        await adhanAudio.play();
        if (!cachedUrl) {
          cacheUrlInBackground(ADHAN_CACHE_NAME, url);
        }
        return true;
      } catch (e) {
        // تجربة الرابط التالي
      }
    }

    // المرحلة الثانية: تنزيل أصلي (CapacitorHttp) لكل رابط بعيد ثم تشغيله من ملف مؤقت
    const remoteUrls = [];
    urls.forEach((u) => {
      if (!u || !/^https?:\/\//i.test(u)) return;
      if (!remoteUrls.includes(u)) remoteUrls.push(u);
    });
    if (remoteUrls.length > 0) {
      App.showToast('جاري تحميل صوت الأذان...', 'info');
      for (const url of remoteUrls) {
        const blobUrl = await fetchAudioBlobUrlNative(url);
        if (!blobUrl) continue;
        // أوقف المستخدم التشغيل أثناء التنزيل: لا نشغّل بعدها
        if (previewingPrayerKey === null) return true;
        try {
          adhanAudio.src = blobUrl;
          adhanAudio.load();
          await adhanAudio.play();
          return true;
        } catch (e) {
          // الرابط التالي
        }
      }
    }
    return false;
  }

  // عند اختيار مؤذن من القائمة المدمجة: نمسح نهائياً الصوت المخصص المحفوظ من الهاتف لهذه الصلاة
  // (الملف في IndexedDB + اسمه في الإعدادات + الشارة المعروضة) كي لا يعود تشغيله أبداً بدل المؤذن المختار
  async function clearCustomAdhanForPrayer(prayerKey) {
    try {
      await App.audioDB.deleteAudioFile(`adhan_${prayerKey}`);
    } catch (e) {
      // لا يوجد ملف مخصص محفوظ: لا شيء لمسحه
    }
    if (adhanSettings[prayerKey]) adhanSettings[prayerKey].customName = '';
    const badge = document.getElementById(`custom-badge-${prayerKey}`);
    if (badge) badge.textContent = 'لم يُستورد ملف مخصص بعد';
  }

  // يوقف أي تشغيل جارٍ ويفرّغ مصدر عنصر الصوت كي لا يبقى الصوت السابق (المخصص) عالقاً فيه
  function resetAdhanAudioElement() {
    try {
      adhanAudio.pause();
      adhanAudio.removeAttribute('src');
      adhanAudio.load();
    } catch (e) {
      // تجاهل
    }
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

    // القائمة المعروضة هي مصدر الحقيقة: إن اختار المستخدم مؤذناً من القائمة فهو المعتمد فوراً حتى قبل ضغط "حفظ"
    const shownSelect = document.querySelector(`.prayer-muezzin-select[data-prayer="${prayerKey}"]`);
    if (cfg && shownSelect && shownSelect.value && shownSelect.value !== cfg.source) {
      if (shownSelect.value === 'custom' || MUEZZIN_LIBRARY[shownSelect.value]) {
        cfg.source = shownSelect.value;
        saveAdhanSettings();
      }
    }

    // تطبيق درجة الصوت المختارة لهذه الصلاة (عند التجربة وعند وقت الأذان الفعلي)
    adhanAudio.volume = getPrayerVolumeFraction(prayerKey);

    // نعرف أولاً أي الملفات المحلية موجودة (manifest) قبل اختيار الروابط
    await localAudioReady;

    if (cfg && cfg.source === 'custom') {
      const saved = await App.audioDB.getAudioUrl(`adhan_${prayerKey}`);
      if (saved && saved.url) {
        candidateUrls.push(saved.url);
      } else {
        App.showToast('لم يُختر ملف مخصص بعد، سيتم تشغيل الحرم المكي', 'warn');
        candidateUrls.push(...getAdhanUrlCandidates('makkah_mulla'));
      }
    } else {
      // مؤذن محمّل من المستخدم (IndexedDB): يُشغَّل أولاً بلا إنترنت، ثم الروابط البعيدة احتياطاً
      const downloadedUrl = cfg && MUEZZIN_LIBRARY[cfg.source] ? await getDownloadedMuezzinUrl(cfg.source) : null;
      if (downloadedUrl) candidateUrls.push(downloadedUrl);
      candidateUrls.push(...getAdhanUrlCandidates(cfg?.source));
    }

    previewingPrayerKey = prayerKey;
    const stopBtn = document.getElementById('btnStopAdhanPreview');
    if (stopBtn) stopBtn.classList.remove('hidden');

    const activeBtn = document.querySelector(`.prayer-preview-btn[data-prayer="${prayerKey}"]`);
    if (activeBtn) {
      activeBtn.classList.add('playing');
      activeBtn.textContent = '⏹ إيقاف';
    }

    if (isAdhanScreenEnabled()) {
      openAdhanScreen(prayerKey, 'web', isPreview);
      // المؤذن الذي يُشغَّل فعلاً، لنأخذ توقيته (الملف المخصص بلا توقيت)
      const source = cfg?.source;
      adhanScreenSession.muezzinKey = source === 'custom' ? '' : MUEZZIN_LIBRARY[source] ? source : 'makkah_mulla';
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
      const localKey = MUEZZIN_LIBRARY[cfg?.source] ? cfg.source : 'makkah_mulla';
      App.showToast(
        !isBundledMuezzin(localKey)
          ? 'تعذر تشغيل هذا المؤذن بلا إنترنت، اضغط «⬇️ تحميل الصوت» ليعمل دائماً أو تحقق من الاتصال'
          : isLocalAdhanKnown(localKey) === true
          ? 'تعذر تشغيل ملف الأذان المحلي، أعد تثبيت التطبيق من أحدث إصدار'
          : 'ملف الأذان غير موجود داخل هذا الإصدار من التطبيق وتعذر تحميله من الشبكة، ثبّت أحدث إصدار أو تحقق من الإنترنت',
        'warn'
      );
      stopAdhanPreview();
    }
  }

  adhanAudio.addEventListener('ended', stopAdhanPreview);

  function renderPrayersStudioList() {
    const listEl = document.getElementById('prayersStudioList');
    if (!listEl || !currentTimings) return;

    const nextInfo = getNextPrayerInfo();
    listEl.innerHTML = '';
    ensureMuezzinDownloadStyles();

    const muezzinCountArabic = App.toArabicDigits(Object.keys(MUEZZIN_LIBRARY).length);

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
            `<option value="${k}" ${cfg.source === k ? 'selected' : ''}>${escapeHtml(muezzinOptionLabel(k, item))}</option>`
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

          <div class="muezzin-dl-row${cfg.source === 'custom' || !MUEZZIN_LIBRARY[cfg.source] ? ' hidden' : ''}" data-prayer="${key}">${MUEZZIN_LIBRARY[cfg.source] ? muezzinDownloadControlsHtml(cfg.source) : ''}</div>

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

    // لوحة المكتبة: كل المؤذنين مع زر «⬇️ تحميل الصوت» (أو «✓ محمّل» + حذف) بجانب كل واحد
    const libPanel = document.createElement('details');
    libPanel.className = 'muezzin-library-panel';
    libPanel.innerHTML = muezzinLibraryPanelHtml();
    listEl.appendChild(libPanel);

    // مستمع واحد مفوَّض لأزرار التحميل والحذف في البطاقات واللوحة (يُربط مرة واحدة فقط)
    if (!listEl.dataset.mzBound) {
      listEl.dataset.mzBound = '1';
      listEl.addEventListener('click', (e) => {
        const dl = e.target && e.target.closest ? e.target.closest('[data-mz-dl]') : null;
        if (dl) {
          e.preventDefault();
          downloadMuezzinAudio(dl.getAttribute('data-mz-dl'));
          return;
        }
        const del = e.target && e.target.closest ? e.target.closest('[data-mz-del]') : null;
        if (del) {
          e.preventDefault();
          deleteDownloadedMuezzin(del.getAttribute('data-mz-del'));
          return;
        }
        const adminSync = e.target && e.target.closest ? e.target.closest('[data-mz-admin-sync]') : null;
        if (adminSync) {
          openAdhanSyncEditor(adminSync.getAttribute('data-mz-admin-sync'));
          return;
        }
        const adminDel = e.target && e.target.closest ? e.target.closest('[data-mz-admin-del]') : null;
        if (adminDel) {
          e.preventDefault();
          confirmDeleteCloudMuezzin(adminDel.getAttribute('data-mz-admin-del'));
        }
      });
    }

    listEl.querySelectorAll('.prayer-enable-toggle').forEach((input) => {
      input.addEventListener('change', () => {
        const key = input.dataset.prayer;
        adhanSettings[key].enabled = input.checked;
        saveAdhanSettings();
        App.showToast(
          input.checked ? 'تم تفعيل تنبيه الصلاة' : 'تم كتم تنبيه الصلاة',
          'info'
        );
        if (input.checked) checkAdhanScreenPermissions();
      });
    });

    listEl.querySelectorAll('.prayer-muezzin-select').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const key = sel.dataset.prayer;
        const chosen = sel.value;
        adhanSettings[key].source = chosen;

        // أي تجربة صوت جارية تتوقف ويُفرَّغ عنصر الصوت من الصوت السابق
        if (previewingPrayerKey === key) stopAdhanPreview();
        resetAdhanAudioElement();

        const lib = MUEZZIN_LIBRARY[chosen];
        if (lib) {
          // مؤذن من القائمة المدمجة: مسح/تجاوز صوت الهاتف المخصص فوراً
          await clearCustomAdhanForPrayer(key);
        }
        saveAdhanSettings();

        if (lib && lib.url) {
          cacheAdhanRemoteIfNeeded(chosen);
        }
        refreshMuezzinDownloadUI();
        // الإشعار الأصلي (والتطبيق مغلق) يجب أن يحمل صوت المؤذن الجديد فوراً
        autoRescheduleAdhanIfNeeded(true);
        if (lib && !isBundledMuezzin(chosen)) {
          const fb = MUEZZIN_LIBRARY[NATIVE_FALLBACK_SOUND[key]];
          App.showToast(
            `تم اختيار المؤذن: ${lib.label} — يُشغَّل داخل التطبيق${isMuezzinDownloaded(chosen) ? ' بلا إنترنت' : ' (حمّله ليعمل بلا إنترنت)'}؛ وعند إغلاق التطبيق يرنّ إشعار الأذان بصوت ${fb ? fb.label : 'أساسي'}`,
            'success'
          );
        } else {
          App.showToast(`تم اختيار المؤذن: ${lib?.label || 'ملف مخصص'}`, 'success');
        }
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
          refreshMuezzinDownloadUI();

          const badge = document.getElementById(`custom-badge-${key}`);
          if (badge) badge.textContent = `الملف المحفوظ: ${saved.name}`;

          App.showToast(`تم حفظ صوت الأذان المخصص: ${saved.name}`, 'success');
        } catch (err) {
          App.showToast('تعذر حفظ الملف الصوتي من الهاتف', 'warn');
        }
        // تفريغ الحقل ليعمل اختيار الملف نفسه مرة أخرى لاحقاً بعد أن يُمسح عند اختيار مؤذن
        try {
          fileInput.value = '';
        } catch (e) {
          // تجاهل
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
        if (muezzinSel) {
          adhanSettings[key].source = muezzinSel.value;
          if (MUEZZIN_LIBRARY[muezzinSel.value]) await clearCustomAdhanForPrayer(key);
        }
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
        if (lib && lib.url) cacheAdhanRemoteIfNeeded(adhanSettings[key].source);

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
  const NATIVE_FALLBACK_SOUND = {
    Fajr: 'madinah_haram_1',
    Dhuhr: 'makkah_mulla',
    Asr: 'abdulbasit',
    Maghrib: 'alafasy',
    Isha: 'qatami'
  };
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

    const mosqueTimes = getAdhanMosqueTimes(getAdhanMosque(), date);
    if (mosqueTimes) return applyAdhanOffsets(mosqueTimes);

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

      const nativeAlarms = [];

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
          nativeAlarms.push({
            id: ADHAN_NOTIF_BASE_ID + dayIdx * 10 + prayerIdx,
            at: at.getTime(),
            prayer: key,
            title: `حان الآن موعد أذان ${pName}`,
            body: `توقيت صلاة ${pName} (${timings[key]}) — تطبيق مِحْرَاب`,
            sound: soundKey,
            volume: adhanSettings[key]?.volume ?? 80
          });
        });
      });

      // المشغّل الأصلي (إن وُجد) يستبدل قائمة منبهاته كاملة، فلا نجدول إشعارات صوتية مكررة
      const nativePlugin = getNativeAdhanPlugin();
      let nativeScheduled = false;
      if (nativePlugin) {
        try {
          await nativePlugin.schedule({ alarms: nativeAlarms });
          nativeScheduled = true;
          App.storage.set(NATIVE_ENGINE_KEY, true);
        } catch (e) {
          // نعود لجدولة الإشعارات المعتادة
        }
      }

      if (notifications.length === 0) {
        App.storage.set(ADHAN_AUTO_RESCHEDULE_KEY, true);
        if (!silent) App.showToast('جميع الصلوات معطلة حالياً — فعّل صلاة واحدة على الأقل', 'warn');
        return { ok: true, native: true, count: 0, reason: 'none-enabled' };
      }

      if (!nativeScheduled) await localNotifs.schedule({ notifications });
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
      checkAdhanScreenPermissions();
    } else if (result.ok && !result.native) {
      App.showToast('تم تفعيل تنبيهات الأذان داخل التطبيق (الجدولة بالخلفية تعمل في نسخة APK)', 'success');
    }
  }

  // إعادة جدولة تلقائية صامتة مرة يومياً عند فتح التطبيق للحفاظ على نافذة الـ 7 أيام متجددة
  async function autoRescheduleAdhanIfNeeded(force = false) {
    if (!getLocalNotificationsPlugin()) return;
    if (!App.storage.get(ADHAN_AUTO_RESCHEDULE_KEY, false)) return;
    const last = App.storage.get(ADHAN_LAST_SCHEDULE_KEY, '');
    // أول تشغيل بعد إضافة المشغّل الأصلي: ننقل الجدولة إليه فوراً
    const needsEngineSwitch = !!getNativeAdhanPlugin() && !App.storage.get(NATIVE_ENGINE_KEY, false);
    if (!force && !needsEngineSwitch && last === new Date().toDateString()) return;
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
            triggerLiveAdhan(prayerKey);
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

  // ==================== ربط المساجد ببيانات Mawaqit.net الرسمية ====================
  // كل مسجد يُربط بصفحته الرسمية على mawaqit.net (slug) فتُعرض أوقاته هو، لا أوقات موقع المستخدم.
  // ملاحظة: بحث Mawaqit الرسمي (/api/2.0/mosque/search) صار خاصاً ويتطلب Api-Access-Token،
  // لذلك نعتمد على المصادر العامة التي لا تحتاج مفتاحاً:
  //   1) خريطة مساجد الدولة: /api/2.0/mosque/map/{CC} -> مطابقة بالمسافة والاسم + بحث بالاسم
  //   2) صفحة المسجد العامة mawaqit.net/en/{slug} وفيها confData (الأوقات اليومية والتقويم والإقامة)
  //   3) ربط يدوي بلصق رابط/معرّف صفحة المسجد
  const MAWAQIT_BASE = 'https://mawaqit.net';
  // v3: مفتاح جديد يمسح كل كاش قديم فوراً (v1 وv2 بُنيا من conf.times القديمة التي قد تكون من تاريخ سابق فتظهر مخالفة للموقع الرسمي)
  const MAWAQIT_TIMES_KEY = 'mihrab_mawaqit_times_v3';
  try {
    localStorage.removeItem('mihrab_mawaqit_times_v1');
    localStorage.removeItem('mihrab_mawaqit_times_v2');
  } catch (e) {
    // تجاهل: التخزين غير متاح
  }
  const MAWAQIT_NEAR_KEY = 'mihrab_mawaqit_near_v1';
  const MAWAQIT_COUNTRY_KEY = 'mihrab_mawaqit_country_v1';
  const MAWAQIT_REFRESH_MS = 12 * 60 * 60 * 1000;
  const MAWAQIT_RETRY_MS = 2 * 60 * 1000;
  const MAWAQIT_NEAR_RADIUS_KM = 60;
  const MAWAQIT_BROWSER_UA =
    'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';

  const MOSQUE_NAME_STOP_WORDS = new Set([
    'moschee', 'mosque', 'mosquee', 'masjid', 'mesjid', 'camii', 'cami', 'jami', 'jamii',
    'ditib', 'igmg', 'vikz', 'islamische', 'islamischer', 'islamic', 'gemeinde', 'verein',
    'kulturverein', 'zentrum', 'center', 'centre', 'der', 'die', 'das', 'und', 'gmbh',
    'germany', 'deutschland', 'muslimische', 'muslim', 'the', 'of', 'el', 'al'
  ]);

  let mawaqitCountryMemo = null; // { cc, list }
  let mawaqitCountryPromise = null; // { cc, promise }
  const mawaqitInflight = {};
  const mawaqitFailedAt = {};
  const mawaqitLastError = {};
  let mawaqitSearchResults = [];
  let mosqueViewsDayKey = '';

  function localDateKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function hhmmToMinutes(hhmm) {
    const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }

  function toCleanHHMM(value) {
    const m = String(value == null ? '' : value).match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    const h = Number(m[1]);
    const mi = Number(m[2]);
    if (h > 23 || mi > 59) return null;
    return `${String(h).padStart(2, '0')}:${m[2]}`;
  }

  function minuteDelta(a, b) {
    let d = a - b;
    while (d > 720) d -= 1440;
    while (d < -720) d += 1440;
    return d;
  }

  // ---------- نقل الشبكة: CapacitorHttp الأصلي (بلا قيود CORS) ثم fetch احتياطاً ----------
  function getCapacitorHttpPlugin() {
    try {
      const cap = window.Capacitor;
      if (!cap) return null;
      if (cap.Plugins && cap.Plugins.CapacitorHttp) return cap.Plugins.CapacitorHttp;
      if (typeof cap.registerPlugin === 'function') return cap.registerPlugin('CapacitorHttp');
    } catch (e) {
      // تجاهل
    }
    return null;
  }

  // نقل عام: CapacitorHttp الأصلي أولاً (بلا CORS) ثم fetch احتياطاً
  async function httpGetText(url, timeoutMs = 15000) {
    const http = getCapacitorHttpPlugin();
    let pluginRes = null;
    if (http && typeof http.get === 'function') {
      try {
        pluginRes = await http.get({
          url,
          headers: {
            'User-Agent': MAWAQIT_BROWSER_UA,
            Accept: 'text/html,application/json;q=0.9,*/*;q=0.8'
          },
          responseType: 'text',
          connectTimeout: timeoutMs,
          readTimeout: timeoutMs
        });
      } catch (e) {
        pluginRes = null;
      }
    }

    if (pluginRes && typeof pluginRes.status === 'number') {
      if (pluginRes.status >= 200 && pluginRes.status < 300) {
        return typeof pluginRes.data === 'string' ? pluginRes.data : JSON.stringify(pluginRes.data);
      }
      const err = new Error(`HTTP ${pluginRes.status}`);
      err.status = pluginRes.status;
      throw err;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        headers: { Accept: 'text/html,application/json;q=0.9,*/*;q=0.8' },
        signal: controller.signal
      });
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return await res.text();
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async function mawaqitHttpGetText(url, timeoutMs = 15000) {
    return httpGetText(url, timeoutMs);
  }

  // وسطاء CORS عامّون: يُجرَّبون بالتوازي مع الاتصال المباشر عند جلب صفحة المسجد،
  // فإن حجبت Cloudflare أو WebView الاتصال المباشر نجح أحدهم
  const MAWAQIT_CORS_PROXIES = [
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
    (u) => `https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(u)}`,
    (u) => `https://thingproxy.freeboard.io/fetch/${u}`
  ];

  // يُرجع نتيجة أول مهمة تنجح، ويرفض فقط إذا فشلت كلها (متوافق مع WebView القديم بلا Promise.any)
  function firstSuccessful(tasks) {
    return new Promise((resolve, reject) => {
      let pending = tasks.length;
      const errors = [];
      if (pending === 0) {
        reject(new Error('لا توجد مصادر للجلب'));
        return;
      }
      tasks.forEach((run, i) => {
        Promise.resolve()
          .then(run)
          .then(resolve, (err) => {
            errors[i] = err;
            pending -= 1;
            if (pending === 0) {
              const msgs = errors.filter(Boolean).map((e) => (e && e.message) || String(e));
              reject(new Error(msgs.slice(0, 3).join(' | ') || 'فشل الجلب'));
            }
          });
      });
    });
  }

  // ---------- استخراج confData من صفحة المسجد ----------
  function sliceBalancedJsonObject(text, start) {
    let depth = 0;
    let inStr = false;
    let esc = false;
    for (let i = start; i < text.length; i++) {
      const c = text[i];
      if (inStr) {
        if (esc) esc = false;
        else if (c === '\\') esc = true;
        else if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') inStr = true;
      else if (c === '{' || c === '[') depth++;
      else if (c === '}' || c === ']') {
        depth--;
        if (depth === 0) return text.slice(start, i + 1);
      }
    }
    return null;
  }

  function readJsStringLiteral(text, start) {
    const quote = text[start];
    let out = '';
    for (let i = start + 1; i < text.length; i++) {
      const c = text[i];
      if (c === '\\') {
        const n = text[i + 1];
        if (n === undefined) return null;
        out += n === "'" ? "'" : c + n;
        i++;
        continue;
      }
      if (c === quote) {
        try {
          return JSON.parse(`"${out}"`);
        } catch (e) {
          return null;
        }
      }
      if (c === '\n') return null;
      out += c === '"' ? '\\"' : c;
    }
    return null;
  }

  // الطريقة 1: تعريف confData = {...} أو confData = JSON.parse('...') كما في صفحة المسجد
  function extractConfFromAssignment(html) {
    const re = /\bconfData\s*=\s*/g;
    let match;
    while ((match = re.exec(html)) !== null) {
      const i = match.index + match[0].length;
      if (html[i] === '{') {
        const raw = sliceBalancedJsonObject(html, i);
        if (raw) {
          try {
            const obj = JSON.parse(raw);
            if (obj && typeof obj === 'object') return obj;
          } catch (e) {
            // جرّب التعريف التالي
          }
        }
      } else if (html.startsWith('JSON.parse(', i)) {
        const q = i + 11;
        if (html[q] === '"' || html[q] === "'") {
          const str = readJsStringLiteral(html, q);
          if (str) {
            try {
              const obj = JSON.parse(str);
              if (obj && typeof obj === 'object') return obj;
            } catch (e) {
              // جرّب التعريف التالي
            }
          }
        }
      }
    }
    return null;
  }

  function decodeBasicHtmlEntities(text) {
    return text
      .replace(/&quot;/g, '"')
      .replace(/&#0*34;/g, '"')
      .replace(/&#0*39;/g, "'")
      .replace(/&amp;/g, '&');
  }

  // الطريقة 2 (احتياطية): قراءة حقول الأوقات مباشرة من النص حتى لو تعذّر تحليل كائن confData كاملاً
  function extractConfFromFields(html) {
    // مصفوفة conf.times الحيّة لليوم الحالي: نفحص كل ظهور لـ "times" ونأخذ أول مصفوفة فيها 5 أو 6 أوقات صحيحة
    let times = null;
    const timesRe = /"times"\s*:\s*(\[[^\]]*\])/g;
    let timesMatch;
    while ((timesMatch = timesRe.exec(html)) !== null) {
      try {
        const candidate = JSON.parse(timesMatch[1]);
        if (Array.isArray(candidate) && candidate.length >= 5 && candidate.filter((t) => toCleanHHMM(t)).length >= 5) {
          times = candidate;
          break;
        }
      } catch (e) {
        // جرّب الظهور التالي
      }
    }
    if (!times) return null;

    const conf = { times };
    const strField = (name) => {
      const m = html.match(new RegExp(`"${name}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
      if (!m) return null;
      try {
        return JSON.parse(`"${m[1]}"`);
      } catch (e) {
        return m[1];
      }
    };
    const shuruq = strField('shuruq');
    if (shuruq) conf.shuruq = shuruq;
    const jumua = strField('jumua');
    if (jumua) conf.jumua = jumua;
    const name = strField('name');
    if (name) conf.name = name;
    const uuid = strField('uuid');
    if (uuid) conf.uuid = uuid;
    const lat = html.match(/"latitude"\s*:\s*"?(-?\d+(?:\.\d+)?)"?/);
    const lon = html.match(/"longitude"\s*:\s*"?(-?\d+(?:\.\d+)?)"?/);
    if (lat) conf.latitude = Number(lat[1]);
    if (lon) conf.longitude = Number(lon[1]);
    if (/"jumuaAsDuhr"\s*:\s*true/.test(html)) conf.jumuaAsDuhr = true;
    if (/"iqamaEnabled"\s*:\s*false/.test(html)) conf.iqamaEnabled = false;

    const grabStructure = (key) => {
      const m = html.match(new RegExp(`"${key}"\\s*:\\s*(?=[\\[{])`));
      if (!m) return null;
      const raw = sliceBalancedJsonObject(html, m.index + m[0].length);
      if (!raw) return null;
      try {
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    };
    const iqama = grabStructure('iqama');
    if (Array.isArray(iqama)) conf.iqama = iqama;
    const calendar = grabStructure('calendar');
    if (calendar && typeof calendar === 'object') conf.calendar = calendar;
    const iqamaCalendar = grabStructure('iqamaCalendar');
    if (iqamaCalendar && typeof iqamaCalendar === 'object') conf.iqamaCalendar = iqamaCalendar;
    return conf;
  }

  // احتياطي أخير: مصفوفة من 5–6 أوقات HH:MM يسبقها مباشرةً اسم يدل على الأوقات (times / prayer / salat) بأي نوع اقتباس
  // لا تُؤخذ أي مصفوفة مجهولة (حتى لا تُلتقط أيام تقويم قديمة)، ويبقى فحص الترتيب المنطقي للأوقات قائماً في buildMawaqitEntry
  function extractConfLoose(text) {
    if (typeof text !== 'string' || !text) return null;
    const q = '(?:"|\'|&quot;|&#0*39;|&#0*34;)?';
    const t = `${q}\\d{1,2}:\\d{2}${q}`;
    const re = new RegExp(`\\[\\s*(?:${t}\\s*,\\s*){4,5}${t}\\s*\\]`, 'g');
    let m;
    while ((m = re.exec(text)) !== null) {
      const before = text.slice(Math.max(0, m.index - 60), m.index);
      if (!/time|prayer|salat|salah|adhan|azan/i.test(before)) continue;
      const times = m[0].match(/\d{1,2}:\d{2}/g);
      if (times && (times.length === 5 || times.length === 6)) return { times };
    }
    return null;
  }

  // وصف مفصّل لصفحة وصلت بلا بيانات أوقات: يكشف كيف تُحمَّل الأوقات فعلاً (سكربتات، متغيرات، روابط API، سياق الأوقات)
  function describeMawaqitHtmlDeep(html) {
    const text = typeof html === 'string' ? html : '';
    const lines = [];
    const uniq = (arr, n) => [...new Set(arr)].slice(0, n);

    const kw = ['confData', 'times', 'shuruq', 'iqama', 'calendar', 'fajr', 'prayer', 'uuid', 'jumua', 'data-page', '__NUXT__', '__INITIAL', 'application/json', 'ld+json'];
    lines.push('كلمات: ' + kw.map((k) => `${k}=${(text.match(new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')) || []).length}`).join(' '));
    lines.push(`&quot;times=${/&quot;times&quot;/.test(text)} \\"times=${/\\"times\\"/.test(text)} 'times'=${/'times'/.test(text)}`);

    const srcs = uniq((text.match(/<script[^>]+src=["'][^"']+["']/gi) || []).map((x) => (x.match(/src=["']([^"']+)["']/i) || [])[1].split('?')[0]), 14);
    lines.push('سكربتات: ' + srcs.join(' | '));

    const names = uniq((text.match(/(?:\bvar|\blet|\bconst|window\.)\s*([A-Za-z_$][\w$]{2,})\s*=/g) || []).map((x) => x.replace(/\s+/g, ' ')), 25);
    lines.push('متغيرات: ' + names.join(' ; '));

    const apis = uniq(text.match(/(?:https?:)?\/\/[^\s"'<>]{0,60}\/api\/[^\s"'<>]{0,80}|["']\/api\/[^\s"'<>]{0,80}/g) || [], 10);
    lines.push('روابط API: ' + (apis.join(' | ') || 'لا شيء'));

    const timeCtx = [];
    const timeRe = /\d{1,2}:\d{2}/g;
    let tm;
    let guard = 0;
    while ((tm = timeRe.exec(text)) !== null && timeCtx.length < 3 && guard++ < 400) {
      const ctx = text.slice(Math.max(0, tm.index - 70), tm.index + 90).replace(/\s+/g, ' ');
      if (/fajr|dhuhr|shuruq|prayer|times|iqama|فجر/i.test(ctx)) timeCtx.push(ctx);
    }
    lines.push('سياق أوقات: ' + (timeCtx.join(' ⟶ ') || 'لا يوجد وقت HH:MM قرب كلمات الصلاة'));

    const ctxOf = (re, n, w) => {
      const out = [];
      let mm;
      const r = new RegExp(re.source, 'gi');
      while ((mm = r.exec(text)) !== null && out.length < n) {
        out.push(text.slice(Math.max(0, mm.index - w), mm.index + mm[0].length + w).replace(/\s+/g, ' '));
      }
      return out;
    };
    lines.push('سياق "times": ' + (ctxOf(/times/, 4, 90).join(' ⟶ ') || 'لا شيء'));
    lines.push('سياق "iqama": ' + (ctxOf(/iqama/, 2, 90).join(' ⟶ ') || 'لا شيء'));
    const canon = (text.match(/<link[^>]+rel=["']canonical["'][^>]*>/i) || [''])[0];
    const refresh = (text.match(/<meta[^>]+http-equiv=["']refresh["'][^>]*>/i) || [''])[0];
    lines.push(`canonical: ${canon.slice(0, 200)} | refresh: ${refresh.slice(0, 160)}`);
    const inline = (text.match(/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi) || [])
      .map((x) => x.replace(/\s+/g, ' '))
      .filter((x) => x.length > 60 && !/googletagmanager|gtag|dataLayer/i.test(x.slice(0, 200)))
      .slice(0, 4)
      .map((x) => `[${x.length}] ${x.slice(0, 260)}`);
    lines.push('سكربتات مضمّنة: ' + (inline.join(' ⟶ ') || 'لا شيء'));
    return lines.join('\n');
  }

  function extractMawaqitConfData(html) {
    if (typeof html !== 'string' || !html) return null;

    const direct = extractConfFromAssignment(html);
    if (direct && Array.isArray(direct.times)) return direct;

    const fromFields = extractConfFromFields(html);
    if (fromFields) return fromFields;

    // أحياناً تصل الصفحة بعلامات اقتباس مشفّرة (&quot;) عبر بعض الوسطاء
    if (html.indexOf('&quot;') !== -1) {
      const decoded = decodeBasicHtmlEntities(html);
      const d1 = extractConfFromAssignment(decoded);
      if (d1 && Array.isArray(d1.times)) return d1;
      const d2 = extractConfFromFields(decoded);
      if (d2) return d2;
    }

    // أحياناً تأتي بيانات الصفحة داخل نص مُهرَّب (\"times\":[...]) فنزيل التهريب ونعيد المحاولة
    if (html.indexOf('\\"times\\"') !== -1 || html.indexOf('\\"confData\\"') !== -1) {
      const unescaped = html.replace(/\\"/g, '"').replace(/\\\//g, '/');
      const u1 = extractConfFromAssignment(unescaped);
      if (u1 && Array.isArray(u1.times)) return u1;
      const u2 = extractConfFromFields(unescaped);
      if (u2) return u2;
    }

    // كائن confData موجود لكن بلا times (نعيده ليُستخدم تقويمه إن وُجد)
    if (direct) return direct;

    // آخر محاولة: مصفوفة أوقات يسبقها اسم دال (بأي تنسيق اقتباس)
    const loose = extractConfLoose(html) || (html.indexOf('&quot;') !== -1 ? extractConfLoose(decodeBasicHtmlEntities(html)) : null);
    if (loose) return loose;
    return null;
  }

  // ---------- سجل تشخيص الجلب: يوضّح بالضبط لماذا فشل جلب أوقات مسجد (يُعرض بزر «نسخ التشخيص») ----------
  const mawaqitDiag = {};
  const mawaqitDeepLogged = {};

  function recordMawaqitDiag(slug, line) {
    if (!slug) return;
    if (!mawaqitDiag[slug]) mawaqitDiag[slug] = [];
    if (mawaqitDiag[slug].length < 60) mawaqitDiag[slug].push(String(line).slice(0, 1800));
  }

  function describeMawaqitHtml(html) {
    const text = typeof html === 'string' ? html : '';
    const head = text.slice(0, 70).replace(/\s+/g, ' ');
    const blocked = /just a moment|cf-chl|challenge-platform|attention required|access denied|captcha/i.test(text);
    return `طول=${text.length} confData=${/confData/.test(text)} times=${/"times"/.test(text)} حجب/تحدّي=${blocked} بداية="${head}"`;
  }

  function buildMawaqitDiagText() {
    const slugs = Object.keys(mawaqitDiag);
    let summary = '';
    try {
      const cache = loadMawaqitCache();
      const rows = Object.keys(cache).map((sl) => {
        const e = cache[sl] || {};
        let timesDump = '';
        try {
          timesDump = JSON.stringify(e.times);
        } catch (err) {
          timesDump = '?';
        }
        return `${sl} | المصدر=${e.via || 'غير معروف (قبل التحديث)'} | مصدر الأوقات=${e.timesSource || '?'} | تقويم=${!!e.calendar} | يوم=${e.dateKey} | ${timesDump}`;
      });
      summary = rows.length ? `[المدخلات المحفوظة في الكاش]\n${rows.join('\n')}` : '[المدخلات المحفوظة في الكاش] لا شيء';
    } catch (err) {
      summary = '';
    }
    const body = slugs.map((sl) => `[${sl}]\n${mawaqitDiag[sl].join('\n')}`).join('\n\n');
    if (!slugs.length && !summary) return 'لا يوجد سجل تشخيص بعد';
    return [summary, body].filter(Boolean).join('\n\n');
  }

  async function copyMawaqitDiagToClipboard() {
    const text = buildMawaqitDiagText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {
      // ننتقل إلى الطريقة القديمة
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  // ---------- تحليل الأوقات والإقامة ----------
  // مصفوفة اليوم: 6 قيم [فجر، شروق، ظهر، عصر، مغرب، عشاء] أو 5 قيم بلا شروق
  function mapDayArrayToTimes(arr, shuruqFallback) {
    if (!Array.isArray(arr)) return null;
    const a = arr.map(toCleanHHMM);
    const mins = a.map((v) => hhmmToMinutes(v));
    let t;
    if (arr.length >= 6) {
      // صف اليوم قد يحوي خانات زائدة (مثل تكرار الفجر في أوله) فتنزاح كل الصلوات؛ لذلك نبحث عن أول نافذة من 6 خانات
      // متصاعدة بالترتيب الصحيح [الفجر، الشروق، الظهر، العصر، المغرب، العشاء] وظهرها بين 10:00 و15:30
      let start = -1;
      for (let i = 0; i + 6 <= arr.length && start < 0; i += 1) {
        const w = mins.slice(i, i + 6);
        if (w.some((v) => v === null)) continue;
        let ok = true;
        for (let k = 1; k < 6; k += 1) if (w[k] <= w[k - 1]) ok = false;
        if (ok && w[2] >= 600 && w[2] <= 930) start = i;
      }
      if (start < 0) {
        if (arr.length > 6) return null;
        start = 0;
      }
      t = { Fajr: a[start], Sunrise: a[start + 1], Dhuhr: a[start + 2], Asr: a[start + 3], Maghrib: a[start + 4], Isha: a[start + 5] };
    } else if (arr.length === 5) {
      // مصفوفة من 5 عناصر يكون ثانيها وقت الشروق (بين الفجر والظهر بفارق أقل من 3 ساعات وقبل الظهر بأكثر من ساعتين)
      // هي مصفوفة مقصوصة [فجر، شروق، ظهر، عصر، مغرب] ينقصها العشاء: لا نعرض خانات مُزاحة، نرفضها ليُستعمل مصدر آخر
      const m0 = hhmmToMinutes(a[0]);
      const m1 = hhmmToMinutes(a[1]);
      const m2 = hhmmToMinutes(a[2]);
      if (m0 !== null && m1 !== null && m2 !== null && m1 - m0 > 0 && m1 - m0 < 180 && m2 - m1 > 120) return null;
      t = { Fajr: a[0], Sunrise: toCleanHHMM(shuruqFallback), Dhuhr: a[1], Asr: a[2], Maghrib: a[3], Isha: a[4] };
    } else {
      return null;
    }
    return PRAYERS_KEYS.every((k) => t[k]) ? t : null;
  }

  function pickCalendarDay(cal, monthIdx, day) {
    if (!cal || typeof cal !== 'object') return null;
    let month;
    if (Array.isArray(cal)) {
      month = cal[monthIdx];
    } else {
      // كائن مفتاحه الشهر: إن وُجد المفتاح "0" فالترقيم يبدأ من 0 (يناير=0)، وإلا فالترقيم يبدأ من 1 (يناير=1)
      const zeroBased = Object.prototype.hasOwnProperty.call(cal, '0');
      month = zeroBased ? cal[String(monthIdx)] : cal[String(monthIdx + 1)] !== undefined ? cal[String(monthIdx + 1)] : cal[monthIdx];
    }
    if (!month || typeof month !== 'object') return null;
    if (Array.isArray(month)) return Array.isArray(month[day - 1]) ? month[day - 1] : null;
    const v = month[String(day)];
    return Array.isArray(v) ? v : null;
  }

  function resolveIqamaValue(raw, adhanHHMM) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim();
    if (!s) return null;
    if (/^\d{1,2}:\d{2}$/.test(s)) return toCleanHHMM(s);
    if (/^[+-]?\d{1,3}$/.test(s)) {
      const n = parseInt(s, 10);
      if (!n || !adhanHHMM) return null;
      return shiftHHMM(adhanHHMM, n);
    }
    return null;
  }

  function resolveMawaqitIqama(entry, times, monthIdx, day) {
    if (!entry || entry.iqamaEnabled === false || !times) return null;
    const sources = [];
    const dayArr = pickCalendarDay(entry.iqamaCalendar, monthIdx, day);
    if (Array.isArray(dayArr)) {
      if (dayArr.length >= 6) sources.push([dayArr[0], dayArr[2], dayArr[3], dayArr[4], dayArr[5]]);
      else if (dayArr.length === 5) sources.push(dayArr);
    }
    if (Array.isArray(entry.iqamaDefault) && entry.iqamaDefault.length >= 5) {
      sources.push(entry.iqamaDefault);
    }
    for (const src of sources) {
      const out = {};
      let any = false;
      PRAYERS_KEYS.forEach((key, i) => {
        const v = resolveIqamaValue(src[i], times[key]);
        if (v) {
          out[key] = v;
          any = true;
        }
      });
      if (any) return out;
    }
    return null;
  }

  function mawaqitTimesAreSane(t) {
    if (!t) return false;
    const f = hhmmToMinutes(t.Fajr);
    const d = hhmmToMinutes(t.Dhuhr);
    const a = hhmmToMinutes(t.Asr);
    const m = hhmmToMinutes(t.Maghrib);
    if (f === null || d === null || a === null || m === null) return false;
    if (!(f < d && d < a && a < m)) return false;
    // الظهر بين 10:00 و15:30 بالتوقيت المحلي: يرفض الأوقات المُزاحة (مثل ظهر 08:24 حين يُقرأ الشروق مكان الظهر)
    if (d < 600 || d > 930) return false;
    const sr = hhmmToMinutes(t.Sunrise);
    if (sr !== null && !(f < sr && sr < d)) return false;
    const ish = hhmmToMinutes(t.Isha);
    if (ish !== null && ish <= m && ish >= 180) return false;
    return true;
  }

  function buildMawaqitEntry(conf, slug, now) {
    if (!conf || typeof conf !== 'object') return null;
    const monthIdx = now.getMonth();
    const day = now.getDate();

    // تقويم السنة (confData.calendar) هو المرجع الدقيق لأوقات اليوم: صفحة المسجد تُخزَّن مؤقتاً وقد تبقى conf.times فيها من تاريخ أقدم
    // (كانت تُعرض أوقات أسابيع سابقة). لذلك نقرأ يوم اليوم من التقويم: الشهر now.getMonth() (من 0) واليوم now.getDate()
    // (مفتاح "اليوم" من 1، أو الفهرس اليوم−1 إن كان الشهر مصفوفة). ولا نلجأ إلى conf.times إلا إن غاب التقويم أو فسد.
    const rawCalDay = pickCalendarDay(conf.calendar, monthIdx, day);
    const calToday = mapDayArrayToTimes(rawCalDay, conf.shuruq);
    try {
      recordMawaqitDiag(slug, `صف التقويم الخام لليوم (${monthIdx + 1}/${day}): ${JSON.stringify(rawCalDay)} | conf.times=${JSON.stringify(conf.times)} | shuruq=${conf.shuruq}`);
    } catch (e) {
      // تشخيص فقط
    }
    const confTimes = mapDayArrayToTimes(conf.times, conf.shuruq);

    let times = null;
    let timesSource = '';
    let calOffset = null;
    if (mawaqitTimesAreSane(calToday)) {
      calOffset = 0;
      // فرق التوقيت الصيفي فقط: إن كانت conf.times سليمة وتختلف عن تقويم اليوم بساعة كاملة ثابتة لكل الصلوات نطبّق هذه الساعة.
      // أي فرق آخر (غير ثابت) يعني أن conf.times قديمة فنتجاهلها.
      if (mawaqitTimesAreSane(confTimes)) {
        const deltas = PRAYERS_KEYS.map((k) => minuteDelta(hhmmToMinutes(confTimes[k]), hhmmToMinutes(calToday[k])));
        if (deltas.every((d) => d === deltas[0]) && Math.abs(deltas[0]) === 60) calOffset = deltas[0];
      }
      times = {};
      PRAYERS_KEYS.concat(['Sunrise']).forEach((k) => {
        times[k] = calOffset ? shiftHHMM(calToday[k], calOffset) : calToday[k];
      });
      timesSource = 'calendar';
    } else if (mawaqitTimesAreSane(confTimes)) {
      times = confTimes;
      timesSource = 'times';
    }
    if (!times) return null;

    const calJson = conf.calendar ? JSON.stringify(conf.calendar) : '';
    const iqJson = conf.iqamaCalendar ? JSON.stringify(conf.iqamaCalendar) : '';

    const entry = {
      slug,
      name: String(conf.name || conf.label || slug),
      uuid: conf.uuid || null,
      lat: Number.isFinite(Number(conf.latitude)) && conf.latitude !== null && conf.latitude !== '' ? Number(conf.latitude) : null,
      lon: Number.isFinite(Number(conf.longitude)) && conf.longitude !== null && conf.longitude !== '' ? Number(conf.longitude) : null,
      dateKey: localDateKey(now),
      fetchedAt: now.getTime(),
      tzOffset: now.getTimezoneOffset(),
      times,
      timesSource,
      jumua: toCleanHHMM(conf.jumua),
      jumuaAsDuhr: conf.jumuaAsDuhr === true,
      iqamaEnabled: conf.iqamaEnabled !== false,
      iqamaDefault: Array.isArray(conf.iqama) ? conf.iqama : null,
      iqamaCalendar: iqJson && iqJson.length <= 150000 ? conf.iqamaCalendar : null,
      calendar: calJson && calJson.length <= 150000 ? conf.calendar : null,
      calOffset
    };
    entry.iqama = resolveMawaqitIqama(entry, times, monthIdx, day);
    return entry;
  }

  // أوقات اليوم من المدخل المحفوظ: حيّة (اليوم) ثم من التقويم المعاير ثم قديمة مع تنبيه
  function mawaqitTimesForToday(entry, now) {
    if (!entry || !entry.times) return null;
    const todayKey = localDateKey(now);
    if (entry.dateKey === todayKey) {
      return { times: entry.times, iqama: entry.iqama || null, mode: 'live', dateKey: entry.dateKey };
    }

    const sameTz = entry.tzOffset === now.getTimezoneOffset();
    const ageOk = now.getTime() - entry.fetchedAt < 8 * 24 * 60 * 60 * 1000;
    if (entry.calendar && entry.calOffset !== null && entry.calOffset !== undefined && sameTz && ageOk) {
      const cal = mapDayArrayToTimes(pickCalendarDay(entry.calendar, now.getMonth(), now.getDate()), null);
      if (cal) {
        const shifted = {};
        PRAYERS_KEYS.forEach((k) => {
          shifted[k] = shiftHHMM(cal[k], entry.calOffset);
        });
        return {
          times: shifted,
          iqama: resolveMawaqitIqama(entry, shifted, now.getMonth(), now.getDate()),
          mode: 'calendar',
          dateKey: todayKey
        };
      }
    }

    // بيانات يوم سابق: لا تُعرض أبداً كأنها أوقات اليوم (كانت تظهر مخالفة للموقع الرسمي)؛ يُجلب الحيّ من صفحة المسجد بدلها
    return null;
  }

  // ---------- التخزين المحلي لبيانات Mawaqit ----------
  // نسخة في الذاكرة لما جُلب في هذه الجلسة: تمنع تكرار الجلب لو تعذّر الحفظ في localStorage
  const mawaqitSessionEntries = {};

  function loadMawaqitCache() {
    const stored = App.storage.get(MAWAQIT_TIMES_KEY, {});
    const merged = Object.assign({}, stored && typeof stored === 'object' ? stored : {}, mawaqitSessionEntries);
    // مدخلات محفوظة بأوقات مُزاحة من نسخ سابقة: تُعامل كأنها غير موجودة ليُعاد جلبها بالمنطق الصحيح
    Object.keys(merged).forEach((sl) => {
      const e = merged[sl];
      if (!e || !e.times || !mawaqitTimesAreSane(e.times)) delete merged[sl];
    });
    return merged;
  }

  function saveMawaqitEntry(entry) {
    mawaqitSessionEntries[entry.slug] = entry;
    const stored = App.storage.get(MAWAQIT_TIMES_KEY, {});
    const all = stored && typeof stored === 'object' ? stored : {};
    all[entry.slug] = entry;

    const keep = new Set(getSelectedMosquesList().map((m) => m && m.mawaqit && m.mawaqit.slug).filter(Boolean));
    keep.add(entry.slug);
    const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000;
    Object.keys(all).forEach((slug) => {
      if (!keep.has(slug) && (!all[slug] || all[slug].fetchedAt < cutoff)) delete all[slug];
    });
    const slugs = Object.keys(all);
    if (slugs.length > 12) {
      slugs
        .filter((s) => !keep.has(s))
        .sort((a, b) => all[a].fetchedAt - all[b].fetchedAt)
        .slice(0, slugs.length - 12)
        .forEach((s) => delete all[s]);
    }
    App.storage.set(MAWAQIT_TIMES_KEY, all);
  }

  function mawaqitNeedsRefresh(slug) {
    if (mawaqitInflight[slug]) return false;
    const failed = mawaqitFailedAt[slug];
    if (failed && Date.now() - failed < MAWAQIT_RETRY_MS) return false;
    const entry = loadMawaqitCache()[slug];
    if (!entry) return true;
    if (entry.dateKey !== localDateKey(new Date())) return true;
    return Date.now() - entry.fetchedAt > MAWAQIT_REFRESH_MS;
  }

  // ==================== بيانات المسجد القادمة أصلاً من نتيجة بحث Mawaqit (slug / uuid / times / calendar) ====================
  // نتيجة البحث في Mawaqit تحمل المعرّف الحقيقي (slug, uuid) وأحياناً مصفوفة الأوقات والتقويم نفسها.
  // نحتفظ بها في الذاكرة (لا في localStorage كي لا تتضخم الإعدادات) ونستعملها عند التثبيت مباشرة دون تخمين أي رابط.
  const mawaqitKnownConf = new Map(); // slug -> { conf, day }

  function rememberMawaqitConf(slug, it) {
    if (!slug || !it || typeof it !== 'object') return;
    const hasTimes = Array.isArray(it.times) && it.times.length >= 5;
    const hasCal = !!(it.calendar && typeof it.calendar === 'object');
    if (!hasTimes && !hasCal) return;
    const conf = Object.assign({}, it);
    if (conf.latitude === undefined || conf.latitude === null || conf.latitude === '') {
      conf.latitude = it.lat !== undefined ? it.lat : null;
    }
    if (conf.longitude === undefined || conf.longitude === null || conf.longitude === '') {
      conf.longitude = it.lng !== undefined ? it.lng : it.lon !== undefined ? it.lon : null;
    }
    if (!conf.name && it.label) conf.name = it.label;
    mawaqitKnownConf.set(slug, { conf, day: localDateKey(new Date()) });
  }

  // يبني مدخل الكاش من البيانات المعروفة مسبقاً لهذا المسجد (إن وُجدت وكانت صالحة لليوم)
  // الأوقات الحيّة المحفوظة داخل كائن المسجد المثبت نفسه (mosque.mawaqit.times) كمصدر احتياطي بعد إعادة فتح التطبيق
  function getStoredConfFromPinnedMosque(slug) {
    const target = normalizeMawaqitSlugForCompare(slug);
    for (const m of getSelectedMosquesList()) {
      const mw = m && m.mawaqit;
      if (mw && Array.isArray(mw.times) && mw.times.length >= 5 && normalizeMawaqitSlugForCompare(mw.slug) === target) {
        const conf = { times: mw.times, name: mw.name || m.name || slug, uuid: mw.uuid || null, latitude: m.lat, longitude: m.lon };
        if (mw.shuruq) conf.shuruq = mw.shuruq;
        if (mw.jumua) conf.jumua = mw.jumua;
        return { conf, day: mw.day || '' };
      }
    }
    return null;
  }

  function buildEntryFromKnownConf(slug) {
    const known = mawaqitKnownConf.get(slug) || getStoredConfFromPinnedMosque(slug);
    if (!known) return null;
    try {
      const now = new Date();
      const entry = buildMawaqitEntry(known.conf, slug, now);
      if (!entry) return null;
      // أوقات conf.times وحدها (بلا تقويم) من يوم سابق لا تُعتمد
      if (entry.timesSource !== 'calendar' && known.day !== localDateKey(now)) return null;
      return entry;
    } catch (e) {
      return null;
    }
  }

  // عند تثبيت مسجد من نتائج البحث: احفظ أوقاته فوراً في كاش الأوقات وامسح علامة الفشل السابقة
  function seedMawaqitEntryFromKnownConf(mosque) {
    const slug = mosque && mosque.mawaqit && mosque.mawaqit.slug;
    if (!slug) return false;
    const entry = buildEntryFromKnownConf(slug);
    if (!entry) return false;
    entry.via = 'بيانات القائمة/البحث (عند التثبيت)';
    recordMawaqitDiag(slug, `✓ نجح عبر ${entry.via} — مصدر الأوقات=${entry.timesSource} تقويم=${!!entry.calendar}`);
    saveMawaqitEntry(entry);
    delete mawaqitFailedAt[slug];
    delete mawaqitLastError[slug];
    return true;
  }

  function normalizeMawaqitSlugForCompare(s) {
    return String(s || '').trim().toLowerCase().replace(/\.+$/, '');
  }

  // معلومات إضافية عن المسجد (uuid، إحداثيات) من أي قائمة محفوظة في الذاكرة
  function findMosqueHintBySlug(slug) {
    const target = normalizeMawaqitSlugForCompare(slug);
    const pools = [getSelectedMosquesList(), foundIslamicMosques, mawaqitSearchResults];
    for (const pool of pools) {
      for (const m of pool || []) {
        const mw = m && m.mawaqit;
        if (mw && normalizeMawaqitSlugForCompare(mw.slug) === target) {
          return {
            uuid: mw.uuid || null,
            lat: Number.isFinite(m.lat) ? m.lat : null,
            lon: Number.isFinite(m.lon) ? m.lon : null,
            name: m.name || mw.name || ''
          };
        }
      }
    }
    const known = mawaqitKnownConf.get(slug);
    if (known && known.conf) {
      const la = Number(known.conf.latitude);
      const lo = Number(known.conf.longitude);
      return {
        uuid: known.conf.uuid || null,
        lat: Number.isFinite(la) ? la : null,
        lon: Number.isFinite(lo) ? lo : null,
        name: known.conf.name || ''
      };
    }
    return { uuid: null, lat: null, lon: null, name: '' };
  }

  // يحوّل ردّ JSON من API موقع Mawaqit إلى قائمة عناصر مسجد (أو مصفوفة أوقات يوم واحد)
  function parseMawaqitApiPayload(text) {
    let json = null;
    try {
      json = JSON.parse(text);
    } catch (e) {
      return { items: [], dayTimes: null };
    }
    if (Array.isArray(json)) {
      if (json.length >= 5 && json.every((v) => typeof v === 'string')) return { items: [], dayTimes: json };
      return { items: json.filter((x) => x && typeof x === 'object'), dayTimes: null };
    }
    if (json && typeof json === 'object') {
      for (const k of ['data', 'mosques', 'results', 'items']) {
        if (Array.isArray(json[k])) return { items: json[k].filter((x) => x && typeof x === 'object'), dayTimes: null };
      }
      if (json.data && typeof json.data === 'object' && !Array.isArray(json.data)) return { items: [json.data], dayTimes: null };
      return { items: [json], dayTimes: null };
    }
    return { items: [], dayTimes: null };
  }

  function httpGetTextAnyRoute(url) {
    return firstSuccessful([
      () => mawaqitHttpGetText(url, 15000),
      ...MAWAQIT_CORS_PROXIES.slice(0, 2).map((makeUrl) => () => httpGetText(makeUrl(url), 20000))
    ]);
  }

  // جلب أوقات المسجد من نقاط API المباشرة لـ Mawaqit بالمعرّف الحقيقي (slug / uuid) أو بالإحداثيات — بلا تخمين من اسم المسجد
  async function fetchMawaqitEntryViaApi(slug) {
    const hint = findMosqueHintBySlug(slug);
    const word = String(slug || '').replace(/\.+$/, '');
    const target = normalizeMawaqitSlugForCompare(slug);
    const idForPath = hint.uuid || slug;
    const urls = [];
    urls.push({ url: `${MAWAQIT_BASE}/api/2.0/mosque/search?word=${encodeURIComponent(word)}`, kind: 'search' });
    const spaced = word.replace(/[-_.]+/g, ' ').trim();
    if (spaced && spaced !== word) {
      urls.push({ url: `${MAWAQIT_BASE}/api/2.0/mosque/search?word=${encodeURIComponent(spaced)}`, kind: 'search' });
    }
    if (Number.isFinite(hint.lat) && Number.isFinite(hint.lon)) {
      urls.push({ url: `${MAWAQIT_BASE}/api/2.0/mosque/search?lat=${hint.lat}&lon=${hint.lon}`, kind: 'search' });
    }
    urls.push({ url: `${MAWAQIT_BASE}/api/2.0/mosque/${encodeURIComponent(idForPath)}`, kind: 'direct' });
    urls.push({ url: `${MAWAQIT_BASE}/api/2.0/mosque/${encodeURIComponent(idForPath)}/prayer-times`, kind: 'times' });

    let lastErr = null;
    for (const { url, kind } of urls) {
      try {
        const text = await httpGetTextAnyRoute(url);
        const parsed = parseMawaqitApiPayload(text);
        let conf = null;

        if (kind === 'times') {
          if (parsed.dayTimes) conf = { times: parsed.dayTimes, name: hint.name || slug, uuid: hint.uuid || null, latitude: hint.lat, longitude: hint.lon };
        } else if (parsed.items.length) {
          let hit = parsed.items.find((it) => normalizeMawaqitSlugForCompare(it.slug) === target || (hint.uuid && it.uuid === hint.uuid));
          if (!hit && kind === 'direct' && parsed.items.length === 1) hit = parsed.items[0];
          if (!hit && Number.isFinite(hint.lat) && Number.isFinite(hint.lon)) {
            hit = parsed.items.find((it) => {
              const la = Number(it.latitude !== undefined ? it.latitude : it.lat);
              const lo = Number(it.longitude !== undefined ? it.longitude : it.lng !== undefined ? it.lng : it.lon);
              return Number.isFinite(la) && Number.isFinite(lo) && App.haversineDistanceKm(hint.lat, hint.lon, la, lo) <= 0.08;
            });
          }
          if (hit) {
            if (!Array.isArray(hit.times) && !hit.calendar && kind !== 'direct') continue;
            conf = Object.assign({}, hit);
          }
        }

        if (!conf) {
          recordMawaqitDiag(slug, `API ${url.replace(MAWAQIT_BASE, '')} → لا توجد بيانات مطابقة لهذا المسجد`);
          continue;
        }
        if (conf.latitude === undefined && Number.isFinite(hint.lat)) conf.latitude = hint.lat;
        if (conf.longitude === undefined && Number.isFinite(hint.lon)) conf.longitude = hint.lon;
        const built = buildMawaqitEntry(conf, slug, new Date());
        if (built) return built;
        recordMawaqitDiag(slug, `API ${url.replace(MAWAQIT_BASE, '')} → لا توجد بيانات مطابقة لهذا المسجد`);
      } catch (e) {
        lastErr = e;
        recordMawaqitDiag(slug, `API ${url.replace(MAWAQIT_BASE, '')} → ${(e && e.message) || e}`);
      }
    }
    if (lastErr) throw lastErr;
    return null;
  }

  // بحث الاسم عبر API موقع Mawaqit نفسه (إن كان متاحاً) لإضافة نتائج ببياناتها الأصلية (slug / uuid / times / calendar)
  async function fetchMawaqitSearchApiItems(query) {
    const url = `${MAWAQIT_BASE}/api/2.0/mosque/search?word=${encodeURIComponent(query)}`;
    const text = await mawaqitHttpGetText(url, 8000);
    const parsed = parseMawaqitApiPayload(text);
    return parsed.items.map(normalizeMawaqitMapItem).filter(Boolean);
  }

  async function refreshMawaqitEntry(slug, localeHint) {
    if (mawaqitInflight[slug]) return mawaqitInflight[slug];

    const job = (async () => {
      mawaqitDiag[slug] = [];
      delete mawaqitDeepLogged[`${slug}|m`];
      delete mawaqitDeepLogged[`${slug}|full`];
      // البيانات القادمة أصلاً مع نتيجة البحث (slug الحقيقي + الأوقات/التقويم): تُعتمد مباشرة بلا أي تخمين لرابط الصفحة
      const knownEntry = buildEntryFromKnownConf(slug);
      if (knownEntry) {
        knownEntry.via = 'بيانات القائمة/البحث';
        recordMawaqitDiag(slug, `✓ نجح عبر ${knownEntry.via} — مصدر الأوقات=${knownEntry.timesSource} تقويم=${!!knownEntry.calendar}`);
        saveMawaqitEntry(knownEntry);
        delete mawaqitFailedAt[slug];
        delete mawaqitLastError[slug];
        return knownEntry;
      }

      // لكل رابط للصفحة: اتصال مباشر (CapacitorHttp) + 4 وسطاء CORS بالتوازي، ويُقبل أول ردّ فيه أوقات صحيحة
      // إن لصق المستخدم رابطاً بلغة معيّنة (مثل /de/m/) نجرّب صفحته نفسها أولاً ثم النسخة الإنجليزية
      // المعرّف (slug) هو الحقل الرسمي القادم من بحث Mawaqit كما هو (لا يُبنى من اسم المسجد). بعض المعرّفات تحوي نقاطاً أو تنتهي بنقطة
      // (مثل ...e.V.) فقد يفسّرها الخادم أو وسيط الاتصال امتداداً أو يقصّها، لذلك نجرّب بالترتيب: المعرّف كما هو مشفّراً،
      // ثم بلا النقاط الزائدة في نهايته، ثم بنقاطه مشفّرة %2E، قبل الحكم بفشل الجلب
      const rawSlug = String(slug || '').trim();
      const trimmedSlug = rawSlug.replace(/\.+$/, '');
      const slugSegments = [];
      const addSegment = (seg) => {
        if (seg && !slugSegments.includes(seg)) slugSegments.push(seg);
      };
      addSegment(encodeURIComponent(rawSlug));
      if (trimmedSlug && trimmedSlug !== rawSlug) addSegment(encodeURIComponent(trimmedSlug));
      if (rawSlug.indexOf('.') !== -1) addSegment(encodeURIComponent(rawSlug).replace(/\./g, '%2E'));

      // اللغات: لغة الرابط الملصوق إن وُجدت، ثم العربية ثم الإنجليزية ثم الألمانية (إن فشلت إحداها ننتقل للتالية تلقائياً)
      const locales = [];
      if (localeHint && /^[a-z]{2,3}(?:-[a-z]{2,4})?$/.test(localeHint)) locales.push(localeHint);
      ['ar', 'en', 'de'].forEach((loc) => {
        if (!locales.includes(loc)) locales.push(loc);
      });

      const pageUrls = [];
      slugSegments.forEach((seg) => {
        locales.forEach((loc) => pageUrls.push(`${MAWAQIT_BASE}/${loc}/m/${seg}`));
      });
      pageUrls.push(`${MAWAQIT_BASE}/en/${slugSegments[0]}`);
      // صفحة المسجد الكاملة بلغات أخرى (بلا /m/): قد تحوي بيانات الأوقات حين تخلو نسخة الجوال منها
      ['de', 'ar', 'fr'].forEach((loc) => pageUrls.push(`${MAWAQIT_BASE}/${loc}/${slugSegments[0]}`));
      let lastErr = null;
      for (const basePageUrl of pageUrls) {
        // معامل زمني يمنع أي كاش وسيط أو متصفح من إرجاع صفحة يوم سابق: نقرأ conf.times الحيّة لليوم الحالي
        const pageUrl = `${basePageUrl}${basePageUrl.includes('?') ? '&' : '?'}_=${Date.now()}`;
        const routes = [
          () => mawaqitHttpGetText(pageUrl, 15000),
          ...MAWAQIT_CORS_PROXIES.map((makeUrl) => () => httpGetText(makeUrl(pageUrl), 20000))
        ];
        let settled = false;
        let openProxyGate = null;
        const proxyGate = new Promise((resolve) => {
          openProxyGate = resolve;
        });
        const tasks = routes.map((fetchHtml, routeIdx) => async () => {
          // الاتصال المباشر أولاً؛ الوسطاء يبدأون عند فشله أو بعد 3.5 ثانية فيُفضَّل دائماً الردّ المباشر الحيّ
          if (routeIdx > 0) {
            await Promise.race([proxyGate, new Promise((r) => setTimeout(r, 3500))]);
            if (settled) throw new Error('أُلغي: نجح المسار المباشر');
          }
          const diagLabel = `${routeIdx === 0 ? 'مباشر' : `وسيط${routeIdx}`} ${basePageUrl.replace(MAWAQIT_BASE, '')}`;
          try {
            let html;
            try {
              html = await fetchHtml();
            } catch (fetchErr) {
              recordMawaqitDiag(slug, `${diagLabel} → فشل الاتصال: ${(fetchErr && fetchErr.message) || fetchErr}`);
              throw fetchErr;
            }
            const conf = extractMawaqitConfData(html);
            if (!conf) {
              recordMawaqitDiag(slug, `${diagLabel} → وصلت الصفحة لكن بلا بيانات أوقات: ${describeMawaqitHtml(html)}`);
              const deepKey = `${slug}|${/\/m\//.test(basePageUrl) ? 'm' : 'full'}`;
              if (!mawaqitDeepLogged[deepKey] && routeIdx === 0) {
                mawaqitDeepLogged[deepKey] = true;
                try {
                  recordMawaqitDiag(slug, `تحليل مفصّل لهيكل الصفحة:\n${describeMawaqitHtmlDeep(html)}`);
                } catch (deepErr) {
                  // تجاهل: التشخيص اختياري
                }
              }
              throw new Error('لم يُعثر على بيانات الأوقات في صفحة المسجد');
            }
            const built = buildMawaqitEntry(conf, slug, new Date());
            if (!built) {
              let timesDump = '';
              try {
                timesDump = JSON.stringify(conf.times).slice(0, 120);
              } catch (e) {
                timesDump = '?';
              }
              recordMawaqitDiag(slug, `${diagLabel} → بيانات موجودة لكن الأوقات غير صالحة: times=${timesDump} shuruq=${conf.shuruq} calendar=${!!conf.calendar}`);
              throw new Error('بيانات الأوقات غير مكتملة');
            }
            built.via = `صفحة المسجد (${diagLabel})`;
            recordMawaqitDiag(slug, `✓ نجح عبر ${built.via} — مصدر الأوقات=${built.timesSource} تقويم=${!!built.calendar}`);
            if (routeIdx === 0) settled = true;
            return built;
          } finally {
            if (routeIdx === 0) openProxyGate();
          }
        });
        try {
          const entry = await firstSuccessful(tasks);
          settled = true;
          saveMawaqitEntry(entry);
          delete mawaqitFailedAt[slug];
          delete mawaqitLastError[slug];
          return entry;
        } catch (e) {
          settled = true;
          lastErr = e;
        }
      }
      // احتياطي أخير: نقاط API المباشرة لـ Mawaqit بالمعرّف الحقيقي (slug / uuid) أو الإحداثيات
      try {
        const viaApi = await fetchMawaqitEntryViaApi(slug);
        if (viaApi) {
          viaApi.via = 'API مباشر';
          recordMawaqitDiag(slug, `✓ نجح عبر ${viaApi.via} — مصدر الأوقات=${viaApi.timesSource} تقويم=${!!viaApi.calendar}`);
          saveMawaqitEntry(viaApi);
          delete mawaqitFailedAt[slug];
          delete mawaqitLastError[slug];
          return viaApi;
        }
      } catch (apiErr) {
        lastErr = lastErr || apiErr;
      }
      mawaqitFailedAt[slug] = Date.now();
      mawaqitLastError[slug] = (lastErr && lastErr.message) || 'تعذر جلب صفحة المسجد من Mawaqit';
      throw lastErr || new Error('تعذر جلب صفحة المسجد من Mawaqit');
    })();

    mawaqitInflight[slug] = job;
    try {
      return await job;
    } finally {
      delete mawaqitInflight[slug];
    }
  }

  // يجلب في الخلفية أوقات المساجد المرتبطة (إن لزم) ثم يعيد الرسم مرة واحدة
  function ensureMawaqitDataFor(mosques) {
    const slugs = [
      ...new Set((mosques || []).map((m) => m && m.mawaqit && m.mawaqit.slug).filter(Boolean))
    ];
    const todo = slugs.filter(mawaqitNeedsRefresh);
    if (todo.length === 0) return;

    Promise.allSettled(todo.map((s) => refreshMawaqitEntry(s))).then(() => {
      renderSelectedMosquesEverywhere();
      renderMosquesSelectionCards();
      renderMawaqitSearchResults(mawaqitSearchResults);
    });
  }

  // زر "إعادة المحاولة" داخل شارة الفشل (مستمع واحد مفوَّض يخدم كل البطاقات)
  function bindMawaqitRetryHandler() {
    if (document.getElementById('mihrabMawaqitRetryStyle')) return;
    const st = document.createElement('style');
    st.id = 'mihrabMawaqitRetryStyle';
    st.textContent = `
      .mq-retry { margin-inline-start: 6px; padding: 1px 10px; border-radius: 999px; border: 1px solid rgba(212,175,55,0.6); background: rgba(212,175,55,0.16); color: #d4af37; font-size: 0.68rem; font-weight: 800; font-family: inherit; cursor: pointer; }
    `;
    document.head.appendChild(st);

    document.addEventListener('click', (e) => {
      const diagBtn = e.target && e.target.closest ? e.target.closest('[data-mq-diag]') : null;
      if (diagBtn) {
        e.preventDefault();
        copyMawaqitDiagToClipboard().then((ok) => {
          App.showToast(ok ? 'تم نسخ التشخيص — الصقه في المحادثة' : 'تعذر النسخ التلقائي', ok ? 'success' : 'warn');
        });
        return;
      }
      const btn = e.target && e.target.closest ? e.target.closest('[data-mq-retry]') : null;
      if (!btn) return;
      e.preventDefault();
      const slug = btn.getAttribute('data-mq-retry');
      if (!slug) return;
      delete mawaqitFailedAt[slug];
      delete mawaqitLastError[slug];
      App.showToast('جاري إعادة جلب أوقات المسجد من Mawaqit...', 'info');
      // إعادة الرسم تُظهر حالة "جاري الجلب" وتُطلق الجلب عبر ensureMawaqitDataFor
      renderSelectedMosquesEverywhere();
      renderMosquesSelectionCards();
    });
  }

  // ---------- أوقات مسجد واحد (الرسمية من Mawaqit، أو تقريبية مع تنبيه صريح) ----------
  function getMosqueTimesInfo(m) {
    const slug = m && m.mawaqit && m.mawaqit.slug;
    const approx = () => (rawTimings ? applyAdhanOffsets(rawTimings) : computeOfflinePrayerTimes(App.locationState.lat, App.locationState.lon));

    if (!slug) {
      return { source: 'calc', times: approx(), iqama: null };
    }

    const entry = loadMawaqitCache()[slug];
    const today = entry ? mawaqitTimesForToday(entry, new Date()) : null;
    if (today && today.times) {
      let times = today.times;
      let iqama = today.iqama;
      if (isFridayToday() && entry.jumua && !entry.jumuaAsDuhr) {
        times = { ...times, Dhuhr: entry.jumua };
        if (iqama) {
          iqama = { ...iqama };
          delete iqama.Dhuhr;
        }
      }
      return {
        source: 'mawaqit',
        mode: today.mode,
        dateKey: today.dateKey,
        officialName: entry.name || (m.mawaqit && m.mawaqit.name) || '',
        times,
        iqama
      };
    }

    // المسجد مرتبط بـ Mawaqit لكن الجلب فشل: لا نعرض أوقاتاً فلكية تقريبية تحت اسمه (كانت تضلّل المستخدم)
    if (mawaqitFailedAt[slug] && !mawaqitInflight[slug]) {
      return { source: 'mawaqit-failed', times: null, iqama: null, slug, error: mawaqitLastError[slug] || '' };
    }
    return { source: 'mawaqit-pending', times: null, iqama: null };
  }

  function mosqueSourceBadgeHtml(info) {
    if (info.source === 'mawaqit') {
      const official = info.officialName ? ` — ${escapeHtml(info.officialName)}` : '';
      if (info.mode === 'live') {
        return `<span class="mq-src ok">✓ أوقات المسجد الرسمية من Mawaqit.net${official} <button type="button" class="mq-retry" data-mq-diag="1">📋 تشخيص</button></span>`;
      }
      if (info.mode === 'calendar') {
        return `<span class="mq-src ok">✓ Mawaqit (من التقويم المحفوظ بلا إنترنت)${official}</span>`;
      }
      return `<span class="mq-src warn">⚠ Mawaqit — آخر تحديث ${escapeHtml(info.dateKey)}${official}</span>`;
    }
    if (info.source === 'mawaqit-pending') {
      return '<span class="mq-src pending">⏳ جاري جلب أوقات المسجد من Mawaqit…</span>';
    }
    if (info.source === 'mawaqit-failed') {
      const reason = escapeHtml(String(info.error || '').slice(0, 160));
      return `<span class="mq-src warn" title="${reason}">⚠ تعذر جلب الأوقات الرسمية من Mawaqit (لن تُعرض أوقات تقريبية بدلاً منها) <button type="button" class="mq-retry" data-mq-retry="${escapeHtml(info.slug || '')}">↻ إعادة المحاولة</button> <button type="button" class="mq-retry" data-mq-diag="1">📋 نسخ التشخيص</button></span>`;
    }
    return '<span class="mq-src warn">≈ أوقات تقريبية (حساب الموقع) — المسجد غير مرتبط بـ Mawaqit</span>';
  }

  function nextPrayerKeyForTimes(times) {
    if (!times) return null;
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    for (const key of PRAYERS_KEYS) {
      const mins = hhmmToMinutes(times[key]);
      if (mins !== null && mins * 60 > nowSec) return key;
    }
    return 'Fajr';
  }

  // تمييز الصلاة القادمة لكل مسجد حسب أوقاته هو (لا حسب أوقات المستخدم)، وتجديد البطاقات عند تغيّر اليوم
  function updateMosqueNextHighlights() {
    const todayKey = localDateKey(new Date());
    if (!mosqueViewsDayKey) mosqueViewsDayKey = todayKey;
    if (todayKey !== mosqueViewsDayKey) {
      mosqueViewsDayKey = todayKey;
      renderSelectedMosquesEverywhere();
      renderMosquesSelectionCards();
      return;
    }

    document.querySelectorAll('[data-mq-times]').forEach((card) => {
      let times = null;
      try {
        times = JSON.parse(card.getAttribute('data-mq-times') || 'null');
      } catch (e) {
        times = null;
      }
      const nextKey = nextPrayerKeyForTimes(times);
      card.querySelectorAll('.mq-time[data-prayer]').forEach((el) => {
        el.classList.toggle('mq-next', !!nextKey && el.dataset.prayer === nextKey);
      });
      card.querySelectorAll('.mosque-timing-chip[data-prayer]').forEach((el) => {
        el.classList.toggle('active', !!nextKey && el.dataset.prayer === nextKey);
      });
    });
  }

  function mosqueMapsUrl(m) {
    if (Number.isFinite(m.lat) && Number.isFinite(m.lon)) {
      return `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${m.name || ''} ${m.street || ''}`.trim())}`;
  }

  function sameMosque(a, b) {
    if (!a || !b) return false;
    if (a.uid && a.uid === b.uid) return true;
    const sa = a.mawaqit && a.mawaqit.slug;
    const sb = b.mawaqit && b.mawaqit.slug;
    return !!sa && sa === sb;
  }

  // ---------- مطابقة المساجد (OpenStreetMap) مع مساجد Mawaqit ----------
  function mosqueNameTokens(name) {
    const s = String(name || '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/ı/g, 'i')
      .normalize('NFD')
      .replace(/[̀-ًͯ-ٰٟ]/g, '')
      .replace(/[^a-z0-9؀-ۿ]+/g, ' ');
    return s.split(' ').filter((t) => t.length >= 2 && !MOSQUE_NAME_STOP_WORDS.has(t));
  }

  function countSharedNameTokens(aTokens, bTokens) {
    return aTokens.filter((t) =>
      bTokens.some(
        (u) => u === t || (t.length >= 4 && u.length >= 4 && (u.startsWith(t) || t.startsWith(u)))
      )
    ).length;
  }

  function findBestMawaqitMatch(m, candidates, usedSlugs) {
    if (!Number.isFinite(m.lat) || !Number.isFinite(m.lon)) return null;
    const nameTokens = mosqueNameTokens(m.name);
    let best = null;
    let bestScore = -Infinity;

    candidates.forEach((c) => {
      if (usedSlugs.has(c.slug)) return;
      if (!Number.isFinite(c.lat) || !Number.isFinite(c.lon)) return;
      const d = App.haversineDistanceKm(m.lat, m.lon, c.lat, c.lon);
      if (d > 1.5) return;
      const shared = countSharedNameTokens(nameTokens, mosqueNameTokens(c.name));
      const ok = d <= 0.12 || (d <= 0.6 && shared >= 1) || (d <= 1.5 && shared >= 2);
      if (!ok) return;
      const score = shared * 10 - d * 5;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    });

    return best;
  }

  function normalizeMawaqitMapItem(it) {
    if (!it || typeof it !== 'object') return null;
    const slug = String(it.slug || it.uuid || '').trim();
    if (!slug) return null;
    const lat = Number(it.lat !== undefined ? it.lat : it.latitude);
    const lon = Number(it.lng !== undefined ? it.lng : it.lon !== undefined ? it.lon : it.longitude);
    rememberMawaqitConf(slug, it);
    return {
      slug,
      uuid: it.uuid ? String(it.uuid) : null,
      name: String(it.name || it.label || slug),
      address: String(it.address || ''),
      city: String(it.city || ''),
      lat: Number.isFinite(lat) ? lat : null,
      lon: Number.isFinite(lon) ? lon : null
    };
  }

  async function getCountryCodeForLocation(lat, lon) {
    const key = `${lat.toFixed(1)},${lon.toFixed(1)}`;
    const cached = App.storage.get(MAWAQIT_COUNTRY_KEY, null);
    if (cached && cached.key === key && /^[A-Z]{2}$/.test(cached.cc || '')) return cached.cc;

    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=3&addressdetails=1&accept-language=en&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const data = await res.json();
        const cc = String((data && data.address && data.address.country_code) || '').toUpperCase();
        if (/^[A-Z]{2}$/.test(cc)) {
          App.storage.set(MAWAQIT_COUNTRY_KEY, { key, cc });
          return cc;
        }
      }
    } catch (e) {
      // نستخدم آخر دولة معروفة
    }

    return cached && /^[A-Z]{2}$/.test(cached.cc || '') ? cached.cc : null;
  }

  async function loadMawaqitCountryList(cc) {
    if (mawaqitCountryMemo && mawaqitCountryMemo.cc === cc) return mawaqitCountryMemo.list;
    if (mawaqitCountryPromise && mawaqitCountryPromise.cc === cc) return mawaqitCountryPromise.promise;

    const promise = (async () => {
      const text = await mawaqitHttpGetText(`${MAWAQIT_BASE}/api/2.0/mosque/map/${cc}`, 30000);
      const json = JSON.parse(text);
      const arr = Array.isArray(json)
        ? json
        : Array.isArray(json && json.data)
          ? json.data
          : Array.isArray(json && json.mosques)
            ? json.mosques
            : [];
      const list = arr.map(normalizeMawaqitMapItem).filter(Boolean);
      if (list.length === 0) throw new Error('قائمة مساجد Mawaqit فارغة');
      mawaqitCountryMemo = { cc, list };
      return list;
    })();

    mawaqitCountryPromise = { cc, promise };
    try {
      return await promise;
    } finally {
      mawaqitCountryPromise = null;
    }
  }

  // مساجد Mawaqit ضمن 60 كم حول المستخدم (مخزّنة محلياً لتعمل بلا إنترنت)
  async function getMawaqitNearby(lat, lon) {
    const cached = App.storage.get(MAWAQIT_NEAR_KEY, null);
    const cachedOk =
      cached &&
      Array.isArray(cached.list) &&
      Number.isFinite(cached.lat) &&
      Number.isFinite(cached.lon) &&
      App.haversineDistanceKm(cached.lat, cached.lon, lat, lon) < 3;

    if (cachedOk && Date.now() - cached.ts < 7 * 24 * 60 * 60 * 1000) return cached.list;

    try {
      const cc = await getCountryCodeForLocation(lat, lon);
      if (!cc) throw new Error('تعذر تحديد الدولة');
      const all = await loadMawaqitCountryList(cc);
      const near = all.filter(
        (c) =>
          Number.isFinite(c.lat) &&
          Number.isFinite(c.lon) &&
          App.haversineDistanceKm(lat, lon, c.lat, c.lon) <= MAWAQIT_NEAR_RADIUS_KM
      );
      App.storage.set(MAWAQIT_NEAR_KEY, { ts: Date.now(), lat, lon, cc, list: near });
      return near;
    } catch (e) {
      return cachedOk ? cached.list : [];
    }
  }

  function mosqueFromMawaqitItem(item, userLat, userLon) {
    const hasCoords = Number.isFinite(item.lat) && Number.isFinite(item.lon);
    return {
      uid: `mw_${item.slug}`,
      name: item.name || item.slug,
      street: [item.address, item.city].filter(Boolean).join(' • '),
      lat: hasCoords ? item.lat : null,
      lon: hasCoords ? item.lon : null,
      distKm: hasCoords ? App.haversineDistanceKm(userLat, userLon, item.lat, item.lon) : null,
      direction: hasCoords
        ? App.bearingToArabicDirection(App.bearingDegrees(userLat, userLon, item.lat, item.lon))
        : '',
      mawaqit: { slug: item.slug, uuid: item.uuid || null, name: item.name || '' }
    };
  }

  // يدمج مساجد OSM مع مساجد Mawaqit: يربط المتطابقة ويضيف المسجّل منها في Mawaqit فقط
  function mergeMosquesWithMawaqit(osmList, nearby, userLat, userLon) {
    if (!nearby || nearby.length === 0) return osmList;

    const used = new Set();
    const merged = osmList.map((m) => {
      const hit = findBestMawaqitMatch(m, nearby, used);
      if (!hit) return m;
      used.add(hit.slug);
      return { ...m, mawaqit: { slug: hit.slug, uuid: hit.uuid || null, name: hit.name } };
    });

    const mawaqitOnly = nearby
      .filter((c) => !used.has(c.slug))
      .map((c) => mosqueFromMawaqitItem(c, userLat, userLon))
      .filter((m) => Number.isFinite(m.distKm) && m.distKm <= 30)
      .sort((a, b) => a.distKm - b.distKm)
      .slice(0, Math.max(0, 8 - merged.length));

    return [...merged, ...mawaqitOnly].sort((a, b) => a.distKm - b.distKm);
  }

  // يربط المساجد المثبتة سابقاً (التي بلا ربط) بمساجد Mawaqit القريبة تلقائياً
  function autoLinkSelectedMosques(nearby) {
    const list = getSelectedMosquesList();
    if (!list.length || !nearby || !nearby.length) return;

    const used = new Set(list.map((m) => m && m.mawaqit && m.mawaqit.slug).filter(Boolean));
    let changed = false;
    const next = list.map((sel) => {
      if (sel.mawaqit && sel.mawaqit.slug) return sel;
      const hit = findBestMawaqitMatch(sel, nearby, used);
      if (!hit) return sel;
      used.add(hit.slug);
      changed = true;
      return { ...sel, mawaqit: { slug: hit.slug, uuid: hit.uuid || null, name: hit.name } };
    });

    if (changed) {
      selectedMosques = next.slice(0, 2);
      App.storage.set('mihrab_selected_mosques_v5', selectedMosques);
    }
  }

  // ---------- ربط يدوي: رابط أو معرّف صفحة المسجد ----------
  // يقبل أي رابط من mawaqit.net بأي لغة (/ar/m/ و/de/m/ و/en/m/ و/fr/m/ ... أو بلا لغة، مع أو بلا https و www،
  // ومع ?query أو #hash أو / في النهاية، أو داخل نص منسوخ)، أو المعرّف (slug) وحده، ويُرجع { slug, locale }
  const MAWAQIT_LOCALE_RE = /^[a-z]{2,3}(?:[-_][a-z]{2,4})?$/i;

  function parseMawaqitLink(input) {
    const s = String(input || '').trim();
    if (!s) return null;
    let path = s;
    const urlMatch = s.match(/mawaqit\.net\/([^?#\s]*)/i);
    if (urlMatch) path = urlMatch[1];
    // لا نقصّ النقطة الأخيرة: معرّفات مثل ...e.V. تنتهي بنقطة حقيقية (جلب الصفحة يجرّب النسخة المقصوصة تلقائياً إن لم تنجح)
    path = path.replace(/[)\]}>,;:!'"،]+$/, '');
    const parts = path.split('/').filter(Boolean);
    if (!parts.length) return null;

    let slug = null;
    let locale = null;
    const mIdx = parts.findIndex((p) => p.toLowerCase() === 'm');
    if (mIdx >= 0 && parts[mIdx + 1]) {
      slug = parts[mIdx + 1];
      if (mIdx >= 1 && MAWAQIT_LOCALE_RE.test(parts[0])) locale = parts[0];
    } else if (parts.length >= 2 && MAWAQIT_LOCALE_RE.test(parts[0])) {
      slug = parts[1];
      locale = parts[0];
    } else if (parts.length === 1) {
      slug = parts[0];
      // mawaqit.net/de وحده: لغة وليست معرّف مسجد
      if (urlMatch && MAWAQIT_LOCALE_RE.test(slug)) return null;
    } else if (urlMatch) {
      slug = parts[0];
    }

    if (!slug) return null;
    try {
      slug = decodeURIComponent(slug);
    } catch (e) {
      return null;
    }
    if (!/^[^\s\/\\?#<>"']{2,150}$/.test(slug)) return null;
    const loc = locale ? String(locale).toLowerCase().replace('_', '-') : null;
    return { slug, locale: loc };
  }

  function parseMawaqitSlug(input) {
    const r = parseMawaqitLink(input);
    return r ? r.slug : null;
  }

  function parseMawaqitLocale(input) {
    const r = parseMawaqitLink(input);
    return r ? r.locale : null;
  }

  async function linkSelectedMosqueToMawaqit(uid, rawInput) {
    const slug = parseMawaqitSlug(rawInput);
    if (!slug) {
      App.showToast('الصق رابط صفحة المسجد من mawaqit.net (مثال: mawaqit.net/en/m/اسم-المسجد)', 'warn');
      return;
    }

    App.showToast('جاري التحقق من صفحة المسجد في Mawaqit...', 'info');
    try {
      const entry = await refreshMawaqitEntry(slug, parseMawaqitLocale(rawInput));
      const link = { slug, name: entry.name || '', manual: true };

      selectedMosques = getSelectedMosquesList()
        .map((sel) => (sel.uid === uid ? { ...sel, mawaqit: link } : sel))
        .slice(0, 2);
      App.storage.set('mihrab_selected_mosques_v5', selectedMosques);
      foundIslamicMosques = foundIslamicMosques.map((m) => (m.uid === uid ? { ...m, mawaqit: link } : m));

      renderSelectedMosquesEverywhere();
      renderMosquesSelectionCards();
      App.showToast(`تم الربط بـ Mawaqit: ${entry.name || slug}`, 'success');
    } catch (err) {
      App.showToast('تعذر قراءة أوقات هذا المسجد من Mawaqit — اضغط «📋 نسخ التشخيص» في بطاقة المسجد وأرسله للمطوّر', 'warn');
    }
  }

  // ---------- بحث المساجد داخل Mawaqit (بالاسم أو برابط الصفحة) ----------
  // تطبيع نص البحث: أحرف صغيرة، إزالة التشكيل والنقاط فوق الحروف (ä→a)، توحيد ae/oe/ue، توحيد ألفات العربية
  function foldMosqueSearchText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/ı/g, 'i')
      .normalize('NFD')
      .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ae/g, 'a')
      .replace(/oe/g, 'o')
      .replace(/ue/g, 'u');
  }

  function foldMosqueSearchTokens(s) {
    return foldMosqueSearchText(s)
      .split(/[^a-z0-9\u0600-\u06ff]+/)
      .filter((t) => t.length >= 2);
  }

  let foldedMosqueStopWords = null;

  // كلمات شائعة في عبارة البحث لا تدل على مسجد بعينه ولا على مدينة: تُتجاهل كلياً (عربية ولاتينية)
  const MOSQUE_QUERY_IGNORED_WORDS = [
    'مسجد', 'مساجد', 'جامع', 'جوامع', 'مصلي', 'مصلى', 'مركز', 'المركز', 'الاسلامي', 'اسلامي', 'الاسلاميه', 'اسلاميه',
    'في', 'ب', 'من', 'الى', 'عن', 'و', 'مدينه', 'مدينة', 'بلده', 'بلدة', 'منطقه', 'منطقة', 'حي', 'شارع',
    'المانيا', 'ألمانيا', 'جمعيه', 'جمعية', 'مسجدي', 'ابحث', 'عن',
    'in', 'im', 'bei', 'am', 'an', 'stadt', 'city', 'town', 'near', 'nahe'
  ];
  let foldedIgnoredQueryWords = null;

  // أسماء مدن ألمانية شائعة بالعربية → كتابتها اللاتينية كما تظهر في Mawaqit (بعد التطبيع: ä→a، ö→o، ü→u، ß→ss)
  const MOSQUE_ARABIC_CITY_NAMES = {
    'بون': ['bonn'], 'كولن': ['koln', 'cologne'], 'كولونيا': ['koln', 'cologne'], 'برلين': ['berlin'],
    'ميونخ': ['munchen', 'munich'], 'ميونيخ': ['munchen', 'munich'], 'هامبورغ': ['hamburg'], 'هامبورج': ['hamburg'],
    'فرانكفورت': ['frankfurt'], 'دوسلدورف': ['dusseldorf'], 'شتوتغارت': ['stuttgart'],
    'شتوتجارت': ['stuttgart'], 'دورتموند': ['dortmund'], 'ايسن': ['essen'], 'إيسن': ['essen'], 'لايبزيغ': ['leipzig'],
    'لايبزيج': ['leipzig'], 'دريسدن': ['dresden'], 'هانوفر': ['hannover', 'hanover'], 'نورنبرغ': ['nurnberg', 'nuremberg'],
    'نورنبيرغ': ['nurnberg', 'nuremberg'], 'بريمن': ['bremen'], 'دويسبورغ': ['duisburg'], 'دويسبورج': ['duisburg'],
    'بوخوم': ['bochum'], 'فوبرتال': ['wuppertal'], 'بيليفيلد': ['bielefeld'], 'مانهايم': ['mannheim'],
    'كارلسروه': ['karlsruhe'], 'مونستر': ['munster'], 'اوغسبورغ': ['augsburg'], 'أوغسبورغ': ['augsburg'],
    'فيسبادن': ['wiesbaden'], 'ماينز': ['mainz'], 'كاسل': ['kassel'], 'ليبستات': ['lippstadt'], 'لیبستات': ['lippstadt'],
    'غيلزنكيرشن': ['gelsenkirchen'], 'اخن': ['aachen'], 'آخن': ['aachen'], 'كيل': ['kiel'], 'روستوك': ['rostock'],
    'ماغدبورغ': ['magdeburg'], 'هال': ['halle'], 'مرزبورغ': ['merseburg'], 'فرايبورغ': ['freiburg'], 'هايدلبرغ': ['heidelberg'],
    'اولم': ['ulm'], 'أولم': ['ulm'], 'بادربورن': ['paderborn'], 'ريغنسبورغ': ['regensburg'], 'كوبلنز': ['koblenz'],
    'اوسنابروك': ['osnabruck'], 'أوسنابروك': ['osnabruck'], 'هاغن': ['hagen'], 'هامم': ['hamm'], 'سيغن': ['siegen'],
    'ترير': ['trier'], 'زاربروكن': ['saarbrucken'], 'فولفسبورغ': ['wolfsburg'], 'براونشفايغ': ['braunschweig'],
    'غوتنغن': ['gottingen'], 'اوفنباخ': ['offenbach'], 'أوفنباخ': ['offenbach'], 'دارمشتات': ['darmstadt'],
    'ليفركوزن': ['leverkusen'], 'مولهايم': ['mulheim'], 'اوبرهاوزن': ['oberhausen'], 'أوبرهاوزن': ['oberhausen'],
    'بوتسدام': ['potsdam'], 'كريفيلد': ['krefeld'], 'مونشنغلادباخ': ['monchengladbach'], 'سولينغن': ['solingen']
  };

  // الهيكل الصامت (consonant skeleton) لكلمة عربية: يحوّل الحروف العربية لفئات لاتينية تقريبية بلا حروف علة،
  // ليُطابَق مع الكتابة اللاتينية في Mawaqit (المهاجرين ~ Muhajirin ~ Muhacirin ~ Mohajirin)
  const ARABIC_SKELETON_MAP = {
    'ب': 'b', 'ت': 't', 'ط': 't', 'ث': 's', 'س': 's', 'ص': 's', 'ش': 's', 'ز': 's', 'ظ': 'd', 'ذ': 'd', 'ض': 'd', 'د': 'd',
    'ج': 'j', 'ح': 'h', 'خ': 'h', 'ه': 'h', 'ة': 'h', 'ر': 'r', 'غ': 'k', 'ق': 'k', 'ك': 'k', 'ف': 'f', 'ل': 'l', 'م': 'm', 'ن': 'n'
  };

  function arabicWordSkeleton(word) {
    let w = String(word || '');
    if (w.length > 4 && w.startsWith('ال')) w = w.slice(2);
    let out = '';
    for (const ch of w) {
      const m = ARABIC_SKELETON_MAP[ch];
      if (m && out[out.length - 1] !== m) out += m;
    }
    return out;
  }

  function latinWordSkeleton(word) {
    let w = foldMosqueSearchText(word)
      .replace(/dsch|tsch|dj|dsh/g, 'j')
      .replace(/kh|gh/g, 'h')
      .replace(/sch|sh/g, 's')
      .replace(/th/g, 't')
      .replace(/ou/g, 'u');
    let out = '';
    for (const ch of w) {
      let m = ch;
      if (ch === 'c' || ch === 'g' || ch === 'j') m = 'j';
      else if (ch === 'q' || ch === 'k') m = 'k';
      else if (ch === 'z' || ch === 's') m = 's';
      else if (ch === 'v' || ch === 'f') m = 'f';
      else if (ch === 'p' || ch === 'b') m = 'b';
      else if ('aeiouyw'.includes(ch) || !/[a-z]/.test(ch)) m = '';
      if (m && out[out.length - 1] !== m) out += m;
    }
    return out;
  }

  // يحوّل عبارة البحث إلى مصطلحات مميّزة فقط: تُحذف الكلمات الشائعة، والمدن العربية تُترجم، والأسماء العربية تُطابَق بالهيكل الصامت
  function buildMosqueQueryTerms(query) {
    if (!foldedMosqueStopWords) {
      foldedMosqueStopWords = new Set(
        [...MOSQUE_NAME_STOP_WORDS, 'ev', 'e', 'v'].map((w) => foldMosqueSearchText(w))
      );
    }
    if (!foldedIgnoredQueryWords) {
      foldedIgnoredQueryWords = new Set(MOSQUE_QUERY_IGNORED_WORDS.map((w) => foldMosqueSearchText(w)));
    }
    const foldedCities = {};
    Object.keys(MOSQUE_ARABIC_CITY_NAMES).forEach((k) => {
      foldedCities[foldMosqueSearchText(k)] = MOSQUE_ARABIC_CITY_NAMES[k];
    });

    const terms = [];
    const seen = new Set();
    const tokens = [...new Set(foldMosqueSearchTokens(query))];
    tokens.forEach((t) => {
      if (foldedIgnoredQueryWords.has(t)) return;
      const isArabic = /[\u0600-\u06ff]/.test(t);
      if (!isArabic) {
        if (seen.has(t)) return;
        seen.add(t);
        terms.push({ variants: [t], skel: null, w: foldedStopOrOne(t) });
        return;
      }
      // اسم مدينة عربي معروف (مع احتمال بادئة "ب" مثل "ببون" أو "ال")
      const bare = t.length > 3 && t.startsWith('ال') ? t.slice(2) : t;
      const cityKey = foldedCities[t] ? t : foldedCities[bare] ? bare : null;
      if (cityKey) {
        const variants = foldedCities[cityKey].map((v) => foldMosqueSearchText(v));
        const key = variants.join('|');
        if (seen.has(key)) return;
        seen.add(key);
        terms.push({ variants, skel: null, w: 1 });
        return;
      }
      // اسم مميز عربي (مثل المهاجرين): نطابقه بالهيكل الصامت مع الكتابة اللاتينية
      const skel = arabicWordSkeleton(t);
      if (skel.length < 3) return; // كلمة قصيرة غامضة لا تُستعمل في البحث ولا تُسقط النتائج
      if (seen.has(`sk:${skel}`)) return;
      seen.add(`sk:${skel}`);
      terms.push({ variants: [], skel, w: 1 });
    });
    return terms;
  }

  function foldedStopOrOne(t) {
    return foldedMosqueStopWords && foldedMosqueStopWords.has(t) ? 0.3 : 1;
  }

  // بحث ذكي محلي: لا يشترط وجود كل الكلمات حرفياً. كل كلمة مفتاحية في الاستعلام لها وزن
  // (الكلمات العامة مثل moschee وverein وزنها خفيف) وتُقارَن بتسامح مع اسم المسجد ومدينته وعنوانه:
  // تطابق جزئي، جذر الكلمة (marokkanisches ~ marokkanische)، والكلمات المركبة (kulturzentrum ~ kultur zentrum).
  // تُرتَّب النتائج بنسبة التطابق ثم بالأقرب، وإن لم يوجد تطابق كافٍ تُعرض أقرب النتائج الجزئية (وسم partial)
  function searchMawaqitList(list, query, userLat, userLon) {
    const result = [];
    result.partial = false;

    // كلمات البحث المميّزة فقط (بلا مسجد/جامع/في/مدينة ...) مع ترجمة المدن العربية ومطابقة الأسماء العربية بالهيكل الصامت
    const qWeighted = buildMosqueQueryTerms(query);
    if (!qWeighted.length) return result;
    // إن كانت كل الكلمات اللاتينية عامة نعاملها كلها كأنها مهمة
    if (qWeighted.every((x) => x.w < 1)) qWeighted.forEach((x) => (x.w = 1));
    const totalWeight = qWeighted.reduce((s, x) => s + x.w, 0);
    const needsSkeleton = qWeighted.some((x) => x.skel);

    const scored = [];
    list.forEach((c) => {
      const words = foldMosqueSearchTokens(`${c.name} ${c.city} ${c.address} ${c.slug}`);
      if (!words.length) return;
      const compact = words.join('');
      const wordSkels = needsSkeleton ? words.map((x) => latinWordSkeleton(x)) : [];

      let got = 0;
      qWeighted.forEach(({ variants, skel, w }) => {
        let q = 0;
        variants.forEach((t) => {
          let qv = 0;
          if (compact.includes(t)) {
            qv = 1;
          } else if (t.length >= 5) {
            const stem = t.slice(0, Math.max(4, t.length - 3));
            if (words.some((x) => x.startsWith(stem)) || compact.includes(stem)) qv = 0.8;
            else if (words.some((x) => x.length >= 5 && t.startsWith(x))) qv = 0.7;
          } else if (t.length >= 4 && words.some((x) => x.startsWith(t))) {
            qv = 0.8;
          }
          if (qv > q) q = qv;
        });
        if (skel) {
          if (wordSkels.some((x) => x.length >= 3 && x === skel)) q = Math.max(q, 1);
          else if (skel.length >= 4 && wordSkels.some((x) => x.length >= 4 && (x.includes(skel) || skel.includes(x)))) {
            q = Math.max(q, 0.75);
          }
        }
        got += q * w;
      });

      if (got <= 0) return;
      const dist =
        Number.isFinite(c.lat) && Number.isFinite(c.lon)
          ? App.haversineDistanceKm(userLat, userLon, c.lat, c.lon)
          : 99999;
      scored.push({ c, score: got / totalWeight, dist });
    });

    const byRank = (a, b) => {
      if (Math.abs(b.score - a.score) > 0.001) return b.score - a.score;
      return a.dist - b.dist;
    };

    const strong = scored.filter((x) => x.score >= 0.5).sort(byRank);
    if (strong.length) {
      strong.forEach((x) => result.push(x.c));
      return result;
    }

    scored.sort(byRank);
    scored.slice(0, 12).forEach((x) => result.push(x.c));
    result.partial = result.length > 0;
    return result;
  }

  function ensureMawaqitSearchUi() {
    ensureMosquePairStyles();
    if (document.getElementById('mawaqitSearchCard')) return;
    const view = document.getElementById('view-mosques');
    if (!view) return;

    const card = document.createElement('div');
    card.id = 'mawaqitSearchCard';
    card.className = 'card mq-search-card';
    card.innerHTML = `
      <span class="badge-emerald">Mawaqit.net</span>
      <h3 class="card-title-gold">ابحث عن مسجدك في Mawaqit</h3>
      <p class="small-muted">اكتب اسم المسجد أو مدينته (مثال: Mevlana Lippstadt) أو الصق رابط صفحة المسجد من mawaqit.net لعرض أوقاته الرسمية.</p>
      <div class="mq-search-row">
        <input id="mawaqitSearchInput" class="mq-search-input" type="search" dir="auto" autocomplete="off" placeholder="اسم المسجد أو رابط mawaqit.net" />
        <button id="mawaqitSearchBtn" class="btn-royal-gold btn-sm" type="button">بحث</button>
      </div>
      <div id="mawaqitSearchStatus" class="small-muted mq-search-status"></div>
      <div id="mawaqitSearchResults" class="mosques-result-list"></div>
    `;

    const header = view.querySelector('.mosques-header-card');
    if (header) {
      header.insertAdjacentElement('afterend', card);
    } else {
      view.insertBefore(card, view.firstChild);
    }

    const input = card.querySelector('#mawaqitSearchInput');
    const btn = card.querySelector('#mawaqitSearchBtn');
    if (btn) btn.addEventListener('click', runMawaqitSearch);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          runMawaqitSearch();
        }
      });
    }
  }

  async function runMawaqitSearch() {
    const input = document.getElementById('mawaqitSearchInput');
    const statusEl = document.getElementById('mawaqitSearchStatus');
    const resultsEl = document.getElementById('mawaqitSearchResults');
    if (!input || !statusEl || !resultsEl) return;

    const q = input.value.trim();
    if (!q) {
      App.showToast('اكتب اسم المسجد أو الصق رابطه من mawaqit.net', 'info');
      return;
    }

    const { lat, lon } = App.locationState;
    mawaqitSearchResults = [];
    resultsEl.innerHTML = '';
    statusEl.textContent = 'جاري البحث في Mawaqit...';

    try {
      const looksLikeLink = /mawaqit\.net/i.test(q) || /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+){2,}$/.test(q);
      if (looksLikeLink) {
        const slug = parseMawaqitSlug(q);
        if (!slug) {
          statusEl.textContent =
            'تعذر استخراج معرّف المسجد من هذا الرابط. الصق رابط صفحة المسجد كاملاً (مثال: mawaqit.net/en/m/اسم-المسجد).';
          return;
        }
        const entry = await refreshMawaqitEntry(slug, parseMawaqitLocale(q));
        const hasCoords = Number.isFinite(entry.lat) && Number.isFinite(entry.lon);
        const item = {
          slug,
          name: entry.name,
          address: '',
          city: '',
          lat: hasCoords ? entry.lat : null,
          lon: hasCoords ? entry.lon : null
        };
        statusEl.textContent = '';
        renderMawaqitSearchResults([mosqueFromMawaqitItem(item, lat, lon)]);
        return;
      }

      const cc = await getCountryCodeForLocation(lat, lon);
      if (!cc) throw new Error('تعذر تحديد الدولة من موقعك');
      let list = await loadMawaqitCountryList(cc);
      // نتائج إضافية من API بحث Mawaqit نفسه (إن كان متاحاً) ببياناتها الأصلية؛ فشله لا يؤثر على البحث المعتاد
      try {
        const apiItems = await fetchMawaqitSearchApiItems(q);
        if (apiItems.length) {
          const have = new Set(list.map((c) => normalizeMawaqitSlugForCompare(c.slug)));
          list = list.concat(apiItems.filter((c) => !have.has(normalizeMawaqitSlugForCompare(c.slug))));
        }
      } catch (apiErr) {
        // نكمل بقائمة الدولة
      }
      const found = searchMawaqitList(list, q, lat, lon);
      const MAX_SEARCH_RESULTS = 40;
      const matches = found.slice(0, MAX_SEARCH_RESULTS);
      if (matches.length === 0) {
        statusEl.textContent =
          'لا توجد نتائج لهذا الاسم. جرّب جزءاً أقصر من الاسم، أو افتح صفحة المسجد في mawaqit.net والصق رابطها هنا.';
        return;
      }
      statusEl.textContent = found.partial
        ? 'لم يوجد تطابق كامل مع الاسم، هذه أقرب النتائج. إن لم يكن مسجدك بينها فالصق رابط صفحته من mawaqit.net.'
        : `عُثر على ${App.toArabicDigits(found.length)} مسجد مطابق${found.length > MAX_SEARCH_RESULTS ? ` (أول ${App.toArabicDigits(MAX_SEARCH_RESULTS)} نتيجة)` : ''} — اختر مسجدك الصحيح من القائمة.`;
      renderMawaqitSearchResults(matches.map((c) => mosqueFromMawaqitItem(c, lat, lon)));
    } catch (err) {
      statusEl.textContent =
        'تعذر الاتصال بـ Mawaqit أو قراءة الصفحة. تحقق من الإنترنت، أو افتح صفحة المسجد في mawaqit.net والصق رابطها هنا.';
    }
  }

  function renderMawaqitSearchResults(list) {
    mawaqitSearchResults = Array.isArray(list) ? list : [];
    const box = document.getElementById('mawaqitSearchResults');
    if (!box) return;

    const picked = getSelectedMosquesList();
    box.innerHTML = '';

    mawaqitSearchResults.forEach((m) => {
      const isSelected = picked.some((sel) => sameMosque(sel, m));
      const info = getMosqueTimesInfo(m);
      const hasTimes = info.source === 'mawaqit' && info.times;

      const strip = hasTimes
        ? `<div class="mosque-timings-strip">${PRAYERS_KEYS.map(
            (key) => `
              <div class="mosque-timing-chip" data-prayer="${key}">
                <span>${getPrayerDisplayName(key)}</span>
                <strong>${escapeHtml(info.times[key])}</strong>
                ${info.iqama && info.iqama[key] ? `<small class="mq-iq">إقامة ${escapeHtml(info.iqama[key])}</small>` : ''}
              </div>`
          ).join('')}</div>`
        : '';

      const dist = Number.isFinite(m.distKm)
        ? `<span class="mosque-distance-badge">يبعد ${formatDistanceArabic(m.distKm)} • ${escapeHtml(m.direction)}</span>`
        : '';

      const card = document.createElement('article');
      card.className = `mosque-card${isSelected ? ' selected-for-adhan' : ''}`;
      if (hasTimes) card.setAttribute('data-mq-times', JSON.stringify(info.times));
      card.innerHTML = `
        <div class="mosque-rank-row">
          <span class="mosque-rank-badge">Mawaqit.net</span>
          ${dist}
        </div>
        <div>
          <h3 class="mosque-name">${escapeHtml(m.name)}</h3>
          <p class="mosque-address">${escapeHtml(m.street || m.mawaqit.slug)}</p>
        </div>
        ${hasTimes ? mosqueSourceBadgeHtml(info) : ''}
        ${strip}
        <div class="mosque-actions-row">
          <button type="button" class="mosque-pin-btn ${isSelected ? 'pinned' : ''}">
            ${isSelected ? '✓ مثبت في الرئيسية والأذان (إلغاء)' : '📌 تثبيت في الرئيسية والأذان'}
          </button>
          <a class="btn-royal-gold btn-sm" href="${escapeHtml(mosqueMapsUrl(m))}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
            🗺️ فتح الاتجاهات
          </a>
        </div>
      `;

      const pinBtn = card.querySelector('.mosque-pin-btn');
      if (pinBtn) {
        pinBtn.addEventListener('click', () => {
          toggleMosqueSelection(m);
          renderMawaqitSearchResults(mawaqitSearchResults);
        });
      }
      box.appendChild(card);
    });

    updateMosqueNextHighlights();
  }

  function bindMosqueLinkForms(container) {
    container.querySelectorAll('.mq-link-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wrap = btn.closest('.mq-link');
        const input = wrap ? wrap.querySelector('.mq-link-input') : null;
        linkSelectedMosqueToMawaqit(btn.getAttribute('data-uid'), input ? input.value : '');
      });
    });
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

  // زر «✕ إزالة» على بطاقتي المسجد #١ و#٢ (الرئيسية وشاشة الأذان): إلغاء تثبيت المسجد بضغطة واحدة (مستمع مفوَّض يُربط مرة واحدة)
  function bindMosqueRemoveHandler() {
    if (document.body && document.body.dataset.mqRemoveBound === '1') return;
    if (document.body) document.body.dataset.mqRemoveBound = '1';
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-mq-remove]') : null;
      if (!btn) return;
      e.preventDefault();
      const uid = btn.getAttribute('data-mq-remove');
      const current = [...getSelectedMosquesList()];
      const idx = current.findIndex((item) => item && item.uid === uid);
      if (idx < 0) return;
      const removed = current[idx];
      current.splice(idx, 1);
      saveSelectedMosquesList(current);
      App.showToast(`تمت إزالة "${removed.name}"`, 'info');
    });
  }

  function toggleMosqueSelection(mosque) {
    const current = [...getSelectedMosquesList()];
    const idx = current.findIndex((item) => sameMosque(item, mosque));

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

    // المسجد قادم من نتيجة بحث Mawaqit: احفظ أوقاته المعروفة في الكاش قبل الرسم كي لا تظهر "تعذر جلب الأوقات"
    seedMawaqitEntryFromKnownConf(mosque);
    // نحفظ في كائن المسجد المثبت المعرّف الحقيقي (slug/uuid) وأوقات اليوم القادمة من نتيجة البحث (صغيرة الحجم) فلا يُعاد تخمين شيء من الاسم
    const knownForPin = mosque.mawaqit && mosque.mawaqit.slug ? mawaqitKnownConf.get(mosque.mawaqit.slug) : null;
    if (knownForPin && knownForPin.conf && Array.isArray(knownForPin.conf.times) && knownForPin.conf.times.length >= 5) {
      const c = knownForPin.conf;
      mosque = {
        ...mosque,
        mawaqit: {
          ...mosque.mawaqit,
          uuid: mosque.mawaqit.uuid || c.uuid || null,
          times: c.times.slice(0, 6),
          shuruq: c.shuruq || null,
          jumua: c.jumua || null,
          day: knownForPin.day
        }
      };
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
      .mq-remove { margin-inline-start: auto; padding: 2px 10px; border-radius: 999px; border: 1px solid rgba(230,90,90,0.6); background: rgba(230,90,90,0.14); color: #ff8f8f; font-size: 0.7rem; font-weight: 800; font-family: inherit; cursor: pointer; }
      .mq-name { margin: 2px 0 4px; font-size: 1rem; font-weight: 800; line-height: 1.5; }
      .mq-addr { margin: 0 0 8px; font-size: 0.74rem; opacity: 0.75; }
      .mq-times { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
      .mq-time { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 2px; border-radius: 10px; background: rgba(255,255,255,0.05); font-size: 0.72rem; }
      .mq-time strong { font-size: 0.86rem; direction: ltr; }
      .mq-time.mq-next { background: rgba(212,175,55,0.22); outline: 1px solid rgba(212,175,55,0.7); color: #d4af37; }
      .mq-actions { display: flex; justify-content: flex-end; margin-top: 8px; }
      .mq-nav { font-size: 0.76rem; text-decoration: none; color: #d4af37; border: 1px solid rgba(212,175,55,0.5); padding: 4px 12px; border-radius: 999px; }
      .mq-src { display: inline-block; font-size: 0.7rem; font-weight: 700; padding: 2px 10px; border-radius: 999px; margin: 0 0 8px; line-height: 1.7; }
      .mq-src.ok { background: rgba(46,160,90,0.18); color: #5fd38d; }
      .mq-src.warn { background: rgba(230,160,40,0.16); color: #f0b860; }
      .mq-src.pending { background: rgba(255,255,255,0.08); opacity: 0.85; }
      .mq-iq { display: block; font-size: 0.6rem; opacity: 0.8; white-space: nowrap; direction: rtl; }
      .mq-link { margin-top: 8px; font-size: 0.74rem; }
      .mq-link summary { cursor: pointer; color: #d4af37; }
      .mq-link-row, .mq-search-row { display: flex; gap: 6px; margin-top: 6px; align-items: center; }
      .mq-link-input, .mq-search-input { flex: 1; min-width: 0; padding: 8px 10px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.4); background: rgba(255,255,255,0.06); color: inherit; font-size: 0.82rem; font-family: inherit; }
      .mq-link-btn { padding: 7px 14px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.6); background: rgba(212,175,55,0.18); color: #d4af37; font-weight: 800; font-family: inherit; cursor: pointer; }
      .mq-link-hint { margin: 6px 0 0; font-size: 0.68rem; opacity: 0.7; }
      .mq-search-status:empty { display: none; }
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
    ensureMawaqitDataFor(picked);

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

      const hasCoords = Number.isFinite(m.lat) && Number.isFinite(m.lon);
      const distHtml = hasCoords
        ? `<span class="mq-dist">${formatDistanceArabic(App.haversineDistanceKm(lat, lon, m.lat, m.lon))} • ${App.bearingToArabicDirection(App.bearingDegrees(lat, lon, m.lat, m.lon))}</span>`
        : '';
      const mapsUrl = mosqueMapsUrl(m);

      // أوقات هذا المسجد نفسه (Mawaqit الرسمية) وليست أوقات موقع المستخدم
      const info = getMosqueTimesInfo(m);
      const nextKey = nextPrayerKeyForTimes(info.times);

      const timesHtml = PRAYERS_KEYS.map((key) => {
        const t = info.times ? info.times[key] : null;
        const iq = info.iqama && info.iqama[key] ? info.iqama[key] : null;
        return `
          <div class="mq-time${nextKey === key ? ' mq-next' : ''}" data-prayer="${key}">
            <span>${getPrayerDisplayName(key)}</span>
            <strong>${escapeHtml(t || '--:--')}</strong>
            ${iq ? `<small class="mq-iq">إقامة ${escapeHtml(iq)}</small>` : ''}
          </div>
        `;
      }).join('');

      const isLinked = !!(m.mawaqit && m.mawaqit.slug);
      const timesAttr = info.times ? ` data-mq-times="${escapeHtml(JSON.stringify(info.times))}"` : '';

      return `
        <div class="mq-card" data-mq-uid="${escapeHtml(m.uid)}"${timesAttr}>
          <div class="mq-top">
            <span class="mq-rank">${rankLabel}</span>
            ${distHtml}
            <button type="button" class="mq-remove" data-mq-remove="${escapeHtml(m.uid)}" aria-label="إلغاء تثبيت ${escapeHtml(m.name)}">✕ إزالة</button>
          </div>
          <h4 class="mq-name">${escapeHtml(m.name)}</h4>
          ${m.street ? `<p class="mq-addr">${escapeHtml(m.street)}</p>` : ''}
          ${mosqueSourceBadgeHtml(info)}
          <div class="mq-times">${timesHtml}</div>
          <details class="mq-link">
            <summary>${isLinked ? '🔗 تغيير مسجد Mawaqit المرتبط' : '🔗 ربط يدوي بـ Mawaqit'}</summary>
            <div class="mq-link-row">
              <input class="mq-link-input" type="text" dir="ltr" autocomplete="off" placeholder="mawaqit.net/en/m/..." />
              <button type="button" class="mq-link-btn" data-uid="${escapeHtml(m.uid)}">ربط</button>
            </div>
            <p class="mq-link-hint">افتح صفحة مسجدك في mawaqit.net وانسخ رابطها هنا لعرض أوقاته الرسمية.</p>
          </details>
          <div class="mq-actions">
            <a class="mq-nav" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer">🗺️ الاتجاهات</a>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `<div class="mq-pair">${cards}</div>`;
    bindMosqueLinkForms(container);
  }

  // بطاقتا الرئيسية المختصرتان: الاسم، الصلوات الخمس، الاتجاهات، واعتماد الأذان
  function buildHomeMosqueCards(container) {
    if (!container) return;
    ensureMosquePairStyles();
    const picked = getSelectedMosquesList().slice(0, 2);

    if (picked.length === 0) {
      container.innerHTML = `
        <div class="mq-card mq-empty">
          <p class="small-muted">لم تُثبّت أي مسجد بعد.</p>
          <button type="button" class="btn-outline-gold btn-sm" data-mq-manage="1">📍 اختيار مسجد</button>
        </div>
      `;
      return;
    }

    ensureMawaqitDataFor(picked);
    const adhanMosque = getAdhanMosque();

    const cards = picked.map((m) => {
      const info = getMosqueTimesInfo(m);
      const nextKey = nextPrayerKeyForTimes(info.times);
      const isAdhan = !!adhanMosque && adhanMosque.uid === m.uid;
      const timesAttr = info.times ? ` data-mq-times="${escapeHtml(JSON.stringify(info.times))}"` : '';

      const timesHtml = PRAYERS_KEYS.map((key) => `
          <div class="mq-time${nextKey === key ? ' mq-next' : ''}" data-prayer="${key}">
            <span>${getPrayerDisplayName(key)}</span>
            <strong>${escapeHtml((info.times && info.times[key]) || '--:--')}</strong>
          </div>
        `).join('');

      let note = '';
      if (info.source === 'calc') note = '≈ أوقات تقريبية لموقعك، لا أوقات الجامع';
      else if (info.source === 'mawaqit-pending') note = '⏳ جاري جلب الأوقات…';
      else if (info.source === 'mawaqit-failed') note = `⚠ تعذر جلب الأوقات <button type="button" class="mq-retry" data-mq-retry="${escapeHtml(info.slug || '')}">↻ إعادة</button>`;
      else if (info.mode !== 'live' && info.mode !== 'calendar') note = `⚠ آخر تحديث ${escapeHtml(info.dateKey)}`;

      return `
        <div class="mq-card${isAdhan ? ' home-mq-active' : ''}" data-mq-uid="${escapeHtml(m.uid)}"${timesAttr}>
          <div class="mq-top">
            <h4 class="mq-name">${escapeHtml(m.name)}</h4>
            <button type="button" class="mq-remove" data-mq-remove="${escapeHtml(m.uid)}" aria-label="إلغاء تثبيت ${escapeHtml(m.name)}">✕ إزالة</button>
          </div>
          <div class="mq-times">${timesHtml}</div>
          ${note ? `<div class="home-mq-note">${note}</div>` : ''}
          <div class="home-mq-actions">
            <button type="button" class="home-mq-adhan${isAdhan ? ' on' : ''}" data-mq-adhan="${escapeHtml(m.uid)}" aria-pressed="${isAdhan}">
              ${isAdhan ? '✓ يأذن على توقيت هذا الجامع' : '🔔 اعتماد أذان هذا الجامع'}
            </button>
            <a class="mq-nav" href="${escapeHtml(mosqueMapsUrl(m))}" target="_blank" rel="noopener noreferrer">🗺️ الاتجاهات</a>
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

    syncAdhanSource();

    const homeContainer = ensureHomeMosquesCardExists();
    buildHomeMosqueCards(homeContainer);
  }

  function renderMosquesSelectionCards() {
    const resultEl = document.getElementById('mosquesResultList');
    if (!resultEl || foundIslamicMosques.length === 0) return;

    const picked = getSelectedMosquesList();

    resultEl.innerHTML = '';
    ensureMawaqitDataFor(foundIslamicMosques.slice(0, 6));

    foundIslamicMosques.forEach((m, idx) => {
      const isSelected = picked.some((item) => sameMosque(item, m));
      const card = document.createElement('article');
      card.className = `mosque-card${isSelected ? ' selected-for-adhan' : ''}`;

      // أوقات هذا المسجد نفسه (Mawaqit الرسمية) وليست أوقات موقع المستخدم
      const info = getMosqueTimesInfo(m);
      if (info.times) card.setAttribute('data-mq-times', JSON.stringify(info.times));
      const nextKey = nextPrayerKeyForTimes(info.times);

      const timingsStrip = PRAYERS_KEYS.map((key) => {
        const t = info.times ? info.times[key] : null;
        const iq = info.iqama && info.iqama[key] ? info.iqama[key] : null;
        return `
          <div class="mosque-timing-chip ${nextKey === key ? 'active' : ''}" data-prayer="${key}">
            <span>${getPrayerDisplayName(key)}</span>
            <strong>${escapeHtml(t || '--:--')}</strong>
            ${iq ? `<small class="mq-iq">إقامة ${escapeHtml(iq)}</small>` : ''}
          </div>
        `;
      }).join('');

      const mapsUrl = mosqueMapsUrl(m);
      const hasCoords = Number.isFinite(m.lat) && Number.isFinite(m.lon);
      const addressText = m.street || (hasCoords ? `الإحداثيات: ${m.lat.toFixed(5)}, ${m.lon.toFixed(5)}` : '');

      card.innerHTML = `
        <div class="mosque-rank-row">
          <span class="mosque-rank-badge">مسجد إسلامي #${App.toArabicDigits(idx + 1)}</span>
          <span class="mosque-distance-badge">يبعد ${formatDistanceArabic(m.distKm)} • ${escapeHtml(m.direction)}</span>
        </div>

        <div>
          <h3 class="mosque-name">${escapeHtml(m.name)}</h3>
          <p class="mosque-address">${escapeHtml(addressText)}</p>
        </div>

        ${mosqueSourceBadgeHtml(info)}
        <div class="mosque-timings-strip">${timingsStrip}</div>

        <div class="mosque-actions-row">
          <button type="button" class="mosque-pin-btn ${isSelected ? 'pinned' : ''}">
            ${isSelected ? '✓ مثبت في الرئيسية والأذان (إلغاء)' : '📌 تثبيت في الرئيسية والأذان'}
          </button>

          <a class="btn-royal-gold btn-sm" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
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
      let mosques = [];
      let osmFailed = false;

      try {
        let elements = await queryIslamicMosquesOverpass(lat, lon, 10000);
        mosques = parseTopFourIslamicMosques(elements, lat, lon);

        if (mosques.length < 4) {
          if (statusEl) {
            statusEl.textContent = 'توسيع نطاق البحث إلى 30 كيلومتراً لجلب أقرب 4 مساجد إسلامية...';
          }
          elements = await queryIslamicMosquesOverpass(lat, lon, 30000);
          mosques = parseTopFourIslamicMosques(elements, lat, lon);
        }
      } catch (osmErr) {
        // لا نوقف البحث: قد تنجح مساجد Mawaqit حتى لو تعذّر OpenStreetMap
        osmFailed = true;
      }

      // ربط المساجد ببياناتها الرسمية في Mawaqit.net (أوقات كل مسجد على حدة)
      if (statusEl) {
        statusEl.textContent = 'جاري ربط المساجد ببيانات Mawaqit.net الرسمية...';
      }
      try {
        const nearby = await getMawaqitNearby(lat, lon);
        mosques = mergeMosquesWithMawaqit(mosques, nearby, lat, lon);
        autoLinkSelectedMosques(nearby);
      } catch (mqErr) {
        // نُبقي قائمة OpenStreetMap كما هي
      }

      if (osmFailed && mosques.length === 0) {
        throw new Error('تعذر جلب المساجد');
      }

      foundIslamicMosques = mosques;

      if (mosques.length === 0) {
        if (statusEl) {
          statusEl.textContent = 'لم يتم العثور على مساجد إسلامية مسجلة ضمن 30 كيلومتراً.';
        }
        return;
      }

      if (selectedMosques === null) {
        // الاختيار التلقائي الأول: نفضّل المساجد المرتبطة بـ Mawaqit لأن أوقاتها رسمية
        const autoPick = [
          ...mosques.filter((m) => m.mawaqit && m.mawaqit.slug),
          ...mosques.filter((m) => !(m.mawaqit && m.mawaqit.slug))
        ].slice(0, 2);
        saveSelectedMosquesList(autoPick);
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

  function normalizeDegrees(deg) {
    return ((deg % 360) + 360) % 360;
  }

  // استيفاء دائري بين زاويتين (بلا قفزة عند 0°/360°)
  function circularLerpDegrees(a, b, t) {
    const d = ((b - a + 540) % 360) - 180;
    return normalizeDegrees(a + d * t);
  }

  // اتجاه الهاتف بالنسبة للشمال المغناطيسي من زوايا الحساس المطلق (alpha, beta, gamma) وفق مصفوفة دوران W3C (Rz(α)·Rx(β)·Ry(γ))
  // مع محاور الأرض: x=شرق، y=شمال، z=أعلى. الاتجاه المعروض = اتجاه ما يواجهه المستخدم:
  //  - الهاتف مسطّح أو مائل: اتجاه "أعلى الشاشة كما تُعرض" (يتبع دوران الشاشة screenAngle، فلا تتشوه القراءة في الوضع الأفقي)
  //  - الهاتف قائم (وضع الكاميرا): اتجاه ظهر الهاتف، وهو لا يتغير بدوران الشاشة أبداً (كان الإصدار السابق يضيف زاوية الشاشة إليه خطأً)
  //  - بينهما: استيفاء دائري ناعم بحسب المركّبة الأفقية لمتجه أعلى الشاشة، فلا قفزات ولا اضطراب عند اقتراب المتجه من العمودي
  function computeTiltCompensatedHeading(alphaDeg, betaDeg, gammaDeg, screenAngleDeg) {
    const d2r = Math.PI / 180;
    const alpha = (alphaDeg || 0) * d2r;
    const beta = (betaDeg || 0) * d2r;
    const gamma = (gammaDeg || 0) * d2r;
    const theta = (screenAngleDeg || 0) * d2r;

    const cA = Math.cos(alpha);
    const sA = Math.sin(alpha);
    const cB = Math.cos(beta);
    const sB = Math.sin(beta);
    const cG = Math.cos(gamma);
    const sG = Math.sin(gamma);
    const cT = Math.cos(theta);
    const sT = Math.sin(theta);

    // محور x للهاتف (الحافة اليمنى) ومحور y (الحافة العليا) في إحداثيات الأرض (شرق، شمال)
    const xE = cA * cG - sA * sB * sG;
    const xN = sA * cG + cA * sB * sG;
    const yE = -sA * cB;
    const yN = cA * cB;

    // متجه "أعلى الشاشة كما تُعرض": θ=0 → y ، θ=90 → x ، θ=180 → −y ، θ=270 → −x
    const uE = cT * yE + sT * xE;
    const uN = cT * yN + sT * xN;
    const screenUpHeading = normalizeDegrees((Math.atan2(uE, uN) * 180) / Math.PI);

    // ظهر الهاتف = −z
    const bE = -cA * sG - sA * sB * cG;
    const bN = -sA * sG + cA * sB * cG;
    const backHeading = normalizeDegrees((Math.atan2(bE, bN) * 180) / Math.PI);

    // المركّبة الأفقية لمتجه أعلى الشاشة: 1 = أفقي تماماً (مسطّح)، 0 = عمودي تماماً (قائم)
    const horizontalShare = Math.hypot(uE, uN);
    if (horizontalShare >= 0.45) return screenUpHeading;
    if (horizontalShare <= 0.15) return backHeading;
    const t = (horizontalShare - 0.15) / 0.3;
    return circularLerpDegrees(backHeading, screenUpHeading, t * t * (3 - 2 * t));
  }

  // ---------- تصحيح اتجاه البوصلة: الشمال الحقيقي (الانحراف المغناطيسي) + معايرة يدوية ----------
  // الحساس المطلق في أندرويد يقيس بالنسبة للشمال المغناطيسي، بينما زاوية القبلة تُحسب بالنسبة للشمال الحقيقي،
  // فيلزم إضافة الانحراف المغناطيسي (موجب = شرق) ثم المعايرة اليدوية لتصحيح انحياز حساس الهاتف نفسه.
  const COMPASS_OFFSET_KEY = 'mihrab_compass_manual_offset_v1';
  const MAG_DECLINATION_KEY = 'mihrab_mag_declination_v1';
  const COMPASS_OFFSET_LIMIT = 45;
  const MAG_DECL_MAX_AGE_MS = 45 * 24 * 60 * 60 * 1000;
  const MAG_DECL_NEAR_KM = 80;
  const MAG_DECL_FALLBACK_KM = 300;

  function clampCompassOffset(value) {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return 0;
    return Math.max(-COMPASS_OFFSET_LIMIT, Math.min(COMPASS_OFFSET_LIMIT, n));
  }

  let compassManualOffset = clampCompassOffset(App.storage.get(COMPASS_OFFSET_KEY, 0));
  let magDeclination = null; // درجات؛ الشمال الحقيقي = المغناطيسي + الانحراف
  let magDeclinationSource = '';
  let magDeclinationInflight = false;
  let lastDeclinationAttemptAt = 0; // آخر محاولة جلب للانحراف (لإعادة المحاولة كل 30 ثانية ما دام الانحراف غير معروف)
  let rawSensorHeading = null; // الاتجاه كما قرأه الحساس قبل أي تصحيح
  let rawSensorIsAbsolute = false;

  // زاوية دوران الشاشة (0 في الوضع العمودي): اتجاه "أعلى الشاشة" وليس أعلى جسم الهاتف
  function getScreenOrientationAngle() {
    try {
      if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
        return window.screen.orientation.angle;
      }
      if (typeof window.orientation === 'number') return window.orientation;
    } catch (e) {
      // تجاهل
    }
    return 0;
  }

  // الاتجاه النهائي المعروض: القراءة + (الانحراف المغناطيسي إن كانت القراءة مطلقة) + المعايرة اليدوية
  function applyHeadingCorrections(rawHeading, isAbsolute) {
    const decl = isAbsolute && Number.isFinite(magDeclination) ? magDeclination : 0;
    return normalizeDegrees(rawHeading + decl + compassManualOffset);
  }

  // يعيد حساب الاتجاه المستهدف فوراً بعد تغيّر الانحراف أو المعايرة بدل انتظار قراءة جديدة
  function reapplyHeadingCorrections() {
    if (rawSensorHeading === null) return;
    targetHeading = applyHeadingCorrections(rawSensorHeading, rawSensorIsAbsolute);
  }

  function updateCompassCalibrationUi() {
    const offsetEl = document.getElementById('compassOffsetValue');
    if (offsetEl) {
      offsetEl.textContent = `${compassManualOffset > 0 ? '+' : ''}${compassManualOffset}°`;
    }
    const declEl = document.getElementById('compassDeclinationText');
    if (declEl) {
      if (Number.isFinite(magDeclination)) {
        const d = Math.round(magDeclination * 10) / 10;
        declEl.textContent = `الانحراف المغناطيسي المطبّق: ${d > 0 ? '+' : ''}${d}° ${d >= 0 ? 'شرقاً' : 'غرباً'}${magDeclinationSource ? ` (${magDeclinationSource})` : ''}`;
      } else {
        declEl.textContent = 'الانحراف المغناطيسي: غير متاح بعد (يُحدَّد عند توفر الإنترنت) — استخدم المعايرة اليدوية';
      }
    }
  }

  function setCompassManualOffset(value) {
    compassManualOffset = clampCompassOffset(value);
    App.storage.set(COMPASS_OFFSET_KEY, compassManualOffset);
    reapplyHeadingCorrections();
    updateCompassCalibrationUi();
  }

  function setMagDeclination(value, source) {
    if (!Number.isFinite(value) || Math.abs(value) > 60) return;
    magDeclination = value;
    magDeclinationSource = source || '';
    reapplyHeadingCorrections();
    updateCompassCalibrationUi();
  }

  // يستخرج قيمة declination من ردّ JSON أو XML أيّاً كان شكله
  function parseDeclinationPayload(text) {
    if (typeof text !== 'string' || !text) return null;
    const pick = (node, depth) => {
      if (!node || typeof node !== 'object' || depth > 8) return null;
      if (Object.prototype.hasOwnProperty.call(node, 'declination')) {
        const v = node.declination;
        if (typeof v === 'number' && Number.isFinite(v)) return v;
        if (typeof v === 'string' && Number.isFinite(parseFloat(v))) return parseFloat(v);
        if (v && typeof v === 'object' && Number.isFinite(parseFloat(v.value))) return parseFloat(v.value);
      }
      const children = Array.isArray(node) ? node : Object.values(node);
      for (const child of children) {
        const hit = pick(child, depth + 1);
        if (hit !== null) return hit;
      }
      return null;
    };
    try {
      const hit = pick(JSON.parse(text), 0);
      if (hit !== null && Math.abs(hit) <= 60) return hit;
    } catch (e) {
      // ليس JSON: نجرّب XML/نص
    }
    const m = text.match(/<declination[^>]*>\s*(?:<value>)?\s*(-?\d+(?:\.\d+)?)/i);
    if (m && Math.abs(parseFloat(m[1])) <= 60) return parseFloat(m[1]);
    return null;
  }

  // يجلب الانحراف المغناطيسي لموقع المستخدم من نموذج WMM/IGRF (خدمات BGS ثم NOAA) ويخزّنه محلياً
  async function fetchMagneticDeclination(lat, lon) {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const la = lat.toFixed(4);
    const lo = lon.toFixed(4);
    const sources = [
      {
        name: 'WMM2025 — BGS',
        url: `https://geomag.bgs.ac.uk/web_service/GMModels/wmm/2025?latitude=${la}&longitude=${lo}&altitude=0&date=${iso}&format=json`
      },
      {
        name: 'IGRF-14 — BGS',
        url: `https://geomag.bgs.ac.uk/web_service/GMModels/igrf/14?latitude=${la}&longitude=${lo}&altitude=0&date=${iso}&format=json`
      },
      {
        name: 'WMM — NOAA',
        url: `https://www.ngdc.noaa.gov/geomag-web/calculators/calculateDeclination?lat1=${la}&lon1=${lo}&key=zNEw7&resultFormat=json`
      },
      {
        name: 'WMM — NOAA (تاريخ اليوم)',
        url: `https://www.ngdc.noaa.gov/geomag-web/calculators/calculateDeclination?lat1=${la}&lon1=${lo}&model=WMM&startYear=${d.getFullYear()}&startMonth=${d.getMonth() + 1}&startDay=${d.getDate()}&key=zNEw7&resultFormat=json`
      }
    ];
    for (const src of sources) {
      try {
        const text = await httpGetText(src.url, 12000);
        const value = parseDeclinationPayload(text);
        if (value !== null) return { value, source: src.name };
      } catch (e) {
        // جرّب المصدر التالي
      }
    }
    return null;
  }

  async function ensureMagneticDeclination(force) {
    const loc = App.locationState || {};
    const lat = Number(loc.lat);
    const lon = Number(loc.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;

    const cached = App.storage.get(MAG_DECLINATION_KEY, null);
    const cachedValid = !!(cached && Number.isFinite(cached.value) && Number.isFinite(cached.lat) && Number.isFinite(cached.lon));
    const cachedDist = cachedValid ? App.haversineDistanceKm(cached.lat, cached.lon, lat, lon) : Infinity;
    const cachedFresh = cachedValid && cachedDist <= MAG_DECL_NEAR_KM && Date.now() - cached.ts < MAG_DECL_MAX_AGE_MS;

    if (cachedFresh && !force) {
      setMagDeclination(cached.value, `${cached.source || 'WMM'} · محفوظ`);
      return;
    }
    if (magDeclinationInflight) return;

    // بينما يُجلب المحدَّث نعرض آخر قيمة قريبة (الانحراف يتغير ببطء مع المسافة)
    if (cachedValid && cachedDist <= MAG_DECL_FALLBACK_KM && !Number.isFinite(magDeclination)) {
      setMagDeclination(cached.value, `${cached.source || 'WMM'} · محفوظ`);
    }

    magDeclinationInflight = true;
    try {
      const result = await fetchMagneticDeclination(lat, lon);
      if (result) {
        App.storage.set(MAG_DECLINATION_KEY, { value: result.value, source: result.source, lat, lon, ts: Date.now() });
        setMagDeclination(result.value, result.source);
      }
    } finally {
      magDeclinationInflight = false;
    }
  }

  // لوحة المعايرة اليدوية (تُضاف برمجياً تحت شريط حالة المستشعر دون المساس بأي عنصر موجود)
  function ensureCompassCalibrationUi() {
    if (document.getElementById('compassManualCalib')) return;
    const banner = document.getElementById('qiblaCalibrationAlert');
    if (!banner || !banner.parentNode) return;

    if (!document.getElementById('mihrabCompassCalibStyle')) {
      const st = document.createElement('style');
      st.id = 'mihrabCompassCalibStyle';
      st.textContent = `
        .compass-calib-card { border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; padding: 12px; margin: 10px 0; background: rgba(255,255,255,0.04); }
        .compass-calib-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
        .compass-calib-title { font-weight: 800; font-size: 0.9rem; color: #d4af37; }
        .compass-calib-controls { display: flex; align-items: center; gap: 6px; direction: ltr; }
        .compass-calib-btn { min-width: 40px; padding: 6px 10px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.6); background: rgba(212,175,55,0.16); color: #d4af37; font-weight: 800; font-family: inherit; cursor: pointer; }
        .compass-calib-value { min-width: 52px; text-align: center; font-size: 1.05rem; font-weight: 800; direction: ltr; }
        .compass-calib-reset { padding: 6px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.25); background: transparent; color: inherit; font-family: inherit; font-size: 0.78rem; cursor: pointer; }
        .compass-calib-hint { margin: 8px 0 0; font-size: 0.72rem; opacity: 0.75; line-height: 1.7; }
      `;
      document.head.appendChild(st);
    }

    const card = document.createElement('div');
    card.id = 'compassManualCalib';
    card.className = 'compass-calib-card';
    card.innerHTML = `
      <div class="compass-calib-row">
        <span class="compass-calib-title">🎯 دقة البوصلة</span>
        <span id="compassDeclinationText" class="small-muted"></span>
      </div>
      <div class="compass-calib-row" style="margin-top:8px;">
        <span class="small-muted">معايرة يدوية (درجات)</span>
        <div class="compass-calib-controls">
          <button type="button" class="compass-calib-btn" data-step="-5">−5</button>
          <button type="button" class="compass-calib-btn" data-step="-1">−1</button>
          <strong id="compassOffsetValue" class="compass-calib-value">0°</strong>
          <button type="button" class="compass-calib-btn" data-step="1">+1</button>
          <button type="button" class="compass-calib-btn" data-step="5">+5</button>
          <button type="button" id="compassOffsetReset" class="compass-calib-reset">إعادة ضبط</button>
        </div>
      </div>
      <p class="compass-calib-hint">تُضاف القيمة إلى «اتجاه الهاتف» المعروض. إن كان يعرض أكثر من الاتجاه الصحيح بـ ١٠° فاضغط (−١) عشر مرات، وإن كان يعرض أقل فاضغط (+١). تُحفظ المعايرة تلقائياً.</p>
    `;
    banner.insertAdjacentElement('afterend', card);

    card.querySelectorAll('.compass-calib-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCompassManualOffset(compassManualOffset + Number(btn.getAttribute('data-step')));
      });
    });
    const resetBtn = card.querySelector('#compassOffsetReset');
    if (resetBtn) resetBtn.addEventListener('click', () => setCompassManualOffset(0));

    updateCompassCalibrationUi();
  }

  // ---------- تحميل صور البانوراما بموثوقية ----------
  // الأسباب المحتملة لعدم ظهور الصور سابقاً: تحميل ملفات ويكيميديا الأصلية كاملة الحجم (ثقيلة وقد تفشل في WebView)،
  // وبلا أي تحقق من نجاح التحميل أو بديل عند الفشل. الآن: مصغّرات بأحجام قياسية ثم الأصل، مع تحقق فعلي،
  // وشريط بانورامي متصل بلا فواصل، والمشهد المدمج يبقى ظاهراً كخلفية آمنة.
  const PANORAMA_THUMB_WIDTHS = [1280, 960, 500];
  const KAABA_THUMB_WIDTHS = [500, 330, 250];
  const PANORAMA_LOAD_TIMEOUT_MS = 12000;
  const panoramaResolvedMap = new Map();
  const kaabaResolvedMap = new Map();
  let panoramaApplyToken = 0;
  let panoramaFailToastShown = false;

  // روابط ويكيميديا الأصلية => مصغّرات بأحجام مسموحة ثم الرابط الأصلي كآخر محاولة
  function buildWikimediaThumbCandidates(url, widths) {
    const m = /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/(?!thumb\/)([0-9a-f]\/[0-9a-f]{2})\/([^/?#]+)$/i.exec(url || '');
    if (!m) return [url];
    const dir = m[1];
    const file = m[2];
    return [
      ...widths.map((w) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${dir}/${file}/${w}px-${file}`),
      url
    ];
  }

  function loadImageProbe(url, timeoutMs) {
    return new Promise((resolve) => {
      const img = new Image();
      let done = false;
      let timer = null;
      const finish = (ok) => {
        if (done) return;
        done = true;
        if (timer) clearTimeout(timer);
        img.onload = null;
        img.onerror = null;
        resolve(ok);
      };
      timer = setTimeout(() => finish(false), timeoutMs);
      img.onload = () => finish(img.naturalWidth > 0);
      img.onerror = () => finish(false);
      img.src = url;
    });
  }

  // يرجع { blob, reachedServer }: reachedServer=false عند خطأ شبكة/CORS (فنجرّب تحميل الصورة مباشرة)
  async function fetchImageBlob(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { mode: 'cors', signal: controller.signal });
      if (!res.ok) return { blob: null, reachedServer: true };
      const blob = await res.blob();
      const looksLikeImage = blob && blob.size > 0 && (!blob.type || blob.type.startsWith('image/'));
      return { blob: looksLikeImage ? blob : null, reachedServer: true };
    } catch (e) {
      return { blob: null, reachedServer: false };
    } finally {
      clearTimeout(timer);
    }
  }

  async function readBlobFromPanoramaCache(url) {
    if (!('caches' in window) || !url || !url.startsWith('http')) return null;
    try {
      const cache = await caches.open(PANORAMA_CACHE_NAME);
      const match = await cache.match(url);
      if (!match) return null;
      const blob = await match.blob();
      return blob && blob.size > 0 ? blob : null;
    } catch (e) {
      return null;
    }
  }

  async function putBlobInPanoramaCache(url, blob) {
    if (!('caches' in window)) return;
    try {
      const cache = await caches.open(PANORAMA_CACHE_NAME);
      await cache.put(url, new Response(blob, { headers: { 'Content-Type': blob.type || 'image/jpeg' } }));
    } catch (e) {
      // تجاهل: التخزين اختياري
    }
  }

  // شريط بانورامي متصل: الصورة + نسخة معكوسة أفقياً فتتكرر بلا فاصل ظاهر أثناء دوران الهاتف
  async function buildSeamlessPanoramaUrl(blob) {
    try {
      if (typeof createImageBitmap !== 'function') return null;
      const bmp = await createImageBitmap(blob);
      const H = 360;
      const W = Math.max(1, Math.round(bmp.width * (H / bmp.height)));
      if (W * 2 > 8000) {
        if (bmp.close) bmp.close();
        return null;
      }
      const canvas = document.createElement('canvas');
      canvas.width = W * 2;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        if (bmp.close) bmp.close();
        return null;
      }
      ctx.drawImage(bmp, 0, 0, W, H);
      ctx.save();
      ctx.translate(W * 2, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(bmp, 0, 0, W, H);
      ctx.restore();
      if (bmp.close) bmp.close();
      const out = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
      return out ? URL.createObjectURL(out) : null;
    } catch (e) {
      return null;
    }
  }

  async function resolvePanoramaBackgroundUrl(originalUrl) {
    if (panoramaResolvedMap.has(originalUrl)) return panoramaResolvedMap.get(originalUrl);

    const candidates = buildWikimediaThumbCandidates(originalUrl, PANORAMA_THUMB_WIDTHS);
    for (const url of candidates) {
      let blob = await readBlobFromPanoramaCache(url);
      let reachedServer = true;

      if (!blob) {
        const fetched = await fetchImageBlob(url, PANORAMA_LOAD_TIMEOUT_MS);
        blob = fetched.blob;
        reachedServer = fetched.reachedServer;
        if (blob) putBlobInPanoramaCache(url, blob);
      }

      if (blob) {
        const seamless = await buildSeamlessPanoramaUrl(blob);
        const finalUrl = seamless || URL.createObjectURL(blob);
        panoramaResolvedMap.set(originalUrl, finalUrl);
        return finalUrl;
      }

      // خطأ شبكة/CORS في fetch: نجرّب تحميل الصورة مباشرة كعنصر img (لا يحتاج CORS)
      if (!reachedServer && (await loadImageProbe(url, PANORAMA_LOAD_TIMEOUT_MS))) {
        panoramaResolvedMap.set(originalUrl, url);
        return url;
      }
    }
    return null;
  }

  async function applyKaabaCloseupImage(kaabaImg, kaabaUrl, token) {
    if (!kaabaImg) return;
    kaabaImg.classList.remove('hidden');

    if (!kaabaUrl || !kaabaUrl.startsWith('http')) {
      kaabaImg.src = kaabaUrl || OFFLINE_FALLBACK_KAABA_SVG;
      return;
    }

    if (kaabaResolvedMap.has(kaabaUrl)) {
      kaabaImg.src = kaabaResolvedMap.get(kaabaUrl);
      return;
    }

    const candidates = buildWikimediaThumbCandidates(kaabaUrl, KAABA_THUMB_WIDTHS);
    for (const url of candidates) {
      const cached = await getCachedObjectUrl(PANORAMA_CACHE_NAME, url);
      if (token !== panoramaApplyToken) return;
      if (cached) {
        kaabaResolvedMap.set(kaabaUrl, cached);
        kaabaImg.src = cached;
        return;
      }
    }

    for (const url of candidates) {
      const ok = await loadImageProbe(url, PANORAMA_LOAD_TIMEOUT_MS);
      if (token !== panoramaApplyToken) return;
      if (ok) {
        kaabaResolvedMap.set(kaabaUrl, url);
        kaabaImg.src = url;
        cacheUrlInBackground(PANORAMA_CACHE_NAME, url);
        return;
      }
    }

    kaabaImg.src = OFFLINE_FALLBACK_KAABA_SVG;
  }

  // تطبيق الصور الفوتوغرافية الحقيقية مع Cache API وصورة احتياطية دون تغيير زاوية البوصلة
  async function applyQiblaPanoramaPreset(presetKey) {
    selectedPanoramaKey = presetKey;
    App.storage.set('mihrab_qibla_panorama', presetKey);
    const token = ++panoramaApplyToken;

    const bgLayer = document.getElementById('qiblaHorizonBgLayer');
    const kaabaImg = document.getElementById('qiblaKaabaCloseupImg');
    if (!bgLayer) return;

    // صورة الكعبة القريبة: لمشهد "بدون إنترنت" تبقى الرسمة المدمجة، وغيره من المشهد أو الصورة الافتراضية
    const kaabaTarget =
      presetKey === 'offline'
        ? OFFLINE_FALLBACK_KAABA_SVG
        : (PANORAMA_PRESETS[presetKey] && PANORAMA_PRESETS[presetKey].kaabaUrl) || PHOTO_KAABA_CLOSEUP;
    applyKaabaCloseupImage(kaabaImg, kaabaTarget, token);

    if (presetKey === 'custom') {
      const savedImg = await App.audioDB.getAudioUrl('qibla_panorama_img');
      if (savedImg && savedImg.url) {
        bgLayer.style.backgroundImage = `url("${savedImg.url}")`;
        return;
      }
      App.showToast('لم تُختر صورة من الهاتف بعد، سيتم عرض مشهد النهار', 'warn');
      presetKey = 'day';
    }

    const preset = PANORAMA_PRESETS[presetKey] || PANORAMA_PRESETS.day;
    if (!preset.bgUrl.startsWith('http')) {
      bgLayer.style.backgroundImage = `url("${preset.bgUrl}")`;
      return;
    }

    const known = panoramaResolvedMap.get(preset.bgUrl);
    if (known) {
      bgLayer.style.backgroundImage = `url("${known}")`;
      return;
    }

    // المشهد المدمج يظهر فوراً كخلفية آمنة، ثم تُستبدل به الصورة الحقيقية بعد التأكد من تحميلها
    bgLayer.style.backgroundImage = `url("${OFFLINE_FALLBACK_PANORAMA}")`;
    const resolved = await resolvePanoramaBackgroundUrl(preset.bgUrl);
    if (token !== panoramaApplyToken) return;

    if (resolved) {
      bgLayer.style.backgroundImage = `url("${resolved}")`;
    } else if (!panoramaFailToastShown && App.getCurrentTab() === 'qibla') {
      panoramaFailToastShown = true;
      App.showToast('تعذر تحميل صورة البانوراما الآن، يُعرض المشهد المدمج. تحقق من الإنترنت ثم أعد فتح تبويب القبلة', 'warn');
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

  // مصادر صوت التكبير البشري بالترتيب: ملف التكبير المحلي، ثم أذان المؤذنين محلياً، ثم الروابط البعيدة (احتياط فقط)
  // trimMs = مدة الإيقاف التلقائي بعد نطق التكبيرتين الأوليين
  function getTakbirCandidates() {
    const list = [];
    // المحلي يُجرَّب دائماً أولاً (حتى لو غاب manifest.json أو لم يذكره)، فإن لم يوجد ينتقل التشغيل تلقائياً للتالي
    list.push({ url: LOCAL_TAKBEER_FILE, trimMs: 8000 });
    ['makkah_mulla', 'alafasy', 'madinah_haram_1'].forEach((k) => {
      list.push({ url: localAdhanUrl(k), trimMs: 6500 });
    });
    const verifiedTakbirRemote = ['makkah_mulla', 'alafasy', 'madinah_haram_1']
      .map((k) => (localAudioManifest && localAudioManifest.remote ? localAudioManifest.remote[k] : null))
      .filter(Boolean);
    [
      ...TAKBIR_DIRECT_MP3_URLS,
      MUEZZIN_LIBRARY.makkah_mulla.url,
      MUEZZIN_LIBRARY.alafasy.url,
      MUEZZIN_LIBRARY.madinah_haram_1.url,
      ...verifiedTakbirRemote,
      MUEZZIN_LIBRARY.makkah_mulla.fallbackUrl
    ].forEach((u) => {
      if (!list.some((c) => c.url === u)) list.push({ url: u, trimMs: 6500 });
    });
    return list;
  }

  async function preloadBuiltinTakbir() {
    await localAudioReady;

    // صوت التكبير المحلي موجود داخل التطبيق: نجهّزه مباشرة بلا أي شبكة
    if (isLocalTakbeerKnown() === true) {
      if (takbirSourceMode === 'builtin' && takbirAudio.paused) {
        const absLocal = new URL(LOCAL_TAKBEER_FILE, document.baseURI).href;
        if (takbirAudio.src !== absLocal) takbirAudio.src = absLocal;
      }
      return;
    }

    const primaryUrl = MUEZZIN_LIBRARY.makkah_mulla.url;
    cacheUrlInBackground(ADHAN_CACHE_NAME, primaryUrl);
    cacheUrlInBackground(ADHAN_CACHE_NAME, MUEZZIN_LIBRARY.alafasy.url);

    if (takbirSourceMode === 'builtin') {
      const cached = await getCachedObjectUrl(ADHAN_CACHE_NAME, primaryUrl);
      if (!takbirAudio.src || takbirAudio.src !== (cached || primaryUrl)) {
        takbirAudio.src = cached || primaryUrl;
      }
    }
  }

  // ---------- فتح قفل الصوت في Android WebView من أول لمسة ----------
  // WebView يمنع play() التلقائي (مثل التكبير عند تطابق القبلة الذي يأتي من حدث مستشعر لا من لمسة).
  // الحل: عند أول لمسة حقيقية نشغّل عنصر الصوت نفسه صامتاً لحظة ثم نوقفه، فيصبح مفتوحاً للتشغيل التلقائي لاحقاً.
  let audioUnlocked = false;
  let audioUnlockPromise = null;
  let audioUnlockContext = null;
  let silentWavUrl = null;
  let takbirPendingPlay = false;
  let takbirPendingAt = 0;
  let takbirBlockedToastShown = false;
  const AUDIO_UNLOCK_EVENTS = ['touchend', 'pointerup', 'click', 'keydown', 'mouseup'];

  function getSilentWavUrl() {
    if (silentWavUrl) return silentWavUrl;
    const sampleCount = 800; // 0.1 ثانية صمت (8 بت، 8000 هرتز)
    const buffer = new ArrayBuffer(44 + sampleCount);
    const view = new DataView(buffer);
    const writeText = (offset, text) => {
      for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
    };
    writeText(0, 'RIFF');
    view.setUint32(4, 36 + sampleCount, true);
    writeText(8, 'WAVE');
    writeText(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, 8000, true);
    view.setUint32(28, 8000, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    writeText(36, 'data');
    view.setUint32(40, sampleCount, true);
    new Uint8Array(buffer, 44).fill(128);
    silentWavUrl = URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
    return silentWavUrl;
  }

  function onAudioUnlockGesture() {
    unlockAudioFromGesture();
  }

  function installAudioUnlockOnFirstGesture() {
    AUDIO_UNLOCK_EVENTS.forEach((ev) => {
      document.addEventListener(ev, onAudioUnlockGesture, { capture: true, passive: true });
    });
  }

  function removeAudioUnlockListeners() {
    AUDIO_UNLOCK_EVENTS.forEach((ev) => {
      document.removeEventListener(ev, onAudioUnlockGesture, { capture: true });
    });
  }

  function unlockAudioFromGesture() {
    if (audioUnlocked || audioUnlockPromise) return audioUnlockPromise;

    audioUnlockPromise = (async () => {
      let ok = false;

      // 1) تهيئة عنصر صوت التكبير نفسه (أول خطوة وبشكل متزامن داخل اللمسة)
      if (takbirAudio.paused) {
        const prevSrc = takbirAudio.src;
        const prevMuted = takbirAudio.muted;
        try {
          takbirAudio.muted = true;
          takbirAudio.src = getSilentWavUrl();
          await takbirAudio.play();
          takbirAudio.pause();
          takbirAudio.currentTime = 0;
          ok = true;
        } catch (e) {
          ok = false;
        }
        takbirAudio.muted = prevMuted;
        if (prevSrc) {
          takbirAudio.src = prevSrc;
        } else {
          takbirAudio.removeAttribute('src');
        }
      } else {
        ok = true; // يعمل الآن فعلاً، أي أنه غير محجوب
      }

      // 2) تفعيل سياق Web Audio (يستفيد منه أي صوت لاحق)
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
          if (!audioUnlockContext) audioUnlockContext = new Ctx();
          if (audioUnlockContext.state === 'suspended') await audioUnlockContext.resume();
          const src = audioUnlockContext.createBufferSource();
          src.buffer = audioUnlockContext.createBuffer(1, 1, 22050);
          src.connect(audioUnlockContext.destination);
          src.start(0);
        }
      } catch (e) {
        // تجاهل: عنصر الصوت هو الأساس
      }

      if (ok) {
        audioUnlocked = true;
        removeAudioUnlockListeners();
        // تكبير كان محجوباً قبل اللمسة والهاتف ما زال قرب القبلة: شغّله الآن
        if (takbirPendingPlay && takbirHysteresisLocked && Date.now() - takbirPendingAt < 20000) {
          takbirPendingPlay = false;
          playHumanTakbirSound(false);
        }
      }
    })();

    const current = audioUnlockPromise;
    current.then(
      () => {
        if (audioUnlockPromise === current) audioUnlockPromise = null;
      },
      () => {
        if (audioUnlockPromise === current) audioUnlockPromise = null;
      }
    );
    return current;
  }

  function playAudioWithTimeout(audio, timeoutMs) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('play timeout')), timeoutMs);
      const result = audio.play();
      if (result && typeof result.then === 'function') {
        result.then(
          () => {
            clearTimeout(timer);
            resolve();
          },
          (err) => {
            clearTimeout(timer);
            reject(err);
          }
        );
      } else {
        clearTimeout(timer);
        resolve();
      }
    });
  }

  // يرجع: 'ok' تم التشغيل، 'blocked' محجوب من WebView (يلزم لمسة)، 'failed' فشل المصدر فقط
  async function tryPlayTakbirUrl(url, useCache) {
    try {
      const cached = useCache ? await getCachedObjectUrl(ADHAN_CACHE_NAME, url) : null;
      takbirAudio.src = cached || url;
      takbirAudio.load();
      takbirAudio.currentTime = 0;
      await playAudioWithTimeout(takbirAudio, 9000);
      if (useCache && !cached) cacheUrlInBackground(ADHAN_CACHE_NAME, url);
      return 'ok';
    } catch (e) {
      if (e && e.name === 'NotAllowedError') return 'blocked';
      // فشل عنصر الصوت مع الرابط البعيد: تنزيل أصلي ثم تشغيل من ملف مؤقت
      if (useCache && /^https?:\/\//i.test(url)) {
        try {
          const blobUrl = await fetchAudioBlobUrlNative(url);
          if (blobUrl) {
            takbirAudio.src = blobUrl;
            takbirAudio.load();
            takbirAudio.currentTime = 0;
            await playAudioWithTimeout(takbirAudio, 9000);
            return 'ok';
          }
        } catch (e2) {
          if (e2 && e2.name === 'NotAllowedError') return 'blocked';
        }
      }
      return 'failed';
    }
  }

  // إعادة صوت التكبير البشري الحقيقي ("الله أكبر، الله أكبر") بدلاً من النغمة الإلكترونية
  async function playHumanTakbirSound(isManualTest = false) {
    // إن كانت تهيئة القفل جارية في اللمسة نفسها ننتظر انتهاءها قبل التشغيل
    if (audioUnlockPromise) {
      try {
        await audioUnlockPromise;
      } catch (e) {
        // تجاهل
      }
    }

    if (takbirStopTimeout) {
      clearTimeout(takbirStopTimeout);
      takbirStopTimeout = null;
    }

    let blocked = false;

    if (takbirSourceMode === 'custom') {
      const custom = await App.audioDB.getAudioUrl('qibla_takbir');
      if (custom && custom.url) {
        const result = await tryPlayTakbirUrl(custom.url, false);
        if (result === 'ok') return;
        if (result === 'blocked') blocked = true;
        // وإلا الانتقال للتكبير البشري المدمج
      }
    }

    await localAudioReady;
    const humanTakbirCandidates = getTakbirCandidates();

    if (!blocked) {
      for (const candidate of humanTakbirCandidates) {
        const result = await tryPlayTakbirUrl(candidate.url, true);
        if (result === 'ok') {
          // إيقاف تلقائي مهذب بعد نطق التكبيرتين الأوليين ("الله أكبر، الله أكبر")
          takbirStopTimeout = setTimeout(() => {
            if (!takbirAudio.paused) {
              takbirAudio.pause();
              takbirAudio.currentTime = 0;
            }
          }, candidate.trimMs);
          return;
        }
        if (result === 'blocked') {
          blocked = true;
          break;
        }
        // تجربة المصدر البشري التالي
      }
    }

    if (blocked) {
      // الصوت ما زال مقفولاً: نعيد تفعيل مستمعي اللمس ونشغّل التكبير فور أول لمسة
      audioUnlocked = false;
      installAudioUnlockOnFirstGesture();
      takbirPendingPlay = true;
      takbirPendingAt = Date.now();
      if (!takbirBlockedToastShown) {
        takbirBlockedToastShown = true;
        App.showToast('المس الشاشة مرة واحدة لتفعيل صوت التكبير، وسيعمل تلقائياً بعدها عند تطابق القبلة', 'info');
      }
      return;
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
      App.showToast(
        isLocalTakbeerKnown() === true
          ? 'تعذر تشغيل ملف التكبير المحلي، أعد تثبيت التطبيق من أحدث إصدار أو اختر ملفاً من الهاتف'
          : 'تعذر تشغيل صوت التكبير، تحقق من اتصال الإنترنت أو اختر ملفاً من الهاتف',
        'warn'
      );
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

  // الحساس المطلق يقيس بالنسبة للشمال المغناطيسي؛ ما دام الانحراف المحلي غير معروف (فشل الجلب أو لا إنترنت وقت الفتح)
  // نعيد المحاولة كل 30 ثانية بدل أن تبقى البوصلة منحرفة بقدر الانحراف المحلي طوال الجلسة
  function retryMagneticDeclinationIfMissing() {
    if (Number.isFinite(magDeclination) || magDeclinationInflight) return;
    const now = Date.now();
    if (now - lastDeclinationAttemptAt < 30000) return;
    lastDeclinationAttemptAt = now;
    ensureMagneticDeclination(true).catch(() => {});
  }

  function handleAbsoluteOrientation(event) {
    if (App.getCurrentTab() !== 'qibla') return;
    retryMagneticDeclinationIfMissing();

    let heading = null;
    if (typeof event.webkitCompassHeading === 'number' && !Number.isNaN(event.webkitCompassHeading)) {
      heading = event.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
      // زاوية دوران الشاشة تدخل في الحساب نفسه كي يكون الاتجاه هو اتجاه "أعلى الشاشة" لا أعلى جسم الهاتف (ولا تمس اتجاه ظهر الهاتف)
      heading = computeTiltCompensatedHeading(event.alpha, event.beta, event.gamma, getScreenOrientationAngle());
    }

    if (heading !== null) {
      hasAbsoluteSensor = true;
      rawSensorHeading = heading;
      rawSensorIsAbsolute = true;
      const corrected = applyHeadingCorrections(heading, true);
      if (!hasSensorReading) smoothedHeading = corrected;
      targetHeading = corrected;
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
      const heading = computeTiltCompensatedHeading(event.alpha, event.beta, event.gamma, getScreenOrientationAngle());
      rawSensorHeading = heading;
      rawSensorIsAbsolute = false;
      // الحساس النسبي ليس مرتبطاً بالشمال المغناطيسي فلا يُطبَّق عليه الانحراف، وتبقى المعايرة اليدوية
      const corrected = applyHeadingCorrections(heading, false);
      if (!hasSensorReading) smoothedHeading = corrected;
      targetHeading = corrected;
      hasSensorReading = true;
      updateSensorBanner(false);
    }
  }

  async function startCompassSensor() {
    if (!sensorStartedAt) sensorStartedAt = Date.now();

    // الانحراف المغناطيسي لموقع المستخدم (من الذاكرة المحلية فوراً، ويُحدَّث من الشبكة عند الحاجة)
    lastDeclinationAttemptAt = Date.now();
    ensureMagneticDeclination(false).catch(() => {});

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
        syncCloudMuezzins();
        syncAdhanThemes();
        renderSelectedMosquesEverywhere();
        warmSelectedAdhanCaches();
      } else if (tab === 'home') {
        renderSelectedMosquesEverywhere();
      }
    });
  }

  function initIbadahModule() {
    installAudioUnlockOnFirstGesture();
    bindIbadahEvents();
    bindNativeNotificationListeners();
    fetchPrayerTimes().then(() => autoRescheduleAdhanIfNeeded(false));
    updateQiblaGeometry();
    updateSelectedMosquesCounter();
    ensureMawaqitSearchUi();
    bindMawaqitRetryHandler();
    bindMosqueRemoveHandler();
    bindHomeMosqueActions();
    ensureCompassCalibrationUi();
    bindAdminTitleTaps();
    initAdhanScreen();
    syncCloudMuezzins();
    syncAdhanThemes();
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
