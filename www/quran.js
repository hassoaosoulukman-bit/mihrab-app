/* =========================================================
   مِحْرَاب V4.0 — المصحف الخالص، 80+ قارئاً، التفسير السريع، والأفقي
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;
  const API_BASE = 'https://api.alquran.cloud/v1';
  const ASMARI_ARCHIVE_ID = '002_2x0210503cccccccccc';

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

  // النقطة 4: قراء everyayah.com المعتمدون بالأسماء العربية الصحيحة (تُدمج مع القائمة الكاملة من api.alquran.cloud)
  const BASE_EVERYAYAH_RECITERS = [
    { id: 'ea.alafasy', name: 'مشاري راشد العفاسي (مرتل)', source: 'everyayah', folder: 'Alafasy_128kbps' },
    { id: 'ea.husary', name: 'محمود خليل الحصري (مرتل)', source: 'everyayah', folder: 'Husary_128kbps' },
    { id: 'ea.husary_mujawwad', name: 'محمود خليل الحصري (مجود)', source: 'everyayah', folder: 'Husary_128kbps_Mujawwad' },
    { id: 'ea.husary_muallim', name: 'محمود خليل الحصري (معلم)', source: 'everyayah', folder: 'Husary_Muallim_128kbps' },
    { id: 'ea.abdulbasit_murattal', name: 'عبد الباسط عبد الصمد (مرتل)', source: 'everyayah', folder: 'Abdul_Basit_Murattal_192kbps' },
    { id: 'ea.abdulbasit_mujawwad', name: 'عبد الباسط عبد الصمد (مجود)', source: 'everyayah', folder: 'AbdulSamad_64kbps_QuranExplorer.Com' },
    { id: 'ea.minshawi_murattal', name: 'محمد صديق المنشاوي (مرتل)', source: 'everyayah', folder: 'Minshawy_Murattal_128kbps' },
    { id: 'ea.minshawi_mujawwad', name: 'محمد صديق المنشاوي (مجود)', source: 'everyayah', folder: 'Minshawy_Mujawwad_192kbps' },
    { id: 'ea.sudais', name: 'عبد الرحمن السديس (مرتل)', source: 'everyayah', folder: 'Abdurrahmaan_As-Sudais_192kbps' },
    { id: 'ea.shuraym', name: 'سعود الشريم (مرتل)', source: 'everyayah', folder: 'Saood_ash-Shuraym_128kbps' },
    { id: 'ea.maher', name: 'ماهر المعيقلي (مرتل)', source: 'everyayah', folder: 'MaherAlMuaiqly128kbps' },
    { id: 'ea.dussary', name: 'ياسر الدوسري (مرتل)', source: 'everyayah', folder: 'Yasser_Ad-Dussary_128kbps' },
    { id: 'ea.qatami', name: 'ناصر القطامي (مرتل)', source: 'everyayah', folder: 'Nasser_Alqatami_128kbps' },
    { id: 'ea.ghamadi', name: 'سعد الغامدي (مرتل)', source: 'everyayah', folder: 'Ghamadi_40kbps' },
    { id: 'ea.shatri', name: 'أبو بكر الشاطري (مرتل)', source: 'everyayah', folder: 'Abu_Bakr_Ash-Shaatree_128kbps' },
    { id: 'ea.ajamy', name: 'أحمد بن علي العجمي (مرتل)', source: 'everyayah', folder: 'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net' },
    { id: 'ea.hudhaify', name: 'علي بن عبد الرحمن الحذيفي (مرتل)', source: 'everyayah', folder: 'Hudhaify_128kbps' },
    { id: 'ea.juhaynee', name: 'عبد الله عواد الجهني (مرتل)', source: 'everyayah', folder: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps' },
    { id: 'ea.muhsin', name: 'عبد المحسن القاسم (مرتل)', source: 'everyayah', folder: 'Muhsin_Al_Qasim_192kbps' },
    { id: 'ea.budair', name: 'صلاح البدير (مرتل)', source: 'everyayah', folder: 'Salah_Al_Budair_128kbps' },
    { id: 'ea.ayyoub', name: 'محمد أيوب (مرتل)', source: 'everyayah', folder: 'Muhammad_Ayyoub_128kbps' },
    { id: 'ea.alijaber', name: 'علي جابر (مرتل)', source: 'everyayah', folder: 'Ali_Jaber_64kbps' },
    { id: 'ea.fares', name: 'فارس عباد (مرتل)', source: 'everyayah', folder: 'Fares_Abbad_64kbps' },
    { id: 'ea.rifai', name: 'هاني الرفاعي (مرتل)', source: 'everyayah', folder: 'Hani_Rifai_192kbps' },
    { id: 'ea.basfar', name: 'عبد الله بصفر (مرتل)', source: 'everyayah', folder: 'Abdullah_Basfar_192kbps' },
    { id: 'ea.matroud', name: 'عبد الله المطرود (مرتل)', source: 'everyayah', folder: 'Abdullah_Matroud_128kbps' },
    { id: 'ea.qahtani', name: 'خالد عبد الله القحطاني (مرتل)', source: 'everyayah', folder: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps' },
    { id: 'ea.jibreel', name: 'محمد جبريل (مرتل)', source: 'everyayah', folder: 'Muhammad_Jibreel_128kbps' },
    { id: 'ea.tablaway', name: 'محمد محمود الطبلاوي (مجود)', source: 'everyayah', folder: 'Mohammad_al_Tablaway_128kbps' },
    { id: 'ea.mustafa', name: 'مصطفى إسماعيل (مجود)', source: 'everyayah', folder: 'Mustafa_Ismail_48kbps' },
    { id: 'ea.naina', name: 'أحمد نعينع (مجود)', source: 'everyayah', folder: 'Ahmed_Neana_128kbps' },
    { id: 'ea.suesy', name: 'علي حجاج السويسي (مرتل)', source: 'everyayah', folder: 'Ali_Hajjaj_AlSuesy_128kbps' },
    { id: 'ea.sowaid', name: 'أيمن رشدي سويد (معلم)', source: 'everyayah', folder: 'Ayman_Sowaid_64kbps' },
    { id: 'ea.abdulkareem', name: 'محمد عبد الكريم (مرتل)', source: 'everyayah', folder: 'Muhammad_AbdulKareem_128kbps' },
    { id: 'ea.nabil', name: 'نبيل الرفاعي (مرتل)', source: 'everyayah', folder: 'Nabil_Rifa3i_48kbps' },
    { id: 'ea.sahlyassin', name: 'سهل ياسين (مرتل)', source: 'everyayah', folder: 'Sahl_Yassin_128kbps' },
    { id: 'ea.bukhatir', name: 'صلاح بو خاطر (مرتل)', source: 'everyayah', folder: 'Salaah_AbdulRahman_Bukhatir_128kbps' },
    { id: 'ea.alaqimy', name: 'أكرم العلاقمي (مرتل)', source: 'everyayah', folder: 'Akram_AlAlaqimy_128kbps' },
    { id: 'ea.alili', name: 'عزيز عليلي (مرتل)', source: 'everyayah', folder: 'Aziz_Alili_128kbps' },
    { id: 'ea.parhizgar', name: 'شهريار برهيزغار (مرتل)', source: 'everyayah', folder: 'Parhizgar_48kbps' },
    { id: 'ea.banna', name: 'محمود علي البنا (مرتل)', source: 'everyayah', folder: 'mahmoud_ali_al_banna_32kbps' },
    { id: 'ea.khalifa', name: 'خليفة الطنيجي (مرتل)', source: 'everyayah', folder: 'khalefa_al_tunaiji_64kbps' },
    { id: 'ea.akhdar', name: 'إبراهيم الأخضر (مرتل)', source: 'everyayah', folder: 'Ibrahim_Akhdar_32kbps' },
    { id: 'ea.mansoor', name: 'منصور الزهراني (مرتل)', source: 'everyayah', folder: 'Menshawi_16kbps' },
    { id: 'ea.tunaiji_muallim', name: 'إبراهيم الدوسري (ورش/مرتل)', source: 'everyayah', folder: 'warsh/warsh_ibrahim_aldosary_128kbps' }
  ];

  // قاموس لتعريب أسماء القراء القادمين من api.alquran.cloud/v1/edition/format/audio
  const ALQURAN_ARABIC_NAMES = {
    'ar.alafasy': 'مشاري راشد العفاسي — Islamic Network',
    'ar.abdulbasitmurattal': 'عبد الباسط عبد الصمد (مرتل) — Islamic Network',
    'ar.abdullahbasfar': 'عبد الله بصفر — Islamic Network',
    'ar.abdurrahmaansudais': 'عبد الرحمن السديس — Islamic Network',
    'ar.abdulsamad': 'عبد الباسط عبد الصمد (مجود) — Islamic Network',
    'ar.shaatree': 'أبو بكر الشاطري — Islamic Network',
    'ar.ahmedajamy': 'أحمد بن علي العجمي — Islamic Network',
    'ar.hanirifai': 'هاني الرفاعي — Islamic Network',
    'ar.husary': 'محمود خليل الحصري (مرتل) — Islamic Network',
    'ar.husarymujawwad': 'محمود خليل الحصري (مجود) — Islamic Network',
    'ar.hudhaify': 'علي الحذيفي — Islamic Network',
    'ar.ibrahimakhbar': 'إبراهيم الأخضر — Islamic Network',
    'ar.mahermuaiqly': 'ماهر المعيقلي — Islamic Network',
    'ar.minshawi': 'محمد صديق المنشاوي (مرتل) — Islamic Network',
    'ar.minshawimujawwad': 'محمد صديق المنشاوي (مجود) — Islamic Network',
    'ar.muhammadayyoub': 'محمد أيوب — Islamic Network',
    'ar.muhammadjibreel': 'محمد جبريل — Islamic Network',
    'ar.saoodshuraym': 'سعود الشريم — Islamic Network',
    'ar.parhizgar': 'شهريار برهيزغار — Islamic Network',
    'ar.aymanswoaid': 'أيمن رشدي سويد — Islamic Network',
    'ar.saadalghamdi': 'سعد الغامدي — Islamic Network',
    'ar.faresabbad': 'فارس عباد — Islamic Network',
    'ar.alijaber': 'علي جابر — Islamic Network',
    'ar.nasseralqatami': 'ناصر القطامي — Islamic Network',
    'ar.yasseraldossari': 'ياسر الدوسري — Islamic Network',
    'ar.salahbudair': 'صلاح البدير — Islamic Network',
    'ar.muhsinalqasim': 'عبد المحسن القاسم — Islamic Network',
    'ar.abdullahawadaljuhani': 'عبد الله الجهني — Islamic Network',
    'ar.khalidalqahtani': 'خالد القحطاني — Islamic Network',
    'ar.abdullahmatroud': 'عبد الله المطرود — Islamic Network',
    'ar.nabilrifai': 'نبيل الرفاعي — Islamic Network',
    'ar.sahlyassin': 'سهل ياسين — Islamic Network',
    'ar.salahbukhatir': 'صلاح بو خاطر — Islamic Network',
    'ar.ahmednaina': 'أحمد نعينع — Islamic Network',
    'ar.mohammadaltablawi': 'محمد الطبلاوي — Islamic Network',
    'ar.mustafaismail': 'مصطفى إسماعيل — Islamic Network',
    'ar.khalidjalil': 'خالد الجليل — Islamic Network',
    'ar.bandarbalilah': 'بندر بليلة — Islamic Network',
    'ar.idreesabkar': 'إدريس أبكر — Islamic Network',
    'ar.tawfeeqassayegh': 'توفيق الصايغ — Islamic Network',
    'ar.adelkalbani': 'عادل الكلباني — Islamic Network',
    'ar.mahmoudalibanna': 'محمود علي البنا — Islamic Network',
    'ar.waleednaeehi': 'وليد النائحي — Islamic Network',
    'ar.khalifatunaiji': 'خليفة الطنيجي — Islamic Network',
    'ar.zaki': 'زكي داغستاني — Islamic Network'
  };

  let RECITERS_LIST = [...BASE_EVERYAYAH_RECITERS];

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
  const uthmaniTextCache = new Map();
  const alquranAudioCache = new Map();
  const tafsirTextCache = new Map();
  let asmariFilesMap = null;

  let currentSurahNum = 1;
  let currentReciterId = App.storage.get('mihrab_reciter', 'ea.alafasy');
  let currentAyahs = [];
  let mushafPages = [];
  let currentPageIndex = 0;

  let isReadingSurahMode = false;
  let isLandscapeMode = false;
  let activeAyahIndex = -1;
  let momModeActive = Boolean(App.storage.get('mihrab_mom_mode', false));
  let quranFontSize = Number(App.storage.get('mihrab_quran_font_size', 26));
  let currentPaperStyle = App.storage.get('mihrab_mushaf_paper', 'cream');
  let prevLightPaperStyle = App.storage.get('mihrab_prev_light_paper', 'cream');

  let lastProgressSaveTime = 0;
  let pendingSeekTime = 0;

  // مؤقت الإخفاء التلقائي (5 ثوانٍ للشريطين في القراءة + 5 ثوانٍ في الوضع الأفقي)
  let barsHideTimer = null;
  let barsVisible = false;
  let hudHideTimer = null;
  let hudVisible = false;
  let suppressNextTapToggle = false;

  // حالة بطاقة التفسير
  let tafsirOpen = false;
  let wasPlayingBeforeTafsir = false;
  let activeTafsirSurah = 1;
  let activeTafsirAyahNum = 1;
  let activeTafsirText = '';

  const quranAudio = new Audio();
  quranAudio.preload = 'auto';
  const preloadAudio = new Audio();
  preloadAudio.preload = 'auto';

  const asmariAudio = new Audio();
  asmariAudio.preload = 'auto';

  const dailyAudio = new Audio();
  dailyAudio.preload = 'none';
  let currentDailyAudioUrl = '';

  // ==================== جلب ودمج مكتبة القراء الشاملة (80+ قارئاً) ====================
  async function loadComprehensiveRecitersList() {
    const cachedMerged = App.storage.get('mihrab_reciters_80_v4', null);
    if (Array.isArray(cachedMerged) && cachedMerged.length >= 60) {
      RECITERS_LIST = cachedMerged;
      populateFullRecitersSelect();
    }

    try {
      const res = await fetch(`${API_BASE}/edition/format/audio`);
      if (!res.ok) return;
      const json = await res.json();
      if (json.code !== 200 || !Array.isArray(json.data)) return;

      const merged = [...BASE_EVERYAYAH_RECITERS];
      const existingIds = new Set(merged.map((r) => r.id));

      json.data.forEach((ed) => {
        if (!ed || !ed.identifier || existingIds.has(ed.identifier)) return;
        if (ed.language !== 'ar') return;
        if (ed.type && ed.type !== 'versebyverse') return;

        const arName =
          ALQURAN_ARABIC_NAMES[ed.identifier] ||
          (ed.name && /[\u0600-\u06FF]/.test(ed.name) ? `${ed.name} — Islamic Network` : `${ed.englishName || ed.name} (عربي)`);

        existingIds.add(ed.identifier);
        merged.push({
          id: ed.identifier,
          name: arName,
          source: 'alquran',
          folder: ''
        });
      });

      RECITERS_LIST = merged;
      App.storage.set('mihrab_reciters_80_v4', merged);
      populateFullRecitersSelect();
    } catch (e) {
      // الاعتماد على القائمة الأساسية + المخزنة محلياً عند انقطاع الإنترنت
    }
  }

  function getReciterObj(id = currentReciterId) {
    return RECITERS_LIST.find((r) => r.id === id) || RECITERS_LIST[0];
  }

  function buildEveryAyahUrl(folder, surahNum, ayahNumInSurah) {
    const s = String(surahNum).padStart(3, '0');
    const a = String(ayahNumInSurah).padStart(3, '0');
    return `https://everyayah.com/data/${folder}/${s}${a}.mp3`;
  }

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
    const words = clean.split(/\s+/);
    if (words.length > 4 && words[0].includes('بِسْمِ') && words[3].includes('ٱلرَّحِيمِ')) {
      return words.slice(4).join(' ').trim();
    }
    return clean;
  }

  function stripHtmlTags(raw) {
    const div = document.createElement('div');
    div.innerHTML = raw || '';
    return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
  }

  // ==================== الحفظ والاستئناف (وضع الوالدة الذكي) ====================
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
      reciter: currentReciterId,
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
      reciter: currentReciterId,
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
    if (homeSummary) homeSummary.textContent = `آخر موضع محفوظ: ${summaryText}`;

    const quranBadge = document.getElementById('savedPositionBadge');
    if (quranBadge) quranBadge.textContent = `الموضع المحفوظ: ${summaryText}`;
  }

  // ==================== 1. التمرير التلقائي الحقيقي على حاوية القراءة ====================
  function getRelativeOffsetTop(el, ancestor) {
    let top = 0;
    let node = el;
    while (node && node !== ancestor) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  }

  function scrollToAyahCentered(index) {
    const targetEl = document.getElementById(`ayah-card-${index}`);
    if (!targetEl) return;

    if (isLandscapeMode) {
      const stage = document.getElementById('quranLandscapeStage');
      if (stage) {
        const relTop = getRelativeOffsetTop(targetEl, stage);
        const desired = Math.max(0, relTop - stage.clientHeight * 0.42);
        stage.scrollTo({ top: desired, behavior: 'smooth' });
        return;
      }
    }

    const scrollHost = document.scrollingElement || document.documentElement;
    const rect = targetEl.getBoundingClientRect();
    const currentScrollTop = scrollHost.scrollTop || window.scrollY || 0;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const desiredTop = Math.max(0, currentScrollTop + rect.top - viewportHeight * 0.40);

    scrollHost.scrollTo({ top: desiredTop, behavior: 'smooth' });
  }

  // ==================== 2. إدارة وضع القراءة الخالص وإظهار/إخفاء الأشرطة باللمس ====================
  function showReadingBarsFor5Sec() {
    if (!isReadingSurahMode || isLandscapeMode) return;
    const topBar = document.getElementById('readingTopBar');
    const playerBar = document.getElementById('quranPlayerBar');
    if (topBar) topBar.classList.remove('bar-hidden');
    if (playerBar) playerBar.classList.remove('bar-hidden');
    barsVisible = true;

    if (barsHideTimer) clearTimeout(barsHideTimer);
    barsHideTimer = setTimeout(() => {
      if (!tafsirOpen) {
        hideReadingBars();
      }
    }, 5000);
  }

  function hideReadingBars() {
    const topBar = document.getElementById('readingTopBar');
    const playerBar = document.getElementById('quranPlayerBar');
    if (topBar) topBar.classList.add('bar-hidden');
    if (playerBar) playerBar.classList.add('bar-hidden');
    barsVisible = false;
    if (barsHideTimer) clearTimeout(barsHideTimer);
  }

  function toggleReadingBarsOnSingleTap() {
    if (!isReadingSurahMode) return;
    if (isLandscapeMode) {
      if (hudVisible) {
        hideLandscapeHud();
      } else {
        showLandscapeHudTemporarily();
      }
      return;
    }

    if (barsVisible) {
      hideReadingBars();
    } else {
      showReadingBarsFor5Sec();
    }
  }

  function enterReadingMode() {
    const indexPanel = document.getElementById('quranIndexPanel');
    const readingView = document.getElementById('quranReadingView');

    isReadingSurahMode = true;
    document.body.classList.add('reading-surah-active');
    if (indexPanel) indexPanel.classList.add('hidden');
    if (readingView) readingView.classList.remove('hidden');

    // عند دخول السورة تبدأ شاشة مصحف خالصة 100% بدون أي أشرطة ظاهرة
    hideReadingBars();
  }

  function exitReadingMode() {
    if (isLandscapeMode) exitLandscapeMode();
    closeTafsirSheet();
    hideReadingBars();

    isReadingSurahMode = false;
    document.body.classList.remove('reading-surah-active');

    const indexPanel = document.getElementById('quranIndexPanel');
    const readingView = document.getElementById('quranReadingView');
    if (readingView) readingView.classList.add('hidden');
    if (indexPanel) indexPanel.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== وضع ملء الشاشة بالعرض 90° ====================
  function showLandscapeHudTemporarily() {
    if (!isLandscapeMode) return;
    const hud = document.getElementById('landscapeHudBar');
    if (!hud) return;

    hud.classList.remove('hidden');
    hud.classList.remove('hud-hidden');
    hudVisible = true;

    if (hudHideTimer) clearTimeout(hudHideTimer);
    hudHideTimer = setTimeout(() => {
      if (isLandscapeMode && !tafsirOpen) {
        hideLandscapeHud();
      }
    }, 5000);
  }

  function hideLandscapeHud() {
    const hud = document.getElementById('landscapeHudBar');
    if (hud) hud.classList.add('hud-hidden');
    hudVisible = false;
    if (hudHideTimer) clearTimeout(hudHideTimer);
  }

  function updateLandscapeHudInfo() {
    const label = document.getElementById('landscapeSurahAyahLabel');
    const playBtn = document.getElementById('btnLandscapePlayPause');
    const nightBtn = document.getElementById('btnLandscapeNight');

    const meta = SURAHS_META[currentSurahNum - 1];
    const ayahNum =
      activeAyahIndex >= 0 && currentAyahs[activeAyahIndex]
        ? currentAyahs[activeAyahIndex].numberInSurah
        : 1;

    if (label) {
      label.textContent = `سورة ${meta[0]} • آية ${App.toArabicDigits(ayahNum)}`;
    }
    if (playBtn) {
      playBtn.textContent = quranAudio.paused ? '▶' : '⏸';
    }
    if (nightBtn) {
      nightBtn.textContent = currentPaperStyle === 'dark' ? '☀️' : '🌙';
    }
  }

  function enterLandscapeMode() {
    const stage = document.getElementById('quranLandscapeStage');
    if (!stage) return;

    hideReadingBars();
    isLandscapeMode = true;
    document.body.classList.add('quran-landscape-active');
    stage.classList.add('landscape-active');
    updateLandscapeHudInfo();
    showLandscapeHudTemporarily();

    if (activeAyahIndex >= 0) {
      setTimeout(() => scrollToAyahCentered(activeAyahIndex), 160);
    }
  }

  function exitLandscapeMode() {
    const stage = document.getElementById('quranLandscapeStage');
    const hud = document.getElementById('landscapeHudBar');
    isLandscapeMode = false;
    hudVisible = false;

    document.body.classList.remove('quran-landscape-active');
    if (stage) stage.classList.remove('landscape-active');
    if (hud) hud.classList.add('hidden');
    if (hudHideTimer) clearTimeout(hudHideTimer);

    if (isReadingSurahMode) {
      showReadingBarsFor5Sec();
    }
  }

  // ==================== 3. التفسير المختصر + تسريع صوت د. عبد الله الأسمري (< 1 ثانية) ====================
  async function prefetchAsmariMapInBackground() {
    const cached = App.storage.get('mihrab_asmari_urls_v4', null);
    if (cached && Object.keys(cached).length >= 100) {
      asmariFilesMap = new Map(Object.entries(cached).map(([k, v]) => [Number(k), v]));
      return;
    }

    try {
      const res = await fetch(`https://archive.org/metadata/${ASMARI_ARCHIVE_ID}`);
      if (!res.ok) return;
      const json = await res.json();
      const files = Array.isArray(json.files) ? json.files : [];
      const mapObj = {};

      files.forEach((f) => {
        if (!f.name || !f.name.toLowerCase().endsWith('.mp3')) return;
        const match = f.name.match(/(?:^|\D)(0\d{2}|1[01]\d)(?:\D|$)/);
        if (match) {
          const num = Number(match[1]);
          if (num >= 1 && num <= 114 && !mapObj[num]) {
            mapObj[num] = `https://archive.org/download/${ASMARI_ARCHIVE_ID}/${encodeURIComponent(f.name)}`;
          }
        }
      });

      if (Object.keys(mapObj).length > 0) {
        asmariFilesMap = new Map(Object.entries(mapObj).map(([k, v]) => [Number(k), v]));
        App.storage.set('mihrab_asmari_urls_v4', mapObj);
      }
    } catch (e) {
      // تجاهل في حال عدم توفر شبكة حالياً
    }
  }

  async function resolveAsmariSurahMp3UrlFast(surahNum) {
    if (!asmariFilesMap) {
      await prefetchAsmariMapInBackground();
    }
    if (asmariFilesMap && asmariFilesMap.has(Number(surahNum))) {
      return asmariFilesMap.get(Number(surahNum));
    }
    // احتياط مباشر لنمط التسمية القياسي لملفات الأرشيف
    const padded = String(surahNum).padStart(3, '0');
    return `https://archive.org/download/${ASMARI_ARCHIVE_ID}/${padded}.mp3`;
  }

  async function fetchMukhtasarTafsirText(surahNum, ayahNum) {
    const key = `${surahNum}:${ayahNum}`;
    if (tafsirTextCache.has(key)) {
      return tafsirTextCache.get(key);
    }

    try {
      const res = await fetch(`https://api.quran.com/api/v4/tafsirs/171/by_ayah/${surahNum}:${ayahNum}`);
      if (res.ok) {
        const json = await res.json();
        const clean = stripHtmlTags(json?.tafsir?.text);
        if (clean) {
          tafsirTextCache.set(key, clean);
          return clean;
        }
      }
    } catch (e) {
      // تجربة الخادم الاحتياطي
    }

    try {
      const res2 = await fetch(
        `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-mukhtasar/${surahNum}/${ayahNum}.json`
      );
      if (res2.ok) {
        const json2 = await res2.json();
        const clean2 = stripHtmlTags(json2?.text);
        if (clean2) {
          tafsirTextCache.set(key, clean2);
          return clean2;
        }
      }
    } catch (e) {
      // تجاهل
    }

    return 'تعذر جلب نص التفسير المختصر حالياً، تأكد من اتصال الإنترنت ثم أعد المحاولة.';
  }

  function updateAsmariBtnUI(isPlaying, labelText = 'استماع للتفسير بصوت د. عبد الله الأسمري') {
    const icon = document.getElementById('asmariBtnIcon');
    const txt = document.getElementById('asmariBtnText');
    if (icon) icon.textContent = isPlaying ? '⏹' : '🔊';
    if (txt) txt.textContent = labelText;
  }

  function stopAsmariTafsirAudio() {
    if (!asmariAudio.paused) {
      asmariAudio.pause();
      asmariAudio.currentTime = 0;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // تجاهل
      }
    }
    updateAsmariBtnUI(false);
  }

  async function toggleAsmariTafsirAudio() {
    if (!asmariAudio.paused) {
      stopAsmariTafsirAudio();
      return;
    }

    if (!quranAudio.paused) quranAudio.pause();
    updateAsmariBtnUI(true, 'جاري البث الفوري بصوت د. عبد الله الأسمري...');

    try {
      const mp3Url = await resolveAsmariSurahMp3UrlFast(activeTafsirSurah);
      if (!mp3Url) throw new Error('لم يُعثر على رابط الصوت');

      if (asmariAudio.src !== mp3Url) {
        asmariAudio.src = mp3Url;
      }

      const totalAyahs = SURAHS_META[activeTafsirSurah - 1][1];
      // بدء البث المباشر فوراً دون انتظار اكتمال التحميل
      await asmariAudio.play();

      if (activeTafsirAyahNum > 2 && totalAyahs > 6) {
        const applySmartSeek = () => {
          if (Number.isFinite(asmariAudio.duration) && asmariAudio.duration > 90) {
            const ratio = Math.max(0, (activeTafsirAyahNum - 1) / totalAyahs);
            asmariAudio.currentTime = Math.min(asmariAudio.duration - 10, ratio * asmariAudio.duration);
          }
        };
        if (asmariAudio.readyState >= 1) {
          applySmartSeek();
        } else {
          asmariAudio.addEventListener('loadedmetadata', applySmartSeek, { once: true });
        }
      }

      updateAsmariBtnUI(true, '⏹ إيقاف صوت د. عبد الله الأسمري');
    } catch (err) {
      if ('speechSynthesis' in window && activeTafsirText) {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(activeTafsirText);
          utter.lang = 'ar-SA';
          utter.rate = 0.94;
          utter.onend = () => updateAsmariBtnUI(false);
          window.speechSynthesis.speak(utter);
          updateAsmariBtnUI(true, '⏹ إيقاف القراءة الصوتية للتفسير');
          return;
        } catch (e) {
          // تجاهل
        }
      }
      updateAsmariBtnUI(false);
      App.showToast('تعذر تشغيل صوت التفسير حالياً', 'warn');
    }
  }

  asmariAudio.addEventListener('ended', () => updateAsmariBtnUI(false));

  async function openTafsirForAyah(ayahIndex) {
    const ayah = currentAyahs[ayahIndex];
    if (!ayah) return;

    wasPlayingBeforeTafsir = !quranAudio.paused;
    if (!quranAudio.paused) {
      quranAudio.pause();
    }
    stopAsmariTafsirAudio();

    tafsirOpen = true;
    activeTafsirSurah = currentSurahNum;
    activeTafsirAyahNum = ayah.numberInSurah;
    activeTafsirText = '';

    activeAyahIndex = ayahIndex;
    prepareAyahAudio(ayahIndex, 0);

    const backdrop = document.getElementById('tafsirBackdrop');
    const sheet = document.getElementById('tafsirBottomSheet');
    const titleEl = document.getElementById('tafsirSheetTitle');
    const snippetEl = document.getElementById('tafsirAyahSnippet');
    const bodyEl = document.getElementById('tafsirBodyText');

    const surahName = SURAHS_META[currentSurahNum - 1][0];
    if (titleEl) {
      titleEl.textContent = `سورة ${surahName} • الآية ${App.toArabicDigits(ayah.numberInSurah)}`;
    }
    if (snippetEl) snippetEl.textContent = ayah.text;
    if (bodyEl) bodyEl.textContent = 'جاري جلب المختصر في تفسير القرآن الكريم...';

    if (backdrop) backdrop.classList.remove('hidden');
    if (sheet) sheet.classList.remove('hidden');

    // تجهيز رابط البث السريع لـ د. عبد الله الأسمري مسبقاً بمجرد فتح البطاقة
    resolveAsmariSurahMp3UrlFast(currentSurahNum).then((url) => {
      if (url && tafsirOpen && asmariAudio.src !== url) {
        asmariAudio.src = url;
      }
    });

    const tafsirText = await fetchMukhtasarTafsirText(currentSurahNum, ayah.numberInSurah);
    activeTafsirText = tafsirText;
    if (tafsirOpen && bodyEl) {
      bodyEl.textContent = tafsirText;
    }
  }

  function closeTafsirSheet() {
    if (!tafsirOpen) return;
    tafsirOpen = false;
    stopAsmariTafsirAudio();

    const backdrop = document.getElementById('tafsirBackdrop');
    const sheet = document.getElementById('tafsirBottomSheet');
    if (backdrop) backdrop.classList.add('hidden');
    if (sheet) sheet.classList.add('hidden');

    if (wasPlayingBeforeTafsir) {
      wasPlayingBeforeTafsir = false;
      quranAudio.play().catch(() => {});
    }
  }

  // ==================== جلب النص العثماني وبناء روابط القراء ====================
  async function fetchUthmaniSurahText(surahNum) {
    if (uthmaniTextCache.has(surahNum)) {
      return uthmaniTextCache.get(surahNum);
    }

    const localKey = `mihrab_uthmani_v4_${surahNum}`;
    const cachedLocal = App.storage.get(localKey, null);

    try {
      const res = await fetch(`${API_BASE}/surah/${surahNum}/quran-uthmani`);
      if (!res.ok) throw new Error('فشل جلب السورة');
      const json = await res.json();
      if (json.code !== 200 || !json.data || !Array.isArray(json.data.ayahs)) {
        throw new Error('بيانات السورة غير صالحة');
      }

      const items = json.data.ayahs.map((item, idx) => ({
        idx,
        numberInSurah: item.numberInSurah,
        text: stripLeadingBasmala(surahNum, item.numberInSurah, item.text),
        page: item.page || 1,
        juz: item.juz || 1
      }));

      uthmaniTextCache.set(surahNum, items);
      try {
        localStorage.setItem(localKey, JSON.stringify(items));
      } catch (e) {
        // تجاهل امتلاء التخزين المحلي
      }
      return items;
    } catch (err) {
      if (Array.isArray(cachedLocal) && cachedLocal.length > 0) {
        uthmaniTextCache.set(surahNum, cachedLocal);
        return cachedLocal;
      }
      throw err;
    }
  }

  async function fetchAlQuranAudioList(surahNum, reciterId) {
    const key = `${surahNum}_${reciterId}`;
    if (alquranAudioCache.has(key)) {
      return alquranAudioCache.get(key);
    }
    const res = await fetch(`${API_BASE}/surah/${surahNum}/${encodeURIComponent(reciterId)}`);
    if (!res.ok) throw new Error('فشل جلب صوت القارئ');
    const json = await res.json();
    if (json.code !== 200 || !json.data || !Array.isArray(json.data.ayahs)) {
      throw new Error('ملفات الصوت غير متوفرة');
    }
    const urls = json.data.ayahs.map(
      (a) => a.audio || (a.audioSecondary && a.audioSecondary[0]) || ''
    );
    alquranAudioCache.set(key, urls);
    return urls;
  }

  async function loadSurahDataWithReciter(surahNum, reciterId) {
    const reciter = getReciterObj(reciterId);
    const textItems = await fetchUthmaniSurahText(surahNum);

    let audioUrls = [];
    if (reciter.source === 'everyayah') {
      audioUrls = textItems.map((item) =>
        buildEveryAyahUrl(reciter.folder, surahNum, item.numberInSurah)
      );
    } else {
      try {
        audioUrls = await fetchAlQuranAudioList(surahNum, reciter.id);
      } catch (e) {
        audioUrls = textItems.map((item) =>
          buildEveryAyahUrl('Alafasy_128kbps', surahNum, item.numberInSurah)
        );
      }
    }

    return textItems.map((item, i) => ({
      ...item,
      audio: audioUrls[i] || ''
    }));
  }

  // ==================== تقسيم السورة لصفحات المصحف وعرضها المتصل ====================
  function buildMushafPages(ayahs) {
    const pagesMap = new Map();
    ayahs.forEach((ayah) => {
      const pNum = ayah.page || 1;
      if (!pagesMap.has(pNum)) {
        pagesMap.set(pNum, { page: pNum, juz: ayah.juz || 1, ayahIndices: [] });
      }
      pagesMap.get(pNum).ayahIndices.push(ayah.idx);
    });
    return Array.from(pagesMap.values());
  }

  function findPageIndexForAyah(ayahIdx) {
    for (let i = 0; i < mushafPages.length; i++) {
      if (mushafPages[i].ayahIndices.includes(ayahIdx)) {
        return i;
      }
    }
    return 0;
  }

  function renderMushafPage(pageIdx, scrollToTop = false) {
    if (!mushafPages.length) return;
    currentPageIndex = Math.max(0, Math.min(pageIdx, mushafPages.length - 1));
    const pageObj = mushafPages[currentPageIndex];

    const headerCard = document.getElementById('surahHeaderCard');
    const basmalaEl = document.getElementById('surahBasmala');
    const meta = SURAHS_META[currentSurahNum - 1];

    const titleEl = document.getElementById('activeSurahName');
    const metaEl = document.getElementById('activeSurahMeta');
    const topSurahName = document.getElementById('readingTopSurahName');
    if (titleEl) titleEl.textContent = `سورة ${meta[0]}`;
    if (topSurahName) topSurahName.textContent = `سورة ${meta[0]}`;
    if (metaEl) metaEl.textContent = `${meta[2]} • ${App.toArabicDigits(meta[1])} آيات`;

    if (headerCard) {
      headerCard.classList.toggle('hidden', currentPageIndex !== 0);
    }
    if (basmalaEl) {
      basmalaEl.classList.toggle('hidden', currentPageIndex !== 0 || currentSurahNum === 1 || currentSurahNum === 9);
    }

    const pageInfoText = `صفحة ${App.toArabicDigits(pageObj.page)} • الجزء ${App.toArabicDigits(pageObj.juz)}`;
    const topPageLabel = document.getElementById('readingTopPageLabel');
    const bottomInfo = document.getElementById('mushafPageBottomInfo');
    if (topPageLabel) topPageLabel.textContent = pageInfoText;
    if (bottomInfo) bottomInfo.textContent = `سورة ${meta[0]} — ${pageInfoText}`;

    const disablePrev = currentPageIndex <= 0;
    const disableNext = currentPageIndex >= mushafPages.length - 1;
    ['btnTopPrevPage', 'btnLandscapePrevPage'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.disabled = disablePrev;
    });
    ['btnTopNextPage', 'btnLandscapeNextPage'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.disabled = disableNext;
    });

    const container = document.getElementById('ayahsContainer');
    if (!container) return;

    const saved = getSavedResume();
    container.innerHTML = '';

    const frag = document.createDocumentFragment();
    pageObj.ayahIndices.forEach((ayahIdx) => {
      const ayah = currentAyahs[ayahIdx];
      const span = document.createElement('span');
      span.className = 'mushaf-ayah';
      span.id = `ayah-card-${ayahIdx}`;
      span.dataset.index = String(ayahIdx);

      if (saved.surahNumber === currentSurahNum && saved.ayahIndex === ayahIdx) {
        span.classList.add('saved-ayah');
      }
      if (activeAyahIndex === ayahIdx) {
        span.classList.add('active-ayah');
      }

      span.innerHTML = `${ayah.text}<span class="mushaf-ayah-num">﴿${App.toArabicDigits(ayah.numberInSurah)}﴾</span> `;

      // النقطة 2: الضغط المطوّل 1.5 ثانية (1500ms) يفتح التفسير فقط، بينما اللمس العادي يمر لإظهار/إخفاء الأشرطة
      let lpTimer = null;
      let startX = 0;
      let startY = 0;

      span.addEventListener('pointerdown', (e) => {
        startX = e.clientX;
        startY = e.clientY;
        if (lpTimer) clearTimeout(lpTimer);
        lpTimer = setTimeout(() => {
          lpTimer = null;
          suppressNextTapToggle = true;
          if (navigator.vibrate) navigator.vibrate(40);
          openTafsirForAyah(ayahIdx);
        }, 1500);
      });

      span.addEventListener('pointermove', (e) => {
        if (lpTimer && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
          clearTimeout(lpTimer);
          lpTimer = null;
        }
      });

      ['pointerup', 'pointercancel'].forEach((evName) => {
        span.addEventListener(evName, () => {
          if (lpTimer) {
            clearTimeout(lpTimer);
            lpTimer = null;
          }
        });
      });

      span.addEventListener('contextmenu', (e) => {
        e.preventDefault();
      });

      frag.appendChild(span);
    });

    container.appendChild(frag);

    if (scrollToTop) {
      if (isLandscapeMode) {
        const stage = document.getElementById('quranLandscapeStage');
        if (stage) stage.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        (document.scrollingElement || document.documentElement).scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  async function loadSurah(surahNum, options = {}) {
    const {
      targetAyahIndex = 0,
      targetSecond = 0,
      autoPlay = false,
      scrollToTarget = true,
      openReader = true
    } = options;

    currentSurahNum = Number(surahNum);
    const surahSelect = document.getElementById('surahSelect');
    if (surahSelect) {
      const exists = Array.from(surahSelect.options).some((o) => Number(o.value) === currentSurahNum);
      if (!exists) renderSurahDropdown('');
      surahSelect.value = String(currentSurahNum);
    }

    if (openReader) {
      enterReadingMode();
    }

    const container = document.getElementById('ayahsContainer');
    if (container) {
      container.innerHTML = '<div class="loading-state">جاري تحميل الصفحة العثمانية المعتمدة...</div>';
    }

    try {
      currentAyahs = await loadSurahDataWithReciter(currentSurahNum, currentReciterId);
      mushafPages = buildMushafPages(currentAyahs);

      const safeIndex = Math.max(0, Math.min(targetAyahIndex, currentAyahs.length - 1));
      activeAyahIndex = safeIndex;

      const targetPageIdx = findPageIndexForAyah(safeIndex);
      renderMushafPage(targetPageIdx, !scrollToTarget);
      prepareAyahAudio(safeIndex, targetSecond);

      if (scrollToTarget) {
        setTimeout(() => scrollToAyahCentered(safeIndex), 140);
      }

      if (autoPlay) {
        await playAyahAtIndex(safeIndex, targetSecond, true);
      }
    } catch (err) {
      if (container) {
        container.innerHTML = '<div class="loading-state">تعذر تحميل السورة، تحقق من اتصال الإنترنت ثم أعد المحاولة.</div>';
      }
      App.showToast('تعذر جلب السورة من الخادم', 'warn');
    }
  }

  // ==================== محرك الصوت المتزامن والتمرير الحقيقي ====================
  function updatePlayerIcons(isPlaying) {
    const playIcon = document.getElementById('quranPlayIcon');
    const pauseIcon = document.getElementById('quranPauseIcon');
    if (playIcon && pauseIcon) {
      playIcon.classList.toggle('hidden', isPlaying);
      pauseIcon.classList.toggle('hidden', !isPlaying);
    }
    updateLandscapeHudInfo();
  }

  function highlightActiveAyahOnPage(index, shouldScroll = false) {
    document.querySelectorAll('#ayahsContainer .mushaf-ayah.active-ayah').forEach((el) => {
      el.classList.remove('active-ayah');
    });

    const targetEl = document.getElementById(`ayah-card-${index}`);
    if (targetEl) {
      targetEl.classList.add('active-ayah');
      const autoScroll = document.getElementById('autoScrollToggle');
      if (shouldScroll && (!autoScroll || autoScroll.checked)) {
        scrollToAyahCentered(index);
      }
    }
    updateLandscapeHudInfo();
  }

  function prepareAyahAudio(index, startSecond = 0) {
    if (!currentAyahs[index]) return;
    activeAyahIndex = index;
    const ayah = currentAyahs[index];

    const nowLabel = document.getElementById('playerNowPlaying');
    if (nowLabel) {
      nowLabel.textContent = `سورة ${SURAHS_META[currentSurahNum - 1][0]} • ${App.toArabicDigits(ayah.numberInSurah)}`;
    }

    pendingSeekTime = Number(startSecond) || 0;

    if (ayah.audio && quranAudio.src !== ayah.audio) {
      quranAudio.src = ayah.audio;
    } else if (pendingSeekTime > 0 && quranAudio.readyState >= 1) {
      quranAudio.currentTime = Math.min(pendingSeekTime, quranAudio.duration || pendingSeekTime);
      pendingSeekTime = 0;
    }

    const nextAyah = currentAyahs[index + 1];
    if (nextAyah && nextAyah.audio) {
      preloadAudio.src = nextAyah.audio;
    }

    highlightActiveAyahOnPage(index, false);
  }

  async function playAyahAtIndex(index, startSecond = 0, allowAutoScrollNow = true) {
    if (!currentAyahs[index]) return;

    stopDailyAudio();
    stopAsmariTafsirAudio();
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

    const targetPageIdx = findPageIndexForAyah(index);
    if (targetPageIdx !== currentPageIndex) {
      renderMushafPage(targetPageIdx, true);
    }

    const nowLabel = document.getElementById('playerNowPlaying');
    if (nowLabel) {
      nowLabel.textContent = `سورة ${SURAHS_META[currentSurahNum - 1][0]} • ${App.toArabicDigits(ayah.numberInSurah)}`;
    }

    highlightActiveAyahOnPage(index, allowAutoScrollNow);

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
      showReadingBarsFor5Sec();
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

    quranAudio.onended = () => {
      const nextIdx = activeAyahIndex + 1;

      if (nextIdx < currentAyahs.length) {
        const nextPageIdx = findPageIndexForAyah(nextIdx);
        if (nextPageIdx !== currentPageIndex) {
          renderMushafPage(nextPageIdx, true);
        }
        playAyahAtIndex(nextIdx, 0, true);
      } else if (currentSurahNum < 114) {
        loadSurah(currentSurahNum + 1, {
          targetAyahIndex: 0,
          targetSecond: 0,
          autoPlay: true,
          scrollToTarget: true,
          openReader: true
        });
      } else {
        updatePlayerIcons(false);
        persistResumeState(false);
        App.showToast('تم ختم القرآن الكريم بحمد الله', 'success');
      }
    };

    const seekBar = document.getElementById('playerSeekBar');
    if (seekBar) {
      seekBar.addEventListener('input', () => {
        showReadingBarsFor5Sec();
        if (quranAudio.duration > 0) {
          quranAudio.currentTime = (Number(seekBar.value) / 100) * quranAudio.duration;
          persistResumeState(false);
        }
      });
    }
  }

  // ==================== ألوان ورق المصحف الـ 4 والوضع الليلي ====================
  function applyMushafPaperStyle(paperStyle, savePrevLight = true) {
    const valid = ['cream', 'white', 'sage', 'dark'].includes(paperStyle) ? paperStyle : 'cream';
    currentPaperStyle = valid;
    App.storage.set('mihrab_mushaf_paper', valid);

    if (savePrevLight && valid !== 'dark') {
      prevLightPaperStyle = valid;
      App.storage.set('mihrab_prev_light_paper', valid);
    }

    const paperEl = document.getElementById('mushafPaper');
    if (paperEl) {
      paperEl.setAttribute('data-paper', valid);
    }

    document.querySelectorAll('.mushaf-bg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.paper === valid);
    });

    const nightBtn = document.getElementById('btnQuickQuranNight');
    const nightIcon = document.getElementById('quickNightIcon');
    const isDark = valid === 'dark';
    if (nightBtn) nightBtn.classList.toggle('active', isDark);
    if (nightIcon) nightIcon.textContent = isDark ? '☀️' : '🌙';
    updateLandscapeHudInfo();
  }

  function toggleQuickNightMode() {
    if (currentPaperStyle === 'dark') {
      applyMushafPaperStyle(prevLightPaperStyle || 'cream', true);
      App.showToast('تمت العودة لخلفية المصحف النهارية', 'info');
    } else {
      applyMushafPaperStyle('dark', false);
      App.showToast('تم تفعيل الوضع الليلي الداكن للقراءة', 'success');
    }
  }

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
    if (saved.reciter && RECITERS_LIST.some((r) => r.id === saved.reciter) && saved.reciter !== currentReciterId) {
      currentReciterId = saved.reciter;
      App.storage.set('mihrab_reciter', currentReciterId);
      const sel = document.getElementById('reciterSelect');
      if (sel) sel.value = currentReciterId;
    }

    App.switchTab('quran');

    if (currentSurahNum === saved.surahNumber && currentAyahs.length > 0) {
      enterReadingMode();
      await playAyahAtIndex(saved.ayahIndex, saved.second || 0, true);
    } else {
      await loadSurah(saved.surahNumber, {
        targetAyahIndex: saved.ayahIndex,
        targetSecond: saved.second || 0,
        autoPlay: true,
        scrollToTarget: true,
        openReader: true
      });
    }
  }

  // ==================== فهرس السور والبحث عن السور والقراء ====================
  function renderSurahIndexGrid(query = '') {
    const grid = document.getElementById('surahIndexGrid');
    if (!grid) return;

    const normQuery = App.normalizeArabic(query);
    const matches = SURAHS_META.map((s, idx) => ({
      num: idx + 1,
      name: s[0],
      count: s[1],
      type: s[2]
    })).filter((item) => {
      if (!normQuery) return true;
      return (
        String(item.num) === normQuery ||
        App.normalizeArabic(item.name).includes(normQuery)
      );
    });

    grid.innerHTML = '';
    if (matches.length === 0) {
      grid.innerHTML = '<div class="card status-card" style="grid-column:1/-1;">لا توجد سورة مطابقة لبحثك</div>';
      return;
    }

    const frag = document.createDocumentFragment();
    matches.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'surah-index-card';
      btn.innerHTML = `
        <span class="surah-index-num">${App.toArabicDigits(item.num)}</span>
        <div class="surah-index-info">
          <div class="surah-index-name">سورة ${item.name}</div>
          <div class="surah-index-meta">${item.type} • ${App.toArabicDigits(item.count)} آيات</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        loadSurah(item.num, {
          targetAyahIndex: 0,
          targetSecond: 0,
          autoPlay: false,
          scrollToTarget: false,
          openReader: true
        });
      });
      frag.appendChild(btn);
    });
    grid.appendChild(frag);
  }

  function renderSurahDropdown(query = '') {
    const mainSelect = document.getElementById('surahSelect');
    if (!mainSelect) return [];

    const normQuery = App.normalizeArabic(query);
    const matches = SURAHS_META.map((s, idx) => ({
      num: idx + 1,
      name: s[0],
      count: s[1]
    })).filter((item) => {
      if (!normQuery) return true;
      return (
        String(item.num) === normQuery ||
        App.normalizeArabic(item.name).includes(normQuery)
      );
    });

    if (matches.length === 0) {
      mainSelect.innerHTML = '<option value="">لا توجد سورة مطابقة</option>';
      return matches;
    }

    mainSelect.innerHTML = matches
      .map(
        (m) =>
          `<option value="${m.num}">${App.toArabicDigits(m.num)}. سورة ${m.name} (${App.toArabicDigits(m.count)})</option>`
      )
      .join('');

    if (matches.some((m) => m.num === currentSurahNum)) {
      mainSelect.value = String(currentSurahNum);
    }
    return matches;
  }

  function populateFullRecitersSelect() {
    const sel = document.getElementById('reciterSelect');
    if (!sel) return;
    if (!RECITERS_LIST.some((r) => r.id === currentReciterId)) {
      currentReciterId = RECITERS_LIST[0].id;
    }
    sel.innerHTML = RECITERS_LIST.map((r) => `<option value="${r.id}">${r.name}</option>`).join('');
    sel.value = currentReciterId;
  }

  async function selectNewReciterAndPlayImmediately(newReciterId) {
    if (!newReciterId) return;
    currentReciterId = newReciterId;
    App.storage.set('mihrab_reciter', currentReciterId);

    const sel = document.getElementById('reciterSelect');
    if (sel) sel.value = currentReciterId;

    if (!quranAudio.paused) {
      quranAudio.pause();
    }
    quranAudio.currentTime = 0;

    const reciterObj = getReciterObj(currentReciterId);
    App.showToast(`تم التحويل والتشغيل بصوت: ${reciterObj.name}`, 'success');

    const keepIndex = Math.max(0, activeAyahIndex);
    await loadSurah(currentSurahNum, {
      targetAyahIndex: keepIndex,
      targetSecond: 0,
      autoPlay: true,
      scrollToTarget: true,
      openReader: true
    });
    loadDailyAyahCard();
  }

  function renderReciterSearchResults(query) {
    const box = document.getElementById('reciterSearchResults');
    const clearBtn = document.getElementById('btnClearReciterSearch');
    if (!box) return;

    const trimmed = String(query || '').trim();
    if (clearBtn) clearBtn.classList.toggle('hidden', trimmed.length === 0);

    if (!trimmed) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    const norm = App.normalizeArabic(trimmed);
    const matches = RECITERS_LIST.filter((r) => App.normalizeArabic(r.name).includes(norm));

    box.classList.remove('hidden');
    if (matches.length === 0) {
      box.innerHTML = '<div class="reciter-result-item">لا يوجد قارئ مطابق — جرب اسماً آخر</div>';
      return;
    }

    box.innerHTML = '';
    matches.forEach((r) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `reciter-result-item${r.id === currentReciterId ? ' active' : ''}`;
      btn.textContent = r.name;
      btn.addEventListener('click', () => {
        const input = document.getElementById('reciterSearchInput');
        if (input) input.blur();
        box.classList.add('hidden');
        selectNewReciterAndPlayImmediately(r.id);
      });
      box.appendChild(btn);
    });
  }

  function populateModalSurahDropdown() {
    const modalSurahSelect = document.getElementById('modalPinSurahSelect');
    if (!modalSurahSelect) return;
    modalSurahSelect.innerHTML = SURAHS_META.map(
      (s, idx) =>
        `<option value="${idx + 1}">${App.toArabicDigits(idx + 1)}. سورة ${s[0]} (${App.toArabicDigits(s[1])})</option>`
    ).join('');
  }

  // ==================== بطاقة آية اليوم ====================
  function getTodayDailyAyahKey() {
    const now = new Date();
    const daySeed =
      now.getFullYear() * 10000 +
      (now.getMonth() + 1) * 100 +
      now.getDate();
    return DAILY_AYAH_POOL[daySeed % DAILY_AYAH_POOL.length];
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
    const mode = App.storage.get('mihrab_daily_mode', 'daily');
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
      const url = `${API_BASE}/ayah/${targetRef}/quran-uthmani`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('فشل جلب آية اليوم');
      const json = await res.json();
      if (json.code !== 200 || !json.data) throw new Error('استجابة غير صالحة');

      const uthmani = json.data;
      const surahNum = uthmani.surah.number;
      const surahName = SURAHS_META[surahNum - 1][0];
      const cleanText = stripLeadingBasmala(surahNum, uthmani.numberInSurah, uthmani.text);

      if (textEl) textEl.textContent = cleanText;
      if (metaEl) {
        metaEl.textContent = `سورة ${surahName} • الآية ${App.toArabicDigits(uthmani.numberInSurah)}`;
      }

      const reciter = getReciterObj(currentReciterId);
      if (reciter.source === 'everyayah') {
        currentDailyAudioUrl = buildEveryAyahUrl(reciter.folder, surahNum, uthmani.numberInSurah);
      } else {
        currentDailyAudioUrl = buildEveryAyahUrl('Alafasy_128kbps', surahNum, uthmani.numberInSurah);
      }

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
    // البحث الفوري عن السور
    const surahSearch = document.getElementById('surahSearchInput');
    const btnClearSurah = document.getElementById('btnClearSurahSearch');
    if (surahSearch) {
      surahSearch.addEventListener('input', () => {
        if (btnClearSurah) btnClearSurah.classList.toggle('hidden', !surahSearch.value.trim());
        renderSurahDropdown(surahSearch.value);
        renderSurahIndexGrid(surahSearch.value);
      });
      surahSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') surahSearch.blur();
      });
    }
    if (btnClearSurah && surahSearch) {
      btnClearSurah.addEventListener('click', () => {
        surahSearch.value = '';
        btnClearSurah.classList.add('hidden');
        renderSurahDropdown('');
        renderSurahIndexGrid('');
      });
    }

    const surahSelect = document.getElementById('surahSelect');
    if (surahSelect) {
      surahSelect.addEventListener('change', () => {
        const val = Number(surahSelect.value);
        if (val >= 1 && val <= 114) {
          loadSurah(val, {
            targetAyahIndex: 0,
            targetSecond: 0,
            autoPlay: false,
            scrollToTarget: false,
            openReader: true
          });
        }
      });
    }

    // البحث عن القراء (80+ قارئاً) + زر المسح + إخفاء الكيبورد
    const reciterSearch = document.getElementById('reciterSearchInput');
    const btnClearReciter = document.getElementById('btnClearReciterSearch');
    if (reciterSearch) {
      reciterSearch.addEventListener('input', () => {
        renderReciterSearchResults(reciterSearch.value);
      });
      reciterSearch.addEventListener('search', () => {
        reciterSearch.blur();
        renderReciterSearchResults(reciterSearch.value);
      });
      reciterSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          reciterSearch.blur();
          renderReciterSearchResults(reciterSearch.value);
        }
      });
    }
    if (btnClearReciter && reciterSearch) {
      btnClearReciter.addEventListener('click', () => {
        reciterSearch.value = '';
        renderReciterSearchResults('');
      });
    }

    const reciterSelect = document.getElementById('reciterSelect');
    if (reciterSelect) {
      reciterSelect.addEventListener('change', () => {
        selectNewReciterAndPlayImmediately(reciterSelect.value);
      });
    }

    // أزرار الشريط العلوي المنبثق باللمس داخل السورة
    const btnBackIndex = document.getElementById('btnBackToSurahIndex');
    if (btnBackIndex) {
      btnBackIndex.addEventListener('click', (e) => {
        e.stopPropagation();
        exitReadingMode();
      });
    }

    const btnTopPrevPage = document.getElementById('btnTopPrevPage');
    if (btnTopPrevPage) {
      btnTopPrevPage.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        if (currentPageIndex > 0) renderMushafPage(currentPageIndex - 1, true);
      });
    }

    const btnTopNextPage = document.getElementById('btnTopNextPage');
    if (btnTopNextPage) {
      btnTopNextPage.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        if (currentPageIndex + 1 < mushafPages.length) renderMushafPage(currentPageIndex + 1, true);
      });
    }

    document.querySelectorAll('.mushaf-bg-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        applyMushafPaperStyle(btn.dataset.paper, true);
      });
    });

    const btnQuickNight = document.getElementById('btnQuickQuranNight');
    if (btnQuickNight) {
      btnQuickNight.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        toggleQuickNightMode();
      });
    }

    const btnPlus = document.getElementById('btnFontPlus');
    if (btnPlus) {
      btnPlus.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        quranFontSize = Math.min(44, quranFontSize + 2);
        applyQuranFontSize();
      });
    }

    const btnMinus = document.getElementById('btnFontMinus');
    if (btnMinus) {
      btnMinus.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        quranFontSize = Math.max(18, quranFontSize - 2);
        applyQuranFontSize();
      });
    }

    const btnMomToggle = document.getElementById('btnToggleMomMode');
    if (btnMomToggle) {
      btnMomToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        momModeActive = !momModeActive;
        App.storage.set('mihrab_mom_mode', momModeActive);
        applyMomModeUI();
        if (momModeActive) {
          App.showToast('تم تفعيل وضع الوالدة (خط كبير وتباين عالٍ)', 'success');
          if (activeAyahIndex >= 0) scrollToAyahCentered(activeAyahIndex);
        }
      });
    }

    // الدخول لوضع ملء الشاشة بالعرض 100%
    const btnEnterLandscape = document.getElementById('btnEnterQuranLandscape');
    if (btnEnterLandscape) {
      btnEnterLandscape.addEventListener('click', (e) => {
        e.stopPropagation();
        enterLandscapeMode();
      });
    }

    // أزرار الشريط العائم في وضع ملء الشاشة بالعرض
    const btnExitLandscape = document.getElementById('btnExitLandscape');
    if (btnExitLandscape) {
      btnExitLandscape.addEventListener('click', (e) => {
        e.stopPropagation();
        exitLandscapeMode();
      });
    }

    const btnLandscapeNight = document.getElementById('btnLandscapeNight');
    if (btnLandscapeNight) {
      btnLandscapeNight.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleQuickNightMode();
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapePlus = document.getElementById('btnLandscapeFontPlus');
    if (btnLandscapePlus) {
      btnLandscapePlus.addEventListener('click', (e) => {
        e.stopPropagation();
        quranFontSize = Math.min(44, quranFontSize + 2);
        applyQuranFontSize();
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapeMinus = document.getElementById('btnLandscapeFontMinus');
    if (btnLandscapeMinus) {
      btnLandscapeMinus.addEventListener('click', (e) => {
        e.stopPropagation();
        quranFontSize = Math.max(18, quranFontSize - 2);
        applyQuranFontSize();
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapePrevPage = document.getElementById('btnLandscapePrevPage');
    if (btnLandscapePrevPage) {
      btnLandscapePrevPage.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentPageIndex > 0) renderMushafPage(currentPageIndex - 1, true);
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapeNextPage = document.getElementById('btnLandscapeNextPage');
    if (btnLandscapeNextPage) {
      btnLandscapeNextPage.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentPageIndex + 1 < mushafPages.length) renderMushafPage(currentPageIndex + 1, true);
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapeTafsir = document.getElementById('btnLandscapeTafsir');
    if (btnLandscapeTafsir) {
      btnLandscapeTafsir.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = activeAyahIndex >= 0 ? activeAyahIndex : 0;
        openTafsirForAyah(idx);
      });
    }

    const btnLandscapePlayPause = document.getElementById('btnLandscapePlayPause');
    if (btnLandscapePlayPause) {
      btnLandscapePlayPause.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentAyahs.length === 0) return;
        if (quranAudio.paused) {
          const idx = activeAyahIndex >= 0 ? activeAyahIndex : 0;
          playAyahAtIndex(idx, quranAudio.currentTime || pendingSeekTime || 0, true);
        } else {
          quranAudio.pause();
        }
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapePrev = document.getElementById('btnLandscapePrev');
    if (btnLandscapePrev) {
      btnLandscapePrev.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeAyahIndex > 0) playAyahAtIndex(activeAyahIndex - 1, 0, true);
        showLandscapeHudTemporarily();
      });
    }

    const btnLandscapeNext = document.getElementById('btnLandscapeNext');
    if (btnLandscapeNext) {
      btnLandscapeNext.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeAyahIndex + 1 < currentAyahs.length) playAyahAtIndex(activeAyahIndex + 1, 0, true);
        showLandscapeHudTemporarily();
      });
    }

    // اللمسة الخفيفة الواحدة على المصحف لإظهار/إخفاء الأشرطة (دون فتح التفسير أبداً)
    const mushafPaper = document.getElementById('mushafPaper');
    if (mushafPaper) {
      mushafPaper.addEventListener('click', (e) => {
        if (suppressNextTapToggle) {
          suppressNextTapToggle = false;
          return;
        }
        if (tafsirOpen) return;
        if (e.target.closest('#readingTopBar, #quranPlayerBar, #landscapeHudBar, #tafsirBottomSheet')) {
          return;
        }
        toggleReadingBarsOnSingleTap();
      });
    }

    // أزرار المشغل الصوتي الرفيع
    const btnOpenCurrentTafsir = document.getElementById('btnOpenCurrentTafsir');
    if (btnOpenCurrentTafsir) {
      btnOpenCurrentTafsir.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = activeAyahIndex >= 0 ? activeAyahIndex : 0;
        openTafsirForAyah(idx);
      });
    }

    const btnPlayPause = document.getElementById('btnPlayPauseQuran');
    if (btnPlayPause) {
      btnPlayPause.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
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
      btnPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        if (activeAyahIndex > 0) playAyahAtIndex(activeAyahIndex - 1, 0, true);
      });
    }

    const btnNext = document.getElementById('btnNextAyah');
    if (btnNext) {
      btnNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        if (activeAyahIndex + 1 < currentAyahs.length) playAyahAtIndex(activeAyahIndex + 1, 0, true);
      });
    }

    const btnSave = document.getElementById('btnSaveExactMoment');
    if (btnSave) {
      btnSave.addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        persistResumeState(true);
      });
    }

    // أزرار بطاقة التفسير المختصر وصوت د. عبد الله الأسمري
    const tafsirBackdrop = document.getElementById('tafsirBackdrop');
    const btnCloseTafsir = document.getElementById('btnCloseTafsirSheet');
    const btnAsmari = document.getElementById('btnListenAsmariTafsir');

    if (tafsirBackdrop) tafsirBackdrop.addEventListener('click', closeTafsirSheet);
    if (btnCloseTafsir) btnCloseTafsir.addEventListener('click', closeTafsirSheet);
    if (btnAsmari) btnAsmari.addEventListener('click', toggleAsmariTafsirAudio);

    // استئناف وضع الوالدة الذكي
    const btnHomeMomResume = document.getElementById('btnHomeMomResume');
    if (btnHomeMomResume) {
      btnHomeMomResume.addEventListener('click', () => resumeSavedPosition(true));
    }

    const btnResumeSaved = document.getElementById('btnResumeSavedAyah');
    if (btnResumeSaved) {
      btnResumeSaved.addEventListener('click', () => resumeSavedPosition(false));
    }

    // بطاقة آية اليوم / المثبتة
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
        stopAsmariTafsirAudio();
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

    window.addEventListener('mihrab:tabchange', (e) => {
      if (e.detail?.tab !== 'quran' && isReadingSurahMode) {
        exitReadingMode();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        persistResumeState(false);
      }
    });
    window.addEventListener('pagehide', () => persistResumeState(false));
  }

  function initQuranModule() {
    renderSurahDropdown('');
    renderSurahIndexGrid('');
    populateFullRecitersSelect();
    populateModalSurahDropdown();

    applyQuranFontSize();
    applyMomModeUI();
    applyMushafPaperStyle(currentPaperStyle, currentPaperStyle !== 'dark');
    setupQuranAudioEvents();
    bindEvents();

    const saved = getSavedResume();
    updateResumeBadges(saved);

    // تجهيز بيانات السورة المحفوظة في الخلفية دون إخفاء الفهرس حتى يفتحها المستخدم أو يضغط متابعة
    loadSurah(saved.surahNumber, {
      targetAyahIndex: saved.ayahIndex || 0,
      targetSecond: saved.second || 0,
      autoPlay: false,
      scrollToTarget: false,
      openReader: false
    });

    loadDailyAyahCard();
    loadComprehensiveRecitersList();
    prefetchAsmariMapInBackground();
  }

  window.MihrabQuran = {
    activateMomModeAndResume: () => resumeSavedPosition(true),
    stopAllQuranAudio: () => {
      if (!quranAudio.paused) quranAudio.pause();
      stopDailyAudio();
      stopAsmariTafsirAudio();
    }
  };

  document.addEventListener('DOMContentLoaded', initQuranModule);
})();
