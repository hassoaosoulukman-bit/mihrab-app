/* =========================================================
   مِحْرَاب V5.0 — 350+ قارئاً بلا حدود، التبديل الفوري، والتفسير
   ========================================================= */

(function () {
  'use strict';

  const App = window.MihrabApp;
  const API_BASE = 'https://api.alquran.cloud/v1';
  const MP3QURAN_API = 'https://www.mp3quran.net/api/v3/reciters?language=ar';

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

  // النقطة 3: قائمة قراء everyayah.com الكاملة بالأسماء العربية الصحيحة
  const EVERYAYAH_RECITERS = [
    { id: 'ea.alafasy', name: 'مشاري راشد العفاسي (مرتل - آية بآية)', source: 'everyayah', folder: 'Alafasy_128kbps' },
    { id: 'ea.husary', name: 'محمود خليل الحصري (مرتل - آية بآية)', source: 'everyayah', folder: 'Husary_128kbps' },
    { id: 'ea.husary_mujawwad', name: 'محمود خليل الحصري (مجود - آية بآية)', source: 'everyayah', folder: 'Husary_128kbps_Mujawwad' },
    { id: 'ea.husary_muallim', name: 'محمود خليل الحصري (معلم - آية بآية)', source: 'everyayah', folder: 'Husary_Muallim_128kbps' },
    { id: 'ea.abdulbasit_murattal', name: 'عبد الباسط عبد الصمد (مرتل - آية بآية)', source: 'everyayah', folder: 'Abdul_Basit_Murattal_192kbps' },
    { id: 'ea.abdulbasit_mujawwad', name: 'عبد الباسط عبد الصمد (مجود - آية بآية)', source: 'everyayah', folder: 'AbdulSamad_64kbps_QuranExplorer.Com' },
    { id: 'ea.minshawi_murattal', name: 'محمد صديق المنشاوي (مرتل - آية بآية)', source: 'everyayah', folder: 'Minshawy_Murattal_128kbps' },
    { id: 'ea.minshawi_mujawwad', name: 'محمد صديق المنشاوي (مجود - آية بآية)', source: 'everyayah', folder: 'Minshawy_Mujawwad_192kbps' },
    { id: 'ea.sudais', name: 'عبد الرحمن السديس (مرتل - آية بآية)', source: 'everyayah', folder: 'Abdurrahmaan_As-Sudais_192kbps' },
    { id: 'ea.shuraym', name: 'سعود الشريم (مرتل - آية بآية)', source: 'everyayah', folder: 'Saood_ash-Shuraym_128kbps' },
    { id: 'ea.maher', name: 'ماهر المعيقلي (مرتل - آية بآية)', source: 'everyayah', folder: 'MaherAlMuaiqly128kbps' },
    { id: 'ea.dussary', name: 'ياسر الدوسري (مرتل - آية بآية)', source: 'everyayah', folder: 'Yasser_Ad-Dussary_128kbps' },
    { id: 'ea.qatami', name: 'ناصر القطامي (مرتل - آية بآية)', source: 'everyayah', folder: 'Nasser_Alqatami_128kbps' },
    { id: 'ea.ghamadi', name: 'سعد الغامدي (مرتل - آية بآية)', source: 'everyayah', folder: 'Ghamadi_40kbps' },
    { id: 'ea.shatri', name: 'أبو بكر الشاطري (مرتل - آية بآية)', source: 'everyayah', folder: 'Abu_Bakr_Ash-Shaatree_128kbps' },
    { id: 'ea.ajamy', name: 'أحمد بن علي العجمي (مرتل - آية بآية)', source: 'everyayah', folder: 'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net' },
    { id: 'ea.hudhaify', name: 'علي بن عبد الرحمن الحذيفي (مرتل - آية بآية)', source: 'everyayah', folder: 'Hudhaify_128kbps' },
    { id: 'ea.juhaynee', name: 'عبد الله عواد الجهني (مرتل - آية بآية)', source: 'everyayah', folder: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps' },
    { id: 'ea.muhsin', name: 'عبد المحسن القاسم (مرتل - آية بآية)', source: 'everyayah', folder: 'Muhsin_Al_Qasim_192kbps' },
    { id: 'ea.budair', name: 'صلاح البدير (مرتل - آية بآية)', source: 'everyayah', folder: 'Salah_Al_Budair_128kbps' },
    { id: 'ea.ayyoub', name: 'محمد أيوب (مرتل - آية بآية)', source: 'everyayah', folder: 'Muhammad_Ayyoub_128kbps' },
    { id: 'ea.alijaber', name: 'علي جابر (مرتل - آية بآية)', source: 'everyayah', folder: 'Ali_Jaber_64kbps' },
    { id: 'ea.fares', name: 'فارس عباد (مرتل - آية بآية)', source: 'everyayah', folder: 'Fares_Abbad_64kbps' },
    { id: 'ea.rifai', name: 'هاني الرفاعي (مرتل - آية بآية)', source: 'everyayah', folder: 'Hani_Rifai_192kbps' },
    { id: 'ea.basfar', name: 'عبد الله بصفر (مرتل - آية بآية)', source: 'everyayah', folder: 'Abdullah_Basfar_192kbps' },
    { id: 'ea.matroud', name: 'عبد الله المطرود (مرتل - آية بآية)', source: 'everyayah', folder: 'Abdullah_Matroud_128kbps' },
    { id: 'ea.qahtani', name: 'خالد عبد الله القحطاني (مرتل - آية بآية)', source: 'everyayah', folder: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps' },
    { id: 'ea.jibreel', name: 'محمد جبريل (مرتل - آية بآية)', source: 'everyayah', folder: 'Muhammad_Jibreel_128kbps' },
    { id: 'ea.tablaway', name: 'محمد محمود الطبلاوي (مجود - آية بآية)', source: 'everyayah', folder: 'Mohammad_al_Tablaway_128kbps' },
    { id: 'ea.mustafa', name: 'مصطفى إسماعيل (مجود - آية بآية)', source: 'everyayah', folder: 'Mustafa_Ismail_48kbps' },
    { id: 'ea.naina', name: 'أحمد نعينع (مجود - آية بآية)', source: 'everyayah', folder: 'Ahmed_Neana_128kbps' },
    { id: 'ea.suesy', name: 'علي حجاج السويسي (مرتل - آية بآية)', source: 'everyayah', folder: 'Ali_Hajjaj_AlSuesy_128kbps' },
    { id: 'ea.sowaid', name: 'أيمن رشدي سويد (معلم - آية بآية)', source: 'everyayah', folder: 'Ayman_Sowaid_64kbps' },
    { id: 'ea.abdulkareem', name: 'محمد عبد الكريم (مرتل - آية بآية)', source: 'everyayah', folder: 'Muhammad_AbdulKareem_128kbps' },
    { id: 'ea.nabil', name: 'نبيل الرفاعي (مرتل - آية بآية)', source: 'everyayah', folder: 'Nabil_Rifa3i_48kbps' },
    { id: 'ea.sahlyassin', name: 'سهل ياسين (مرتل - آية بآية)', source: 'everyayah', folder: 'Sahl_Yassin_128kbps' },
    { id: 'ea.bukhatir', name: 'صلاح بو خاطر (مرتل - آية بآية)', source: 'everyayah', folder: 'Salaah_AbdulRahman_Bukhatir_128kbps' },
    { id: 'ea.alaqimy', name: 'أكرم العلاقمي (مرتل - آية بآية)', source: 'everyayah', folder: 'Akram_AlAlaqimy_128kbps' },
    { id: 'ea.alili', name: 'عزيز عليلي (مرتل - آية بآية)', source: 'everyayah', folder: 'Aziz_Alili_128kbps' },
    { id: 'ea.parhizgar', name: 'شهريار برهيزغار (مرتل - آية بآية)', source: 'everyayah', folder: 'Parhizgar_48kbps' },
    { id: 'ea.banna', name: 'محمود علي البنا (مرتل - آية بآية)', source: 'everyayah', folder: 'mahmoud_ali_al_banna_32kbps' },
    { id: 'ea.khalifa', name: 'خليفة الطنيجي (مرتل - آية بآية)', source: 'everyayah', folder: 'khalefa_al_tunaiji_64kbps' },
    { id: 'ea.akhdar', name: 'إبراهيم الأخضر (مرتل - آية بآية)', source: 'everyayah', folder: 'Ibrahim_Akhdar_32kbps' },
    { id: 'ea.tunaiji_warsh', name: 'إبراهيم الدوسري (ورش - آية بآية)', source: 'everyayah', folder: 'warsh/warsh_ibrahim_aldosary_128kbps' }
  ];

  const ALQURAN_ARABIC_NAMES = {
    'ar.alafasy': 'مشاري راشد العفاسي — AlQuran Cloud',
    'ar.abdulbasitmurattal': 'عبد الباسط عبد الصمد (مرتل) — AlQuran Cloud',
    'ar.abdullahbasfar': 'عبد الله بصفر — AlQuran Cloud',
    'ar.abdurrahmaansudais': 'عبد الرحمن السديس — AlQuran Cloud',
    'ar.abdulsamad': 'عبد الباسط عبد الصمد (مجود) — AlQuran Cloud',
    'ar.shaatree': 'أبو بكر الشاطري — AlQuran Cloud',
    'ar.ahmedajamy': 'أحمد بن علي العجمي — AlQuran Cloud',
    'ar.hanirifai': 'هاني الرفاعي — AlQuran Cloud',
    'ar.husary': 'محمود خليل الحصري (مرتل) — AlQuran Cloud',
    'ar.husarymujawwad': 'محمود خليل الحصري (مجود) — AlQuran Cloud',
    'ar.hudhaify': 'علي الحذيفي — AlQuran Cloud',
    'ar.ibrahimakhbar': 'إبراهيم الأخضر — AlQuran Cloud',
    'ar.mahermuaiqly': 'ماهر المعيقلي — AlQuran Cloud',
    'ar.minshawi': 'محمد صديق المنشاوي (مرتل) — AlQuran Cloud',
    'ar.minshawimujawwad': 'محمد صديق المنشاوي (مجود) — AlQuran Cloud',
    'ar.muhammadayyoub': 'محمد أيوب — AlQuran Cloud',
    'ar.muhammadjibreel': 'محمد جبريل — AlQuran Cloud',
    'ar.saoodshuraym': 'سعود الشريم — AlQuran Cloud',
    'ar.parhizgar': 'شهريار برهيزغار — AlQuran Cloud',
    'ar.aymanswoaid': 'أيمن رشدي سويد — AlQuran Cloud',
    'ar.saadalghamdi': 'سعد الغامدي — AlQuran Cloud',
    'ar.faresabbad': 'فارس عباد — AlQuran Cloud',
    'ar.alijaber': 'علي جابر — AlQuran Cloud',
    'ar.nasseralqatami': 'ناصر القطامي — AlQuran Cloud',
    'ar.yasseraldossari': 'ياسر الدوسري — AlQuran Cloud',
    'ar.salahbudair': 'صلاح البدير — AlQuran Cloud',
    'ar.muhsinalqasim': 'عبد المحسن القاسم — AlQuran Cloud',
    'ar.abdullahawadaljuhani': 'عبد الله الجهني — AlQuran Cloud',
    'ar.khalidalqahtani': 'خالد القحطاني — AlQuran Cloud',
    'ar.abdullahmatroud': 'عبد الله المطرود — AlQuran Cloud',
    'ar.nabilrifai': 'نبيل الرفاعي — AlQuran Cloud',
    'ar.sahlyassin': 'سهل ياسين — AlQuran Cloud',
    'ar.salahbukhatir': 'صلاح بو خاطر — AlQuran Cloud',
    'ar.ahmednaina': 'أحمد نعينع — AlQuran Cloud',
    'ar.mohammadaltablawi': 'محمد الطبلاوي — AlQuran Cloud',
    'ar.mustafaismail': 'مصطفى إسماعيل — AlQuran Cloud',
    'ar.khalidjalil': 'خالد الجليل — AlQuran Cloud',
    'ar.bandarbalilah': 'بندر بليلة — AlQuran Cloud',
    'ar.idreesabkar': 'إدريس أبكر — AlQuran Cloud',
    'ar.tawfeeqassayegh': 'توفيق الصايغ — AlQuran Cloud',
    'ar.adelkalbani': 'عادل الكلباني — AlQuran Cloud',
    'ar.mahmoudalibanna': 'محمود علي البنا — AlQuran Cloud'
  };

  let RECITERS_LIST = [...EVERYAYAH_RECITERS];

  // ==================== القراء المضافون من المكتبة العالمية (قائمة دائمة، بيانات صغيرة فقط بلا أي ملفات صوتية) ====================
  const CUSTOM_RECITERS_KEY = 'mihrab_custom_reciters_v1';

  function readCustomReciters() {
    const saved = App.storage.get(CUSTOM_RECITERS_KEY, []);
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (r) => r && typeof r.id === 'string' && typeof r.name === 'string' && r.source === 'mp3quran' && r.server
    );
  }

  function writeCustomReciters(list) {
    App.storage.set(CUSTOM_RECITERS_KEY, list);
  }

  // يضيف القراء المحفوظين إلى RECITERS_LIST إن لم يكونوا موجودين فيها (بعد أي استبدال للقائمة)
  function mergeCustomRecitersIntoList() {
    const present = new Set(RECITERS_LIST.map((r) => r.id));
    readCustomReciters().forEach((r) => {
      if (present.has(r.id)) return;
      present.add(r.id);
      RECITERS_LIST.push({
        id: r.id,
        name: r.name,
        source: 'mp3quran',
        folder: '',
        server: r.server,
        surahList: r.surahList || '',
        customOnly: true
      });
    });
  }

  mergeCustomRecitersIntoList();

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
  let pendingApproxFraction = null;
  let currentQuranSrc = '';
  let reciterSwitchToken = 0;

  // مزامنة التظليل للقراء الذين لهم ملف واحد لكامل السورة (mp3quran)
  let pendingFullSurahAyahIndex = -1;
  let fullSurahTimingTable = null; // { surah, reciterId, bounds: [ثوانٍ لبداية كل آية] } من توقيتات الآيات الرسمية
  let fullSurahEstimateCache = null; // { key, bounds } تقدير بنسبة طول الحروف عند غياب التوقيتات
  const ayahTimingFetchCache = new Map();
  let ayahTimingRequestKey = '';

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

  // مشغل صوت التفسير المستقل (ينطق تفسير الآية المختارة فقط ويتوقف عند نهايتها)
  const tafsirAudio = new Audio();
  tafsirAudio.preload = 'auto';
  tafsirAudio.loop = false;

  const dailyAudio = new Audio();
  dailyAudio.preload = 'none';
  let currentDailyAudioUrl = '';

  // ==================== 3. جلب ودمج جميع القراء بدون أي حد (mp3quran + alquran.cloud + everyayah) ====================
  async function loadAllUnlimitedReciters() {
    const cachedFull = App.storage.get('mihrab_unlimited_reciters_v5', null);
    if (Array.isArray(cachedFull) && cachedFull.length > 60) {
      RECITERS_LIST = cachedFull;
      mergeCustomRecitersIntoList();
      populateFullRecitersSelect();
    }

    const merged = [...EVERYAYAH_RECITERS];
    const seenIds = new Set(merged.map((r) => r.id));

    // أ) جلب كل القراء من api.alquran.cloud/v1/edition/format/audio بدون اقتطاع
    const alquranPromise = fetch(`${API_BASE}/edition/format/audio`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!json || json.code !== 200 || !Array.isArray(json.data)) return [];
        const items = [];
        json.data.forEach((ed) => {
          if (!ed || !ed.identifier) return;
          if (ed.type && ed.type !== 'versebyverse') return;
          const arName =
            ALQURAN_ARABIC_NAMES[ed.identifier] ||
            (ed.name && /[\u0600-\u06FF]/.test(ed.name)
              ? `${ed.name} — AlQuran`
              : `${ed.englishName || ed.name}${ed.language === 'ar' ? '' : ` (${ed.language})`}`);
          items.push({
            id: `aq.${ed.identifier}`,
            rawId: ed.identifier,
            name: arName,
            source: 'alquran',
            folder: '',
            server: ''
          });
        });
        return items;
      })
      .catch(() => []);

    // ب) جلب كل القراء والمصاحف من mp3quran.net/api/v3/reciters?language=ar بدون أي حد
    const mp3quranPromise = fetch(MP3QURAN_API)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!json || !Array.isArray(json.reciters)) return [];
        const items = [];
        json.reciters.forEach((rec) => {
          if (!rec || !Array.isArray(rec.moshaf)) return;
          rec.moshaf.forEach((m) => {
            if (!m || !m.server) return;
            const serverUrl = m.server.endsWith('/') ? m.server : `${m.server}/`;
            const id = `mp3q.${rec.id}_${m.id}`;
            const label = m.name ? `${rec.name} (${m.name})` : rec.name;
            items.push({
              id,
              name: label,
              source: 'mp3quran',
              folder: '',
              server: serverUrl,
              surahList: m.surah_list || ''
            });
          });
        });
        return items;
      })
      .catch(() => []);

    const [alquranItems, mp3quranItems] = await Promise.all([alquranPromise, mp3quranPromise]);

    // دمج كل القراء بلا أي حد، مع إزالة المكرر فقط، ثم ترتيبهم أبجدياً بعد قراء everyayah
    const extraReciters = [];
    [...alquranItems, ...mp3quranItems].forEach((item) => {
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id);
        extraReciters.push(item);
      }
    });
    extraReciters.sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'));
    extraReciters.forEach((item) => merged.push(item));

    if (merged.length > EVERYAYAH_RECITERS.length) {
      RECITERS_LIST = merged;
      try {
        localStorage.setItem('mihrab_unlimited_reciters_v5', JSON.stringify(merged));
      } catch (e) {
        // تجاهل في حال تجاوز سعة التخزين المحلي
      }
      mergeCustomRecitersIntoList();
      populateFullRecitersSelect();
      const searchInput = document.getElementById('reciterSearchInput');
      if (searchInput && searchInput.value.trim()) {
        renderReciterSearchResults(searchInput.value);
      }
      refreshLoadedSurahAudioForCurrentReciter();
    }
  }

  // بعد اكتمال جلب القائمة: إن كان القارئ المحفوظ ضمن القراء الجدد نحدث روابط السورة المحملة له
  async function refreshLoadedSurahAudioForCurrentReciter() {
    if (!currentAyahs.length || !quranAudio.paused) return;
    const reciter = RECITERS_LIST.find((r) => r.id === currentReciterId);
    if (!reciter) return;

    const token = reciterSwitchToken;
    try {
      const updated = await attachReciterAudioToItems(currentAyahs, currentSurahNum, currentReciterId);
      if (token !== reciterSwitchToken || !quranAudio.paused) return;
      currentAyahs = updated;
      const keepSecond = pendingSeekTime || quranAudio.currentTime || 0;
      prepareAyahAudio(Math.max(0, activeAyahIndex), keepSecond);
    } catch (e) {
      // تجاهل: يبقى الصوت الحالي كما هو
    }
  }

  function parseMp3QuranSurahList(listStr) {
    if (!listStr) return null;
    const set = new Set(
      String(listStr)
        .split(',')
        .map((n) => Number(String(n).trim()))
        .filter((n) => Number.isFinite(n) && n >= 1 && n <= 114)
    );
    return set.size > 0 ? set : null;
  }

  // تقدير موضع الآية داخل تلاوة السورة الكاملة (بنسبة طول الحروف) عند التبديل لقارئ سورة كاملة
  function estimateAyahStartFraction(ayahIndex) {
    let before = 0;
    let total = 0;
    currentAyahs.forEach((a, i) => {
      const len = Math.max(1, stripArabicMarksForLength(a.text).length);
      if (i < ayahIndex) before += len;
      total += len;
    });
    return total > 0 ? before / total : 0;
  }

  function getReciterObj(id = currentReciterId) {
    return RECITERS_LIST.find((r) => r.id === id) || RECITERS_LIST[0];
  }

  function buildEveryAyahUrl(folder, surahNum, ayahNumInSurah) {
    const s = String(surahNum).padStart(3, '0');
    const a = String(ayahNumInSurah).padStart(3, '0');
    return `https://everyayah.com/data/${folder}/${s}${a}.mp3`;
  }

  function buildMp3QuranSurahUrl(server, surahNum) {
    const s = String(surahNum).padStart(3, '0');
    return `${server}${s}.mp3`;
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

  // ==================== التمرير التلقائي الحقيقي ====================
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
      const paper = document.getElementById('mushafPaper');
      if (paper) {
        const relTop = getRelativeOffsetTop(targetEl, paper);
        const desired = Math.max(0, relTop - paper.clientHeight * 0.42);
        paper.scrollTo({ top: desired, behavior: 'smooth' });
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

  // ==================== إدارة وضع القراءة الخالص وإظهار/إخفاء الأشرطة باللمس ====================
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

  // ---- هندسة العرض الأفقي: حساب المقاسات بالبكسل الفعلي بدل vw/dvw ----
  let landscapeRotated = false;
  let landscapeGeometryBound = false;
  let landscapeTouchBound = false;

  function applyLandscapeGeometry() {
    const stage = document.getElementById('quranLandscapeStage');
    if (!stage || !isLandscapeMode) return;

    const vv = window.visualViewport;
    const viewW = Math.round((vv && vv.width) || window.innerWidth || document.documentElement.clientWidth || 0);
    const viewH = Math.round((vv && vv.height) || window.innerHeight || document.documentElement.clientHeight || 0);
    if (viewW <= 0 || viewH <= 0) return;

    if (viewH > viewW) {
      // الهاتف ما زال عمودياً: نملأ الشاشة بتدوير المسرح 90° بقياس الشاشة الحقيقي (عرضه = ارتفاع الشاشة)
      landscapeRotated = true;
      stage.style.setProperty('--ls-w', `${viewH}px`);
      stage.style.setProperty('--ls-h', `${viewW}px`);
      stage.style.setProperty('--ls-transform', `translateX(${viewW}px) rotate(90deg)`);
    } else {
      // الهاتف أفقي فعلاً: بدون تدوير
      landscapeRotated = false;
      stage.style.setProperty('--ls-w', `${viewW}px`);
      stage.style.setProperty('--ls-h', `${viewH}px`);
      stage.style.setProperty('--ls-transform', 'none');
    }
    stage.classList.toggle('landscape-rotated', landscapeRotated);
  }

  function clearLandscapeGeometry() {
    const stage = document.getElementById('quranLandscapeStage');
    landscapeRotated = false;
    if (!stage) return;
    stage.style.removeProperty('--ls-w');
    stage.style.removeProperty('--ls-h');
    stage.style.removeProperty('--ls-transform');
    stage.classList.remove('landscape-rotated');
  }

  async function lockScreenLandscapeIfPossible() {
    try {
      const capOrientation = window.Capacitor?.Plugins?.ScreenOrientation;
      if (capOrientation && typeof capOrientation.lock === 'function') {
        await capOrientation.lock({ orientation: 'landscape' });
        return true;
      }
    } catch (e) {
      // الانتقال للطريقة التالية
    }
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        await screen.orientation.lock('landscape');
        return true;
      }
    } catch (e) {
      // غير مدعوم: نستخدم التدوير البرمجي
    }
    return false;
  }

  function unlockScreenOrientationIfPossible() {
    try {
      const capOrientation = window.Capacitor?.Plugins?.ScreenOrientation;
      if (capOrientation && typeof capOrientation.unlock === 'function') {
        capOrientation.unlock();
      }
    } catch (e) {
      // تجاهل
    }
    try {
      if (screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch (e) {
      // تجاهل
    }
  }

  function bindLandscapeGeometryListeners() {
    if (landscapeGeometryBound) return;
    landscapeGeometryBound = true;
    const onViewportChange = () => {
      if (isLandscapeMode) {
        applyLandscapeGeometry();
        setTimeout(() => {
          if (isLandscapeMode) applyLandscapeGeometry();
        }, 220);
      }
    };
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onViewportChange);
    }
  }

  // عند التدوير البرمجي يتحول السحب الأفقي على الشاشة إلى تمرير عمودي داخل ورقة المصحف
  function bindLandscapeRotatedTouchScroll() {
    if (landscapeTouchBound) return;
    const paper = document.getElementById('mushafPaper');
    if (!paper) return;
    landscapeTouchBound = true;

    let lastX = 0;
    let dragging = false;

    paper.addEventListener(
      'touchstart',
      (e) => {
        if (!isLandscapeMode || !landscapeRotated || e.touches.length !== 1) return;
        dragging = true;
        lastX = e.touches[0].clientX;
      },
      { passive: true }
    );

    paper.addEventListener(
      'touchmove',
      (e) => {
        if (!dragging || !isLandscapeMode || !landscapeRotated || e.touches.length !== 1) return;
        const x = e.touches[0].clientX;
        const dx = x - lastX;
        lastX = x;
        paper.scrollTop += dx;
        if (e.cancelable) e.preventDefault();
      },
      { passive: false }
    );

    ['touchend', 'touchcancel'].forEach((evName) => {
      paper.addEventListener(
        evName,
        () => {
          dragging = false;
        },
        { passive: true }
      );
    });
  }

  async function enterLandscapeMode() {
    const stage = document.getElementById('quranLandscapeStage');
    if (!stage) return;

    hideReadingBars();
    isLandscapeMode = true;
    document.body.classList.add('quran-landscape-active');
    stage.classList.add('landscape-active');

    bindLandscapeGeometryListeners();
    bindLandscapeRotatedTouchScroll();
    applyLandscapeGeometry();
    updateLandscapeHudInfo();
    showLandscapeHudTemporarily();

    // محاولة تدوير الشاشة فعلياً؛ إن نجحت يتحدث المقاس تلقائياً عبر حدث resize
    const locked = await lockScreenLandscapeIfPossible();
    if (!isLandscapeMode) {
      unlockScreenOrientationIfPossible();
      return;
    }
    if (locked) {
      setTimeout(() => {
        if (isLandscapeMode) applyLandscapeGeometry();
      }, 350);
    }

    if (activeAyahIndex >= 0) {
      setTimeout(() => scrollToAyahCentered(activeAyahIndex), 520);
    }
  }

  function exitLandscapeMode() {
    const stage = document.getElementById('quranLandscapeStage');
    const hud = document.getElementById('landscapeHudBar');
    isLandscapeMode = false;
    hudVisible = false;

    document.body.classList.remove('quran-landscape-active');
    if (stage) stage.classList.remove('landscape-active');
    clearLandscapeGeometry();
    unlockScreenOrientationIfPossible();
    if (hud) hud.classList.add('hidden');
    if (hudHideTimer) clearTimeout(hudHideTimer);

    if (isReadingSurahMode) {
      showReadingBarsFor5Sec();
    }
  }

  // ==================== 1. التفسير المختصر + صوت المفسّر البشري لتفسير الآية الواحدة فقط ====================
  // لا يوجد أي نطق آلي هنا (لا نطق جهاز ولا خدمات TTS): الصوت الوحيد هو تسجيل المفسّر البشري.
  // المصدر الأول: تسجيل «المختصر في تفسير القرآن» بصوت د. عبد الله الأسمري على archive.org (ASMARI_ARCHIVE_ID) — ملف mp3 لكل سورة،
  // والاحتياط: تسجيل mp3quran. نقفز لموضع الآية المختارة داخل تسجيل السورة (computeSingleAyahAudioBounds) فيشتغل صوت المفسّر مباشرة،
  // ونتوقف تلقائياً عند نهاية تلك الآية وحدها. لا يُسمع صوت أي قارئ قبل التفسير (تلاوة القارئ تُوقف أولاً).
  const TAFSIR_FETCH_FAIL_TEXT = 'تعذر جلب نص التفسير المختصر حالياً، تأكد من اتصال الإنترنت ثم أعد المحاولة.';
  const TAFSIR_BTN_LABEL = 'استماع لتفسير هذه الآية';
  const tafsirTextInflight = new Map();

  async function fetchMukhtasarTafsirTextUncached(surahNum, ayahNum) {
    const key = `${surahNum}:${ayahNum}`;
    if (tafsirTextCache.has(key)) {
      return tafsirTextCache.get(key);
    }

    try {
      const res = await fetch(`https://api.quran.com/api/v4/tafsirs/171/by_ayah/${surahNum}:${ayahNum}`);
      if (res.ok) {
        const json = await res.json();
        // التحقق: الاستجابة يجب أن تغطي نفس الآية المضغوطة تماماً (وإلا نتجاهلها)
        const verses = json?.tafsir?.verses;
        const coversRequested =
          !verses || typeof verses !== 'object' || Object.prototype.hasOwnProperty.call(verses, key);
        const respKey = json?.tafsir?.verse_key;
        const keyOk = !respKey || respKey === key;
        const clean = stripHtmlTags(json?.tafsir?.text);
        if (clean && coversRequested && keyOk) {
          tafsirTextCache.set(key, clean);
          return clean;
        }
      }
    } catch (e) {
      // احتياط
    }

    try {
      const res2 = await fetch(
        `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-mukhtasar/${surahNum}/${ayahNum}.json`
      );
      if (res2.ok) {
        const json2 = await res2.json();
        const respAyah = json2?.ayah !== undefined ? Number(json2.ayah) : ayahNum;
        const respSurah = json2?.surah !== undefined ? Number(json2.surah) : surahNum;
        const clean2 = stripHtmlTags(json2?.text);
        if (clean2 && respAyah === ayahNum && respSurah === surahNum) {
          tafsirTextCache.set(key, clean2);
          return clean2;
        }
      }
    } catch (e) {
      // تجاهل
    }

    try {
      const res3 = await fetch(
        `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-mukhtasar/${surahNum}.json`
      );
      if (res3.ok) {
        const json3 = await res3.json();
        if (Array.isArray(json3?.ayahs)) {
          const hit = json3.ayahs.find((it) => Number(it.ayah) === ayahNum);
          const clean3 = hit ? stripHtmlTags(hit.text) : '';
          if (clean3) {
            tafsirTextCache.set(key, clean3);
            return clean3;
          }
        }
      }
    } catch (e) {
      // تجاهل
    }

    return 'تعذر جلب نص التفسير المختصر حالياً، تأكد من اتصال الإنترنت ثم أعد المحاولة.';
  }

  // طلب واحد فقط لكل آية حتى لو طلبه التجهيز المسبق وزر الاستماع معاً
  function fetchMukhtasarTafsirText(surahNum, ayahNum) {
    const key = `${surahNum}:${ayahNum}`;
    if (tafsirTextCache.has(key)) {
      return Promise.resolve(tafsirTextCache.get(key));
    }
    if (tafsirTextInflight.has(key)) {
      return tafsirTextInflight.get(key);
    }
    const p = fetchMukhtasarTafsirTextUncached(surahNum, ayahNum);
    tafsirTextInflight.set(key, p);
    const done = () => tafsirTextInflight.delete(key);
    p.then(done, done);
    return p;
  }

  function stripArabicMarksForLength(str) {
    return String(str || '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  let tafsirPlaybackSessionId = 0;
  let tafsirStarting = false;
  let tafsirLoadedUrl = '';
  let tafsirActive = false; // تشغيل تفسير آية بصوت بشري جارٍ الآن
  let tafsirSegmentEnd = null; // ثانية نهاية الآية داخل تسجيل السورة (null = لا حد)

  // مصدر الصوت: تسجيل المفسّر البشري لكامل السورة من mp3quran (واجهة v3 الرسمية: tafasir ثم tafsir)،
  // نفضّل تسجيل د. عبد الله الأسمري ثم تفسير السعدي. لا يوجد أي نطق آلي (لا نطق جهاز ولا TTS) في أي حالة.
  // معرّف عنصر تسجيل الأسمري على archive.org: «المختصر في تفسير القرآن 128 ك ب صوت عبد الله الأسمري و تلاوة صابر عبدالحكم — 114 سورة»
  // الملفات: «001 - سورة الفاتحة - ...mp3» … «114 - سورة الناس - ...mp3» (رقم السورة من ثلاث خانات في أول الاسم)
  const ASMARI_ARCHIVE_ID = '002-2_cccccccccccccccccccccc202105';
  const ARCHIVE_METADATA_URL = `https://archive.org/metadata/${ASMARI_ARCHIVE_ID}`;
  const ARCHIVE_DOWNLOAD_BASE = `https://archive.org/download/${ASMARI_ARCHIVE_ID}/`;
  // مقدمة ثابتة في بداية تسجيل كل سورة (بسملة + اسم السورة): 6 ثوانٍ فقط، لا نسبة من مدة السورة
  // (الخصم بالنسبة كان يقفز ~١٨ دقيقة في السور الطويلة مثل البقرة)
  const TAFSIR_INTRO_SECONDS = 6;
  const MP3QURAN_TAFASIR_LIST_API = 'https://mp3quran.net/api/v3/tafasir?language=ar';
  const MP3QURAN_TAFSIR_API = 'https://mp3quran.net/api/v3/tafsir';
  const TAFSIR_BOOK_PREFERENCE = [/الأسمري|الاسمري/, /السعدي/];
  // وضع صوت التفسير: 'saadi' = تسجيل «تفسير السعدي» (تفسير فقط بلا تلاوة قارئ) من mp3quran، ومكان الآية يُحسب من طول نص تفسير السعدي نفسه.
  // 'asmari' = تسجيل archive.org القديم (فيه تلاوة صابر عبدالحكم ممزوجة بالتفسير، لذلك كان يُسمع قارئ آخر وآية غير المطلوبة).
  const TAFSIR_AUDIO_MODE = 'saadi';
  const SAADI_BOOK_RE = /السعدي|سعدي|saadi|sa'di|sadi/i;
  // نصوص تفسير السعدي (لحساب مكان الآية في التسجيل): نجرّب الاسمين بالترتيب
  const SAADI_TEXT_EDITIONS = ['ar-tafseer-al-saddi', 'ar-tafsir-as-saadi'];
  let tafsirLastPrepError = '';
  // المفسّر يقرأ نص الآية أولاً ثم يشرحها؛ القراءة أبطأ من الشرح لكل حرف فنزيد وزن حروف الآية قليلاً
  const TAFSIR_AYAH_RECITE_WEIGHT = 1.3;
  const TAFSIR_START_TIMEOUT_MS = 30000;
  const tafsirHumanUrlCache = new Map();
  const tafsirKnownDuration = new Map(); // مدة التسجيل بالثواني حين يذكرها archive.org (أدقّ من تقدير عنصر الصوت لملف VBR ضخم)
  let archiveFilesPromise = null;
  const tafsirHumanUrlInflight = new Map();
  const tafsirWeightsCache = new Map();
  let tafsirBookIdPromise = null;

  // جلب JSON: اتصال أصلي (CapacitorHttp) أولاً ثم fetch العادي
  async function fetchJsonSmart(url) {
    const http = getNativeHttpPluginForCatalog();
    if (http && typeof http.get === 'function') {
      try {
        const res = await http.get({
          url,
          headers: { Accept: 'application/json' },
          connectTimeout: 20000,
          readTimeout: 30000
        });
        if (res && typeof res.status === 'number' && res.status >= 200 && res.status < 300 && res.data) {
          return typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
        }
      } catch (e) {
        // نجرّب fetch العادي
      }
    }
    const r = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  }

  // يجمع كل الكائنات المتداخلة (مع اسم المفتاح الأب) لأن شكل استجابة mp3quran قد يكون مصفوفة أو كائناً مفهرساً برقم السورة
  function collectNestedObjects(node, out, parentKey, depth) {
    if (!node || typeof node !== 'object' || depth > 5) return;
    if (Array.isArray(node)) {
      node.forEach((n) => collectNestedObjects(n, out, parentKey, depth + 1));
      return;
    }
    out.push({ obj: node, key: parentKey });
    Object.keys(node).forEach((k) => {
      const v = node[k];
      if (v && typeof v === 'object') collectNestedObjects(v, out, k, depth + 1);
    });
  }

  function resolveHumanTafsirBookId() {
    if (tafsirBookIdPromise) return tafsirBookIdPromise;
    const p = (async () => {
      const json = await fetchJsonSmart(MP3QURAN_TAFASIR_LIST_API);
      const items = [];
      collectNestedObjects(json, items, '', 0);
      const books = items
        .map((it) => it.obj)
        .filter((o) => o && o.id !== undefined && o.id !== null && typeof o.name === 'string' && o.name.trim());
      const prefs = TAFSIR_AUDIO_MODE === 'saadi' ? [SAADI_BOOK_RE] : TAFSIR_BOOK_PREFERENCE;
      for (const re of prefs) {
        const hit = books.find((b) => re.test(`${b.name} ${b.reciter || ''} ${b.reciter_name || ''}`));
        if (hit) return String(hit.id);
      }
      const names = [...new Set(books.map((b) => String(b.name).trim()))].slice(0, 8).join(' | ');
      throw new Error(`لا يوجد تسجيل تفسير السعدي في mp3quran. المتاح: ${names || 'لا شيء'}`);
    })();
    tafsirBookIdPromise = p;
    p.catch(() => {
      if (tafsirBookIdPromise === p) tafsirBookIdPromise = null;
    });
    return p;
  }

  // قائمة ملفات mp3 في عنصر archive.org (طلب واحد للجلسة كلها)
  function loadArchiveAsmariFiles() {
    if (archiveFilesPromise) return archiveFilesPromise;
    const p = (async () => {
      const json = await fetchJsonSmart(ARCHIVE_METADATA_URL);
      const files = Array.isArray(json?.files) ? json.files : [];
      const bySurah = new Map();
      files.forEach((f) => {
        const name = String(f?.name || '');
        if (!/\.mp3$/i.test(name)) return;
        const m = name.match(/(?:^|\/)(\d{3})(?!\d)/);
        if (!m) return;
        const num = Number(m[1]);
        if (num < 1 || num > 114) return;
        const size = Number(f.size) || 0;
        const prev = bySurah.get(num);
        // نفضّل الملف الأصلي (source=original) ثم الأكبر حجماً
        const better =
          !prev ||
          (f.source === 'original' && prev.source !== 'original') ||
          (f.source === prev.source && size > prev.size);
        if (better) bySurah.set(num, { name, size, source: f.source, length: parseFloat(f.length) || 0 });
      });
      if (bySurah.size === 0) throw new Error('لا ملفات mp3 في عنصر archive.org');
      return bySurah;
    })();
    archiveFilesPromise = p;
    p.catch(() => {
      if (archiveFilesPromise === p) archiveFilesPromise = null;
    });
    return p;
  }

  // رابط mp3 لتسجيل تفسير السورة من archive.org (صوت د. عبد الله الأسمري)
  async function resolveArchiveAsmariSurahUrl(surahNum) {
    const files = await loadArchiveAsmariFiles();
    const f = files.get(surahNum);
    if (!f) throw new Error('لا يوجد ملف لهذه السورة في archive.org');
    if (f.length > 0) tafsirKnownDuration.set(surahNum, f.length);
    return ARCHIVE_DOWNLOAD_BASE + f.name.split('/').map(encodeURIComponent).join('/');
  }

  // رابط mp3 لتسجيل تفسير السورة كاملة بصوت المفسّر: archive.org (الأسمري) أولاً ثم mp3quran احتياطاً
  function resolveHumanTafsirSurahUrl(surahNum) {
    if (tafsirHumanUrlCache.has(surahNum)) return Promise.resolve(tafsirHumanUrlCache.get(surahNum));
    if (tafsirHumanUrlInflight.has(surahNum)) return tafsirHumanUrlInflight.get(surahNum);
    const p = (async () => {
      if (TAFSIR_AUDIO_MODE !== 'saadi') {
        try {
          const archiveUrl = await resolveArchiveAsmariSurahUrl(surahNum);
          tafsirHumanUrlCache.set(surahNum, archiveUrl);
          return archiveUrl;
        } catch (archiveErr) {
          // نكمل إلى mp3quran
        }
      }
      const bookId = await resolveHumanTafsirBookId();
      const json = await fetchJsonSmart(
        `${MP3QURAN_TAFSIR_API}?tafsir=${encodeURIComponent(bookId)}&sura=${surahNum}&language=ar`
      );
      const items = [];
      collectNestedObjects(json, items, '', 0);
      const withUrl = items.filter((it) => it.obj && typeof it.obj.url === 'string' && /\.mp3(\?|$)/i.test(it.obj.url));
      const exact =
        withUrl.find((it) => Number(it.obj.sura_id ?? it.obj.sura ?? it.obj.soura_id ?? it.key) === surahNum) ||
        (withUrl.length === 1 ? withUrl[0] : null);
      if (!exact) throw new Error('لا يوجد ملف تفسير لهذه السورة');
      const url = exact.obj.url.trim().replace(/^http:\/\//i, 'https://');
      tafsirHumanUrlCache.set(surahNum, url);
      return url;
    })();
    tafsirHumanUrlInflight.set(surahNum, p);
    const done = () => tafsirHumanUrlInflight.delete(surahNum);
    p.then(done, done);
    return p;
  }

  // وزن كل آية داخل تسجيل السورة = حروف الآية (بوزن القراءة) + حروف تفسيرها المختصر.
  // موضع الآية = نسبة مجموع أوزان الآيات السابقة إلى المجموع الكلي × (مدة التسجيل − مقدمة ثابتة 6 ثوانٍ)، انظر computeSingleAyahAudioBounds.
  async function getTafsirAyahWeights(surahNum) {
    if (tafsirWeightsCache.has(surahNum)) return tafsirWeightsCache.get(surahNum);
    const ayahs = surahNum === currentSurahNum && Array.isArray(currentAyahs) ? currentAyahs.slice() : [];
    if (ayahs.length === 0) throw new Error('آيات السورة غير جاهزة');

    if (TAFSIR_AUDIO_MODE === 'saadi') {
      // السعدي يشرح الآيات مجموعات: نصّ المجموعة يُخزَّن عند أول آية فيها، وبقية آياتها بلا نص (وزن شبه صفري)
      // فيُنسب تفسير أي آية في المجموعة إلى نافذة المجموعة نفسها
      let saadiJson = null;
      let lastErr = null;
      for (const edition of SAADI_TEXT_EDITIONS) {
        try {
          const j = await fetchJsonSmart(`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${edition}/${surahNum}.json`);
          if (Array.isArray(j?.ayahs) && j.ayahs.length > 0) {
            saadiJson = j;
            break;
          }
        } catch (e) {
          lastErr = e;
        }
      }
      if (!saadiJson) throw new Error(`تعذر جلب نص تفسير السعدي لحساب موضع الآية${lastErr ? ` (${lastErr.message})` : ''}`);
      const lenByAyah = new Map();
      saadiJson.ayahs.forEach((it) => {
        lenByAyah.set(Number(it.ayah), stripArabicMarksForLength(stripHtmlTags(it.text)).length);
      });
      const tafWs = ayahs.map((a) => lenByAyah.get(a.numberInSurah) || 0);
      const numbersS = ayahs.map((a) => a.numberInSurah);
      const weightsS = tafWs.map((w) => (w > 0 ? w : 0.01));
      const outS = { weights: weightsS, numbers: numbersS, reciteW: null, tafW: tafWs, mode: 'saadi' };
      tafsirWeightsCache.set(surahNum, outS);
      return outS;
    }

    const tafsirLenByAyah = new Map();
    try {
      const json = await fetchJsonSmart(
        `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-mukhtasar/${surahNum}.json`
      );
      if (Array.isArray(json?.ayahs)) {
        json.ayahs.forEach((it) => {
          tafsirLenByAyah.set(Number(it.ayah), stripArabicMarksForLength(stripHtmlTags(it.text)).length);
        });
      }
    } catch (e) {
      // بلا نص التفسير نعتمد على أطوال الآيات فقط (دقة أقل)
    }

    const reciteW = ayahs.map((a) => stripArabicMarksForLength(a.text).length * TAFSIR_AYAH_RECITE_WEIGHT);
    const tafW = ayahs.map((a) => tafsirLenByAyah.get(a.numberInSurah) || 0);
    const weights = ayahs.map((a, i) => Math.max(1, reciteW[i] + tafW[i]));
    const numbers = ayahs.map((a) => a.numberInSurah);
    const out = { weights, numbers, reciteW, tafW };
    tafsirWeightsCache.set(surahNum, out);
    return out;
  }

  // حدود تفسير آية واحدة داخل تسجيل السورة:
  //  - مقدمة ثابتة 6 ثوانٍ فقط (TAFSIR_INTRO_SECONDS) ثم يُوزَّع باقي التسجيل على الآيات بنسبة أوزانها (لا خصم 12% من مدة السورة)
  //  - البداية تتخطى جزء قراءة نص الآية داخل نافذتها، فيشتغل صوت المفسّر مباشرة
  //  - النهاية = نهاية نافذة هذه الآية وحدها، فيتوقف التشغيل تلقائياً عندها ولا ينتقل للآية التالية
  function computeSingleAyahAudioBounds(weightsInfo, ayahNum, durationSec) {
    let idx = weightsInfo.numbers.indexOf(ayahNum);
    if (idx < 0 || !Number.isFinite(durationSec) || durationSec <= 0) return null;

    if (weightsInfo.mode === 'saadi') {
      // آية بلا نص خاص بها تتبع مجموعتها: نرجع لأقرب آية سابقة لها نص
      while (idx > 0 && !(weightsInfo.tafW[idx] > 0)) idx -= 1;
      const introS = Math.min(TAFSIR_INTRO_SECONDS, durationSec * 0.05);
      const usableS = Math.max(1, durationSec - introS);
      const totalS = weightsInfo.weights.reduce((a, b) => a + b, 0);
      let beforeS = 0;
      for (let i = 0; i < idx; i++) beforeS += weightsInfo.weights[i];
      // نمتد حتى آخر آيات المجموعة (أوزانها شبه صفرية) فتدخل في نافذة المجموعة
      let endIdxW = weightsInfo.weights[idx];
      for (let j = idx + 1; j < weightsInfo.weights.length && !(weightsInfo.tafW[j] > 0); j++) endIdxW += weightsInfo.weights[j];
      const startS = introS + (usableS * beforeS) / totalS;
      const endS = Math.min(durationSec, introS + (usableS * (beforeS + endIdxW)) / totalS);
      if (endS - startS < 1) return { start: Math.max(0, endS - 6), end: Math.min(durationSec, endS + 1), windowStart: startS };
      return { start: startS, end: endS, windowStart: startS };
    }

    const intro = Math.min(TAFSIR_INTRO_SECONDS, durationSec * 0.5);
    const usable = Math.max(1, durationSec - intro);
    const total = weightsInfo.weights.reduce((a, b) => a + b, 0);
    let before = 0;
    for (let i = 0; i < idx; i++) before += weightsInfo.weights[i];

    const weight = weightsInfo.weights[idx];
    const windowStart = intro + (usable * before) / total;
    const windowEnd = Math.min(durationSec, intro + (usable * (before + weight)) / total);
    const span = Math.max(0, windowEnd - windowStart);

    // حصة قراءة الآية من نافذتها؛ إن غاب نص التفسير نقتصر على حصة معتدلة كي لا تضيع النافذة كلها في التخطي
    const reciteW = weightsInfo.reciteW ? weightsInfo.reciteW[idx] : 0;
    const hasTafsirText = weightsInfo.tafW ? weightsInfo.tafW[idx] > 0 : false;
    const reciteShare = hasTafsirText ? Math.min(0.7, reciteW / weight) : 0.35;
    // هامش أمان صغير بعد جزء القراءة: التقدير نسبي بالأوزان فقد يقع قبل نهاية تلاوة القارئ بثوانٍ؛ والهامش يدفع البداية نحو صوت المفسّر
    // بشرط أن تبقى للتفسير مدة كافية (4 ثوانٍ أو نصف النافذة إن كانت أقصر) قبل نهاية الآية
    const margin = Math.min(3, span * 0.1);
    const latestStart = windowEnd - Math.min(4, span * 0.5);
    const start = Math.min(windowStart + span * reciteShare + margin, latestStart);

    return { start, end: windowEnd, windowStart };
  }

  function updateAsmariBtnUI(isPlaying, labelText = TAFSIR_BTN_LABEL) {
    const icon = document.getElementById('asmariBtnIcon');
    const txt = document.getElementById('asmariBtnText');
    if (icon) icon.textContent = isPlaying ? '⏹' : '🔊';
    if (txt) txt.textContent = labelText;
  }

  function stopTafsirAudio() {
    const wasStarting = tafsirStarting;
    tafsirPlaybackSessionId++;
    tafsirStarting = false;
    tafsirActive = false;
    tafsirSegmentEnd = null;

    if (!tafsirAudio.paused) {
      tafsirAudio.pause();
    }
    tafsirAudio.muted = false;
    if (wasStarting && tafsirLoadedUrl) {
      // إلغاء تحميل تسجيل السورة الطويل إن أوقف المستخدم أثناء التجهيز
      try {
        tafsirAudio.removeAttribute('src');
        tafsirAudio.load();
      } catch (e) {
        // تجاهل
      }
      tafsirLoadedUrl = '';
    }
    updateAsmariBtnUI(false);
  }

  // انتظار حدث على عنصر الصوت مع مهلة؛ يرفض عند حدث الخطأ أو انتهاء المهلة
  function waitTafsirAudioEvent(okEvent, timeoutMs) {
    return new Promise((resolve, reject) => {
      let timer = null;
      const cleanup = () => {
        if (timer) clearTimeout(timer);
        tafsirAudio.removeEventListener(okEvent, onOk);
        tafsirAudio.removeEventListener('error', onErr);
      };
      const onOk = () => {
        cleanup();
        resolve();
      };
      const onErr = () => {
        cleanup();
        reject(new Error('audio error'));
      };
      timer = setTimeout(() => {
        cleanup();
        reject(new Error('timeout'));
      }, timeoutMs);
      tafsirAudio.addEventListener(okEvent, onOk);
      tafsirAudio.addEventListener('error', onErr);
    });
  }

  // نهاية الآية: نتوقف عند ثانية النهاية المحسوبة ولا ننتقل لأي آية أخرى
  tafsirAudio.addEventListener('timeupdate', () => {
    if (tafsirActive && tafsirSegmentEnd !== null && tafsirAudio.currentTime >= tafsirSegmentEnd) {
      stopTafsirAudio();
    }
  });
  tafsirAudio.onended = () => {
    stopTafsirAudio();
  };
  tafsirAudio.onerror = () => {
    if (tafsirActive) {
      stopTafsirAudio();
      App.showToast('تعذر تشغيل صوت التفسير حالياً', 'warn');
    }
  };

  // ---------- تفسير السعدي المقطّع (archive.org): كل ملف يغطي مدى آيات محدداً مكتوباً في عنوانه ----------
  // عنوان كل ملف: «قراءة تفسير السعدي – سورة X (n) من الآية (a) إلى الآية (b)». نختار الملف الذي يضم الآية المطلوبة،
  // ثم نحدد موضع الآية داخله بنسبة طول نص السعدي لآيات الملف فقط (مدى صغير فدقته عالية). العنصر لا يغطي كل السور.
  const SAADI_ARCHIVE_ID = 'Tafser-sa3di_up_by_ayoub-islam';
  const SAADI_ARCHIVE_METADATA_URL = `https://archive.org/metadata/${SAADI_ARCHIVE_ID}`;
  const SAADI_ARCHIVE_DOWNLOAD_BASE = `https://archive.org/download/${SAADI_ARCHIVE_ID}/`;
  let saadiChunksPromise = null;

  function normalizeSurahNameKey(name) {
    return String(name || '')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, '')
      .replace(/^ال/, '');
  }

  function arabicDigitsToLatin(str) {
    return String(str || '')
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  }

  function loadSaadiArchiveChunks() {
    if (saadiChunksPromise) return saadiChunksPromise;
    const p = (async () => {
      const json = await fetchJsonSmart(SAADI_ARCHIVE_METADATA_URL);
      const files = Array.isArray(json?.files) ? json.files : [];
      const baseOf = (n) => String(n || '').replace(/\.[A-Za-z0-9]+$/, '').toLowerCase();
      const titleByBase = new Map();
      files.forEach((f) => {
        if (f && f.title) titleByBase.set(baseOf(f.name), String(f.title));
      });
      const keyToSurah = new Map();
      SURAHS_META.forEach((m, i) => keyToSurah.set(normalizeSurahNameKey(m[0]), i + 1));

      const bySurah = new Map();
      const seen = new Set();
      const re = /سورة\s+(.+?)\s*\(\s*\d+\s*\)\s*من\s+الآية\s*\(\s*(\d+)\s*\)\s*إلى\s+الآية\s*\(\s*(\d+)\s*\)/;
      files.forEach((f) => {
        const name = String(f?.name || '');
        if (!/\.mp3$/i.test(name) || seen.has(name)) return;
        const title = arabicDigitsToLatin(f.title || titleByBase.get(baseOf(name)) || '');
        const m = title.match(re);
        if (!m) return;
        const surah = keyToSurah.get(normalizeSurahNameKey(m[1]));
        if (!surah) return;
        seen.add(name);
        const list = bySurah.get(surah) || [];
        list.push({ name, surah, from: Number(m[2]), to: Number(m[3]), length: parseFloat(f.length) || 0 });
        bySurah.set(surah, list);
      });
      if (bySurah.size === 0) throw new Error('لم أجد ملفات تفسير السعدي المقطّعة في archive.org');
      return bySurah;
    })();
    saadiChunksPromise = p;
    p.catch(() => {
      if (saadiChunksPromise === p) saadiChunksPromise = null;
    });
    return p;
  }

  async function prepareSaadiChunk(surahNum, ayahNum) {
    const bySurah = await loadSaadiArchiveChunks();
    const list = bySurah.get(surahNum) || [];
    const chunk = list.find((c) => ayahNum >= c.from && ayahNum <= c.to);
    if (!chunk) {
      throw new Error(
        list.length
          ? `تسجيل السعدي لهذه السورة لا يغطي الآية ${ayahNum}`
          : 'تسجيل تفسير السعدي الصوتي غير متوفر لهذه السورة حالياً (المصدر يغطي بعض السور فقط)'
      );
    }
    const full = await getTafsirAyahWeights(surahNum);
    const keep = [];
    full.numbers.forEach((n, i) => {
      if (n >= chunk.from && n <= chunk.to) keep.push(i);
    });
    if (keep.length === 0) throw new Error('آيات مدى التسجيل غير موجودة في السورة');
    const weightsInfo = {
      mode: 'saadi',
      numbers: keep.map((i) => full.numbers[i]),
      weights: keep.map((i) => full.weights[i]),
      tafW: keep.map((i) => full.tafW[i]),
      reciteW: null
    };
    const url = SAADI_ARCHIVE_DOWNLOAD_BASE + chunk.name.split('/').map(encodeURIComponent).join('/');
    return { url, weightsInfo, knownDuration: chunk.length > 0 ? chunk.length : 0 };
  }

  // تجهيز مسبق (يُستدعى عند الضغط المطول وعند فتح البطاقة): نص تفسير الآية + رابط تسجيل السورة + أوزان الآيات
  // يُرجع null إن تعذّر مصدر صوتي بشري (ولا يوجد أي بديل آلي)
  function ensureTafsirPrepared(surahNum, ayahNum) {
    if (TAFSIR_AUDIO_MODE === 'saadi') {
      return prepareSaadiChunk(surahNum, ayahNum)
        .then((r) => {
          tafsirLastPrepError = '';
          return r;
        })
        .catch((e) => {
          tafsirLastPrepError = (e && e.message) || '';
          return null;
        });
    }
    return Promise.all([
      resolveHumanTafsirSurahUrl(surahNum),
      getTafsirAyahWeights(surahNum),
      fetchMukhtasarTafsirText(surahNum, ayahNum).catch(() => '')
    ])
      .then(([url, weightsInfo]) => {
        tafsirLastPrepError = '';
        return { url, weightsInfo };
      })
      .catch((e) => {
        tafsirLastPrepError = (e && e.message) || '';
        return null;
      });
  }

  async function playHumanTafsirForAyah(sessionId, surahNum, ayahNum, prepared) {
    tafsirAudio.muted = false;
    try { tafsirAudio.volume = 1; } catch (e) { /* تجاهل */ }
    tafsirLoadedUrl = prepared.url;
    tafsirAudio.src = prepared.url;
    tafsirAudio.load();
    await waitTafsirAudioEvent('loadedmetadata', TAFSIR_START_TIMEOUT_MS);
    if (sessionId !== tafsirPlaybackSessionId) return;

    const elementDur = tafsirAudio.duration;
    const dur = prepared.knownDuration || tafsirKnownDuration.get(surahNum) || elementDur;
    if (!Number.isFinite(dur) || dur <= 0) throw new Error('مدة التسجيل غير معروفة');
    const win = computeSingleAyahAudioBounds(prepared.weightsInfo, ayahNum, dur);
    if (!win) throw new Error('الآية غير موجودة في السورة');

    const seeked = waitTafsirAudioEvent('seeked', TAFSIR_START_TIMEOUT_MS);
    tafsirAudio.currentTime = win.start;
    await seeked;
    if (sessionId !== tafsirPlaybackSessionId) return;
    // الخادم الذي لا يدعم القفز (Range) يعيدنا لبداية السورة: لا نشغّل تفسير آية خاطئة
    if (Math.abs(tafsirAudio.currentTime - win.start) > 8) throw new Error('القفز داخل التسجيل غير مدعوم');

    tafsirSegmentEnd = win.end;
    tafsirActive = true;
    await tafsirAudio.play();
    if (sessionId !== tafsirPlaybackSessionId) return;
    tafsirStarting = false;
    updateAsmariBtnUI(true, '⏹ إيقاف تفسير الآية');
  }

  // forceStart === true (الضغط المطول): يبدأ التفسير دائماً ولا يعمل كزر تبديل/إيقاف أبداً
  // (زر "استماع" يمرّر حدث النقر لا true، فيبقى سلوكه تبديلاً كالسابق)
  async function toggleAsmariTafsirAudio(forceStart) {
    const mustStart = forceStart === true;

    if (!mustStart && (tafsirStarting || tafsirActive || !tafsirAudio.paused)) {
      stopTafsirAudio();
      return;
    }

    // لا يُسمع صوت أي قارئ قبل التفسير: نوقف تلاوة القارئ تماماً قبل أي تشغيل
    if (!quranAudio.paused) quranAudio.pause();

    const sessionId = ++tafsirPlaybackSessionId;
    const targetSurah = activeTafsirSurah;
    const targetAyah = activeTafsirAyahNum;

    tafsirStarting = true;
    tafsirActive = false;
    tafsirSegmentEnd = null;
    if (!tafsirAudio.paused) tafsirAudio.pause();
    updateAsmariBtnUI(true, 'جاري تجهيز تفسير الآية...');

    try {
      const prepared = await ensureTafsirPrepared(targetSurah, targetAyah);
      if (sessionId !== tafsirPlaybackSessionId) return;
      if (!prepared) {
        tafsirStarting = false;
        updateAsmariBtnUI(false);
        App.showToast(
          tafsirLastPrepError
            ? `تعذر تجهيز صوت التفسير: ${tafsirLastPrepError}`
            : 'لا يتوفر تسجيل صوتي بشري لتفسير هذه الآية حالياً، تأكد من الإنترنت ثم أعد المحاولة',
          'warn'
        );
        return;
      }
      await playHumanTafsirForAyah(sessionId, targetSurah, targetAyah, prepared);
    } catch (err) {
      if (sessionId !== tafsirPlaybackSessionId) return;
      stopTafsirAudio();
      App.showToast('تعذر تشغيل صوت التفسير حالياً', 'warn');
    }
  }

  // ---------- فتح قفل التشغيل التلقائي لعنصر صوت التفسير من أول لمسة ----------
  // الضغط المطول يشغّل الصوت من مؤقت لا من حدث لمس مباشر، وقد يمنعه WebView على عنصر لم يُشغَّل بلمسة من قبل.
  // عند أول لمسة حقيقية في التطبيق نشغّل العنصر نفسه صامتاً لحظة بملف صامت ثم نوقفه، فيصبح مفتوحاً للتشغيل لاحقاً.
  let tafsirAudioUnlocked = false;
  const TAFSIR_UNLOCK_EVENTS = ['touchend', 'pointerup', 'click', 'keydown'];

  function buildSilentTafsirWavUrl() {
    const sampleRate = 8000;
    const samples = 800;
    const buffer = new ArrayBuffer(44 + samples * 2);
    const view = new DataView(buffer);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + samples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, samples * 2, true);
    return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
  }

  function installTafsirAudioUnlock() {
    if (tafsirAudioUnlocked) return;
    const onGesture = () => {
      if (tafsirAudioUnlocked) return;
      tafsirAudioUnlocked = true;
      TAFSIR_UNLOCK_EVENTS.forEach((ev) => document.removeEventListener(ev, onGesture, true));

      // إن كان العنصر مستعملاً أصلاً (بطاقة مفتوحة أو ملف محمّل أو تشغيل جارٍ) فلا نلمسه
      if (tafsirOpen || tafsirStarting || tafsirLoadedUrl || !tafsirAudio.paused) return;

      try {
        const silentUrl = buildSilentTafsirWavUrl();
        tafsirAudio.muted = true;
        tafsirAudio.src = silentUrl;
        const p = tafsirAudio.play();
        const finish = () => {
          // لا نعيد ضبط العنصر إن بدأ التفسير فعلاً في هذه الأثناء
          if (tafsirOpen || tafsirStarting || tafsirLoadedUrl) return;
          try { tafsirAudio.pause(); } catch (e) { /* تجاهل */ }
          tafsirAudio.muted = false;
        };
        if (p && typeof p.then === 'function') {
          p.then(finish).catch(() => {
            if (!tafsirOpen && !tafsirStarting && !tafsirLoadedUrl) tafsirAudio.muted = false;
          });
        }
      } catch (e) {
        tafsirAudio.muted = false;
      }
    };
    TAFSIR_UNLOCK_EVENTS.forEach((ev) => document.addEventListener(ev, onGesture, true));
  }

  // autoPlayTafsir = true (الضغط المطول على آية): يشتغل صوت المفسر فوراً لهذه الآية وحدها ثم يتوقف عند نهايتها
  async function openTafsirForAyah(ayahIndex, autoPlayTafsir = false) {
    const ayah = currentAyahs[ayahIndex];
    if (!ayah) return;

    wasPlayingBeforeTafsir = !quranAudio.paused;
    if (!quranAudio.paused) {
      quranAudio.pause();
    }
    stopTafsirAudio();

    tafsirOpen = true;
    activeTafsirSurah = currentSurahNum;
    activeTafsirAyahNum = ayah.numberInSurah;
    activeTafsirText = '';
    updateAsmariBtnUI(false);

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

    // تجهيز نص تفسير الآية وأول مقطع صوتي مسبقاً في الخلفية ليبدأ التشغيل فوراً عند الضغط على الزر
    ensureTafsirPrepared(currentSurahNum, ayah.numberInSurah).catch(() => {});

    // الضغط المطول: تشغيل تفسير هذه الآية مباشرة دون أي صوت قارئ قبله (قارئ التلاوة أُوقف أعلاه)
    if (autoPlayTafsir) {
      toggleAsmariTafsirAudio(true);
    }

    const tafsirText = await fetchMukhtasarTafsirText(currentSurahNum, ayah.numberInSurah);
    activeTafsirText = tafsirText;
    if (tafsirOpen && bodyEl) {
      bodyEl.textContent = tafsirText;
    }
  }

  function closeTafsirSheet() {
    if (!tafsirOpen) return;
    tafsirOpen = false;
    stopTafsirAudio();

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

    const localKey = `mihrab_uthmani_v5_${surahNum}`;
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
        // تجاهل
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

  async function fetchAlQuranAudioList(surahNum, editionId) {
    const key = `${surahNum}_${editionId}`;
    if (alquranAudioCache.has(key)) {
      return alquranAudioCache.get(key);
    }
    const res = await fetch(`${API_BASE}/surah/${surahNum}/${encodeURIComponent(editionId)}`);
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

  async function attachReciterAudioToItems(textItems, surahNum, reciterId) {
    const reciter = getReciterObj(reciterId);

    if (reciter.source === 'everyayah') {
      return textItems.map((item) => ({
        ...item,
        isFullSurahAudio: false,
        audio: buildEveryAyahUrl(reciter.folder, surahNum, item.numberInSurah)
      }));
    }

    if (reciter.source === 'mp3quran') {
      const availableSurahs = parseMp3QuranSurahList(reciter.surahList);
      const hasSurah = !availableSurahs || availableSurahs.has(Number(surahNum));
      const surahUrl = hasSurah ? buildMp3QuranSurahUrl(reciter.server, surahNum) : '';
      return textItems.map((item) => ({
        ...item,
        isFullSurahAudio: true,
        audio: surahUrl
      }));
    }

    const rawId = reciter.rawId || reciter.id.replace(/^aq\./, '');
    try {
      const audioUrls = await fetchAlQuranAudioList(surahNum, rawId);
      return textItems.map((item, i) => ({
        ...item,
        isFullSurahAudio: false,
        audio: audioUrls[i] || ''
      }));
    } catch (e) {
      return textItems.map((item) => ({
        ...item,
        isFullSurahAudio: false,
        audio: buildEveryAyahUrl('Alafasy_128kbps', surahNum, item.numberInSurah)
      }));
    }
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

      let lpTimer = null;
      let prepTimer = null;
      let startX = 0;
      let startY = 0;

      span.addEventListener('pointerdown', (e) => {
        startX = e.clientX;
        startY = e.clientY;
        if (lpTimer) clearTimeout(lpTimer);
        // أثناء استمرار الضغط (قبل اكتمال المدة) نجهّز ملف صوت المفسر وحدود هذه الآية، فيبدأ فور اكتمال الضغط بلا انتظار
        if (prepTimer) clearTimeout(prepTimer);
        prepTimer = setTimeout(() => {
          prepTimer = null;
          if (tafsirOpen || tafsirStarting || !tafsirAudio.paused) return;
          ensureTafsirPrepared(currentSurahNum, ayah.numberInSurah).catch(() => {});
        }, 450);
        lpTimer = setTimeout(() => {
          lpTimer = null;
          suppressNextTapToggle = true;
          if (navigator.vibrate) navigator.vibrate(40);
          openTafsirForAyah(ayahIdx, true);
        }, 1500);
      });

      span.addEventListener('pointermove', (e) => {
        if (lpTimer && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
          clearTimeout(lpTimer);
          lpTimer = null;
          if (prepTimer) {
            clearTimeout(prepTimer);
            prepTimer = null;
          }
        }
      });

      ['pointerup', 'pointercancel'].forEach((evName) => {
        span.addEventListener(evName, () => {
          if (lpTimer) {
            clearTimeout(lpTimer);
            lpTimer = null;
          }
          if (prepTimer) {
            clearTimeout(prepTimer);
            prepTimer = null;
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
        const paperEl = document.getElementById('mushafPaper');
        if (paperEl) paperEl.scrollTo({ top: 0, behavior: 'smooth' });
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
      const textItems = await fetchUthmaniSurahText(currentSurahNum);
      currentAyahs = await attachReciterAudioToItems(textItems, currentSurahNum, currentReciterId);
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

    if (ayah.audio && currentQuranSrc !== ayah.audio) {
      quranAudio.src = ayah.audio;
      currentQuranSrc = ayah.audio;
    } else if (pendingSeekTime > 0 && quranAudio.readyState >= 1) {
      quranAudio.currentTime = Math.min(pendingSeekTime, quranAudio.duration || pendingSeekTime);
      pendingSeekTime = 0;
    }

    const nextAyah = currentAyahs[index + 1];
    if (nextAyah && !nextAyah.isFullSurahAudio && nextAyah.audio) {
      preloadAudio.src = nextAyah.audio;
    }

    highlightActiveAyahOnPage(index, false);
  }

  async function playAyahAtIndex(index, startSecond = 0, allowAutoScrollNow = true) {
    if (!currentAyahs[index]) return;

    stopDailyAudio();
    stopTafsirAudio();
    if (window.MihrabIbadah && typeof window.MihrabIbadah.stopAdhanPreview === 'function') {
      window.MihrabIbadah.stopAdhanPreview();
    }

    const ayah = currentAyahs[index];
    if (!ayah.audio) {
      App.showToast('لا يتوفر ملف صوتي لهذه الآية/السورة عند هذا القارئ حالياً', 'warn');
      return;
    }

    activeAyahIndex = index;
    pendingSeekTime = Number(startSecond) || 0;
    pendingFullSurahAyahIndex = -1;

    // تلاوة كاملة للسورة: عند اختيار آية معيّنة نقفز إلى بدايتها بدل البدء من أول السورة
    const isSameFullSource = ayah.isFullSurahAudio && currentQuranSrc === ayah.audio;
    let fullSurahJumpNow = -1;
    if (ayah.isFullSurahAudio && pendingSeekTime === 0 && index > 0) {
      if (isSameFullSource && Number.isFinite(quranAudio.duration) && quranAudio.duration > 0 && quranAudio.readyState >= 1) {
        fullSurahJumpNow = getFullSurahAyahStartSecond(index, quranAudio.duration);
      } else {
        pendingFullSurahAyahIndex = index;
      }
    } else if (ayah.isFullSurahAudio && pendingSeekTime === 0 && index === 0 && isSameFullSource && quranAudio.readyState >= 1) {
      fullSurahJumpNow = 0;
    }

    const targetPageIdx = findPageIndexForAyah(index);
    if (targetPageIdx !== currentPageIndex) {
      renderMushafPage(targetPageIdx, true);
    }

    const nowLabel = document.getElementById('playerNowPlaying');
    if (nowLabel) {
      nowLabel.textContent = ayah.isFullSurahAudio
        ? `سورة ${SURAHS_META[currentSurahNum - 1][0]} (تلاوة كاملة)`
        : `سورة ${SURAHS_META[currentSurahNum - 1][0]} • ${App.toArabicDigits(ayah.numberInSurah)}`;
    }

    highlightActiveAyahOnPage(index, allowAutoScrollNow);

    if (currentQuranSrc !== ayah.audio) {
      quranAudio.src = ayah.audio;
      currentQuranSrc = ayah.audio;
    }

    if (fullSurahJumpNow >= 0) {
      try {
        quranAudio.currentTime = Math.min(fullSurahJumpNow, Math.max(0, (quranAudio.duration || fullSurahJumpNow) - 0.3));
      } catch (e) { /* تجاهل */ }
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
      // انقطاع التشغيل لأن مصدراً أحدث (قارئ/آية جديدة) حل محله: ليس خطأً حقيقياً
      if (err && err.name === 'AbortError') return;
      updatePlayerIcons(false);
      showReadingBarsFor5Sec();
      App.showToast('اضغط على زر التشغيل لبدء الصوت', 'warn');
    }

    const nextAyah = currentAyahs[index + 1];
    if (nextAyah && !nextAyah.isFullSurahAudio && nextAyah.audio) {
      preloadAudio.src = nextAyah.audio;
    }
  }

  // ==================== مزامنة التظليل والتمرير مع التلاوة الكاملة للسورة (القراء الجدد) ====================
  // القراء القدامى (everyayah) لكل آية ملف مستقل فتتغير الآية المظلّلة عند انتهاء ملفها.
  // القراء الجدد (mp3quran) لهم ملف واحد للسورة كلها، فنحدد الآية الحالية من زمن التشغيل:
  //   1) توقيتات الآيات الرسمية من mp3quran إن توفرت وصحّت (دقيقة)
  //   2) وإلا تقدير بنسبة طول حروف كل آية (تقريبي)
  function getMp3QuranReciterNumericId(reciterId) {
    const m = String(reciterId || '').match(/^mp3q\.(\d+)_/);
    return m ? m[1] : '';
  }

  function buildEstimatedAyahBounds(duration) {
    const key = `${currentSurahNum}|${currentReciterId}|${Math.round(duration)}|${currentAyahs.length}`;
    if (fullSurahEstimateCache && fullSurahEstimateCache.key === key) {
      return fullSurahEstimateCache.bounds;
    }

    const hasBasmalaIntro = currentSurahNum !== 1 && currentSurahNum !== 9;
    const introSec = hasBasmalaIntro ? Math.min(6, duration * 0.04) : 0;
    const outroSec = Math.min(4, duration * 0.01);
    const content = Math.max(1, duration - introSec - outroSec);

    const weights = currentAyahs.map((a) => Math.max(1, stripArabicMarksForLength(a.text).replace(/\s/g, '').length) + 6);
    const total = weights.reduce((s, w) => s + w, 0) || 1;

    const bounds = [];
    let acc = 0;
    for (let i = 0; i < weights.length; i++) {
      bounds.push(i === 0 ? 0 : introSec + (acc / total) * content);
      acc += weights[i];
    }

    fullSurahEstimateCache = { key, bounds };
    return bounds;
  }

  function getFullSurahBounds(duration) {
    if (
      fullSurahTimingTable &&
      fullSurahTimingTable.surah === currentSurahNum &&
      fullSurahTimingTable.reciterId === currentReciterId &&
      fullSurahTimingTable.bounds.length === currentAyahs.length
    ) {
      return fullSurahTimingTable.bounds;
    }
    return buildEstimatedAyahBounds(duration);
  }

  function computeFullSurahAyahIndex(currentTime, duration) {
    const bounds = getFullSurahBounds(duration);
    let idx = 0;
    for (let i = 0; i < bounds.length; i++) {
      if (currentTime + 0.05 >= bounds[i]) idx = i;
      else break;
    }
    return idx;
  }

  function getFullSurahAyahStartSecond(ayahIndex, duration) {
    const bounds = getFullSurahBounds(duration);
    const start = bounds[ayahIndex];
    return Number.isFinite(start) ? Math.max(0, start) : 0;
  }

  // يحوّل ردّ توقيتات mp3quran إلى بداية كل آية بالثواني؛ يرفض أي بيانات لا تنطبق على مدة الملف الفعلي
  function parseAyahTimingPayload(json, totalAyahs, duration) {
    const rows = Array.isArray(json) ? json : Array.isArray(json && json.ayat_timing) ? json.ayat_timing : null;
    if (!rows || rows.length === 0) return null;

    const startMap = new Map();
    let maxEnd = 0;
    rows.forEach((row) => {
      if (!row) return;
      const ayah = Number(row.ayah);
      const st = Number(row.start_time);
      const en = Number(row.end_time);
      if (!Number.isFinite(ayah) || !Number.isFinite(st) || !Number.isFinite(en)) return;
      if (ayah >= 1 && ayah <= totalAyahs) startMap.set(ayah, st);
      if (en > maxEnd) maxEnd = en;
    });
    if (startMap.size !== totalAyahs || maxEnd <= 0) return null;

    // الوحدة: ملّي ثانية أم ثوانٍ؟
    const divisor = maxEnd / duration > 20 ? 1000 : 1;
    const lastEndSec = maxEnd / divisor;
    if (lastEndSec < duration * 0.8 || lastEndSec > duration * 1.12) return null;

    const bounds = [];
    let prev = -1;
    for (let a = 1; a <= totalAyahs; a++) {
      const sec = startMap.get(a) / divisor;
      if (sec < prev) return null;
      prev = sec;
      bounds.push(a === 1 ? 0 : sec);
    }
    return bounds;
  }

  async function ensureFullSurahTimings() {
    const active = currentAyahs[Math.max(0, activeAyahIndex)];
    if (!active || !active.isFullSurahAudio) return;
    const reciter = getReciterObj(currentReciterId);
    if (!reciter || reciter.source !== 'mp3quran') return;
    const numericId = getMp3QuranReciterNumericId(reciter.id);
    const duration = quranAudio.duration;
    if (!numericId || !Number.isFinite(duration) || duration <= 0) return;

    const surah = currentSurahNum;
    const reciterId = currentReciterId;
    const totalAyahs = currentAyahs.length;
    if (
      fullSurahTimingTable &&
      fullSurahTimingTable.surah === surah &&
      fullSurahTimingTable.reciterId === reciterId &&
      fullSurahTimingTable.bounds.length === totalAyahs
    ) {
      return;
    }

    const cacheKey = `${numericId}|${surah}|${Math.round(duration)}`;
    if (ayahTimingRequestKey === cacheKey) return;
    ayahTimingRequestKey = cacheKey;

    let bounds = ayahTimingFetchCache.get(cacheKey);
    if (bounds === undefined) {
      bounds = null;
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 10000);
        try {
          const timingUrl = `https://mp3quran.net/api/v3/ayat_timing?surah=${surah}&read=${encodeURIComponent(numericId)}`;
          let gotResponse = false;
          let timingJson = null;
          try {
            const res = await fetch(timingUrl, { signal: controller.signal });
            gotResponse = true;
            if (res.ok) timingJson = await res.json();
          } catch (webErr) {
            timingJson = null;
          }
          // اتصال أصلي عبر CapacitorHttp عند تعذّر fetch (قيود CORS في WebView أندرويد) كي يعمل التظليل الدقيق
          if (!timingJson && !gotResponse) {
            const http = getNativeHttpPluginForCatalog();
            if (http && typeof http.get === 'function') {
              try {
                const nres = await http.get({
                  url: timingUrl,
                  headers: { Accept: 'application/json' },
                  connectTimeout: 10000,
                  readTimeout: 10000
                });
                if (nres && typeof nres.status === 'number') {
                  gotResponse = true;
                  if (nres.status >= 200 && nres.status < 300) {
                    timingJson = typeof nres.data === 'string' ? JSON.parse(nres.data) : nres.data;
                  }
                }
              } catch (nativeErr) {
                timingJson = null;
              }
            }
          }
          if (!gotResponse) throw new Error('timing network error');
          if (timingJson) bounds = parseAyahTimingPayload(timingJson, totalAyahs, duration);
        } finally {
          clearTimeout(timer);
        }
        ayahTimingFetchCache.set(cacheKey, bounds);
      } catch (e) {
        // خطأ شبكة مؤقت: لا نخزّن نتيجة سلبية، ونبقى على التقدير حالياً
        ayahTimingRequestKey = '';
        return;
      }
    }

    if (!bounds) return;
    if (surah !== currentSurahNum || reciterId !== currentReciterId || totalAyahs !== currentAyahs.length) return;
    fullSurahTimingTable = { surah, reciterId, bounds };
    syncFullSurahHighlight();
  }

  // يحدّث الآية المظلّلة والتمرير حسب زمن التشغيل الحالي (للتلاوة الكاملة فقط)
  function syncFullSurahHighlight() {
    if (tafsirOpen) return;
    const current = currentAyahs[activeAyahIndex];
    if (!current || !current.isFullSurahAudio) return;

    const duration = quranAudio.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;

    const idx = computeFullSurahAyahIndex(quranAudio.currentTime || 0, duration);
    if (idx === activeAyahIndex || !currentAyahs[idx]) return;

    activeAyahIndex = idx;
    if (!isReadingSurahMode) return;
    const pageIdx = findPageIndexForAyah(idx);
    if (pageIdx !== currentPageIndex) {
      renderMushafPage(pageIdx, true);
    }
    highlightActiveAyahOnPage(idx, true);
  }

  function setupQuranAudioEvents() {
    quranAudio.addEventListener('loadedmetadata', () => {
      const durEl = document.getElementById('playerDuration');
      if (durEl) durEl.textContent = App.formatSeconds(quranAudio.duration);

      if (pendingSeekTime > 0 && Number.isFinite(quranAudio.duration)) {
        quranAudio.currentTime = Math.min(pendingSeekTime, Math.max(0, quranAudio.duration - 0.3));
        pendingSeekTime = 0;
        pendingApproxFraction = null;
        pendingFullSurahAyahIndex = -1;
      } else if (
        pendingFullSurahAyahIndex > 0 &&
        Number.isFinite(quranAudio.duration) &&
        quranAudio.duration > 0
      ) {
        // قفزة لبداية الآية المطلوبة في التلاوة الكاملة (بالتوقيتات الرسمية إن توفرت وإلا بالتقدير)
        const jumpTo = getFullSurahAyahStartSecond(pendingFullSurahAyahIndex, quranAudio.duration);
        pendingFullSurahAyahIndex = -1;
        pendingApproxFraction = null;
        quranAudio.currentTime = Math.min(jumpTo, Math.max(0, quranAudio.duration - 0.3));
      } else if (
        pendingApproxFraction !== null &&
        Number.isFinite(quranAudio.duration) &&
        quranAudio.duration > 0
      ) {
        const frac = pendingApproxFraction;
        pendingApproxFraction = null;
        quranAudio.currentTime = Math.min(
          Math.max(0, quranAudio.duration * frac),
          Math.max(0, quranAudio.duration - 0.3)
        );
      }

      ensureFullSurahTimings();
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

      syncFullSurahHighlight();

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
      const activeAyah = currentAyahs[activeAyahIndex];
      const nextIdx = activeAyahIndex + 1;

      if (activeAyah && !activeAyah.isFullSurahAudio && nextIdx < currentAyahs.length) {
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

  // ==================== 2. فهرس السور وتحديث صوت القارئ فوراً ====================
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

  function escapeReciterHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateFullRecitersSelect() {
    const sel = document.getElementById('reciterSelect');
    if (!sel) return;
    if (!RECITERS_LIST.some((r) => r.id === currentReciterId)) {
      currentReciterId = RECITERS_LIST[0].id;
    }
    sel.innerHTML = RECITERS_LIST.map(
      (r) => `<option value="${escapeReciterHtml(r.id)}">${escapeReciterHtml(r.name)}</option>`
    ).join('');
    sel.value = currentReciterId;

    const label = document.querySelector('label[for="reciterSelect"]');
    if (label) {
      label.textContent = `القائمة الكاملة للقراء (${App.toArabicDigits(RECITERS_LIST.length)} قارئاً)`;
    }
    const searchLabel = document.querySelector('label[for="reciterSearchInput"]');
    if (searchLabel) {
      searchLabel.textContent = `بحث عن القارئ (${App.toArabicDigits(RECITERS_LIST.length)} قارئاً)`;
    }
  }

  async function selectNewReciterAndPlayImmediately(newReciterId) {
    if (!newReciterId) return;

    // رمز التبديل: يلغي أي تبديل أقدم ما زال ينتظر الشبكة حتى لا يعلو صوت القارئ القديم
    const switchToken = ++reciterSwitchToken;

    // تحديث currentReciterId وحفظه، ثم إيقاف الصوت القديم فوراً وتصفير مصدره المتتبَّع
    currentReciterId = newReciterId;
    App.storage.set('mihrab_reciter', currentReciterId);

    quranAudio.pause();
    currentQuranSrc = '';
    pendingApproxFraction = null;
    preloadAudio.removeAttribute('src');
    stopDailyAudio();

    const sel = document.getElementById('reciterSelect');
    if (sel) sel.value = currentReciterId;

    const reciterObj = getReciterObj(currentReciterId);
    App.showToast(`جاري التشغيل بصوت: ${reciterObj.name}`, 'success');

    const keepIndex = Math.max(0, activeAyahIndex);

    // إذا كانت السورة الحالية محملة في الذاكرة نحدث روابط الصوت ونشغل الآية الحالية فوراً دون مسح الشاشة
    if (currentAyahs.length > 0) {
      enterReadingMode();
      const updatedAyahs = await attachReciterAudioToItems(currentAyahs, currentSurahNum, currentReciterId);
      if (switchToken !== reciterSwitchToken) return;
      currentAyahs = updatedAyahs;

      // قارئ بتلاوة سورة كاملة: لا توجد ملفات منفصلة للآيات، فنقفز إلى موضع الآية الحالية تقريباً
      const targetAyah = currentAyahs[keepIndex];
      if (targetAyah && targetAyah.isFullSurahAudio && keepIndex > 0) {
        pendingApproxFraction = estimateAyahStartFraction(keepIndex);
      }

      await playAyahAtIndex(keepIndex, 0, true);
    } else {
      await loadSurah(currentSurahNum, {
        targetAyahIndex: keepIndex,
        targetSecond: 0,
        autoPlay: true,
        scrollToTarget: true,
        openReader: true
      });
    }

    if (switchToken !== reciterSwitchToken) return;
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

    // المكتبة العالمية (MP3Quran): تُجلب تلقائياً مرة واحدة عند أول كتابة، وتظهر نتائجها هنا فوراً بلا فتح أي لوحة
    let globalMatches = [];
    if (globalCatalog) {
      const known = new Set(RECITERS_LIST.map((r) => r.id));
      globalMatches = searchGlobalCatalogRows(globalCatalog, trimmed)
        .filter((row) => !known.has(row.id))
        .slice(0, 40);
    } else if (Date.now() - globalCatalogAutoTryAt > 20000) {
      globalCatalogAutoTryAt = Date.now();
      fetchGlobalCatalog()
        .then(() => {
          const inp = document.getElementById('reciterSearchInput');
          if (inp && inp.value.trim()) renderReciterSearchResults(inp.value);
        })
        .catch(() => {});
    }

    box.classList.remove('hidden');
    if (matches.length === 0 && globalMatches.length === 0) {
      box.innerHTML = globalCatalog
        ? '<div class="reciter-result-item">لا يوجد قارئ مطابق — جرب كلمة واحدة من الاسم</div>'
        : '<div class="reciter-result-item">جاري البحث في مكتبة MP3Quran (250+ قارئ)...</div>';
      return;
    }

    box.innerHTML = '';
    const frag = document.createDocumentFragment();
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
      frag.appendChild(btn);
    });

    // قراء المكتبة العالمية غير الموجودين في القائمة: ضغطة واحدة تضيفهم لقائمتك الدائمة وتشغّلهم فوراً
    globalMatches.forEach((row) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'reciter-result-item';
      btn.textContent = `➕ ${row.reciterName}${row.moshafName ? ` (${row.moshafName})` : ''} — من المكتبة العالمية`;
      btn.addEventListener('click', () => {
        const input = document.getElementById('reciterSearchInput');
        if (input) input.blur();
        box.classList.add('hidden');
        addGlobalReciterToPermanentList(row);
        App.showToast(`تمت إضافة ${row.reciterName} إلى قائمتك الدائمة`, 'success');
        selectNewReciterAndPlayImmediately(row.id);
      });
      frag.appendChild(btn);
    });
    box.appendChild(frag);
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

    const btnEnterLandscape = document.getElementById('btnEnterQuranLandscape');
    if (btnEnterLandscape) {
      btnEnterLandscape.addEventListener('click', (e) => {
        e.stopPropagation();
        enterLandscapeMode();
      });
    }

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

    const tafsirBackdrop = document.getElementById('tafsirBackdrop');
    const btnCloseTafsir = document.getElementById('btnCloseTafsirSheet');
    const btnAsmari = document.getElementById('btnListenAsmariTafsir');

    if (tafsirBackdrop) tafsirBackdrop.addEventListener('click', closeTafsirSheet);
    if (btnCloseTafsir) btnCloseTafsir.addEventListener('click', closeTafsirSheet);
    if (btnAsmari) btnAsmari.addEventListener('click', toggleAsmariTafsirAudio);
    installTafsirAudioUnlock();

    const btnHomeMomResume = document.getElementById('btnHomeMomResume');
    if (btnHomeMomResume) {
      btnHomeMomResume.addEventListener('click', () => resumeSavedPosition(true));
    }

    const btnResumeSaved = document.getElementById('btnResumeSavedAyah');
    if (btnResumeSaved) {
      btnResumeSaved.addEventListener('click', () => resumeSavedPosition(false));
    }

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
        stopTafsirAudio();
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

  // ==================== إضافة قارئ من المكتبة العالمية (MP3Quran) — بحث حي بلا تنزيل أي ملف ====================
  let globalCatalog = null; // في الذاكرة فقط، لا يُحفظ على الجهاز
  let globalCatalogPromise = null;
  let globalCatalogFromCache = false;
  let globalCatalogAutoTryAt = 0;
  let globalPanelStylesInjected = false;

  function injectGlobalReciterStyles() {
    if (globalPanelStylesInjected) return;
    globalPanelStylesInjected = true;
    const st = document.createElement('style');
    st.id = 'globalReciterStyles';
    st.textContent = `
      .global-reciter-open-btn{width:100%;margin:10px 0 4px;padding:12px 14px;border-radius:14px;border:1px solid var(--border-gold, rgba(212,175,55,.5));background:var(--bg-elevated, rgba(255,255,255,.06));color:var(--gold-primary, #d4af37);font:inherit;font-weight:700;cursor:pointer;text-align:center}
      .global-reciter-panel{margin:8px 0 6px;padding:10px;border-radius:14px;border:1px solid var(--border-gold, rgba(212,175,55,.5));background:var(--bg-card-solid, #14202b)}
      .global-reciter-panel.hidden{display:none}
      .global-reciter-status{margin:8px 2px;font-size:.85rem;color:var(--text-muted, #9aa7b2)}
      .global-reciter-results{max-height:320px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;-webkit-overflow-scrolling:touch}
      .global-reciter-row{padding:10px;border-radius:12px;border:1px solid var(--border-gold, rgba(212,175,55,.35));background:var(--bg-elevated, rgba(255,255,255,.05))}
      .global-reciter-name{color:var(--text-main, #fff);font-weight:700;font-size:.95rem}
      .global-reciter-meta{color:var(--text-muted, #9aa7b2);font-size:.8rem;margin-top:2px}
      .global-reciter-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
      .global-reciter-actions button{padding:7px 12px;border-radius:10px;border:1px solid var(--border-gold, rgba(212,175,55,.5));background:transparent;color:var(--gold-primary, #d4af37);font:inherit;font-size:.85rem;cursor:pointer}
      .global-reciter-actions button.added{opacity:.75;cursor:default}
      .global-reciter-search-row{display:flex;gap:8px;align-items:stretch}
      .global-reciter-search-row .input-with-clear{flex:1;min-width:0}
    `;
    document.head.appendChild(st);
  }

  // ---------- تطبيع أسماء القراء للبحث: الهمزات والتشكيل وأل التعريف والكلمات الرابطة (بن، ابن، بنت) ----------
  const RECITER_SEARCH_PARTICLES = new Set(['بن', 'ابن', 'بنت', 'ال', 'bin', 'ibn']);

  function normalizeReciterSearchWords(text) {
    const base = App.normalizeArabic(text)
      .replace(/[\u06D6-\u06ED]/g, '')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ء/g, '')
      .replace(/ک/g, 'ك')
      .replace(/ی/g, 'ي')
      .replace(/ڤ/g, 'ف')
      .replace(/[^\u0600-\u06ffa-z0-9\s]/g, ' ');
    return base
      .split(/\s+/)
      .filter(Boolean)
      .filter((w) => !RECITER_SEARCH_PARTICLES.has(w))
      .map((w) => (w.length > 3 && w.startsWith('ال') ? w.slice(2) : w));
  }

  // بحث بالكلمات: لا يشترط وجود كل كلمات الاستعلام (علاء بن محمد عقل ← علاء عقل)؛
  // يكفي تطابق معظمها، وتُرتَّب النتائج بنسبة التطابق ثم بعدد السور
  function searchGlobalCatalogRows(rows, query) {
    const qWords = [...new Set(normalizeReciterSearchWords(query))];
    if (!qWords.length) return [];
    const needed = qWords.length <= 2 ? qWords.length : Math.ceil(qWords.length * 0.6);

    const scored = [];
    rows.forEach((row) => {
      let hit = 0;
      qWords.forEach((w) => {
        // بأي جزء من الاسم، ومع تجاهل المسافات (عبدالباسط = عبد الباسط)
        // وكتابة "عبدالباسط" بلا مسافة تُطابق "عبد الباسط" (أل التعريف تُحذف من كلمات الاسم المخزّن)
        const wNoAl = w.replace(/(عبد|ابو|ابي|ذو|ذي)ال/g, '$1');
        if (
          row.norm.includes(w) ||
          (row.compact && (row.compact.includes(w) || row.compact.includes(wNoAl)))
        ) {
          hit += 1;
        }
      });
      if (hit >= needed) scored.push({ row, hit });
    });
    scored.sort((a, b) => b.hit - a.hit || b.row.surahCount - a.row.surahCount);
    return scored.map((x) => x.row);
  }

  const GLOBAL_CATALOG_CACHE_KEY = 'mihrab_mp3quran_catalog_v1';
  // رابط احتياطي بلا www، ثم وسطاء CORS عامّون عند فشل الاتصال المباشر (يُجرَّب الكل بالتوازي)
  const MP3QURAN_API_ALT = 'https://mp3quran.net/api/v3/reciters?language=ar';
  const MP3QURAN_CATALOG_PROXIES = [
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
    (u) => `https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(u)}`
  ];

  // يُبقي الحروف العربية فقط: يحذف أي كلمة لاتينية وأي قوسين يحتويان حروفاً لاتينية (مثل: علاء عقل (Alaa Aqel) ← علاء عقل)
  function arabicOnlyName(text) {
    return String(text || '')
      .replace(/\([^)]*[A-Za-z][^)]*\)/g, ' ')
      .replace(/[A-Za-z][A-Za-z0-9'’._-]*/g, ' ')
      .replace(/\(\s*\)/g, ' ')
      .replace(/\s+[-–—/|]+\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildGlobalCatalogRows(json) {
    const rows = [];
    json.reciters.forEach((rec) => {
      if (!rec || !Array.isArray(rec.moshaf)) return;
      const arabicReciterName = arabicOnlyName(rec.name);
      // القارئ بلا اسم عربي لا يظهر في القائمة (القائمة بالأسماء العربية فقط)
      if (!/[\u0600-\u06FF]/.test(arabicReciterName)) return;
      rec.moshaf.forEach((m) => {
        if (!m || !m.server) return;
        const surahSet = parseMp3QuranSurahList(m.surah_list);
        rows.push({
          id: `mp3q.${rec.id}_${m.id}`,
          reciterName: arabicReciterName,
          moshafName: arabicOnlyName(m.name),
          server: m.server.endsWith('/') ? m.server : `${m.server}/`,
          surahList: m.surah_list || '',
          surahCount: surahSet ? surahSet.size : Number(m.surah_total) || 0
        });
      });
    });
    rows.forEach((row) => {
      row.norm = normalizeReciterSearchWords(`${row.reciterName} ${row.moshafName}`).join(' ');
      row.compact = row.norm.replace(/\s+/g, '');
    });
    return rows;
  }

  function getNativeHttpPluginForCatalog() {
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

  function parseCatalogJsonOrThrow(data) {
    const json = typeof data === 'string' ? JSON.parse(data) : data;
    if (!json || !Array.isArray(json.reciters) || json.reciters.length === 0) {
      throw new Error('قائمة القراء غير صالحة');
    }
    return json;
  }

  // اتصال أصلي عبر CapacitorHttp (بلا قيود CORS في WebView أندرويد)
  async function fetchCatalogNative(url) {
    const http = getNativeHttpPluginForCatalog();
    if (!http || typeof http.get !== 'function') throw new Error('CapacitorHttp غير متاح');
    const res = await http.get({
      url,
      headers: { Accept: 'application/json' },
      connectTimeout: 20000,
      readTimeout: 30000
    });
    if (!res || typeof res.status !== 'number' || res.status < 200 || res.status >= 300) {
      throw new Error(`HTTP ${res && res.status}`);
    }
    return parseCatalogJsonOrThrow(res.data);
  }

  async function fetchCatalogWeb(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return parseCatalogJsonOrThrow(await res.text());
    } finally {
      clearTimeout(timer);
    }
  }

  // يُرجع نتيجة أول مهمة تنجح ويرفض فقط إذا فشلت كلها (متوافق مع WebView القديم بلا Promise.any)
  function firstSuccessfulCatalogTask(tasks) {
    return new Promise((resolve, reject) => {
      let pending = tasks.length;
      if (pending === 0) {
        reject(new Error('لا توجد مصادر'));
        return;
      }
      tasks.forEach((run) => {
        Promise.resolve()
          .then(run)
          .then(resolve, () => {
            pending -= 1;
            if (pending === 0) reject(new Error('فشلت كل المصادر'));
          });
      });
    });
  }

  function fetchGlobalCatalog() {
    if (globalCatalog) return Promise.resolve(globalCatalog);
    if (globalCatalogPromise) return globalCatalogPromise;

    globalCatalogPromise = (async () => {
      let json = null;
      try {
        json = await firstSuccessfulCatalogTask([
          () => fetchCatalogNative(MP3QURAN_API),
          () => fetchCatalogNative(MP3QURAN_API_ALT),
          () => fetchCatalogWeb(MP3QURAN_API, 25000),
          () => fetchCatalogWeb(MP3QURAN_API_ALT, 25000),
          ...MP3QURAN_CATALOG_PROXIES.map((makeUrl) => () => fetchCatalogWeb(makeUrl(MP3QURAN_API), 30000))
        ]);
      } catch (e) {
        json = null;
      }

      if (json) {
        const rows = buildGlobalCatalogRows(json);
        if (rows.length > 0) {
          globalCatalog = rows;
          // نسخة مضغوطة محلية تكفي عند انقطاع الشبكة لاحقاً (بدون حقل البحث، يُعاد حسابه عند القراءة)
          App.storage.set(GLOBAL_CATALOG_CACHE_KEY, {
            ts: Date.now(),
            rows: rows.map((r) => ({
              id: r.id,
              reciterName: r.reciterName,
              moshafName: r.moshafName,
              server: r.server,
              surahList: r.surahList,
              surahCount: r.surahCount
            }))
          });
          return rows;
        }
      }

      // فشل الجلب: نستخدم آخر نسخة محفوظة من القائمة إن وجدت
      const cached = App.storage.get(GLOBAL_CATALOG_CACHE_KEY, null);
      if (cached && Array.isArray(cached.rows) && cached.rows.length > 0) {
        const rows = cached.rows
          .filter((r) => r && r.id && r.server)
          .map((r) => ({
            ...r,
            reciterName: arabicOnlyName(r.reciterName),
            moshafName: arabicOnlyName(r.moshafName)
          }))
          .filter((r) => /[\u0600-\u06FF]/.test(r.reciterName))
          .map((r) => {
            const norm = normalizeReciterSearchWords(`${r.reciterName} ${r.moshafName || ''}`).join(' ');
            return { ...r, norm, compact: norm.replace(/\s+/g, '') };
          });
        if (rows.length > 0) {
          globalCatalog = rows;
          globalCatalogFromCache = true;
          return rows;
        }
      }

      globalCatalogPromise = null;
      throw new Error('catalog');
    })();
    return globalCatalogPromise;
  }

  function isReciterInCustomList(id) {
    return readCustomReciters().some((r) => r.id === id);
  }

  function addGlobalReciterToPermanentList(row) {
    const list = readCustomReciters();
    if (!list.some((r) => r.id === row.id)) {
      list.push({
        id: row.id,
        name: row.moshafName ? `${row.reciterName} (${row.moshafName})` : row.reciterName,
        source: 'mp3quran',
        folder: '',
        server: row.server,
        surahList: row.surahList
      });
      writeCustomReciters(list);
    }
    mergeCustomRecitersIntoList();
    populateFullRecitersSelect();
  }

  function removeGlobalReciterFromPermanentList(id) {
    if (id === currentReciterId) {
      App.showToast('لا يمكن إزالة القارئ الذي يُستخدم حالياً، بدّل القارئ أولاً', 'warn');
      return false;
    }
    writeCustomReciters(readCustomReciters().filter((r) => r.id !== id));
    const idx = RECITERS_LIST.findIndex((r) => r.id === id && r.customOnly);
    if (idx >= 0) RECITERS_LIST.splice(idx, 1);
    populateFullRecitersSelect();
    return true;
  }

  function renderGlobalReciterResults() {
    const input = document.getElementById('globalReciterSearchInput');
    const box = document.getElementById('globalReciterResults');
    const status = document.getElementById('globalReciterStatus');
    const clearBtn = document.getElementById('btnClearGlobalReciterSearch');
    if (!input || !box || !status) return;

    const q = input.value.trim();
    if (clearBtn) clearBtn.classList.toggle('hidden', q.length === 0);
    box.innerHTML = '';

    if (!globalCatalog) return;
    if (!q) {
      status.textContent = `اكتب اسم القارئ للبحث في ${App.toArabicDigits(globalCatalog.length)} مصحفاً من مكتبة MP3Quran`;
      return;
    }

    const matches = searchGlobalCatalogRows(globalCatalog, q).slice(0, 60);

    if (matches.length === 0) {
      status.textContent = 'لا يوجد قارئ مطابق — جرّب كلمة واحدة فقط من الاسم (مثل: عقل) أو جزءاً منه';
      return;
    }
    status.textContent = `النتائج: ${App.toArabicDigits(matches.length)}${globalCatalogFromCache ? ' (من نسخة محفوظة، لا يوجد اتصال بالمكتبة الآن)' : ''}`;

    const frag = document.createDocumentFragment();
    matches.forEach((row) => {
      const wrap = document.createElement('div');
      wrap.className = 'global-reciter-row';

      const name = document.createElement('div');
      name.className = 'global-reciter-name';
      name.textContent = row.reciterName;
      wrap.appendChild(name);

      const meta = document.createElement('div');
      meta.className = 'global-reciter-meta';
      meta.textContent = `${row.moshafName || 'مصحف'}${row.surahCount ? ` • ${App.toArabicDigits(row.surahCount)} سورة` : ''}`;
      wrap.appendChild(meta);

      const actions = document.createElement('div');
      actions.className = 'global-reciter-actions';

      const added = isReciterInCustomList(row.id);

      // ضغطة واحدة: يُضاف القارئ لقائمتي الدائمة (إن لم يكن مضافاً) ثم يعمل فوراً بصوته مع التظليل والتمرير التلقائي
      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.textContent = added ? '▶ تشغيل بصوته' : '➕ إضافة وتشغيل فوراً';
      playBtn.addEventListener('click', () => {
        if (!isReciterInCustomList(row.id)) {
          addGlobalReciterToPermanentList(row);
          App.showToast(`تمت إضافة ${row.reciterName} إلى قائمتك الدائمة`, 'success');
        }
        const input = document.getElementById('globalReciterSearchInput');
        if (input) input.blur();
        selectNewReciterAndPlayImmediately(row.id);
        renderGlobalReciterResults();
      });
      actions.appendChild(playBtn);

      if (added) {
        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.textContent = 'إزالة';
        rmBtn.addEventListener('click', () => {
          if (removeGlobalReciterFromPermanentList(row.id)) renderGlobalReciterResults();
        });
        actions.appendChild(rmBtn);
      }

      wrap.appendChild(actions);
      frag.appendChild(wrap);
    });
    box.appendChild(frag);
  }

  async function openGlobalReciterPanel() {
    const panel = document.getElementById('globalReciterPanel');
    const btn = document.getElementById('btnOpenGlobalReciters');
    const status = document.getElementById('globalReciterStatus');
    const input = document.getElementById('globalReciterSearchInput');
    if (!panel) return;

    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willOpen);
    if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    if (!willOpen) return;

    if (input) input.focus();
    if (globalCatalog) {
      renderGlobalReciterResults();
      return;
    }
    if (status) status.textContent = 'جاري الاتصال بمكتبة MP3Quran...';
    try {
      await fetchGlobalCatalog();
      renderGlobalReciterResults();
    } catch (e) {
      if (status) status.textContent = 'تعذّر الاتصال بالمكتبة. تحقق من الإنترنت ثم اضغط «بحث» لإعادة المحاولة.';
    }
  }

  // زر «بحث» أو زر الإدخال في الكيبورد: يغلق لوحة المفاتيح، ويعيد جلب المكتبة إن لم تكن محمّلة، ثم يعرض النتائج
  async function runGlobalReciterSearch() {
    const input = document.getElementById('globalReciterSearchInput');
    const status = document.getElementById('globalReciterStatus');
    if (input) input.blur();

    // القائمة الحالية من نسخة محفوظة (لا اتصال سابقاً): نحاول جلب نسخة حديثة قبل البحث
    if (globalCatalog && globalCatalogFromCache) {
      globalCatalog = null;
      globalCatalogPromise = null;
      globalCatalogFromCache = false;
    }

    if (!globalCatalog) {
      if (status) status.textContent = 'جاري الاتصال بمكتبة MP3Quran...';
      try {
        await fetchGlobalCatalog();
      } catch (e) {
        if (status) {
          status.textContent =
            'تعذّر الاتصال بالمكتبة الآن. تحقق من الإنترنت وأعد الضغط على «بحث».';
        }
        return;
      }
    }
    renderGlobalReciterResults();
  }

  // ==================== إضافة قارئ غير موجود في MP3Quran برابط خادم مباشر ====================
  // الخادم = المجلد الذي تقع فيه ملفات السور بأسماء 001.mp3 … 114.mp3 (مثل مجلد القارئ في أي موقع تلاوات).
  // يُحفظ في القائمة الدائمة نفسها كقارئ «سورة كاملة»، فيعمل معه التظليل والتمرير التلقائي بتقدير زمن الآيات.
  const DIRECT_SERVER_EXAMPLE = { name: 'علاء عقل', server: 'https://server12.mp3quran.net/akl/' };

  function hashServerForReciterId(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    }
    return h.toString(36);
  }

  // يقبل رابط المجلد، أو رابط ملف سورة (…/001.mp3) فيحوّله لرابط المجلد؛ ويرفض ما ليس http(s)
  function normalizeDirectServerUrl(raw) {
    let u = String(raw || '').trim();
    if (!/^https?:\/\//i.test(u)) return '';
    u = u.replace(/[?#].*$/, '');
    u = u.replace(/\/\d{1,3}\.mp3$/i, '/');
    if (/\.(mp3|m4a|zip|html?)$/i.test(u)) return '';
    if (!u.endsWith('/')) u += '/';
    try {
      new URL(u);
    } catch (e) {
      return '';
    }
    return u;
  }

  function addDirectServerReciter(nameRaw, serverRaw) {
    const server = normalizeDirectServerUrl(serverRaw);
    if (!server) {
      App.showToast('رابط الخادم غير صالح: يجب أن يبدأ بـ https:// وينتهي بمجلد الملفات (مثل ...akl/)', 'warn');
      return null;
    }
    const name = String(nameRaw || '').replace(/\s+/g, ' ').trim();
    if (!name) {
      App.showToast('اكتب اسم القارئ أولاً', 'warn');
      return null;
    }
    const id = `srv.${hashServerForReciterId(server)}`;
    const list = readCustomReciters();
    const existing = list.find((r) => r.id === id);
    if (existing) {
      existing.name = name;
    } else {
      list.push({ id, name, source: 'mp3quran', folder: '', server, surahList: '' });
    }
    writeCustomReciters(list);
    const inMemory = RECITERS_LIST.find((r) => r.id === id);
    if (inMemory) inMemory.name = name;
    mergeCustomRecitersIntoList();
    populateFullRecitersSelect();
    return id;
  }

  function renderDirectServerRecitersList() {
    const box = document.getElementById('directServerRecitersList');
    if (!box) return;
    box.innerHTML = '';
    const mine = readCustomReciters().filter((r) => String(r.id).startsWith('srv.'));
    if (mine.length === 0) return;

    const title = document.createElement('div');
    title.className = 'global-reciter-status';
    title.textContent = 'قراؤك المضافون برابط مباشر:';
    box.appendChild(title);

    mine.forEach((r) => {
      const row = document.createElement('div');
      row.className = 'global-reciter-row';
      const nm = document.createElement('div');
      nm.className = 'global-reciter-name';
      nm.textContent = r.name;
      row.appendChild(nm);

      const actions = document.createElement('div');
      actions.className = 'global-reciter-actions';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.textContent = '▶ تشغيل بصوته';
      playBtn.addEventListener('click', () => selectNewReciterAndPlayImmediately(r.id));
      actions.appendChild(playBtn);

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.textContent = 'إزالة';
      rmBtn.addEventListener('click', () => {
        if (removeGlobalReciterFromPermanentList(r.id)) renderDirectServerRecitersList();
      });
      actions.appendChild(rmBtn);

      row.appendChild(actions);
      box.appendChild(row);
    });
  }

  function setupDirectServerReciterUI() {
    const panel = document.getElementById('globalReciterPanel');
    if (!panel || document.getElementById('btnOpenDirectServerReciter')) return;

    const st = document.createElement('style');
    st.id = 'directServerReciterStyles';
    st.textContent = `
      .direct-server-form{display:flex;flex-direction:column;gap:8px;margin-top:8px}
      .direct-server-form.hidden{display:none}
      .direct-server-form input{width:100%;box-sizing:border-box}
      .direct-server-hint{font-size:.8rem;color:var(--text-muted, #9aa7b2);line-height:1.6}
      #directServerReciterWrap{margin-top:12px;padding-top:10px;border-top:1px dashed var(--border-gold, rgba(212,175,55,.35))}
    `;
    document.head.appendChild(st);

    const wrap = document.createElement('div');
    wrap.id = 'directServerReciterWrap';

    const openBtn = document.createElement('button');
    openBtn.id = 'btnOpenDirectServerReciter';
    openBtn.type = 'button';
    openBtn.className = 'global-reciter-open-btn';
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.textContent = '➕ إضافة قارئ برابط خادم مباشر';
    wrap.appendChild(openBtn);

    const form = document.createElement('div');
    form.id = 'directServerReciterForm';
    form.className = 'direct-server-form hidden';

    const hint = document.createElement('div');
    hint.className = 'direct-server-hint';
    hint.textContent =
      'لأي قارئ غير موجود في MP3Quran: ألصق رابط المجلد الذي فيه ملفات السور بأسماء 001.mp3 … 114.mp3 (أو رابط ملف سورة واحدة وسأستخرج المجلد منه).';
    form.appendChild(hint);

    const nameInput = document.createElement('input');
    nameInput.id = 'directServerNameInput';
    nameInput.type = 'text';
    nameInput.className = 'luxury-input';
    nameInput.placeholder = 'اسم القارئ — مثال: علاء عقل';
    nameInput.autocomplete = 'off';
    form.appendChild(nameInput);

    const urlInput = document.createElement('input');
    urlInput.id = 'directServerUrlInput';
    urlInput.type = 'url';
    urlInput.className = 'luxury-input';
    urlInput.dir = 'ltr';
    urlInput.placeholder = `https://...  مثال: ${DIRECT_SERVER_EXAMPLE.server}`;
    urlInput.autocomplete = 'off';
    form.appendChild(urlInput);

    const actions = document.createElement('div');
    actions.className = 'global-reciter-actions';

    const exampleBtn = document.createElement('button');
    exampleBtn.type = 'button';
    exampleBtn.textContent = 'تعبئة المثال';
    exampleBtn.addEventListener('click', () => {
      nameInput.value = DIRECT_SERVER_EXAMPLE.name;
      urlInput.value = DIRECT_SERVER_EXAMPLE.server;
    });
    actions.appendChild(exampleBtn);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.textContent = '➕ إضافة وتشغيل فوراً';
    addBtn.addEventListener('click', () => {
      const id = addDirectServerReciter(nameInput.value, urlInput.value);
      if (!id) return;
      App.showToast(`تمت إضافة ${nameInput.value.trim()} إلى قائمتك الدائمة`, 'success');
      nameInput.blur();
      urlInput.blur();
      renderDirectServerRecitersList();
      selectNewReciterAndPlayImmediately(id);
    });
    actions.appendChild(addBtn);
    form.appendChild(actions);

    wrap.appendChild(form);

    const listBox = document.createElement('div');
    listBox.id = 'directServerRecitersList';
    wrap.appendChild(listBox);

    openBtn.addEventListener('click', () => {
      const willOpen = form.classList.contains('hidden');
      form.classList.toggle('hidden', !willOpen);
      openBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) renderDirectServerRecitersList();
    });

    panel.appendChild(wrap);
    renderDirectServerRecitersList();
  }

  function bindGlobalReciterPanel() {
    const btn = document.getElementById('btnOpenGlobalReciters');
    const input = document.getElementById('globalReciterSearchInput');
    const clearBtn = document.getElementById('btnClearGlobalReciterSearch');
    const searchBtn = document.getElementById('btnSearchGlobalReciter');
    if (!btn || !input) return;
    injectGlobalReciterStyles();
    setupDirectServerReciterUI();
    btn.addEventListener('click', openGlobalReciterPanel);
    input.addEventListener('input', renderGlobalReciterResults);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runGlobalReciterSearch();
      }
    });
    input.addEventListener('search', runGlobalReciterSearch);
    if (searchBtn) searchBtn.addEventListener('click', runGlobalReciterSearch);
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        renderGlobalReciterResults();
        input.focus();
      });
    }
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
    bindGlobalReciterPanel();

    const saved = getSavedResume();
    updateResumeBadges(saved);

    loadSurah(saved.surahNumber, {
      targetAyahIndex: saved.ayahIndex || 0,
      targetSecond: saved.second || 0,
      autoPlay: false,
      scrollToTarget: false,
      openReader: false
    });

    loadDailyAyahCard();
    loadAllUnlimitedReciters();
  }

  window.MihrabQuran = {
    activateMomModeAndResume: () => resumeSavedPosition(true),
    stopAllQuranAudio: () => {
      if (!quranAudio.paused) quranAudio.pause();
      stopDailyAudio();
      stopTafsirAudio();
    }
  };

  document.addEventListener('DOMContentLoaded', initQuranModule);
})();
