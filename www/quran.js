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

  // ==================== القراء المنشورون للجميع (www/custom-reciters.json) ====================
  const CLOUD_RECITERS_PATH = 'www/custom-reciters.json';
  const CLOUD_RECITERS_URL = `https://raw.githubusercontent.com/hassoaosoulukman-bit/mihrab-app/main/${CLOUD_RECITERS_PATH}`;
  const CLOUD_RECITERS_KEY = 'mihrab_cloud_reciters_v1';
  let cloudRecitersSyncedAt = 0;

  function cleanCloudReciters(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    return list
      .filter((r) => {
        if (!r || typeof r.id !== 'string' || typeof r.name !== 'string' || !r.name.trim()) return false;
        if (typeof r.server !== 'string' || !/^https:\/\/[^\s"'<>]+\/$/i.test(r.server) || seen.has(r.id)) return false;
        seen.add(r.id);
        return true;
      })
      .map((r) => ({ id: r.id, name: r.name, server: r.server, surahList: typeof r.surahList === 'string' ? r.surahList : '' }));
  }

  function readCloudRecitersCache() {
    const saved = App.storage.get(CLOUD_RECITERS_KEY, null) || {};
    return { items: cleanCloudReciters(saved.items), holdUntil: Number(saved.holdUntil) || 0 };
  }

  function mergeCloudRecitersIntoList() {
    readCloudRecitersCache().items.forEach((r) => {
      if (RECITERS_LIST.some((x) => x.id === r.id)) return;
      RECITERS_LIST.push({ ...r, source: 'mp3quran', folder: '', customOnly: true, cloud: true });
    });
  }

  // ==================== القارئ المختار: يُحفظ معرّفه وبياناته حتى يبقى متاحاً فور فتح التطبيق ====================
  const RECITER_ID_KEY = 'mihrab_reciter';
  const RECITER_INFO_KEY = 'mihrab_reciter_info';

  // يحفظ بيانات القارئ (الاسم والخادم...) لأن قرّاء mp3quran وAlQuran لا يكونون في القائمة المدمجة عند الإقلاع
  function rememberSelectedReciter(id) {
    const reciter = RECITERS_LIST.find((r) => r.id === id);
    if (reciter) App.storage.set(RECITER_INFO_KEY, reciter);
  }

  // يعيد القارئ المختار إلى القائمة إن غاب عنها (من بياناته المحفوظة أو من القائمة الكاملة المخزنة)
  function mergeSelectedReciterIntoList() {
    const id = App.storage.get(RECITER_ID_KEY, '');
    if (!id || RECITERS_LIST.some((r) => r.id === id)) return;
    let reciter = App.storage.get(RECITER_INFO_KEY, null);
    if (!reciter || reciter.id !== id) {
      const cached = App.storage.get('mihrab_unlimited_reciters_v5', null);
      reciter = Array.isArray(cached) ? cached.find((r) => r && r.id === id) : null;
    }
    if (reciter) RECITERS_LIST.push({ ...reciter });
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
    mergeCloudRecitersIntoList();
    mergeSelectedReciterIntoList();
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

  const quranAudio = new Audio();
  quranAudio.preload = 'auto';
  const preloadAudio = new Audio();
  preloadAudio.preload = 'auto';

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

  // ==================== قراء Archive.org: أسماء ملفات طويلة (001 - الفاتحة.mp3) تُقرأ من فهرس العنصر ====================
  const ARCHIVE_INDEX_PREFIX = 'mihrab_archive_index_v1_';
  const archiveIndexCache = new Map();

  function parseArchiveServer(server) {
    const m = String(server || '').match(/^https?:\/\/(?:www\.)?archive\.org\/(?:download|details)\/([^/?#]+)\/?([^?#]*)/i);
    if (!m) return null;
    let folder = m[2] || '';
    try {
      folder = decodeURIComponent(folder);
    } catch (e) {
      // نُبقيه كما هو
    }
    if (folder && !folder.endsWith('/')) folder += '/';
    return { itemId: m[1], folder };
  }

  // { "1": "https://archive.org/download/ID/001%20-%20...mp3", ... } أو null إن تعذر الفهرس
  async function loadArchiveSurahIndex(server) {
    const info = parseArchiveServer(server);
    if (!info) return null;
    const cacheKey = `${info.itemId}/${info.folder}`;
    if (archiveIndexCache.has(cacheKey)) return archiveIndexCache.get(cacheKey);

    const stored = App.storage.get(ARCHIVE_INDEX_PREFIX + cacheKey, null);
    if (stored && typeof stored === 'object' && Object.keys(stored).length > 0) {
      archiveIndexCache.set(cacheKey, stored);
      return stored;
    }

    try {
      const json = await fetchJsonSmart(`https://archive.org/metadata/${info.itemId}/files`);
      const files = Array.isArray(json && json.result) ? json.result : Array.isArray(json && json.files) ? json.files : [];
      const picked = {};
      files.forEach((file) => {
        const name = String((file && file.name) || '');
        if (!/\.mp3$/i.test(name) || !name.startsWith(info.folder)) return;
        const base = name.slice(info.folder.length);
        if (base.includes('/')) return;
        const m = base.match(/^\s*(\d{1,3})(?!\d)/) || base.match(/(?:^|\D)(\d{3})\.mp3$/i);
        const num = m ? Number(m[1]) : 0;
        if (num < 1 || num > 114) return;
        if (picked[num] && !(file.source === 'original' && picked[num].source !== 'original')) return;
        picked[num] = { name, source: file.source };
      });
      const index = {};
      Object.keys(picked).forEach((num) => {
        const path = picked[num].name.split('/').map(encodeURIComponent).join('/');
        index[num] = `https://archive.org/download/${info.itemId}/${path}`;
      });
      if (Object.keys(index).length === 0) return null;
      archiveIndexCache.set(cacheKey, index);
      App.storage.set(ARCHIVE_INDEX_PREFIX + cacheKey, index);
      return index;
    } catch (e) {
      return null; // لا نخزّن الفشل: نعيد المحاولة في المرة القادمة
    }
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
      hideReadingBars();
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
    hideReadingBars();

    isReadingSurahMode = false;
    hidePlayHint();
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
      if (isLandscapeMode) {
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
      label.textContent = isUntimedFullSurah()
        ? `سورة ${meta[0]} • تلاوة كاملة`
        : `سورة ${meta[0]} • آية ${App.toArabicDigits(ayahNum)}`;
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

  // ==================== أدوات مشتركة (تُستعمل في أكثر من موضع) ====================
  function stripArabicMarksForLength(str) {
    return String(str || '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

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

  // ==================== تبويب «التفسير»: المختصر في تفسير القرآن الكريم صوتياً ====================
  // إصدار مركز تفسير للدراسات القرآنية. قسم مستقل تماماً عن مشغل المصحف: لا ضغط مطول على الآيات ولا بطاقة تفسير.
  // الصوت هو تسجيل المفسّر البشري فقط (لا نطق آلي). مصدر الملفات بالترتيب:
  //  1) واجهة MP3Quran الرسمية: قائمة التفاسير (tafasir) ثم ملفات سور الكتاب نفسه (tafsir?tafsir=ID) — يُبحث عن «المختصر» بالاسم.
  //  2) احتياطاً إن لم يوجد الكتاب في MP3Quran: تسجيل «المختصر في تفسير القرآن» الكامل (114 سورة) على archive.org.
  const TAFSIR_LIST_APIS = [
    'https://www.mp3quran.net/api/v3/tafasir?language=ar',
    'https://mp3quran.net/api/v3/tafasir?language=ar'
  ];
  const TAFSIR_SURAHS_API_BASES = ['https://www.mp3quran.net/api/v3/tafsir', 'https://mp3quran.net/api/v3/tafsir'];
  const TAFSIR_BOOK_NAME_RE = /المختصر/;
  // قائمة MP3Quran قد تضم نسخ المختصر بلغات أخرى؛ نريد النسخة العربية فقط
  const TAFSIR_OTHER_LANG_RE =
    /أردو|اردو|الأردية|الاردية|فلبين|الفلبين|قرغيز|القرغيز|هوسا|الهوسا|فارس|الفارسية|إنجليز|انجليز|الإنجليزية|الانجليزية|فرنس|الفرنسية|تركي|التركية|صيني|الصينية|إندونيس|اندونيس|بنغال|الروسية|الألمانية|الإسبانية|الاسبانية|بشتو|سواحيلي|ملايو|بوسني|ترجمة/;
  const TAFSIR_ARCHIVE_ID = '002-2_cccccccccccccccccccccc202105';
  const TAFSIR_ARCHIVE_META_URL = `https://archive.org/metadata/${TAFSIR_ARCHIVE_ID}`;
  const TAFSIR_ARCHIVE_DOWNLOAD_BASE = `https://archive.org/download/${TAFSIR_ARCHIVE_ID}/`;

  const TAFSIR_CATALOG_KEY = 'mihrab_tafsir_catalog_v1';
  const TAFSIR_CATALOG_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  const TAFSIR_DL_INDEX_KEY = 'mihrab_tafsir_downloads_v1';
  const TAFSIR_SPEED_KEY = 'mihrab_tafsir_speed_v1';
  const TAFSIR_RESUME_KEY = 'mihrab_tafsir_resume_v1';
  const TAFSIR_SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
  const TAFSIR_SKIP_SECONDS = 5;
  const TAFSIR_DB_NAME = 'MihrabTafsirDB';
  const TAFSIR_DB_STORE = 'audio';

  const tafsirPlayer = new Audio();
  tafsirPlayer.preload = 'auto';
  tafsirPlayer.loop = false;

  let tafsirCatalog = null; // { source, label, bookName, savedAt, surahs: { "1": [url, ...], ... } }
  let tafsirCatalogPromise = null;
  let tafsirSession = 0; // يزيد عند كل بدء/إيقاف لإلغاء أي تجهيز معلّق
  let tafsirCurrent = null; // { surah, parts: [{ url } | { blob }], partIdx, offline }
  let tafsirSelectedSurah = 0;
  let tafsirPreparing = false;
  let tafsirSrcAssigned = false;
  let tafsirObjectUrl = '';
  let tafsirPendingSeek = 0;
  let tafsirScrubbing = false;
  let tafsirLastPersistAt = 0;
  let tafsirSilentUrl = '';
  let tafsirSpeed = 1;
  let tafsirArmedDeleteSurah = 0;
  let tafsirArmTimer = null;
  let tafsirLastDlUiAt = 0;
  let tafsirTabBound = false;
  const tafsirRowEls = new Map();
  const tafsirDownload = { surah: 0, controller: null, partIdx: 0, partCount: 0, fraction: null, receivedBytes: 0 };

  // ---------- فهرس السور المحمّلة (صغير في localStorage) والملفات نفسها في IndexedDB مستقلة ----------
  function readTafsirDlIndex() {
    const v = App.storage.get(TAFSIR_DL_INDEX_KEY, {});
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  }

  function writeTafsirDlIndex(idx) {
    App.storage.set(TAFSIR_DL_INDEX_KEY, idx);
  }

  function isTafsirSurahDownloaded(surah) {
    const info = readTafsirDlIndex()[String(surah)];
    return Boolean(info && Number(info.parts) > 0);
  }

  let tafsirDbPromise = null;

  function openTafsirDb() {
    if (tafsirDbPromise) return tafsirDbPromise;
    const p = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('التخزين المحلي للملفات غير مدعوم على هذا الجهاز'));
        return;
      }
      const req = indexedDB.open(TAFSIR_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(TAFSIR_DB_STORE)) {
          db.createObjectStore(TAFSIR_DB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('تعذر فتح مخزن التفسير'));
    });
    tafsirDbPromise = p;
    p.catch(() => {
      if (tafsirDbPromise === p) tafsirDbPromise = null;
    });
    return p;
  }

  function tafsirDbRequest(mode, makeRequest) {
    return openTafsirDb().then(
      (db) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(TAFSIR_DB_STORE, mode);
          const store = tx.objectStore(TAFSIR_DB_STORE);
          let result;
          const req = makeRequest(store);
          req.onsuccess = () => {
            result = req.result;
          };
          req.onerror = () => reject(req.error);
          tx.oncomplete = () => resolve(result);
          tx.onerror = () => reject(tx.error || req.error);
          tx.onabort = () => reject(tx.error || new Error('أُلغي الحفظ (ربما مساحة التخزين ممتلئة)'));
        })
    );
  }

  const tafsirDbPut = (record) => tafsirDbRequest('readwrite', (s) => s.put(record));
  const tafsirDbGet = (id) => tafsirDbRequest('readonly', (s) => s.get(id));
  const tafsirDbDelete = (id) => tafsirDbRequest('readwrite', (s) => s.delete(id));

  // ---------- كتالوج الملفات: MP3Quran الرسمي أولاً ثم archive.org احتياطاً ----------
  function normalizeTafsirUrl(u) {
    return String(u || '').trim().replace(/^http:\/\//i, 'https://');
  }

  function rankTafsirBookName(name) {
    const n = String(name || '');
    if (!TAFSIR_BOOK_NAME_RE.test(n)) return -1;
    if (TAFSIR_OTHER_LANG_RE.test(n)) return -1;
    let score = 1;
    if (/تفسير\s+القرآن\s+الكريم|تفسير\s+القران\s+الكريم/.test(n)) score += 2;
    return score;
  }

  async function fetchTafsirJsonFromAny(urls) {
    let lastErr = null;
    for (const u of urls) {
      try {
        return await fetchJsonSmart(u);
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error('تعذر الاتصال بالمصدر');
  }

  // يجمع ملفات mp3 لكل سورة من استجابة tafsir (مصفوفة soar أو كائن مفهرس برقم السورة)، مرتبةً بمعرّف الملف
  function groupTafsirTracksBySurah(json) {
    const items = [];
    collectNestedObjects(json, items, '', 0);
    const bySurah = new Map();
    items.forEach(({ obj, key }) => {
      if (!obj || typeof obj.url !== 'string' || !/\.mp3(\?|$)/i.test(obj.url)) return;
      const sid = Number(obj.sura_id ?? obj.sura ?? obj.soura_id ?? obj.surah_id ?? key);
      if (!Number.isInteger(sid) || sid < 1 || sid > 114) return;
      const list = bySurah.get(sid) || [];
      const url = normalizeTafsirUrl(obj.url);
      if (list.some((x) => x.url === url)) return;
      list.push({ url, id: Number(obj.id) || 0, order: list.length });
      bySurah.set(sid, list);
    });
    const out = {};
    bySurah.forEach((list, sid) => {
      const useIds = list.every((x) => x.id > 0);
      list.sort((a, b) => (useIds ? a.id - b.id : a.order - b.order));
      out[String(sid)] = list.map((x) => x.url);
    });
    return out;
  }

  async function resolveTafsirCatalogFromMp3Quran() {
    const listJson = await fetchTafsirJsonFromAny(TAFSIR_LIST_APIS);
    const books = [];
    collectNestedObjects(listJson, books, '', 0);
    let best = null;
    books.forEach(({ obj }) => {
      if (!obj || obj.id === undefined || obj.id === null || typeof obj.name !== 'string') return;
      const score = rankTafsirBookName(obj.name);
      if (score > 0 && (!best || score > best.score)) {
        best = { id: String(obj.id), name: obj.name.trim(), score };
      }
    });
    if (!best) throw new Error('كتاب «المختصر» غير موجود في قائمة التفاسير العربية لدى MP3Quran');

    const surahJson = await fetchTafsirJsonFromAny(
      TAFSIR_SURAHS_API_BASES.map((b) => `${b}?tafsir=${encodeURIComponent(best.id)}&language=ar`)
    );
    const surahs = groupTafsirTracksBySurah(surahJson);
    if (Object.keys(surahs).length < 100) {
      throw new Error('ملفات «المختصر» لدى MP3Quran ناقصة');
    }
    return {
      source: 'mp3quran',
      bookName: best.name,
      label: `المصدر: MP3Quran الرسمي — ${best.name}`,
      savedAt: Date.now(),
      surahs
    };
  }

  async function resolveTafsirCatalogFromArchive() {
    const json = await fetchJsonSmart(TAFSIR_ARCHIVE_META_URL);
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
      // نفضّل الملف الأصلي ثم الأكبر حجماً
      const better =
        !prev ||
        (f.source === 'original' && prev.source !== 'original') ||
        (f.source === prev.source && size > prev.size);
      if (better) bySurah.set(num, { name, size, source: f.source });
    });
    if (bySurah.size < 100) throw new Error('تسجيل المختصر على archive.org ناقص');
    const surahs = {};
    bySurah.forEach((f, num) => {
      surahs[String(num)] = [TAFSIR_ARCHIVE_DOWNLOAD_BASE + f.name.split('/').map(encodeURIComponent).join('/')];
    });
    return {
      source: 'archive',
      bookName: 'المختصر في تفسير القرآن',
      label: 'المصدر: تسجيل «المختصر في تفسير القرآن» على أرشيف الإنترنت (archive.org) — لم يتوفر في MP3Quran حالياً',
      savedAt: Date.now(),
      surahs
    };
  }

  function readStoredTafsirCatalog() {
    const c = App.storage.get(TAFSIR_CATALOG_KEY, null);
    if (!c || typeof c !== 'object' || !c.surahs || typeof c.surahs !== 'object') return null;
    return c;
  }

  function loadTafsirCatalog(forceRefresh = false) {
    if (tafsirCatalogPromise && !forceRefresh) return tafsirCatalogPromise;
    const p = (async () => {
      const stored = readStoredTafsirCatalog();
      const fresh = stored && Date.now() - (Number(stored.savedAt) || 0) < TAFSIR_CATALOG_TTL_MS;
      if (!forceRefresh && fresh) {
        tafsirCatalog = stored;
        return stored;
      }

      let cat = null;
      let firstErr = null;
      try {
        cat = await resolveTafsirCatalogFromMp3Quran();
      } catch (e) {
        firstErr = e;
      }
      if (!cat) {
        try {
          cat = await resolveTafsirCatalogFromArchive();
        } catch (e2) {
          if (stored) {
            // لا اتصال الآن: نستعمل آخر كتالوج محفوظ ولو كان قديماً
            tafsirCatalog = stored;
            return stored;
          }
          const why = (firstErr && firstErr.message) || (e2 && e2.message) || '';
          throw new Error(`تعذر الوصول إلى مصدر صوت المختصر${why ? ` (${why})` : ''}`);
        }
      }
      App.storage.set(TAFSIR_CATALOG_KEY, cat);
      tafsirCatalog = cat;
      return cat;
    })();
    tafsirCatalogPromise = p;
    p.catch(() => {
      if (tafsirCatalogPromise === p) tafsirCatalogPromise = null;
    });
    return p;
  }

  // ---------- أدوات العرض ----------
  function formatTafsirTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function formatTafsirSize(bytes) {
    const mb = (Number(bytes) || 0) / (1024 * 1024);
    return mb >= 10 ? `${Math.round(mb)}` : `${mb.toFixed(1)}`;
  }

  function tafsirSurahName(n) {
    const meta = SURAHS_META[n - 1];
    return meta ? meta[0] : '';
  }

  function isTafsirSilentSrc() {
    return Boolean(tafsirSilentUrl) && tafsirPlayer.currentSrc === tafsirSilentUrl;
  }

  function buildTafsirSilentWavUrl() {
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

  // الضغط على السورة لمسة حقيقية، لكن جلب الرابط غير متزامن؛ نشغّل ملفاً صامتاً لحظياً داخل اللمسة
  // فيبقى عنصر الصوت مفتوحاً للتشغيل في WebView أندرويد بعد انتهاء الجلب.
  function primeTafsirAudioInGesture() {
    try {
      if (!tafsirPlayer.paused) return;
      if (!tafsirSilentUrl) tafsirSilentUrl = buildTafsirSilentWavUrl();
      tafsirSrcAssigned = false;
      tafsirPlayer.muted = true;
      tafsirPlayer.src = tafsirSilentUrl;
      const p = tafsirPlayer.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {
      // تجاهل: المحاولة الفعلية للتشغيل ستأتي لاحقاً
    }
  }

  function releaseTafsirObjectUrl() {
    if (tafsirObjectUrl) {
      try {
        URL.revokeObjectURL(tafsirObjectUrl);
      } catch (e) {
        // تجاهل
      }
      tafsirObjectUrl = '';
    }
  }

  function applyTafsirSpeed() {
    try {
      tafsirPlayer.defaultPlaybackRate = tafsirSpeed;
      tafsirPlayer.playbackRate = tafsirSpeed;
    } catch (e) {
      // تجاهل
    }
    const btn = document.getElementById('btnTafsirSpeed');
    if (btn) btn.textContent = `${tafsirSpeed}×`;
    refreshTfrSpeedLabel();
  }

  function updateTafsirPlayButton() {
    const playIcon = document.getElementById('tafsirPlayIcon');
    const pauseIcon = document.getElementById('tafsirPauseIcon');
    const showPause = !tafsirPlayer.paused && !isTafsirSilentSrc() ? true : tafsirPreparing;
    if (playIcon) playIcon.classList.toggle('hidden', showPause);
    if (pauseIcon) pauseIcon.classList.toggle('hidden', !showPause);

    tafsirRowEls.forEach((row, n) => {
      row.classList.toggle('is-active', n === tafsirSelectedSurah);
    });
    refreshTfrPlayButtons();
  }

  function updateTafsirNowPlayingUI(statusText) {
    const bar = document.getElementById('tafsirPlayerBar');
    const titleEl = document.getElementById('tafsirNowTitle');
    const subEl = document.getElementById('tafsirNowSub');
    if (!bar || !tafsirSelectedSurah) return;
    bar.classList.remove('hidden');
    if (titleEl) titleEl.textContent = `سورة ${tafsirSurahName(tafsirSelectedSurah)}`;
    if (subEl) {
      if (statusText) {
        subEl.textContent = statusText;
      } else if (tafsirCurrent && tafsirCurrent.surah === tafsirSelectedSurah) {
        const partsText =
          tafsirCurrent.parts.length > 1
            ? `الجزء ${App.toArabicDigits(tafsirCurrent.partIdx + 1)} من ${App.toArabicDigits(tafsirCurrent.parts.length)} • `
            : '';
        subEl.textContent = `${partsText}${tafsirCurrent.offline ? 'من التحميل المحلي (بدون إنترنت)' : 'بث مباشر'}`;
      } else {
        subEl.textContent = '';
      }
    }
    updateTafsirPlayButton();
    refreshTafsirDownloadUI();
    refreshTfrNowPlaying();
  }

  function updateTafsirProgressUI() {
    refreshTfrProgressUI();
    if (tafsirScrubbing) return;
    const seek = document.getElementById('tafsirSeekBar');
    const cur = document.getElementById('tafsirCurTime');
    const dur = document.getElementById('tafsirDurTime');
    const d = tafsirPlayer.duration;
    const t = tafsirPlayer.currentTime || 0;
    const hasDur = Number.isFinite(d) && d > 0;
    if (seek) {
      seek.max = hasDur ? String(d) : '100';
      seek.value = hasDur ? String(t) : '0';
    }
    if (cur) cur.textContent = formatTafsirTime(t);
    if (dur) dur.textContent = hasDur ? formatTafsirTime(d) : '00:00';
  }

  // ---------- حفظ موضع الاستماع لكل سورة ----------
  function readTafsirResume(surah) {
    const map = App.storage.get(TAFSIR_RESUME_KEY, {});
    const rec = map && typeof map === 'object' ? map[String(surah)] : null;
    if (!rec || !Number.isFinite(Number(rec.time)) || !Number.isFinite(Number(rec.part))) return null;
    return { part: Number(rec.part), time: Number(rec.time) };
  }

  function writeTafsirResume(surah, rec) {
    const map = App.storage.get(TAFSIR_RESUME_KEY, {});
    const next = map && typeof map === 'object' && !Array.isArray(map) ? map : {};
    if (rec) {
      next[String(surah)] = rec;
    } else {
      delete next[String(surah)];
    }
    App.storage.set(TAFSIR_RESUME_KEY, next);
  }

  function persistTafsirPosition(force) {
    saveTafsirLastSession(force);
    if (!tafsirCurrent || !tafsirSrcAssigned || isTafsirSilentSrc() || tafsirPendingSeek > 0) return;
    const now = Date.now();
    if (!force && now - tafsirLastPersistAt < 5000) return;
    tafsirLastPersistAt = now;
    const t = tafsirPlayer.currentTime;
    if (!Number.isFinite(t)) return;
    writeTafsirResume(tafsirCurrent.surah, { part: tafsirCurrent.partIdx, time: Math.floor(t), at: now });
  }

  // ---------- استكمال التفسير من حيث توقفت (آخر سورة وصفحة وثانية) ----------
  const TAFSIR_LAST_KEY = 'mihrab_tafsir_last_session_v1';
  let tafsirLastSessionAt = 0;
  let tafsirForcedStart = null; // { surah, part, time } عند الضغط على بطاقة الاستكمال
  let tfrPendingPage = 0; // رقم صفحة المصحف المطلوب فتحها

  function readTafsirLastSession() {
    const r = App.storage.get(TAFSIR_LAST_KEY, null);
    if (!r || typeof r !== 'object' || !(r.surah >= 1 && r.surah <= 114) || !Number.isFinite(Number(r.time))) return null;
    return r;
  }

  function saveTafsirLastSession(force) {
    if (!tafsirCurrent || !tafsirSrcAssigned || isTafsirSilentSrc() || tafsirPendingSeek > 0 || tafsirPlayer.ended) return;
    const now = Date.now();
    if (!force && now - tafsirLastSessionAt < 1000) return;
    const time = tafsirPlayer.currentTime;
    if (!Number.isFinite(time)) return;

    const surah = tafsirCurrent.surah;
    const prev = readTafsirLastSession();
    // لا نستبدل موضعاً سابقاً بصفر قبل أن يبدأ الصوت فعلاً
    if (time < 1 && prev && prev.surah === surah) return;
    tafsirLastSessionAt = now;

    let page = prev && prev.surah === surah ? prev.page : 0;
    if (tfrOpen && tfrSurah === surah && tfrPages[tfrPageIdx]) page = tfrPages[tfrPageIdx].page;
    App.storage.set(TAFSIR_LAST_KEY, {
      surah,
      surahName: tafsirSurahName(surah),
      page,
      part: tafsirCurrent.partIdx,
      time: Math.floor(time),
      at: now
    });
  }

  function saveTafsirLastPage() {
    const rec = readTafsirLastSession();
    if (!rec || rec.surah !== tfrSurah || !tfrPages[tfrPageIdx]) return;
    App.storage.set(TAFSIR_LAST_KEY, { ...rec, page: tfrPages[tfrPageIdx].page });
  }

  function refreshTafsirResumeCard() {
    const list = document.getElementById('tafsirSurahList');
    if (!list || !list.parentNode) return;
    let card = document.getElementById('tafsirResumeCard');
    if (!card) {
      card = document.createElement('button');
      card.id = 'tafsirResumeCard';
      card.type = 'button';
      card.style.cssText =
        'display:none;flex-direction:column;align-items:center;gap:4px;width:100%;box-sizing:border-box;margin:10px 0;' +
        'padding:14px;border-radius:16px;border:1px solid var(--border-gold, rgba(212,175,55,.6));' +
        'background:rgba(212,175,55,.14);color:inherit;font:inherit;cursor:pointer;text-align:center;';
      card.innerHTML =
        '<strong style="color:var(--gold-primary, #d4af37);">▶ استكمال التفسير من حيث توقفت</strong>' +
        '<span id="tafsirResumeInfo" style="font-size:.85rem;"></span>';
      card.addEventListener('click', resumeTafsirLastSession);
      list.parentNode.insertBefore(card, list);
    }
    const rec = readTafsirLastSession();
    const show = Boolean(rec) && !tfrOpen;
    card.style.display = show ? 'flex' : 'none';
    if (!show) return;
    const pageText = rec.page ? ` • صفحة ${App.toArabicDigits(rec.page)}` : '';
    card.querySelector('#tafsirResumeInfo').textContent =
      `سورة ${tafsirSurahName(rec.surah)}${pageText} • الدقيقة ${formatTafsirTime(Number(rec.time))}`;
  }

  function resumeTafsirLastSession() {
    const rec = readTafsirLastSession();
    if (!rec) return;
    tfrPendingPage = Number(rec.page) || 0;
    const loaded =
      tafsirCurrent && tafsirCurrent.surah === rec.surah && tafsirSrcAssigned && tafsirSelectedSurah === rec.surah;
    // التشغيل داخل لمسة المستخدم مباشرة (مطلوب في WebView أندرويد)
    if (!loaded) {
      tafsirForcedStart = { surah: rec.surah, part: Number(rec.part) || 0, time: Number(rec.time) || 0 };
      playTafsirSurah(rec.surah);
    } else if (tafsirPlayer.paused) {
      toggleTafsirPlayPause();
    }
    showTfrReader(rec.surah);
  }

  // ---------- التشغيل ----------
  function stopOtherAudioForTafsir() {
    if (!quranAudio.paused) quranAudio.pause();
    stopDailyAudio();
    if (window.MihrabIbadah && typeof window.MihrabIbadah.stopAdhanPreview === 'function') {
      window.MihrabIbadah.stopAdhanPreview();
    }
  }

  // إيقاف مؤقت (يُستدعى عند بدء أي صوت آخر أو مغادرة التبويب): يحفظ الموضع ويلغي أي تجهيز معلّق
  function pauseTafsirPlayer() {
    const wasPlaying = !tafsirPlayer.paused && !isTafsirSilentSrc();
    tafsirSession += 1;
    tafsirPreparing = false;
    if (!tafsirPlayer.paused) {
      try {
        tafsirPlayer.pause();
      } catch (e) {
        // تجاهل
      }
    }
    if (wasPlaying) persistTafsirPosition(true);
    if (tafsirSelectedSurah) updateTafsirNowPlayingUI();
  }

  async function buildTafsirPlaybackPlan(surah) {
    const info = readTafsirDlIndex()[String(surah)];
    if (info && Number(info.parts) > 0) {
      try {
        const parts = [];
        for (let i = 0; i < Number(info.parts); i++) {
          const rec = await tafsirDbGet(`${surah}:${i}`);
          if (!rec || !rec.blob) throw new Error('ملف محمّل مفقود');
          parts.push({ blob: rec.blob });
        }
        return { offline: true, parts };
      } catch (e) {
        // التحميل تالف أو حُذف من النظام: نمسح الفهرس ونكمل بالبث المباشر
        const idx = readTafsirDlIndex();
        delete idx[String(surah)];
        writeTafsirDlIndex(idx);
        refreshTafsirDownloadUI();
      }
    }
    const cat = await loadTafsirCatalog();
    const urls = cat.surahs[String(surah)];
    if (!Array.isArray(urls) || urls.length === 0) {
      throw new Error('لا يتوفر تسجيل لتفسير هذه السورة حالياً');
    }
    return { offline: false, parts: urls.map((url) => ({ url })) };
  }

  async function startTafsirPart(session, partIdx, startTime) {
    const cur = tafsirCurrent;
    if (!cur || session !== tafsirSession) return;
    const part = cur.parts[partIdx];
    if (!part) return;

    releaseTafsirObjectUrl();
    let src = part.url || '';
    if (part.blob) {
      tafsirObjectUrl = URL.createObjectURL(part.blob);
      src = tafsirObjectUrl;
    }

    cur.partIdx = partIdx;
    tafsirPendingSeek = startTime > 0 ? startTime : 0;
    tafsirPlayer.muted = false;
    try {
      tafsirPlayer.volume = 1;
    } catch (e) {
      // تجاهل
    }
    tafsirPlayer.src = src;
    tafsirSrcAssigned = true;
    applyTafsirSpeed();
    updateTafsirNowPlayingUI();
    updateTafsirProgressUI();

    try {
      await tafsirPlayer.play();
    } catch (err) {
      if (session !== tafsirSession) return;
      if (err && err.name === 'AbortError') return;
      throw err;
    }
  }

  async function playTafsirSurah(surah) {
    if (!(surah >= 1 && surah <= 114)) return;

    // الضغط على السورة الجارية: تبديل تشغيل/إيقاف مؤقت بدل إعادة التحميل
    if (tafsirCurrent && tafsirCurrent.surah === surah && tafsirSrcAssigned && tafsirSelectedSurah === surah) {
      toggleTafsirPlayPause();
      return;
    }
    if (tafsirPreparing && tafsirSelectedSurah === surah) return;

    // سورة أخرى كانت تعمل: نحفظ موضعها ونوقفها قبل التبديل
    persistTafsirPosition(true);
    if (!tafsirPlayer.paused && !isTafsirSilentSrc()) {
      try {
        tafsirPlayer.pause();
      } catch (e) {
        // تجاهل
      }
    }
    primeTafsirAudioInGesture();
    stopOtherAudioForTafsir();

    const session = ++tafsirSession;
    tafsirSelectedSurah = surah;
    tafsirPreparing = true;
    tafsirCurrent = null;
    updateTafsirNowPlayingUI('جاري التجهيز...');

    try {
      const plan = await buildTafsirPlaybackPlan(surah);
      if (session !== tafsirSession) return;

      tafsirCurrent = { surah, parts: plan.parts, partIdx: 0, offline: plan.offline };
      let startPart = 0;
      let startTime = 0;
      const forced = tafsirForcedStart && tafsirForcedStart.surah === surah ? tafsirForcedStart : null;
      const resume = forced || readTafsirResume(surah);
      if (resume && resume.part >= 0 && resume.part < plan.parts.length && resume.time > (forced ? 0 : 5)) {
        startPart = resume.part;
        startTime = resume.time;
        App.showToast(`استئناف من ${formatTafsirTime(resume.time)} — اسحب الشريط للعودة إلى البداية`, 'info');
      }
      tafsirPreparing = false;
      await startTafsirPart(session, startPart, startTime);
      if (session === tafsirSession) tafsirForcedStart = null;
    } catch (err) {
      if (session !== tafsirSession) return;
      tafsirPreparing = false;
      tafsirSrcAssigned = false;
      try {
        tafsirPlayer.pause();
      } catch (e) {
        // تجاهل
      }
      updateTafsirNowPlayingUI('تعذر التشغيل — اضغط ▶ للمحاولة مرة أخرى');
      const msg = err && err.message ? err.message : '';
      App.showToast(msg ? `تعذر تشغيل التفسير: ${msg}` : 'تعذر تشغيل التفسير حالياً، تأكد من الإنترنت', 'warn');
    }
  }

  function toggleTafsirPlayPause() {
    if (!tafsirSelectedSurah) return;
    const ready = tafsirCurrent && tafsirCurrent.surah === tafsirSelectedSurah && tafsirSrcAssigned && !isTafsirSilentSrc();
    if (!ready) {
      playTafsirSurah(tafsirSelectedSurah);
      return;
    }
    if (!tafsirPlayer.paused) {
      pauseTafsirPlayer();
      return;
    }
    stopOtherAudioForTafsir();
    if (tafsirPlayer.ended) {
      const session = ++tafsirSession;
      startTafsirPart(session, 0, 0).catch(() => {
        App.showToast('تعذر تشغيل التفسير حالياً', 'warn');
      });
      return;
    }
    const p = tafsirPlayer.play();
    if (p && typeof p.catch === 'function') {
      p.catch((err) => {
        if (err && err.name === 'AbortError') return;
        App.showToast('تعذر استئناف تشغيل التفسير', 'warn');
      });
    }
  }

  function skipTafsir(deltaSeconds) {
    if (!tafsirSrcAssigned || isTafsirSilentSrc()) return;
    const d = tafsirPlayer.duration;
    const cur = tafsirPlayer.currentTime || 0;
    let target = cur + deltaSeconds;
    if (target < 0) target = 0;
    if (Number.isFinite(d) && d > 0 && target > d) target = d;
    try {
      tafsirPlayer.currentTime = target;
    } catch (e) {
      // تجاهل
    }
    updateTafsirProgressUI();
  }

  function cycleTafsirSpeed() {
    const i = TAFSIR_SPEEDS.indexOf(tafsirSpeed);
    tafsirSpeed = TAFSIR_SPEEDS[(i + 1) % TAFSIR_SPEEDS.length];
    App.storage.set(TAFSIR_SPEED_KEY, tafsirSpeed);
    applyTafsirSpeed();
  }

  // ---------- التحميل للاستماع بدون إنترنت ----------
  async function fetchTafsirBlobNative(url) {
    const http = getNativeHttpPluginForCatalog();
    if (!http || typeof http.get !== 'function') {
      throw new Error('تعذر تحميل الملف (الخادم يمنع الطلب من داخل التطبيق)');
    }
    const res = await http.get({ url, responseType: 'blob', connectTimeout: 30000, readTimeout: 900000 });
    if (!res || typeof res.status !== 'number' || res.status < 200 || res.status >= 300 || typeof res.data !== 'string') {
      throw new Error(`HTTP ${res && res.status}`);
    }
    const r = await fetch(`data:audio/mpeg;base64,${res.data}`);
    return r.blob();
  }

  async function fetchTafsirBlob(url, signal, onProgress) {
    let res;
    try {
      res = await fetch(url, { signal });
    } catch (e) {
      if (signal && signal.aborted) throw e;
      onProgress(null, 0);
      return fetchTafsirBlobNative(url);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const total = Number(res.headers.get('content-length')) || 0;
    if (!res.body || typeof res.body.getReader !== 'function') {
      onProgress(null, 0);
      return res.blob();
    }
    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.length;
      onProgress(total > 0 ? Math.min(1, received / total) : null, received);
    }
    return new Blob(chunks, { type: 'audio/mpeg' });
  }

  async function downloadTafsirSurah(surah) {
    if (tafsirDownload.surah) {
      App.showToast('يوجد تحميل جارٍ، انتظر اكتماله أو ألغِه أولاً', 'warn');
      return;
    }

    let urls;
    try {
      const cat = await loadTafsirCatalog();
      urls = cat.surahs[String(surah)];
    } catch (e) {
      App.showToast('تعذر الوصول إلى مصدر التفسير، تأكد من الإنترنت', 'warn');
      return;
    }
    if (!Array.isArray(urls) || urls.length === 0) {
      App.showToast('لا يتوفر تسجيل لتفسير هذه السورة حالياً', 'warn');
      return;
    }
    if (tafsirDownload.surah) return;

    const controller = typeof AbortController === 'function' ? new AbortController() : { signal: undefined, abort() {} };
    tafsirDownload.surah = surah;
    tafsirDownload.controller = controller;
    tafsirDownload.partIdx = 0;
    tafsirDownload.partCount = urls.length;
    tafsirDownload.fraction = 0;
    tafsirDownload.receivedBytes = 0;
    refreshTafsirDownloadUI();

    const savedIds = [];
    let totalSize = 0;
    let cancelled = false;
    try {
      for (let i = 0; i < urls.length; i++) {
        tafsirDownload.partIdx = i;
        tafsirDownload.fraction = 0;
        const blob = await fetchTafsirBlob(urls[i], controller.signal, (fraction, received) => {
          tafsirDownload.fraction = fraction;
          tafsirDownload.receivedBytes = received;
          const now = Date.now();
          if (now - tafsirLastDlUiAt > 250) {
            tafsirLastDlUiAt = now;
            refreshTafsirDownloadUI();
          }
        });
        if (controller.signal && controller.signal.aborted) {
          cancelled = true;
          throw new Error('cancelled');
        }
        if (!blob || blob.size < 1024) throw new Error('الملف المحمَّل غير صالح');
        await tafsirDbPut({ id: `${surah}:${i}`, surah, part: i, blob, size: blob.size, savedAt: Date.now() });
        savedIds.push(`${surah}:${i}`);
        totalSize += blob.size;
      }
      const idx = readTafsirDlIndex();
      idx[String(surah)] = { parts: urls.length, size: totalSize, at: Date.now() };
      writeTafsirDlIndex(idx);
      App.showToast(
        `تم تحميل سورة ${tafsirSurahName(surah)} (${App.toArabicDigits(formatTafsirSize(totalSize))} ميغابايت) — تعمل الآن بدون إنترنت`,
        'success'
      );
    } catch (err) {
      for (const id of savedIds) {
        try {
          await tafsirDbDelete(id);
        } catch (e) {
          // تجاهل
        }
      }
      if (cancelled || (err && err.name === 'AbortError') || (controller.signal && controller.signal.aborted)) {
        App.showToast('أُلغي التحميل', 'info');
      } else {
        const msg = err && err.message ? err.message : '';
        App.showToast(msg ? `تعذر التحميل: ${msg}` : 'تعذر تحميل السورة، تأكد من الإنترنت ومساحة التخزين', 'warn');
      }
    } finally {
      tafsirDownload.surah = 0;
      tafsirDownload.controller = null;
      tafsirDownload.fraction = null;
      tafsirDownload.receivedBytes = 0;
      refreshTafsirDownloadUI();
    }
  }

  async function deleteTafsirDownload(surah) {
    const idx = readTafsirDlIndex();
    const info = idx[String(surah)];
    const count = info ? Math.max(1, Number(info.parts) || 1) : 1;
    delete idx[String(surah)];
    writeTafsirDlIndex(idx);
    for (let i = 0; i < count; i++) {
      try {
        await tafsirDbDelete(`${surah}:${i}`);
      } catch (e) {
        // تجاهل
      }
    }
    App.showToast(`تم حذف تحميل سورة ${tafsirSurahName(surah)}`, 'info');
    refreshTafsirDownloadUI();
  }

  function disarmTafsirDelete() {
    tafsirArmedDeleteSurah = 0;
    if (tafsirArmTimer) {
      clearTimeout(tafsirArmTimer);
      tafsirArmTimer = null;
    }
  }

  // زر التحميل الموحّد (في الصف وفي المشغل): تحميل / إلغاء الجارٍ / حذف بضغطتين
  function onTafsirDownloadAction(surah) {
    if (tafsirDownload.surah === surah) {
      if (tafsirDownload.controller) tafsirDownload.controller.abort();
      return;
    }
    if (tafsirDownload.surah) {
      App.showToast('يوجد تحميل جارٍ لسورة أخرى، انتظر اكتماله أو ألغِه أولاً', 'warn');
      return;
    }
    if (isTafsirSurahDownloaded(surah)) {
      if (tafsirArmedDeleteSurah === surah) {
        disarmTafsirDelete();
        deleteTafsirDownload(surah);
      } else {
        disarmTafsirDelete();
        tafsirArmedDeleteSurah = surah;
        tafsirArmTimer = setTimeout(() => {
          disarmTafsirDelete();
          refreshTafsirDownloadUI();
        }, 3500);
        App.showToast('اضغط مرة أخرى لحذف التحميل من الجهاز', 'info');
        refreshTafsirDownloadUI();
      }
      return;
    }
    downloadTafsirSurah(surah);
  }

  function tafsirDownloadPercentText() {
    if (typeof tafsirDownload.fraction === 'number') {
      const overall = (tafsirDownload.partIdx + tafsirDownload.fraction) / Math.max(1, tafsirDownload.partCount);
      return `${App.toArabicDigits(Math.min(99, Math.floor(overall * 100)))}٪`;
    }
    return `${App.toArabicDigits(formatTafsirSize(tafsirDownload.receivedBytes))} م`;
  }

  function setTafsirDlButtonState(btn, surah, isRowButton) {
    if (!btn) return;
    btn.classList.remove('is-done', 'is-busy', 'is-armed');
    if (tafsirDownload.surah === surah) {
      btn.classList.add('is-busy');
      btn.textContent = tafsirDownloadPercentText();
      btn.title = 'اضغط لإلغاء التحميل';
    } else if (isTafsirSurahDownloaded(surah)) {
      if (tafsirArmedDeleteSurah === surah) {
        btn.classList.add('is-armed');
        btn.textContent = '🗑';
        btn.title = 'اضغط مرة أخرى لحذف التحميل';
      } else {
        btn.classList.add('is-done');
        btn.textContent = '✓';
        btn.title = 'محمّلة للاستماع بدون إنترنت — اضغط لحذف التحميل';
      }
    } else {
      btn.textContent = '⬇';
      btn.title = 'تحميل السورة للاستماع بدون إنترنت';
    }
    if (isRowButton) btn.setAttribute('aria-label', `${btn.title} — سورة ${tafsirSurahName(surah)}`);
  }

  function refreshTafsirDownloadUI() {
    tafsirRowEls.forEach((row, n) => {
      setTafsirDlButtonState(row.querySelector('.tafsir-row-dl'), n, true);
    });

    const mainBtn = document.getElementById('btnTafsirDownload');
    const status = document.getElementById('tafsirDlStatus');
    if (!mainBtn || !tafsirSelectedSurah) return;
    setTafsirDlButtonState(mainBtn, tafsirSelectedSurah, false);
    if (!status) return;
    if (tafsirDownload.surah === tafsirSelectedSurah) {
      const partsText =
        tafsirDownload.partCount > 1
          ? ` (الملف ${App.toArabicDigits(tafsirDownload.partIdx + 1)} من ${App.toArabicDigits(tafsirDownload.partCount)})`
          : '';
      status.textContent = `جاري التحميل ${tafsirDownloadPercentText()}${partsText} — اضغط الزر للإلغاء`;
    } else if (tafsirDownload.surah) {
      status.textContent = `جاري تحميل سورة ${tafsirSurahName(tafsirDownload.surah)} ${tafsirDownloadPercentText()}`;
    } else if (isTafsirSurahDownloaded(tafsirSelectedSurah)) {
      status.textContent =
        tafsirArmedDeleteSurah === tafsirSelectedSurah
          ? 'اضغط الزر مرة أخرى لحذف التحميل'
          : 'محمّلة على جهازك وتعمل بدون إنترنت';
    } else {
      status.textContent = '';
    }
  }

  // ---------- واجهة التبويب ----------
  function setTafsirSourceNote(text, isError) {
    const note = document.getElementById('tafsirSourceNote');
    const retry = document.getElementById('btnTafsirRetry');
    if (note) {
      note.textContent = text;
      note.classList.toggle('is-error', Boolean(isError));
    }
    if (retry) retry.classList.toggle('hidden', !isError);
  }

  function refreshTafsirCatalogNote(forceRefresh) {
    setTafsirSourceNote('جاري الاتصال بمصدر الصوت الرسمي...', false);
    return loadTafsirCatalog(forceRefresh)
      .then((cat) => {
        setTafsirSourceNote(cat.label || 'المختصر في تفسير القرآن الكريم صوتياً', false);
      })
      .catch((e) => {
        const dlCount = Object.keys(readTafsirDlIndex()).length;
        setTafsirSourceNote(
          `${(e && e.message) || 'تعذر الاتصال بالمصدر'}${dlCount ? ' — السور المحمّلة تعمل بدون إنترنت' : ''}`,
          true
        );
      });
  }

  function filterTafsirRows(rawQuery) {
    const clearBtn = document.getElementById('btnClearTafsirSearch');
    if (clearBtn) clearBtn.classList.toggle('hidden', !rawQuery);
    const q = App.normalizeArabic(rawQuery).replace(/^سوره\s+/, '');
    let shown = 0;
    tafsirRowEls.forEach((row, n) => {
      const name = App.normalizeArabic(tafsirSurahName(n));
      const match = !q || String(n) === q || name.includes(q);
      row.classList.toggle('hidden', !match);
      if (match) shown += 1;
    });
    const list = document.getElementById('tafsirSurahList');
    if (!list) return;
    let empty = document.getElementById('tafsirEmptyMsg');
    if (shown === 0) {
      if (!empty) {
        empty = document.createElement('div');
        empty.id = 'tafsirEmptyMsg';
        empty.className = 'tafsir-empty';
        empty.textContent = 'لا توجد سورة مطابقة لبحثك';
        list.appendChild(empty);
      }
    } else if (empty) {
      empty.remove();
    }
  }

  function buildTafsirSurahRows() {
    const list = document.getElementById('tafsirSurahList');
    if (!list) return;
    list.innerHTML = '';
    tafsirRowEls.clear();
    const frag = document.createDocumentFragment();
    SURAHS_META.forEach((meta, i) => {
      const n = i + 1;
      const row = document.createElement('div');
      row.className = 'tafsir-row';
      row.setAttribute('role', 'button');
      row.tabIndex = 0;
      row.dataset.surah = String(n);
      row.innerHTML =
        `<span class="tafsir-row-num">${App.toArabicDigits(n)}</span>` +
        `<span class="tafsir-row-main">` +
        `<span class="tafsir-row-name">سورة ${meta[0]}</span>` +
        `<span class="tafsir-row-meta">${meta[2]} • ${App.toArabicDigits(meta[1])} آية</span>` +
        `</span>` +
        `<button type="button" class="tafsir-row-dl" data-dl="${n}">⬇</button>`;
      tafsirRowEls.set(n, row);
      frag.appendChild(row);
    });
    list.appendChild(frag);
    refreshTafsirDownloadUI();
  }

  function bindTafsirTab() {
    if (tafsirTabBound) return;
    const list = document.getElementById('tafsirSurahList');
    if (!list) return;
    tafsirTabBound = true;

    const savedSpeed = Number(App.storage.get(TAFSIR_SPEED_KEY, 1));
    tafsirSpeed = TAFSIR_SPEEDS.includes(savedSpeed) ? savedSpeed : 1;
    applyTafsirSpeed();

    buildTafsirSurahRows();

    list.addEventListener('click', (e) => {
      const dlBtn = e.target.closest('.tafsir-row-dl');
      if (dlBtn) {
        e.stopPropagation();
        onTafsirDownloadAction(Number(dlBtn.dataset.dl));
        return;
      }
      const row = e.target.closest('.tafsir-row');
      if (row) openTafsirReader(Number(row.dataset.surah));
    });
    list.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('.tafsir-row-dl')) return;
      const row = e.target.closest('.tafsir-row');
      if (row) {
        e.preventDefault();
        openTafsirReader(Number(row.dataset.surah));
      }
    });

    const searchInput = document.getElementById('tafsirSurahSearch');
    const clearBtn = document.getElementById('btnClearTafsirSearch');
    if (searchInput) {
      searchInput.addEventListener('input', () => filterTafsirRows(searchInput.value));
      searchInput.addEventListener('search', () => {
        filterTafsirRows(searchInput.value);
        searchInput.blur();
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          searchInput.blur();
        }
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterTafsirRows('');
        searchInput.focus();
      });
    }

    const retryBtn = document.getElementById('btnTafsirRetry');
    if (retryBtn) retryBtn.addEventListener('click', () => refreshTafsirCatalogNote(true));

    const playBtn = document.getElementById('btnTafsirPlayPause');
    if (playBtn) playBtn.addEventListener('click', toggleTafsirPlayPause);
    const backBtn = document.getElementById('btnTafsirBack15');
    if (backBtn) backBtn.addEventListener('click', () => skipTafsir(-TAFSIR_SKIP_SECONDS));
    const fwdBtn = document.getElementById('btnTafsirFwd15');
    if (fwdBtn) fwdBtn.addEventListener('click', () => skipTafsir(TAFSIR_SKIP_SECONDS));
    const speedBtn = document.getElementById('btnTafsirSpeed');
    if (speedBtn) speedBtn.addEventListener('click', cycleTafsirSpeed);
    const dlMainBtn = document.getElementById('btnTafsirDownload');
    if (dlMainBtn) {
      dlMainBtn.addEventListener('click', () => {
        if (tafsirSelectedSurah) onTafsirDownloadAction(tafsirSelectedSurah);
      });
    }

    const seek = document.getElementById('tafsirSeekBar');
    if (seek) {
      seek.addEventListener('input', () => {
        tafsirScrubbing = true;
        const cur = document.getElementById('tafsirCurTime');
        if (cur) cur.textContent = formatTafsirTime(Number(seek.value));
      });
      seek.addEventListener('change', () => {
        if (tafsirSrcAssigned && !isTafsirSilentSrc()) {
          try {
            tafsirPlayer.currentTime = Number(seek.value);
          } catch (e) {
            // تجاهل
          }
        }
        tafsirScrubbing = false;
        updateTafsirProgressUI();
      });
    }

    tafsirPlayer.addEventListener('loadedmetadata', () => {
      if (isTafsirSilentSrc()) return;
      if (tafsirPendingSeek > 0 && Number.isFinite(tafsirPlayer.duration) && tafsirPlayer.duration > 0) {
        try {
          tafsirPlayer.currentTime = Math.min(tafsirPendingSeek, Math.max(0, tafsirPlayer.duration - 2));
        } catch (e) {
          // تجاهل
        }
      }
      tafsirPendingSeek = 0;
      applyTafsirSpeed();
      updateTafsirProgressUI();
    });
    tafsirPlayer.addEventListener('durationchange', updateTafsirProgressUI);
    tafsirPlayer.addEventListener('timeupdate', () => {
      if (isTafsirSilentSrc()) return;
      updateTafsirProgressUI();
      persistTafsirPosition(false);
    });
    ['play', 'pause'].forEach((ev) => tafsirPlayer.addEventListener(ev, updateTafsirPlayButton));
    tafsirPlayer.addEventListener('playing', () => {
      if (isTafsirSilentSrc() || !tafsirSrcAssigned) return;
      updateTafsirNowPlayingUI();
    });
    tafsirPlayer.addEventListener('waiting', () => {
      if (isTafsirSilentSrc() || !tafsirSrcAssigned || tafsirPlayer.paused) return;
      updateTafsirNowPlayingUI('جاري التحميل...');
    });
    tafsirPlayer.addEventListener('ended', () => {
      if (isTafsirSilentSrc() || !tafsirCurrent || !tafsirSrcAssigned) return;
      const cur = tafsirCurrent;
      if (cur.partIdx + 1 < cur.parts.length) {
        startTafsirPart(tafsirSession, cur.partIdx + 1, 0).catch(() => {
          App.showToast('تعذر تشغيل الجزء التالي من التفسير', 'warn');
        });
        return;
      }
      writeTafsirResume(cur.surah, null);
      const last = readTafsirLastSession();
      if (last && last.surah === cur.surah) App.storage.set(TAFSIR_LAST_KEY, null);
      refreshTafsirResumeCard();
      updateTafsirPlayButton();
    });
    tafsirPlayer.addEventListener('error', () => {
      if (isTafsirSilentSrc() || !tafsirSrcAssigned || !tafsirCurrent) return;
      tafsirPreparing = false;
      updateTafsirNowPlayingUI('تعذر تحميل الملف الصوتي — اضغط ▶ للمحاولة مرة أخرى');
      App.showToast('تعذر تشغيل صوت التفسير، تأكد من اتصال الإنترنت', 'warn');
      tafsirSrcAssigned = false;
    });

    // لا يتداخل صوت التفسير مع تلاوة المصحف أو آية اليوم
    quranAudio.addEventListener('play', pauseTafsirPlayer);
    dailyAudio.addEventListener('play', pauseTafsirPlayer);

    window.addEventListener('mihrab:tabchange', (e) => {
      const tab = e.detail && e.detail.tab;
      if (tab === 'tafsir') {
        refreshTafsirCatalogNote(false);
        refreshTafsirDownloadUI();
        refreshTafsirResumeCard();
      } else if (tafsirSelectedSurah && !tafsirPlayer.paused) {
        pauseTafsirPlayer();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') persistTafsirPosition(true);
    });
    window.addEventListener('pagehide', () => persistTafsirPosition(true));

    bindTafsirReader();
    tafsirPlayer.addEventListener('pause', () => saveTafsirLastSession(true));
    refreshTafsirResumeCard();
  }

  // ==================== قارئ آيات التفسير: صفحة المصحف نفسها مع مشغل صوتي عائم لصوت المختصر ====================
  // مستقل تماماً عن قارئ المصحف: معرّفات tfr* وحالة وإعدادات محفوظة خاصة به، ولا يغيّر أي حالة في قسم القرآن.
  // بلا تظليل ولا تمرير تلقائي: النص كاملاً بأدوات القراءة (الورق، الوضع الليلي، حجم الخط) والصوت مستقل عنه.
  const TFR_SPEEDS = [1, 1.25, 1.5];
  const TFR_PAPERS = ['cream', 'white', 'sage', 'dark'];
  const TFR_BARS_IDLE_MS = 5000;
  const TFR_PAPER_KEY = 'mihrab_tafsir_paper';
  const TFR_PREV_LIGHT_PAPER_KEY = 'mihrab_tafsir_prev_light_paper';
  const TFR_FONT_KEY = 'mihrab_tafsir_font_size';
  const TFR_MOM_KEY = 'mihrab_tafsir_mom_mode';
  const TFR_SCROLL_SPEEDS = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.7, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10];
  const TFR_SCROLL_SPEED_KEY = 'mihrab_tafsir_scroll_speed';
  const TFR_USER_SCROLL_PAUSE_MS = 2500;

  function tfrInitialPaper() {
    const saved = App.storage.get(TFR_PAPER_KEY, App.storage.get('mihrab_mushaf_paper', 'cream'));
    return TFR_PAPERS.includes(saved) ? saved : 'cream';
  }

  function tfrInitialFontSize() {
    const n = Number(App.storage.get(TFR_FONT_KEY, App.storage.get('mihrab_quran_font_size', 26)));
    return Number.isFinite(n) ? Math.max(18, Math.min(44, n)) : 26;
  }

  let tfrBound = false;
  let tfrOpen = false;
  let tfrSurah = 0;
  let tfrAyahs = [];
  let tfrPages = [];
  let tfrPageIdx = 0;
  let tfrLoadToken = 0;
  let tfrListScrollY = 0;
  let tfrBarsVisible = false;
  let tfrBarsTimer = null;
  let tfrScrubbing = false;
  let tfrLandscape = false;
  let tfrLandscapeRotated = false;
  let tfrGeometryBound = false;
  let tfrTouchBound = false;
  let tfrHudTimer = null;
  let tfrPaperStyle = tfrInitialPaper();
  let tfrPrevLightPaper = TFR_PAPERS.includes(App.storage.get(TFR_PREV_LIGHT_PAPER_KEY, 'cream'))
    ? App.storage.get(TFR_PREV_LIGHT_PAPER_KEY, 'cream')
    : 'cream';
  let tfrFontSize = tfrInitialFontSize();
  let tfrMomMode = Boolean(App.storage.get(TFR_MOM_KEY, false));
  let tfrScrollSpeed = TFR_SCROLL_SPEEDS.includes(Number(App.storage.get(TFR_SCROLL_SPEED_KEY, 1)))
    ? Number(App.storage.get(TFR_SCROLL_SPEED_KEY, 1))
    : 1;
  let tfrPageStarts = [];
  let tfrPageProgress = 0; // تقدم تمرير الصفحة الحالية من 0 إلى 1
  let tfrAudioTotal = 0; // مدة صوت السورة كاملة بالثواني
  let tfrNeedsSync = false; // مزامنة الصفحة مع موضع الصوت (بعد الفتح أو سحب الشريط)
  let tfrScrollRaf = 0;
  let tfrScrollLastTs = 0;
  let tfrScrollPos = null;
  let tfrUserMoved = false;
  let tfrUserHeld = false;
  let tfrLastUserAt = 0;
  const tfrPartDurations = new Map();

  function tfrEl(id) {
    return document.getElementById(id);
  }


  // ---------- إعدادات العرض (الخط، الورق، الوضع الليلي، وضع الوالدة) ----------
  function applyTfrFontSize() {
    const view = tfrEl('tfrReadingView');
    if (view) view.style.setProperty('--quran-font-size', `${tfrFontSize}px`);
    App.storage.set(TFR_FONT_KEY, tfrFontSize);
  }

  function applyTfrMomUI() {
    const view = tfrEl('tfrReadingView');
    if (view) view.classList.toggle('tfr-mom', tfrMomMode);
    const btn = tfrEl('tfrBtnMom');
    if (btn) {
      btn.classList.toggle('active', tfrMomMode);
      btn.innerHTML = tfrMomMode ? '<span>🌙 وضع الوالدة: مفعّل</span>' : '<span>🌙 وضع الوالدة: مغلق</span>';
    }
  }

  function applyTfrPaperStyle(paperStyle, savePrevLight = true) {
    const valid = TFR_PAPERS.includes(paperStyle) ? paperStyle : 'cream';
    tfrPaperStyle = valid;
    App.storage.set(TFR_PAPER_KEY, valid);

    if (savePrevLight && valid !== 'dark') {
      tfrPrevLightPaper = valid;
      App.storage.set(TFR_PREV_LIGHT_PAPER_KEY, valid);
    }

    const paperEl = tfrEl('tfrPaper');
    if (paperEl) paperEl.setAttribute('data-paper', valid);

    document.querySelectorAll('#tfrTopBar .tfr-bg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.paper === valid);
    });

    const isDark = valid === 'dark';
    const nightBtn = tfrEl('tfrBtnNight');
    const nightIcon = tfrEl('tfrNightIcon');
    if (nightBtn) nightBtn.classList.toggle('active', isDark);
    if (nightIcon) nightIcon.textContent = isDark ? '☀️' : '🌙';
    refreshTfrHudInfo();
  }

  function toggleTfrNightMode() {
    if (tfrPaperStyle === 'dark') {
      applyTfrPaperStyle(tfrPrevLightPaper || 'cream', true);
      App.showToast('تمت العودة لخلفية المصحف النهارية', 'info');
    } else {
      applyTfrPaperStyle('dark', false);
      App.showToast('تم تفعيل الوضع الليلي الداكن للقراءة', 'success');
    }
  }

  function changeTfrFontSize(delta) {
    tfrFontSize = Math.max(18, Math.min(44, tfrFontSize + delta));
    applyTfrFontSize();
  }




  function buildTfrPages(ayahs) {
    const pagesMap = new Map();
    ayahs.forEach((ayah, i) => {
      const pNum = ayah.page || 1;
      if (!pagesMap.has(pNum)) {
        pagesMap.set(pNum, { page: pNum, juz: ayah.juz || 1, ayahIndices: [] });
      }
      pagesMap.get(pNum).ayahIndices.push(i);
    });
    return Array.from(pagesMap.values());
  }

  function findTfrPageIndex(ayahIdx) {
    for (let i = 0; i < tfrPages.length; i++) {
      if (tfrPages[i].ayahIndices.includes(ayahIdx)) return i;
    }
    return 0;
  }

  function renderTfrPage(pageIdx, scrollToTop = false) {
    if (!tfrPages.length || !(tfrSurah >= 1)) return;
    tfrPageIdx = Math.max(0, Math.min(pageIdx, tfrPages.length - 1));
    const pageObj = tfrPages[tfrPageIdx];
    const meta = SURAHS_META[tfrSurah - 1];

    const headerCard = tfrEl('tfrHeaderCard');
    const basmalaEl = tfrEl('tfrBasmala');
    const titleEl = tfrEl('tfrSurahTitle');
    const metaEl = tfrEl('tfrSurahMeta');
    const topSurahName = tfrEl('tfrTopSurahName');
    if (titleEl) titleEl.textContent = `سورة ${meta[0]}`;
    if (topSurahName) topSurahName.textContent = `سورة ${meta[0]}`;
    if (metaEl) metaEl.textContent = `${meta[2]} • ${App.toArabicDigits(meta[1])} آيات`;

    if (headerCard) headerCard.classList.toggle('hidden', tfrPageIdx !== 0);
    if (basmalaEl) {
      basmalaEl.classList.toggle('hidden', tfrPageIdx !== 0 || tfrSurah === 1 || tfrSurah === 9);
    }

    const pageInfoText = `صفحة ${App.toArabicDigits(pageObj.page)} • الجزء ${App.toArabicDigits(pageObj.juz)}`;
    const topPageLabel = tfrEl('tfrPageLabel');
    const bottomInfo = tfrEl('tfrPageBottomInfo');
    if (topPageLabel) topPageLabel.textContent = pageInfoText;
    if (bottomInfo) bottomInfo.textContent = `سورة ${meta[0]} — ${pageInfoText}`;

    const disablePrev = tfrPageIdx <= 0;
    const disableNext = tfrPageIdx >= tfrPages.length - 1;
    const counterText = `${App.toArabicDigits(tfrPageIdx + 1)} من ${App.toArabicDigits(tfrPages.length)}`;
    ['tfrBarPageCount', 'tfrPaperPageCount'].forEach((id) => {
      const el = tfrEl(id);
      if (el) el.textContent = counterText;
    });
    ['tfrBtnPrevPage', 'tfrBtnHudPrevPage', 'tfrBarPrevPage', 'tfrPaperPrevPage'].forEach((id) => {
      const btn = tfrEl(id);
      if (btn) btn.disabled = disablePrev;
    });
    ['tfrBtnNextPage', 'tfrBtnHudNextPage', 'tfrBarNextPage', 'tfrPaperNextPage'].forEach((id) => {
      const btn = tfrEl(id);
      if (btn) btn.disabled = disableNext;
    });

    const container = tfrEl('tfrAyahs');
    if (!container) return;
    container.innerHTML = '';

    const frag = document.createDocumentFragment();
    pageObj.ayahIndices.forEach((ayahIdx) => {
      const ayah = tfrAyahs[ayahIdx];
      const span = document.createElement('span');
      span.className = 'mushaf-ayah';
      span.id = `tfr-ayah-${ayahIdx}`;
      span.dataset.index = String(ayahIdx);
      span.innerHTML = `${ayah.text}<span class="mushaf-ayah-num">﴿${App.toArabicDigits(ayah.numberInSurah)}﴾</span> `;
      span.addEventListener('contextmenu', (e) => {
        e.preventDefault();
      });
      frag.appendChild(span);
    });
    container.appendChild(frag);
    saveTafsirLastPage();

    if (scrollToTop) {
      if (tfrLandscape) {
        const paperEl = tfrEl('tfrPaper');
        if (paperEl) paperEl.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        (document.scrollingElement || document.documentElement).scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  async function loadTfrSurahText(surah) {
    const token = ++tfrLoadToken;
    const container = tfrEl('tfrAyahs');
    if (container) {
      container.innerHTML = '<div class="loading-state">جاري تحميل النص العثماني المعتمد...</div>';
    }
    try {
      const items = await fetchUthmaniSurahText(surah);
      if (token !== tfrLoadToken || !tfrOpen || tfrSurah !== surah) return;
      tfrAyahs = items;
      tfrPages = buildTfrPages(tfrAyahs);
      buildTfrPageStarts();
      tfrPageProgress = 0;
      tfrNeedsSync = true;
      resetTfrScrollState();
      const resumeIdx = tfrPages.findIndex((pg) => pg.page === tfrPendingPage);
      tfrPendingPage = 0;
      renderTfrPage(Math.max(0, resumeIdx), false);
      refreshTfrHudInfo();
    } catch (err) {
      if (token !== tfrLoadToken) return;
      if (container) {
        container.innerHTML = '<div class="loading-state">تعذر تحميل نص السورة، تحقق من اتصال الإنترنت ثم أعد فتح السورة.</div>';
      }
      App.showToast('تعذر جلب نص السورة من الخادم', 'warn');
    }
  }










  // ---------- تحديث واجهة المشغل العائم (تُستدعى من دوال مشغل التفسير الأصلية) ----------
  function refreshTfrPlayButtons() {
    if (!tfrOpen) return;
    const showPause = !tafsirPlayer.paused && !isTafsirSilentSrc() ? true : tafsirPreparing;
    const playIcon = tfrEl('tfrPlayIcon');
    const pauseIcon = tfrEl('tfrPauseIcon');
    if (playIcon) playIcon.classList.toggle('hidden', showPause);
    if (pauseIcon) pauseIcon.classList.toggle('hidden', !showPause);
    const hudPlay = tfrEl('tfrBtnHudPlay');
    if (hudPlay) hudPlay.textContent = showPause ? '⏸' : '▶';
  }

  function refreshTfrSpeedLabel() {
    const btn = tfrEl('tfrBtnSpeed');
    if (btn) btn.textContent = `${tafsirSpeed}×`;
  }

  function refreshTfrNowPlaying() {
    if (!tfrOpen) return;
    const titleEl = tfrEl('tfrNowTitle');
    const subEl = tfrEl('tfrNowSub');
    const srcTitle = tfrEl('tafsirNowTitle');
    const srcSub = tfrEl('tafsirNowSub');
    if (titleEl) titleEl.textContent = srcTitle && srcTitle.textContent ? srcTitle.textContent : `سورة ${tafsirSurahName(tfrSurah)}`;
    if (subEl) subEl.textContent = srcSub ? srcSub.textContent : '';
  }

  function refreshTfrProgressUI() {
    if (!tfrOpen || tfrScrubbing) return;
    const seek = tfrEl('tfrSeekBar');
    const cur = tfrEl('tfrCurTime');
    const dur = tfrEl('tfrDurTime');
    const d = tafsirPlayer.duration;
    const t = tafsirPlayer.currentTime || 0;
    const hasDur = Number.isFinite(d) && d > 0 && !isTafsirSilentSrc();
    if (seek) {
      seek.max = hasDur ? String(d) : '100';
      seek.value = hasDur ? String(t) : '0';
    }
    if (cur) cur.textContent = formatTafsirTime(hasDur ? t : 0);
    if (dur) dur.textContent = hasDur ? formatTafsirTime(d) : '00:00';
  }

  function refreshTfrHudInfo() {
    const label = tfrEl('tfrHudLabel');
    const nightBtn = tfrEl('tfrBtnHudNight');
    if (label && tfrSurah >= 1) {
      label.textContent = `سورة ${tafsirSurahName(tfrSurah)}`;
    }
    if (nightBtn) nightBtn.textContent = tfrPaperStyle === 'dark' ? '☀️' : '🌙';
  }

  // ---------- إظهار/إخفاء الأشرطة باللمس ----------
  function tfrShowBars() {
    if (!tfrOpen || tfrLandscape) return;
    const topBar = tfrEl('tfrTopBar');
    const playerBar = tfrEl('tfrPlayerBar');
    if (topBar) topBar.classList.remove('bar-hidden');
    if (playerBar) playerBar.classList.remove('bar-hidden');
    tfrBarsVisible = true;

    if (tfrBarsTimer) clearTimeout(tfrBarsTimer);
    tfrBarsTimer = setTimeout(() => {
      if (tfrScrubbing) {
        tfrShowBars();
        return;
      }
      tfrHideBars();
    }, TFR_BARS_IDLE_MS);
  }

  function tfrHideBars() {
    const topBar = tfrEl('tfrTopBar');
    const playerBar = tfrEl('tfrPlayerBar');
    if (topBar) topBar.classList.add('bar-hidden');
    if (playerBar) playerBar.classList.add('bar-hidden');
    tfrBarsVisible = false;
    if (tfrBarsTimer) {
      clearTimeout(tfrBarsTimer);
      tfrBarsTimer = null;
    }
  }

  function showTfrHudTemporarily() {
    if (!tfrLandscape) return;
    const hud = tfrEl('tfrHud');
    if (!hud) return;
    hud.classList.remove('hidden');
    hud.classList.remove('hud-hidden');
    if (tfrHudTimer) clearTimeout(tfrHudTimer);
    tfrHudTimer = setTimeout(() => {
      if (tfrLandscape) hideTfrHud();
    }, TFR_BARS_IDLE_MS);
  }

  function hideTfrHud() {
    const hud = tfrEl('tfrHud');
    if (hud) hud.classList.add('hud-hidden');
    if (tfrHudTimer) {
      clearTimeout(tfrHudTimer);
      tfrHudTimer = null;
    }
  }

  function toggleTfrBarsOnTap() {
    if (!tfrOpen) return;
    if (tfrLandscape) {
      const hud = tfrEl('tfrHud');
      const hudShown = hud && !hud.classList.contains('hidden') && !hud.classList.contains('hud-hidden');
      if (hudShown) hideTfrHud();
      else showTfrHudTemporarily();
      return;
    }
    if (tfrBarsVisible) tfrHideBars();
    else tfrShowBars();
  }

  // ---------- العرض الأفقي بملء الشاشة (نفس آلية المصحف على مسرح مستقل) ----------
  function applyTfrLandscapeGeometry() {
    const stage = tfrEl('tfrStage');
    if (!stage || !tfrLandscape) return;

    const vv = window.visualViewport;
    const viewW = Math.round((vv && vv.width) || window.innerWidth || document.documentElement.clientWidth || 0);
    const viewH = Math.round((vv && vv.height) || window.innerHeight || document.documentElement.clientHeight || 0);
    if (viewW <= 0 || viewH <= 0) return;

    if (viewH > viewW) {
      tfrLandscapeRotated = true;
      stage.style.setProperty('--ls-w', `${viewH}px`);
      stage.style.setProperty('--ls-h', `${viewW}px`);
      stage.style.setProperty('--ls-transform', `translateX(${viewW}px) rotate(90deg)`);
    } else {
      tfrLandscapeRotated = false;
      stage.style.setProperty('--ls-w', `${viewW}px`);
      stage.style.setProperty('--ls-h', `${viewH}px`);
      stage.style.setProperty('--ls-transform', 'none');
    }
    stage.classList.toggle('landscape-rotated', tfrLandscapeRotated);
  }

  function clearTfrLandscapeGeometry() {
    const stage = tfrEl('tfrStage');
    tfrLandscapeRotated = false;
    if (!stage) return;
    stage.style.removeProperty('--ls-w');
    stage.style.removeProperty('--ls-h');
    stage.style.removeProperty('--ls-transform');
    stage.classList.remove('landscape-rotated');
  }

  function bindTfrLandscapeGeometryListeners() {
    if (tfrGeometryBound) return;
    tfrGeometryBound = true;
    const onViewportChange = () => {
      if (tfrLandscape) {
        applyTfrLandscapeGeometry();
        setTimeout(() => {
          if (tfrLandscape) applyTfrLandscapeGeometry();
        }, 220);
      }
    };
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onViewportChange);
    }
  }

  function bindTfrRotatedTouchScroll() {
    if (tfrTouchBound) return;
    const paper = tfrEl('tfrPaper');
    if (!paper) return;
    tfrTouchBound = true;

    let lastX = 0;
    let dragging = false;

    paper.addEventListener(
      'touchstart',
      (e) => {
        if (!tfrLandscape || !tfrLandscapeRotated || e.touches.length !== 1) return;
        dragging = true;
        lastX = e.touches[0].clientX;
      },
      { passive: true }
    );

    paper.addEventListener(
      'touchmove',
      (e) => {
        if (!dragging || !tfrLandscape || !tfrLandscapeRotated || e.touches.length !== 1) return;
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

  async function enterTfrLandscape() {
    const stage = tfrEl('tfrStage');
    if (!stage || !tfrOpen) return;

    tfrHideBars();
    tfrLandscape = true;
    resetTfrScrollState();
    document.body.classList.add('tafsir-landscape-active');
    stage.classList.add('landscape-active');

    bindTfrLandscapeGeometryListeners();
    bindTfrRotatedTouchScroll();
    applyTfrLandscapeGeometry();
    refreshTfrHudInfo();
    refreshTfrPlayButtons();
    showTfrHudTemporarily();

    const locked = await lockScreenLandscapeIfPossible();
    if (!tfrLandscape) {
      unlockScreenOrientationIfPossible();
      return;
    }
    if (locked) {
      setTimeout(() => {
        if (tfrLandscape) applyTfrLandscapeGeometry();
      }, 350);
    }
  }

  function exitTfrLandscape(skipShowBars) {
    const stage = tfrEl('tfrStage');
    const hud = tfrEl('tfrHud');
    tfrLandscape = false;
    resetTfrScrollState();

    document.body.classList.remove('tafsir-landscape-active');
    if (stage) stage.classList.remove('landscape-active');
    clearTfrLandscapeGeometry();
    unlockScreenOrientationIfPossible();
    if (hud) hud.classList.add('hidden');
    if (tfrHudTimer) {
      clearTimeout(tfrHudTimer);
      tfrHudTimer = null;
    }

    if (tfrOpen && !skipShowBars) tfrShowBars();
  }

  // ---------- التمرير التلقائي البطيء بحسب تقدّم الصوت (بلا أي تظليل) ----------
  // موضع التمرير = نسبة تقدم الصوت (currentTime/duration عبر كل أجزاء الملف) × سرعة التمرير،
  // موزّعة على صفحات المصحف بحسب عدد حروف كل صفحة ثم على طول الصفحة الحالية.
  // يتوقف مؤقتاً عند لمس المستخدم للورقة أو تمريره بيده، ويستأنف بهدوء من الموضع الذي تركه فيه.
  function buildTfrPageStarts() {
    const weights = tfrPages.map((pg) =>
      pg.ayahIndices.reduce(
        (sum, i) => sum + Math.max(1, stripArabicMarksForLength(tfrAyahs[i].text).replace(/\s/g, '').length),
        0
      )
    );
    const total = weights.reduce((sum, w) => sum + w, 0) || 1;
    tfrPageStarts = [];
    let acc = 0;
    for (let i = 0; i < weights.length; i++) {
      tfrPageStarts.push(acc / total);
      acc += weights[i];
    }
  }

  function recordTfrPartDuration() {
    if (!tafsirCurrent || isTafsirSilentSrc()) return;
    const d = tafsirPlayer.duration;
    if (Number.isFinite(d) && d > 0) {
      tfrPartDurations.set(`${tafsirCurrent.surah}:${tafsirCurrent.partIdx}`, d);
    }
  }

  // نسبة تقدم الصوت من 0 إلى 1 عبر كل أجزاء ملف السورة (الجزء غير المعروف مدته يُقدَّر بمتوسط المعروف)
  function getTfrAudioFraction() {
    const cur = tafsirCurrent;
    if (!cur || cur.surah !== tfrSurah || !tafsirSrcAssigned || isTafsirSilentSrc()) return null;
    const d = tafsirPlayer.duration;
    const t = tafsirPlayer.currentTime;
    if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(t)) return null;

    const n = cur.parts.length;
    const durs = [];
    for (let i = 0; i < n; i++) {
      const v = i === cur.partIdx ? d : tfrPartDurations.get(`${cur.surah}:${i}`);
      durs.push(Number.isFinite(v) && v > 0 ? v : 0);
    }
    const known = durs.filter((v) => v > 0);
    const avg = known.reduce((sum, v) => sum + v, 0) / (known.length || 1);
    let total = 0;
    let elapsed = 0;
    for (let i = 0; i < n; i++) {
      const v = durs[i] > 0 ? durs[i] : avg;
      total += v;
      if (i < cur.partIdx) elapsed += v;
    }
    elapsed += Math.min(Math.max(0, t), d);
    tfrAudioTotal = total;
    return total > 0 ? Math.min(1, elapsed / total) : null;
  }

  function locateTfrPage(fraction) {
    let page = 0;
    for (let i = 0; i < tfrPageStarts.length; i++) {
      if (tfrPageStarts[i] <= fraction + 1e-9) page = i;
      else break;
    }
    const start = tfrPageStarts[page] || 0;
    const end = page + 1 < tfrPageStarts.length ? tfrPageStarts[page + 1] : 1;
    const local = end > start ? (fraction - start) / (end - start) : 0;
    return { page, local: Math.min(1, Math.max(0, local)) };
  }

  function getTfrScrollEl() {
    if (tfrLandscape) return tfrEl('tfrPaper');
    return document.scrollingElement || document.documentElement;
  }

  function getTfrScrollTop() {
    const el = getTfrScrollEl();
    return el ? el.scrollTop || 0 : 0;
  }

  function getTfrMaxScroll() {
    const el = getTfrScrollEl();
    if (!el) return 0;
    const viewH = tfrLandscape ? el.clientHeight : window.innerHeight || document.documentElement.clientHeight;
    return Math.max(0, el.scrollHeight - viewH);
  }

  function setTfrScrollTop(y) {
    const el = getTfrScrollEl();
    if (!el) return;
    if (tfrLandscape) {
      el.scrollTop = y;
    } else {
      window.scrollTo(0, y);
    }
  }

  function resetTfrScrollState() {
    tfrScrollPos = null;
    tfrUserMoved = false;
    tfrUserHeld = false;
    tfrLastUserAt = 0;
  }

  // بعد تنقل المستخدم بين الصفحات يدوياً: يبدأ التمرير من أعلى الصفحة المعروضة ولا نعيده قسراً لموضع الصوت
  function syncTfrPageOffset() {
    tfrPageProgress = 0;
    tfrScrollPos = null;
    tfrNeedsSync = false;
  }

  // إيقاع التمرير = حصة الصفحة من مدة الصوت ÷ سرعة التمرير، ويتوقف عند أسفل الصفحة؛ تقليب الصفحات يدوي فقط
  function tfrScrollFrame(ts) {
    tfrScrollRaf = requestAnimationFrame(tfrScrollFrame);
    const dt = tfrScrollLastTs ? Math.min(100, ts - tfrScrollLastTs) : 16;
    tfrScrollLastTs = ts;
    if (!tfrOpen || !tfrPages.length || !tfrPageStarts.length) return;

    recordTfrPartDuration();
    if (tafsirPlayer.paused || isTafsirSilentSrc()) return;
    const f = getTfrAudioFraction();
    if (f === null) return;

    // بعد سحب شريط الصوت: نضبط موضع التمرير فقط إن كان الصوت داخل الصفحة المعروضة (لا نغيّر الصفحة أبداً)
    if (tfrNeedsSync) {
      tfrNeedsSync = false;
      const loc = locateTfrPage(f);
      if (loc.page === tfrPageIdx) {
        tfrPageProgress = loc.local;
        resetTfrScrollState();
        return;
      }
    }

    const now = Date.now();
    const actual = getTfrScrollTop();

    // حركة لم نصنعها نحن (سحب أو زخم تمرير بإصبع المستخدم): نتوقف مؤقتاً
    if (tfrScrollPos !== null && Math.abs(actual - tfrScrollPos) > 3) {
      tfrUserMoved = true;
      tfrLastUserAt = now;
      tfrScrollPos = actual;
      return;
    }
    if (tfrUserHeld || now - tfrLastUserAt < TFR_USER_SCROLL_PAUSE_MS) return;

    const max = getTfrMaxScroll();

    // استئناف بعد تمرير يدوي: نكمل من حيث تركنا المستخدم
    if (tfrUserMoved) {
      if (max > 0) tfrPageProgress = Math.min(1, Math.max(0, actual / max));
      tfrUserMoved = false;
    }

    const start = tfrPageStarts[tfrPageIdx] || 0;
    const end = tfrPageIdx + 1 < tfrPageStarts.length ? tfrPageStarts[tfrPageIdx + 1] : 1;
    const pageSeconds = Math.max(1, (end - start) * tfrAudioTotal);
    const rate = tafsirPlayer.playbackRate || 1;
    tfrPageProgress = Math.min(1, tfrPageProgress + ((dt / 1000) * rate * tfrScrollSpeed) / pageSeconds);

    if (max <= 0) return;
    tfrScrollPos = tfrPageProgress * max;
    const r = Math.round(tfrScrollPos);
    if (r !== Math.round(actual)) setTfrScrollTop(r);
  }

  function startTfrAutoScroll() {
    if (tfrScrollRaf) return;
    resetTfrScrollState();
    tfrScrollLastTs = 0;
    tfrScrollRaf = requestAnimationFrame(tfrScrollFrame);
  }

  function stopTfrAutoScroll() {
    if (tfrScrollRaf) cancelAnimationFrame(tfrScrollRaf);
    tfrScrollRaf = 0;
    resetTfrScrollState();
  }

  function refreshTfrScrollSpeedLabel() {
    const text = `سرعة التمرير ${tfrScrollSpeed.toFixed(1)}×`;
    const label = tfrEl('tfrScrollLabel');
    if (label) label.textContent = text;
  }

  function changeTfrScrollSpeed(direction) {
    let i = TFR_SCROLL_SPEEDS.indexOf(tfrScrollSpeed);
    if (i < 0) i = TFR_SCROLL_SPEEDS.indexOf(1);
    i = Math.max(0, Math.min(TFR_SCROLL_SPEEDS.length - 1, i + direction));
    tfrScrollSpeed = TFR_SCROLL_SPEEDS[i];
    App.storage.set(TFR_SCROLL_SPEED_KEY, tfrScrollSpeed);
    refreshTfrScrollSpeedLabel();
    if (tfrLandscape) App.showToast(`سرعة التمرير ${tfrScrollSpeed.toFixed(1)}×`, 'info');
  }

  // ---------- تقليب الصفحات يدوياً: أزرار وسحب أفقي ----------
  function goTfrPage(delta) {
    const target = tfrPageIdx + delta;
    if (!tfrOpen || target < 0 || target >= tfrPages.length) return;
    renderTfrPage(target, true);
    syncTfrPageOffset();
  }

  function buildTfrPageNav(prefix) {
    const nav = document.createElement('div');
    nav.id = `${prefix}PageNav`;
    nav.dir = 'rtl';
    nav.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin:10px 0 4px;';
    const btnCss =
      'flex:1;min-height:42px;padding:8px 10px;border-radius:12px;border:1px solid rgba(212,175,55,.7);' +
      'background:rgba(212,175,55,.14);color:inherit;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer;';
    nav.innerHTML =
      `<button type="button" id="${prefix}PrevPage" style="${btnCss}">▶ الصفحة السابقة</button>` +
      `<span id="${prefix}PageCount" style="font-size:.8rem;white-space:nowrap;"></span>` +
      `<button type="button" id="${prefix}NextPage" style="${btnCss}">الصفحة التالية ◀</button>`;
    return nav;
  }

  function setupTfrPageNav() {
    const bar = tfrEl('tfrPlayerBar');
    const paper = tfrEl('tfrPaper');
    if (bar && !tfrEl('tfrBarPageNav')) bar.appendChild(buildTfrPageNav('tfrBar'));
    if (paper && !tfrEl('tfrPaperPageNav')) paper.appendChild(buildTfrPageNav('tfrPaper'));

    [['tfrBar', true], ['tfrPaper', false]].forEach(([prefix, keepBars]) => {
      [['PrevPage', -1], ['NextPage', 1]].forEach(([suffix, delta]) => {
        const btn = tfrEl(prefix + suffix);
        if (!btn) return;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (keepBars) tfrShowBars();
          goTfrPage(delta);
        });
        // زر معطّل (أول/آخر صفحة) يظهر باهتاً
        const dim = () => {
          btn.style.opacity = btn.disabled ? '0.35' : '1';
        };
        new MutationObserver(dim).observe(btn, { attributes: true, attributeFilter: ['disabled'] });
        dim();
      });
    });

    if (!paper) return;
    paper.style.touchAction = 'pan-y pinch-zoom';

    // السحب كتقليب المصحف: من اليسار إلى اليمين = التالية، ومن اليمين إلى اليسار = السابقة
    let startX = 0;
    let startY = 0;
    let startAt = 0;
    let tracking = false;
    paper.addEventListener(
      'touchstart',
      (e) => {
        tracking = e.touches.length === 1;
        if (!tracking) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startAt = Date.now();
      },
      { passive: true }
    );
    paper.addEventListener(
      'touchend',
      (e) => {
        if (!tracking || !e.changedTouches.length) return;
        tracking = false;
        const sx = e.changedTouches[0].clientX - startX;
        const sy = e.changedTouches[0].clientY - startY;
        // في العرض الأفقي المُدوَّر برمجياً (90°) يصبح محور الشاشة الرأسي هو أفقي الصفحة
        const rotated = tfrLandscape && tfrLandscapeRotated;
        const dx = rotated ? sy : sx;
        const dy = rotated ? -sx : sy;
        if (Date.now() - startAt > 800 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        goTfrPage(dx > 0 ? 1 : -1);
      },
      { passive: true }
    );
    paper.addEventListener(
      'touchcancel',
      () => {
        tracking = false;
      },
      { passive: true }
    );
  }

  // ---------- فتح القارئ وإغلاقه ----------
  function showTfrReader(surah) {
    tfrSurah = surah;
    tfrOpen = true;
    tfrAyahs = [];
    tfrPages = [];
    tfrPageIdx = 0;
    tfrListScrollY = window.scrollY || (document.scrollingElement && document.scrollingElement.scrollTop) || 0;

    const tabView = tfrEl('view-tafsir');
    const readingView = tfrEl('tfrReadingView');
    if (tabView) tabView.classList.add('tfr-open');
    if (readingView) readingView.classList.remove('hidden');
    document.body.classList.add('tafsir-reading-active');

    const meta = SURAHS_META[surah - 1];
    const topSurahName = tfrEl('tfrTopSurahName');
    const titleEl = tfrEl('tfrSurahTitle');
    const metaEl = tfrEl('tfrSurahMeta');
    if (topSurahName) topSurahName.textContent = `سورة ${meta[0]}`;
    if (titleEl) titleEl.textContent = `سورة ${meta[0]}`;
    if (metaEl) metaEl.textContent = `${meta[2]} • ${App.toArabicDigits(meta[1])} آيات`;
    const headerCard = tfrEl('tfrHeaderCard');
    const basmalaEl = tfrEl('tfrBasmala');
    if (headerCard) headerCard.classList.remove('hidden');
    if (basmalaEl) basmalaEl.classList.toggle('hidden', surah === 1 || surah === 9);

    window.scrollTo({ top: 0, behavior: 'auto' });

    applyTafsirSpeed();
    refreshTfrNowPlaying();
    refreshTfrProgressUI();
    refreshTfrPlayButtons();
    refreshTfrHudInfo();
    tfrShowBars();
    tfrPageProgress = 0;
    tfrPageStarts = [];
    startTfrAutoScroll();
    refreshTafsirResumeCard();
    loadTfrSurahText(surah);
  }

  function closeTafsirReader() {
    if (!tfrOpen) return;
    persistTafsirPosition(true);
    if (tfrLandscape) exitTfrLandscape(true);
    tfrHideBars();
    stopTfrAutoScroll();
    tfrOpen = false;
    tfrLoadToken += 1;
    tfrScrubbing = false;

    const tabView = tfrEl('view-tafsir');
    const readingView = tfrEl('tfrReadingView');
    if (readingView) readingView.classList.add('hidden');
    if (tabView) tabView.classList.remove('tfr-open');
    document.body.classList.remove('tafsir-reading-active');
    tfrPendingPage = 0;
    refreshTafsirResumeCard();

    window.scrollTo({ top: tfrListScrollY, behavior: 'auto' });
  }

  // الضغط على سورة في قائمة التفسير: يفتح صفحة آياتها ويبدأ صوت المختصر (إلا إن كانت هي الجارية فيستمر حالها كما هو)
  function openTafsirReader(surah) {
    if (!(surah >= 1 && surah <= 114)) return;
    const alreadyLoaded =
      tafsirCurrent && tafsirCurrent.surah === surah && tafsirSrcAssigned && tafsirSelectedSurah === surah;
    if (!alreadyLoaded) {
      // داخل لمسة المستخدم مباشرة كي يبقى تشغيل الصوت مسموحاً في WebView أندرويد
      playTafsirSurah(surah);
    }
    showTfrReader(surah);
  }

  function cycleTfrSpeed() {
    const i = TFR_SPEEDS.indexOf(tafsirSpeed);
    tafsirSpeed = TFR_SPEEDS[(i + 1) % TFR_SPEEDS.length];
    App.storage.set(TAFSIR_SPEED_KEY, tafsirSpeed);
    applyTafsirSpeed();
  }

  // ---------- ربط الأحداث ----------
  function bindTafsirReader() {
    if (tfrBound) return;
    const view = tfrEl('tfrReadingView');
    if (!view) return;
    tfrBound = true;

    // لا تظليل ولا تمرير تلقائي في قارئ التفسير: نخفي خيار «تمرير تلقائي» لأنه بلا أثر هنا
    const autoLabel = tfrEl('tfrAutoScroll') ? tfrEl('tfrAutoScroll').closest('.autoscroll-check') : null;
    if (autoLabel) autoLabel.classList.add('hidden');

    // أزرار التقديم والتأخير: 5 ثوانٍ (النص يُضبط هنا كي لا يُعدَّل index.html)
    const skipLabels = [
      ['tfrBtnBack15', `-${TAFSIR_SKIP_SECONDS}s`, `تأخير ${TAFSIR_SKIP_SECONDS} ثوانٍ`],
      ['tfrBtnFwd15', `+${TAFSIR_SKIP_SECONDS}s`, `تقديم ${TAFSIR_SKIP_SECONDS} ثوانٍ`],
      ['tfrBtnHudBack15', `-${TAFSIR_SKIP_SECONDS}s`, `تأخير ${TAFSIR_SKIP_SECONDS} ثوانٍ`],
      ['tfrBtnHudFwd15', `+${TAFSIR_SKIP_SECONDS}s`, `تقديم ${TAFSIR_SKIP_SECONDS} ثوانٍ`],
      ['btnTafsirBack15', `-${TAFSIR_SKIP_SECONDS}s`, `تأخير ${TAFSIR_SKIP_SECONDS} ثوانٍ`],
      ['btnTafsirFwd15', `+${TAFSIR_SKIP_SECONDS}s`, `تقديم ${TAFSIR_SKIP_SECONDS} ثوانٍ`]
    ];
    skipLabels.forEach(([id, text, title]) => {
      const btn = tfrEl(id);
      if (!btn) return;
      btn.textContent = text;
      btn.title = title;
      btn.setAttribute('aria-label', title);
    });

    applyTfrFontSize();
    applyTfrMomUI();
    applyTfrPaperStyle(tfrPaperStyle, tfrPaperStyle !== 'dark');
    refreshTfrSpeedLabel();

    // يربط زراً بدالة مع منع انتقال اللمسة للورقة وتجديد مهلة الإخفاء التلقائي
    const onTap = (id, handler, hudButton) => {
      const el = tfrEl(id);
      if (!el) return;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (hudButton) showTfrHudTemporarily();
        else tfrShowBars();
        handler(e);
      });
    };

    onTap('tfrBtnBack', () => closeTafsirReader());
    onTap('tfrBtnFontPlus', () => changeTfrFontSize(2));
    onTap('tfrBtnFontMinus', () => changeTfrFontSize(-2));
    onTap('tfrBtnNight', () => toggleTfrNightMode());
    onTap('tfrBtnLandscape', () => enterTfrLandscape());
    onTap('tfrBtnPrevPage', () => {
      if (tfrPageIdx > 0) {
        renderTfrPage(tfrPageIdx - 1, true);
        syncTfrPageOffset();
      }
    });
    onTap('tfrBtnNextPage', () => {
      if (tfrPageIdx + 1 < tfrPages.length) {
        renderTfrPage(tfrPageIdx + 1, true);
        syncTfrPageOffset();
      }
    });
    onTap('tfrBtnMom', () => {
      tfrMomMode = !tfrMomMode;
      App.storage.set(TFR_MOM_KEY, tfrMomMode);
      applyTfrMomUI();
      if (tfrMomMode) {
        App.showToast('تم تفعيل وضع الوالدة (خط كبير وتباين عالٍ)', 'success');
      }
    });

    document.querySelectorAll('#tfrTopBar .tfr-bg-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        tfrShowBars();
        applyTfrPaperStyle(btn.dataset.paper, true);
      });
    });

    // أزرار المشغل العائم
    onTap('tfrBtnPlay', () => toggleTafsirPlayPause());
    onTap('tfrBtnBack15', () => skipTafsir(-TAFSIR_SKIP_SECONDS));
    onTap('tfrBtnFwd15', () => skipTafsir(TAFSIR_SKIP_SECONDS));
    onTap('tfrBtnSpeed', () => cycleTfrSpeed());

    // زرّا سرعة التمرير التلقائي (-/+) داخل المشغل العائم (يُنشآن هنا كي لا يُعدَّل index.html)
    const floatingBar = tfrEl('tfrPlayerBar');
    if (floatingBar && !tfrEl('tfrScrollRow')) {
      const row = document.createElement('div');
      row.id = 'tfrScrollRow';
      row.className = 'tafsir-controls';
      row.style.justifyContent = 'center';
      row.style.gap = '12px';
      row.innerHTML =
        '<button id="tfrBtnScrollSlower" class="tafsir-ctl-btn" type="button" title="إبطاء التمرير التلقائي" aria-label="إبطاء التمرير التلقائي">-</button>' +
        '<span id="tfrScrollLabel" class="tafsir-now-sub"></span>' +
        '<button id="tfrBtnScrollFaster" class="tafsir-ctl-btn" type="button" title="تسريع التمرير التلقائي" aria-label="تسريع التمرير التلقائي">+</button>';
      floatingBar.appendChild(row);
    }
    onTap('tfrBtnScrollSlower', () => changeTfrScrollSpeed(-1));
    onTap('tfrBtnScrollFaster', () => changeTfrScrollSpeed(1));

    // أزرار السرعة في شريط العرض الأفقي (حيث يختفي المشغل العائم)
    const hudAudio = document.querySelector('#tfrHud .hud-audio-group');
    if (hudAudio && !tfrEl('tfrBtnHudScrollSlower')) {
      const slower = document.createElement('button');
      slower.id = 'tfrBtnHudScrollSlower';
      slower.className = 'hud-mini-btn';
      slower.type = 'button';
      slower.title = 'إبطاء التمرير التلقائي';
      slower.textContent = '↕-';
      const faster = document.createElement('button');
      faster.id = 'tfrBtnHudScrollFaster';
      faster.className = 'hud-mini-btn';
      faster.type = 'button';
      faster.title = 'تسريع التمرير التلقائي';
      faster.textContent = '↕+';
      hudAudio.insertBefore(faster, hudAudio.firstChild);
      hudAudio.insertBefore(slower, hudAudio.firstChild);
    }
    onTap('tfrBtnHudScrollSlower', () => changeTfrScrollSpeed(-1), true);
    onTap('tfrBtnHudScrollFaster', () => changeTfrScrollSpeed(1), true);
    refreshTfrScrollSpeedLabel();
    setupTfrPageNav();

    // سحب شريط الصوت أو التقديم/التأخير: نعيد مزامنة الصفحة مع موضع الصوت
    tafsirPlayer.addEventListener('seeked', () => {
      if (tfrOpen && !isTafsirSilentSrc()) tfrNeedsSync = true;
    });

    const playerBar = tfrEl('tfrPlayerBar');
    if (playerBar) {
      ['pointerdown', 'touchstart'].forEach((ev) => {
        playerBar.addEventListener(ev, () => tfrShowBars(), { passive: true });
      });
      playerBar.addEventListener('click', (e) => e.stopPropagation());
    }
    const topBar = tfrEl('tfrTopBar');
    if (topBar) {
      ['pointerdown', 'touchstart'].forEach((ev) => {
        topBar.addEventListener(ev, () => tfrShowBars(), { passive: true });
      });
    }

    const seek = tfrEl('tfrSeekBar');
    if (seek) {
      const endScrub = () => {
        setTimeout(() => {
          tfrScrubbing = false;
          refreshTfrProgressUI();
        }, 300);
      };
      seek.addEventListener('input', () => {
        tfrScrubbing = true;
        tfrShowBars();
        const cur = tfrEl('tfrCurTime');
        if (cur) cur.textContent = formatTafsirTime(Number(seek.value));
      });
      seek.addEventListener('change', () => {
        if (tafsirSrcAssigned && !isTafsirSilentSrc()) {
          try {
            tafsirPlayer.currentTime = Number(seek.value);
          } catch (e) {
            // تجاهل
          }
        }
        tfrScrubbing = false;
        refreshTfrProgressUI();
      });
      ['pointerup', 'touchend', 'touchcancel', 'pointercancel'].forEach((ev) => seek.addEventListener(ev, endScrub));
    }

    // أزرار شريط العرض الأفقي
    onTap('tfrBtnExitLandscape', () => exitTfrLandscape(false), true);
    onTap('tfrBtnHudNight', () => toggleTfrNightMode(), true);
    onTap('tfrBtnHudFontPlus', () => changeTfrFontSize(2), true);
    onTap('tfrBtnHudFontMinus', () => changeTfrFontSize(-2), true);
    onTap('tfrBtnHudPrevPage', () => {
      if (tfrPageIdx > 0) {
        renderTfrPage(tfrPageIdx - 1, true);
        syncTfrPageOffset();
      }
    }, true);
    onTap('tfrBtnHudNextPage', () => {
      if (tfrPageIdx + 1 < tfrPages.length) {
        renderTfrPage(tfrPageIdx + 1, true);
        syncTfrPageOffset();
      }
    }, true);
    onTap('tfrBtnHudPlay', () => toggleTafsirPlayPause(), true);
    onTap('tfrBtnHudBack15', () => skipTafsir(-TAFSIR_SKIP_SECONDS), true);
    onTap('tfrBtnHudFwd15', () => skipTafsir(TAFSIR_SKIP_SECONDS), true);

    // لمس الورقة لتمريرها يدوياً يوقف التمرير التلقائي مؤقتاً (لمس الأشرطة لا يوقفه)
    const touchPaper = tfrEl('tfrPaper');
    if (touchPaper) {
      touchPaper.addEventListener(
        'touchstart',
        () => {
          tfrUserHeld = true;
          tfrUserMoved = true;
          tfrLastUserAt = Date.now();
        },
        { passive: true }
      );
      ['touchend', 'touchcancel'].forEach((ev) => {
        touchPaper.addEventListener(
          ev,
          () => {
            tfrUserHeld = false;
            tfrLastUserAt = Date.now();
          },
          { passive: true }
        );
      });
      touchPaper.addEventListener(
        'wheel',
        () => {
          tfrUserMoved = true;
          tfrLastUserAt = Date.now();
        },
        { passive: true }
      );
    }

    // لمسة على منطقة الآيات: إخفاء الأشرطة إن كانت ظاهرة وإظهارها فوراً إن كانت مخفية
    const paper = tfrEl('tfrPaper');
    if (paper) {
      paper.addEventListener('click', (e) => {
        if (e.target.closest('#tfrTopBar, #tfrPlayerBar, #tfrHud')) return;
        toggleTfrBarsOnTap();
      });
    }

    window.addEventListener('mihrab:tabchange', (e) => {
      const tab = e.detail && e.detail.tab;
      if (tab !== 'tafsir' && tfrOpen) closeTafsirReader();
    });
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
      let surahUrl = hasSurah ? buildMp3QuranSurahUrl(reciter.server, surahNum) : '';
      const archiveIndex = await loadArchiveSurahIndex(reciter.server);
      if (archiveIndex) surahUrl = archiveIndex[String(Number(surahNum))] || '';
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
        audio: `https://cdn.islamic.network/quran/audio/128/${encodeURIComponent(rawId)}/${getGlobalAyahNumber(Number(surahNum), item.numberInSurah)}.mp3`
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
    const noHighlight = isUntimedFullSurah();
    container.innerHTML = '';

    const frag = document.createDocumentFragment();
    pageObj.ayahIndices.forEach((ayahIdx) => {
      const ayah = currentAyahs[ayahIdx];
      const span = document.createElement('span');
      span.className = 'mushaf-ayah';
      span.id = `ayah-card-${ayahIdx}`;
      span.dataset.index = String(ayahIdx);

      if (!noHighlight && saved.surahNumber === currentSurahNum && saved.ayahIndex === ayahIdx) {
        span.classList.add('saved-ayah');
      }
      if (!noHighlight && activeAyahIndex === ayahIdx) {
        span.classList.add('active-ayah');
      }

      span.innerHTML = `${ayah.text}<span class="mushaf-ayah-num">﴿${App.toArabicDigits(ayah.numberInSurah)}﴾</span> `;

      span.addEventListener('contextmenu', (e) => {
        e.preventDefault();
      });

      frag.appendChild(span);
    });

    container.appendChild(frag);
    resetSoftScroll();
    updatePlayerPageNav();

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

  // ==================== الانتقال المباشر برقم الآية ====================
  let ayahJumpSeq = 0;
  let ayahJumpMarkTimer = null;

  function markJumpAyah(index) {
    document.querySelectorAll('#ayahsContainer .jump-ayah').forEach((el) => el.classList.remove('jump-ayah'));
    const el = document.getElementById(`ayah-card-${index}`);
    if (!el) return;
    el.classList.add('jump-ayah');
    if (ayahJumpMarkTimer) clearTimeout(ayahJumpMarkTimer);
    ayahJumpMarkTimer = setTimeout(() => el.classList.remove('jump-ayah'), 8000);
  }

  async function jumpToAyah(surahNum, input) {
    const meta = SURAHS_META[surahNum - 1];
    if (!meta) {
      App.showToast('اختر السورة أولاً', 'warn');
      return;
    }
    const digits = input.value
      .trim()
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
    const ayahNum = /^\d+$/.test(digits) ? Number(digits) : 0;
    if (ayahNum < 1 || ayahNum > meta[1]) {
      App.showToast(`أدخل رقم آية من ١ إلى ${App.toArabicDigits(meta[1])} (سورة ${meta[0]})`, 'warn');
      return;
    }
    input.blur();
    input.value = '';

    const jumpSeq = ++ayahJumpSeq;
    const index = ayahNum - 1;
    const reciterId = currentReciterId;
    // ملف السورة الكاملة: نكتم الصوت لحظياً حتى نقفز للتوقيت الدقيق للآية
    const isFullSurahReciter = getReciterObj(reciterId).source === 'mp3quran';
    const unmute = () => {
      if (jumpSeq === ayahJumpSeq) quranAudio.muted = false;
    };
    quranAudio.pause();
    quranAudio.muted = isFullSurahReciter && index > 0;
    const unmuteTimer = setTimeout(unmute, 4000);

    try {
      await loadSurah(surahNum, {
        targetAyahIndex: index,
        targetSecond: 0,
        autoPlay: true,
        scrollToTarget: true,
        openReader: true
      });

      const isStale = () =>
        jumpSeq !== ayahJumpSeq ||
        !isReadingSurahMode ||
        currentSurahNum !== surahNum ||
        currentReciterId !== reciterId;
      if (isStale() || !document.getElementById(`ayah-card-${index}`)) return;

      markJumpAyah(index);
      // إعادة التوسيط بعد اختفاء لوحة المفاتيح
      setTimeout(() => {
        if (!isStale()) scrollToAyahCentered(index);
      }, 450);

      if (!currentAyahs[index] || !currentAyahs[index].isFullSurahAudio || index === 0) return;

      const playSeq = quranPlaySeq;
      const key = `${reciterId}|${surahNum}`;
      for (let i = 0; i < 100 && timingCheckedKey !== key; i++) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        if (isStale() || playSeq !== quranPlaySeq) return;
      }
      if (isStale() || playSeq !== quranPlaySeq || timingCheckedKey !== key) return;

      if (isUntimedFullSurah()) {
        App.showToast('هذا القارئ بلا توقيتات آيات: موضع بدء التلاوة تقريبي', 'warn');
        return;
      }
      const duration = quranAudio.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      quranAudio.currentTime = Math.min(getFullSurahAyahStartSecond(index, duration) + 0.05, Math.max(0, duration - 0.3));
      activeAyahIndex = index;
      const pageIdx = findPageIndexForAyah(index);
      if (pageIdx !== currentPageIndex) renderMushafPage(pageIdx, false);
      highlightActiveAyahOnPage(index, false);
      scrollToAyahCentered(index);
      markJumpAyah(index);
    } finally {
      clearTimeout(unmuteTimer);
      unmute();
    }
  }

  function bindAyahJump() {
    const bind = (inputId, btnId, getSurah) => {
      const input = document.getElementById(inputId);
      const btn = document.getElementById(btnId);
      if (!input || !btn) return;
      const go = () => jumpToAyah(getSurah(), input);
      btn.addEventListener('click', go);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          go();
        }
      });
    };
    bind('ayahJumpInput', 'btnAyahJump', () => Number(document.getElementById('surahSelect')?.value));
    bind('readerAyahJumpInput', 'btnReaderAyahJump', () => currentSurahNum);
    // لمس خانة الانتقال داخل المصحف لا يُظهر/يخفي أشرطة القراءة
    document.getElementById('readerAyahJump')?.addEventListener('click', (e) => e.stopPropagation());
  }

  // ==================== محرك الصوت المتزامن والتمرير الحقيقي ====================
  // لافتة واحدة فقط عند منع التشغيل التلقائي، وتختفي فور بدء الصوت
  let playHintTimer = null;

  function hidePlayHint() {
    if (playHintTimer) clearTimeout(playHintTimer);
    playHintTimer = null;
    const el = document.getElementById('quranPlayHint');
    if (el) el.remove();
  }

  function showPlayHint() {
    hidePlayHint();
    const el = document.createElement('div');
    el.id = 'quranPlayHint';
    el.setAttribute('role', 'status');
    el.textContent = 'اضغط على زر التشغيل لبدء الصوت';
    el.style.cssText =
      'position:fixed;left:50%;bottom:140px;transform:translateX(-50%);z-index:99999;max-width:90vw;text-align:center;' +
      'padding:10px 16px;border-radius:12px;background:#14202b;color:#f3d98b;border:1px solid rgba(212,175,55,.6);pointer-events:none;';
    document.body.appendChild(el);
    playHintTimer = setTimeout(hidePlayHint, 5000);
  }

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
    updatePlayerPageNav();
    document.querySelectorAll('#ayahsContainer .mushaf-ayah.active-ayah').forEach((el) => {
      el.classList.remove('active-ayah');
    });

    if (isUntimedFullSurah()) {
      document.querySelectorAll('#ayahsContainer .mushaf-ayah.saved-ayah').forEach((el) => {
        el.classList.remove('saved-ayah');
      });
      updateLandscapeHudInfo();
      return;
    }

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

  // ==================== خوادم بديلة تلقائية (Auto-Fallback) لنفس القارئ ونفس السورة ====================
  // ترتيب المحاولة: everyayah (بجودات مختلفة) ← Islamic Network ← MP3Quran (ملف السورة كاملة)
  // لا يُستبدل صوت قارئ بقارئ آخر أبداً، ولا تظهر رسالة خطأ إلا بعد فشل كل البدائل.
  // [أسماء القارئ كما ترد في المصادر، مجلدات everyayah لكل أسلوب، إصدار Islamic Network لكل أسلوب]
  const FALLBACK_VOICES = [
    [['مشاري راشد العفاسي', 'مشاري العفاسي'], { m: ['Alafasy_128kbps', 'Alafasy_64kbps'] }, { m: 'ar.alafasy' }],
    [['محمود خليل الحصري'], { m: ['Husary_128kbps', 'Husary_64kbps'], mj: ['Husary_128kbps_Mujawwad', 'Husary_Mujawwad_64kbps'], mu: ['Husary_Muallim_128kbps'] }, { m: 'ar.husary', mj: 'ar.husarymujawwad' }],
    [['عبد الباسط عبد الصمد'], { m: ['Abdul_Basit_Murattal_192kbps', 'Abdul_Basit_Murattal_64kbps'], mj: ['AbdulSamad_64kbps_QuranExplorer.Com', 'Abdul_Basit_Mujawwad_128kbps'] }, { m: 'ar.abdulbasitmurattal', mj: 'ar.abdulsamad' }],
    [['محمد صديق المنشاوي'], { m: ['Minshawy_Murattal_128kbps'], mj: ['Minshawy_Mujawwad_192kbps', 'Minshawy_Mujawwad_64kbps'] }, { m: 'ar.minshawi', mj: 'ar.minshawimujawwad' }],
    [['عبد الرحمن السديس'], { m: ['Abdurrahmaan_As-Sudais_192kbps', 'Abdurrahmaan_As-Sudais_64kbps'] }, { m: 'ar.abdurrahmaansudais' }],
    [['سعود الشريم'], { m: ['Saood_ash-Shuraym_128kbps', 'Saood_ash-Shuraym_64kbps'] }, { m: 'ar.saoodshuraym' }],
    [['ماهر المعيقلي'], { m: ['MaherAlMuaiqly128kbps', 'Maher_AlMuaiqly_64kbps'] }, { m: 'ar.mahermuaiqly' }],
    [['ياسر الدوسري'], { m: ['Yasser_Ad-Dussary_128kbps'] }, {}],
    [['ناصر القطامي'], { m: ['Nasser_Alqatami_128kbps'] }, {}],
    [['سعد الغامدي'], { m: ['Ghamadi_40kbps'] }, {}],
    [['أبو بكر الشاطري', 'شيخ أبو بكر الشاطري'], { m: ['Abu_Bakr_Ash-Shaatree_128kbps', 'Abu_Bakr_Ash-Shaatree_64kbps'] }, { m: 'ar.shaatree' }],
    [['أحمد بن علي العجمي', 'أحمد العجمي'], { m: ['Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net', 'ahmed_ibn_ali_al_ajamy_128kbps', 'Ahmed_ibn_Ali_al-Ajamy_64kbps_QuranExplorer.Com'] }, { m: 'ar.ahmedajamy' }],
    [['علي بن عبد الرحمن الحذيفي', 'علي الحذيفي'], { m: ['Hudhaify_128kbps', 'Hudhaify_64kbps', 'Hudhaify_32kbps'] }, { m: 'ar.hudhaify' }],
    [['عبد الله عواد الجهني', 'عبد الله الجهني'], { m: ['Abdullaah_3awwaad_Al-Juhaynee_128kbps'] }, {}],
    [['عبد المحسن القاسم'], { m: ['Muhsin_Al_Qasim_192kbps'] }, {}],
    [['صلاح البدير'], { m: ['Salah_Al_Budair_128kbps'] }, {}],
    [['محمد أيوب'], { m: ['Muhammad_Ayyoub_128kbps', 'Muhammad_Ayyoub_64kbps', 'Muhammad_Ayyoub_32kbps'] }, { m: 'ar.muhammadayyoub' }],
    [['علي جابر'], { m: ['Ali_Jaber_64kbps'] }, {}],
    [['فارس عباد'], { m: ['Fares_Abbad_64kbps'] }, {}],
    [['هاني الرفاعي'], { m: ['Hani_Rifai_192kbps', 'Hani_Rifai_64kbps'] }, { m: 'ar.hanirifai' }],
    [['عبد الله بصفر'], { m: ['Abdullah_Basfar_192kbps', 'Abdullah_Basfar_64kbps', 'Abdullah_Basfar_32kbps'] }, { m: 'ar.abdullahbasfar' }],
    [['عبد الله المطرود'], { m: ['Abdullah_Matroud_128kbps'] }, {}],
    [['خالد عبد الله القحطاني', 'خالد القحطاني'], { m: ['Khaalid_Abdullaah_al-Qahtaanee_192kbps'] }, {}],
    [['محمد جبريل'], { m: ['Muhammad_Jibreel_128kbps', 'Muhammad_Jibreel_64kbps'] }, { m: 'ar.muhammadjibreel' }],
    [['محمد محمود الطبلاوي', 'محمد الطبلاوي'], { mj: ['Mohammad_al_Tablaway_128kbps', 'Mohammad_al_Tablaway_64kbps'] }, {}],
    [['مصطفى إسماعيل'], { mj: ['Mustafa_Ismail_48kbps'] }, {}],
    [['أحمد نعينع'], { mj: ['Ahmed_Neana_128kbps'] }, {}],
    [['علي حجاج السويسي'], { m: ['Ali_Hajjaj_AlSuesy_128kbps'] }, {}],
    [['أيمن رشدي سويد', 'أيمن سويد'], { mu: ['Ayman_Sowaid_64kbps'] }, { mu: 'ar.aymanswoaid' }],
    [['محمد عبد الكريم'], { m: ['Muhammad_AbdulKareem_128kbps'] }, {}],
    [['نبيل الرفاعي'], { m: ['Nabil_Rifa3i_48kbps'] }, {}],
    [['سهل ياسين'], { m: ['Sahl_Yassin_128kbps'] }, {}],
    [['صلاح بو خاطر'], { m: ['Salaah_AbdulRahman_Bukhatir_128kbps'] }, {}],
    [['أكرم العلاقمي'], { m: ['Akram_AlAlaqimy_128kbps'] }, {}],
    [['عزيز عليلي'], { m: ['aziz_alili_128kbps', 'Aziz_Alili_128kbps'] }, {}],
    [['شهريار برهيزغار'], { m: ['Parhizgar_48kbps'] }, { m: 'ar.parhizgar' }],
    [['محمود علي البنا'], { m: ['mahmoud_ali_al_banna_32kbps'] }, {}],
    [['خليفة الطنيجي'], { m: ['khalefa_al_tunaiji_64kbps'] }, {}],
    [['إبراهيم الأخضر'], { m: ['Ibrahim_Akhdar_32kbps', 'Ibrahim_Akhdar_64kbps'] }, { m: 'ar.ibrahimakhbar' }],
    [['إبراهيم الدوسري'], { warsh: ['warsh/warsh_ibrahim_aldosary_128kbps'] }, {}]
  ];

  const quranFailedUrls = new Set(); // روابط فشلت في محاولة الإنقاذ الجارية
  const quranPreferredSource = new Map(); // القارئ ← آخر خادم بديل نجح معه
  let quranPlaySeq = 0; // يتغير مع كل طلب تشغيل أو إيقاف فيلغي أي محاولة أقدم

  function cancelQuranRecovery() {
    quranPlaySeq += 1;
  }

  function normalizeFallbackName(text) {
    return String(text || '')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, '');
  }

  // يحدد صاحب الصوت وأسلوب التلاوة؛ style = null لرواية أخرى فلا نخلطها مع حفص
  function describeReciterVoice(reciter) {
    const full = String((reciter && reciter.name) || '').split('—')[0];
    const labels = (full.match(/\([^)]*\)/g) || []).join(' ');
    const base = normalizeFallbackName(full.replace(/\([^)]*\)/g, ''));
    const label = normalizeFallbackName(labels);
    let style = 'm';
    if (/ورش/.test(label)) style = 'warsh';
    else if (/قالون|الدوري|شعبه|السوسي|البزي|قنبل|خلف|خلاد|رويس|روح|هشام|ذكوان|الحارث|الكساي|الكسائي|حمزه|يعقوب|جعفر|ابنعامر|ابنكثير|ابيعمرو|ترجم|تفسير/.test(label)) style = null;
    else if (/مجود/.test(label)) style = 'mj';
    else if (/معلم/.test(label)) style = 'mu';

    const rawId = reciter && reciter.source === 'alquran' ? reciter.rawId || reciter.id.replace(/^aq\./, '') : '';
    let voice = null;
    if (rawId) {
      // قراء AlQuran Cloud: المطابقة بمعرّف الإصدار نفسه
      voice = FALLBACK_VOICES.find((v) => Object.keys(v[2]).some((k) => v[2][k] === rawId)) || null;
      if (voice) style = Object.keys(voice[2]).find((k) => voice[2][k] === rawId);
    } else {
      voice = FALLBACK_VOICES.find((v) => v[0].some((n) => normalizeFallbackName(n) === base)) || null;
    }
    const person = voice ? normalizeFallbackName(voice[0][0]) : base;
    return { voice, style, rawId, key: style ? `${person}|${style}` : '' };
  }

  function getGlobalAyahNumber(surahNum, ayahNumInSurah) {
    let total = 0;
    for (let i = 0; i < surahNum - 1; i++) total += SURAHS_META[i][1];
    return total + ayahNumInSurah;
  }

  // البدائل المتاحة للقارئ: كل بديل يبني رابطاً لأي آية من السورة الحالية
  function buildFallbackSources(reciterId, surahNum) {
    const reciter = getReciterObj(reciterId);
    const info = describeReciterVoice(reciter);
    const sources = [];

    if (info.voice && info.style) {
      (info.voice[1][info.style] || []).forEach((folder) => {
        sources.push({ id: `ea:${folder}`, host: 'everyayah', full: false, url: (n) => buildEveryAyahUrl(folder, surahNum, n) });
      });
    }

    const edition = info.rawId || (info.voice && info.style && info.voice[2][info.style]) || '';
    if (edition) {
      [128, 64, 192, 48, 40, 32].forEach((bitrate) => {
        sources.push({
          id: `cdn:${bitrate}`,
          host: 'islamicnetwork',
          full: false,
          url: (n) => `https://cdn.islamic.network/quran/audio/${bitrate}/${encodeURIComponent(edition)}/${getGlobalAyahNumber(surahNum, n)}.mp3`
        });
      });
    }

    if (info.key) {
      RECITERS_LIST.forEach((r) => {
        if (r.source !== 'mp3quran' || !r.server || parseArchiveServer(r.server)) return;
        const surahs = parseMp3QuranSurahList(r.surahList);
        if (surahs && !surahs.has(Number(surahNum))) return;
        if (describeReciterVoice(r).key !== info.key) return;
        const url = buildMp3QuranSurahUrl(r.server, surahNum);
        sources.push({ id: `mp3q:${r.server}`, host: 'mp3quran', full: true, url: () => url });
      });
    }

    const preferred = quranPreferredSource.get(reciterId);
    return sources.sort((a, b) => Number(b.id === preferred) - Number(a.id === preferred));
  }

  // فحص صامت بمشغّل مستقل: لا يمس المشغّل الأساسي
  function probeQuranSource(url) {
    return new Promise((resolve) => {
      const probe = new Audio();
      let done = false;
      let timer = 0;
      const finish = (result) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        probe.removeAttribute('src');
        probe.load();
        resolve(result);
      };
      timer = setTimeout(() => finish('timeout'), 9000);
      probe.preload = 'metadata';
      probe.addEventListener('loadedmetadata', () => finish('ok'));
      probe.addEventListener('error', () => finish('error'));
      probe.src = url;
    });
  }

  // يبحث عن خادم يعمل ثم يكمل التشغيل منه. seq يضمن ألا يعلو صوت طلب قديم على طلب أحدث
  async function recoverQuranAudio(index, startSecond = 0) {
    const ayah = currentAyahs[index];
    if (!ayah) return;
    const seq = ++quranPlaySeq;
    const reciterId = currentReciterId;
    const surahNum = currentSurahNum;
    const switchToken = reciterSwitchToken;
    const isStale = () =>
      seq !== quranPlaySeq ||
      switchToken !== reciterSwitchToken ||
      surahNum !== currentSurahNum ||
      !tafsirPlayer.paused ||
      !dailyAudio.paused;

    if (ayah.audio) quranFailedUrls.add(ayah.audio);

    const deadHosts = new Set();
    const sources = navigator.onLine === false ? [] : buildFallbackSources(reciterId, surahNum);
    for (const source of sources) {
      if (deadHosts.has(source.host)) continue;
      const url = source.url(ayah.numberInSurah);
      if (quranFailedUrls.has(url)) continue;
      const result = await probeQuranSource(url);
      if (isStale()) return;
      if (result !== 'ok') {
        if (result === 'timeout') deadHosts.add(source.host);
        continue;
      }

      if (!source.full) quranPreferredSource.set(reciterId, source.id); // ملف السورة الكاملة يبقى آخر خيار
      const wasFull = Boolean(ayah.isFullSurahAudio);
      currentAyahs = currentAyahs.map((a) => ({ ...a, isFullSurahAudio: source.full, audio: source.url(a.numberInSurah) }));
      fullSurahTimingTable = null; // توقيتات التسجيل السابق لا تنطبق على البديل
      // الثانية تبقى صالحة فقط إذا كان البديل من نفس نوع الملف
      await playAyahAtIndex(index, wasFull === source.full ? startSecond : 0, true);
      return;
    }

    if (isStale()) return;
    quranFailedUrls.clear();
    quranAudio.pause();
    updatePlayerIcons(false);
    showReadingBarsFor5Sec();
    if (!ayah.audio) App.showToast('لا يتوفر ملف صوتي لهذه الآية/السورة عند هذا القارئ حالياً', 'warn');
    else App.showToast('تعذر تشغيل الملف الصوتي، تحقق من الإنترنت ثم أعد المحاولة', 'warn');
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
    pauseTafsirPlayer();
    if (window.MihrabIbadah && typeof window.MihrabIbadah.stopAdhanPreview === 'function') {
      window.MihrabIbadah.stopAdhanPreview();
    }

    const ayah = currentAyahs[index];
    const playSeq = ++quranPlaySeq;
    if (!ayah.audio) {
      activeAyahIndex = index;
      quranAudio.pause();
      await recoverQuranAudio(index);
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
    // تلاوة كاملة بلا توقيتات وهي محمّلة أصلاً: تبقى الصفحة التي اختارها المستخدم
    const keepUserPage =
      isSameFullSource && isUntimedFullSurah() && timingCheckedKey === `${currentReciterId}|${currentSurahNum}`;
    if (!keepUserPage && targetPageIdx !== currentPageIndex) {
      renderMushafPage(targetPageIdx, true);
    }

    const nowLabel = document.getElementById('playerNowPlaying');
    if (nowLabel) {
      nowLabel.textContent = ayah.isFullSurahAudio
        ? `سورة ${SURAHS_META[currentSurahNum - 1][0]} (تلاوة كاملة)`
        : `سورة ${SURAHS_META[currentSurahNum - 1][0]} • ${App.toArabicDigits(ayah.numberInSurah)}`;
    }

    resetSoftScroll();
    highlightActiveAyahOnPage(index, allowAutoScrollNow);

    // إن فشل تحميل الملف سابقاً نعيد تعيين المصدر كي تنجح إعادة المحاولة
    if (currentQuranSrc !== ayah.audio || quranAudio.error) {
      quranAudio.src = ayah.audio;
      currentQuranSrc = ayah.audio;
    }

    if (fullSurahJumpNow >= 0) {
      try {
        quranAudio.currentTime = Math.min(fullSurahJumpNow, Math.max(0, (quranAudio.duration || fullSurahJumpNow) - 0.3));
      } catch (e) { /* تجاهل */ }
    }

    // خادم لا يستجيب إطلاقاً (لا خطأ ولا بيانات): ننتقل إلى البديل بعد مهلة
    setTimeout(() => {
      if (playSeq === quranPlaySeq && !quranAudio.paused && quranAudio.readyState === 0) {
        recoverQuranAudio(index, startSecond);
      }
    }, 15000);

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
      if (playSeq !== quranPlaySeq) return;
      updatePlayerIcons(false);
      if (err && err.name === 'NotAllowedError') {
        showReadingBarsFor5Sec();
        showPlayHint();
      } else {
        // فشل الرابط: نجرّب الخوادم البديلة لنفس القارئ قبل أي رسالة خطأ
        await recoverQuranAudio(index, startSecond);
        return;
      }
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

  // ==================== تلاوة كاملة بلا توقيتات رسمية: بلا تظليل، تمرير ناعم فقط ====================
  let timingCheckedKey = ''; // "القارئ|السورة" بعد انتهاء فحص التوقيتات الرسمية
  let softScrollRaf = 0;
  let softScrollLastTs = 0;
  let softScrollPos = null;
  let softScrollOffset = 0;
  let softUserMoved = false;
  let softUserHeld = false;
  let softLastUserAt = 0;
  let softTouchBound = false;
  const SOFT_USER_PAUSE_MS = 2500;

  function isUntimedFullSurah() {
    const active = currentAyahs[activeAyahIndex];
    if (!active || !active.isFullSurahAudio) return false;
    return !(
      fullSurahTimingTable &&
      fullSurahTimingTable.surah === currentSurahNum &&
      fullSurahTimingTable.reciterId === currentReciterId &&
      fullSurahTimingTable.bounds.length === currentAyahs.length
    );
  }

  function resetSoftScroll() {
    softScrollPos = null;
    softScrollOffset = 0;
    softUserMoved = false;
    softUserHeld = false;
    softLastUserAt = 0;
  }

  function softScrollFrame(ts) {
    softScrollRaf = requestAnimationFrame(softScrollFrame);
    const dt = softScrollLastTs ? Math.min(100, ts - softScrollLastTs) : 16;
    softScrollLastTs = ts;

    const duration = quranAudio.duration;
    if (!isReadingSurahMode || !mushafPages.length || !Number.isFinite(duration) || duration <= 0) return;
    if (!isUntimedFullSurah() || timingCheckedKey !== `${currentReciterId}|${currentSurahNum}`) return;
    const autoScroll = document.getElementById('autoScrollToggle');
    if (autoScroll && !autoScroll.checked) {
      resetSoftScroll();
      return;
    }

    const bounds = getFullSurahBounds(duration);
    const time = quranAudio.currentTime || 0;
    const pageStart = (i) => bounds[mushafPages[i].ayahIndices[0]] || 0;
    // الصفحة المعروضة ثابتة: لا تقليب تلقائي، والتمرير يتوقف عند أسفلها

    const paper = document.getElementById('mushafPaper');
    const container = document.getElementById('ayahsContainer');
    const host = isLandscapeMode ? paper : document.scrollingElement || document.documentElement;
    if (!host || !container || !paper) return;

    const viewH = isLandscapeMode ? host.clientHeight : window.innerHeight || document.documentElement.clientHeight;
    const max = Math.max(0, host.scrollHeight - viewH);
    if (max <= 0) return;

    const actual = host.scrollTop;
    const now = Date.now();
    // حركة لم نصنعها نحن (إصبع المستخدم): نتوقف مؤقتاً
    if (softScrollPos !== null && Math.abs(actual - softScrollPos) > 3) {
      softUserMoved = true;
      softLastUserAt = now;
      softScrollPos = actual;
      return;
    }
    if (softUserHeld || now - softLastUserAt < SOFT_USER_PAUSE_MS) return;

    const start = pageStart(currentPageIndex);
    const end = currentPageIndex + 1 < mushafPages.length ? pageStart(currentPageIndex + 1) : duration;
    const local = end > start ? Math.min(1, Math.max(0, (time - start) / (end - start))) : 0;
    const top = isLandscapeMode
      ? getRelativeOffsetTop(container, paper)
      : actual + container.getBoundingClientRect().top;
    const base = top + local * container.offsetHeight - viewH * 0.45;
    const clampedBase = Math.min(max, Math.max(0, base));

    if (softUserMoved) {
      softScrollOffset = actual - clampedBase;
      softScrollPos = actual;
      softUserMoved = false;
    }
    if (softScrollPos === null) softScrollPos = actual;

    const target = Math.min(max, Math.max(0, clampedBase + softScrollOffset));
    softScrollPos += (target - softScrollPos) * (1 - Math.exp(-dt / 600));
    const r = Math.round(softScrollPos);
    if (r !== Math.round(actual)) host.scrollTop = r;
  }

  function startSoftScroll() {
    const paper = document.getElementById('mushafPaper');
    if (paper && !softTouchBound) {
      softTouchBound = true;
      const hold = (held) => () => {
        softUserHeld = held;
        softUserMoved = true;
        softLastUserAt = Date.now();
      };
      paper.addEventListener('touchstart', hold(true), { passive: true });
      paper.addEventListener('touchend', hold(false), { passive: true });
      paper.addEventListener('touchcancel', hold(false), { passive: true });
      paper.addEventListener('wheel', hold(false), { passive: true });
    }
    if (softScrollRaf) return;
    resetSoftScroll();
    softScrollLastTs = 0;
    softScrollRaf = requestAnimationFrame(softScrollFrame);
  }

  function stopSoftScroll() {
    if (softScrollRaf) cancelAnimationFrame(softScrollRaf);
    softScrollRaf = 0;
  }

  // ---------- زرّا تقليب الصفحات داخل المشغل (للتلاوة الكاملة بلا توقيتات فقط) ----------
  function buildPlayerPageNav() {
    const bar = document.getElementById('quranPlayerBar');
    if (!bar) return null;
    const nav = document.createElement('div');
    nav.id = 'quranPlayerPageNav';
    nav.dir = 'rtl';
    nav.style.cssText = 'display:none;align-items:center;justify-content:space-between;gap:8px;width:100%;margin-top:8px;';
    const css =
      'flex:1;min-height:42px;padding:8px 10px;border-radius:12px;border:1px solid rgba(212,175,55,.7);' +
      'background:rgba(212,175,55,.14);color:var(--gold-primary, #d4af37);font:inherit;font-size:.85rem;font-weight:700;cursor:pointer;';
    nav.innerHTML =
      `<button type="button" id="btnPlayerPrevPage" style="${css}">▶ الصفحة السابقة</button>` +
      `<span id="playerPageCount" style="font-size:.8rem;white-space:nowrap;"></span>` +
      `<button type="button" id="btnPlayerNextPage" style="${css}">الصفحة التالية ◀</button>`;
    bar.appendChild(nav);

    [['btnPlayerPrevPage', -1], ['btnPlayerNextPage', 1]].forEach(([id, delta]) => {
      nav.querySelector(`#${id}`).addEventListener('click', (e) => {
        e.stopPropagation();
        showReadingBarsFor5Sec();
        const target = currentPageIndex + delta;
        if (target < 0 || target >= mushafPages.length) return;
        renderMushafPage(target, true);
      });
    });
    return nav;
  }

  function updatePlayerPageNav() {
    const nav = document.getElementById('quranPlayerPageNav') || buildPlayerPageNav();
    if (!nav) return;
    const show =
      mushafPages.length > 1 && isUntimedFullSurah() && timingCheckedKey === `${currentReciterId}|${currentSurahNum}`;
    nav.style.display = show ? 'flex' : 'none';
    if (!show) return;
    nav.querySelector('#playerPageCount').textContent =
      `${App.toArabicDigits(currentPageIndex + 1)} من ${App.toArabicDigits(mushafPages.length)}`;
    [
      ['#btnPlayerPrevPage', currentPageIndex <= 0],
      ['#btnPlayerNextPage', currentPageIndex >= mushafPages.length - 1]
    ].forEach(([sel, disabled]) => {
      const btn = nav.querySelector(sel);
      btn.disabled = disabled;
      btn.style.opacity = disabled ? '0.35' : '1';
    });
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
    const current = currentAyahs[activeAyahIndex];
    if (!current || !current.isFullSurahAudio) return;

    const duration = quranAudio.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;

    const idx = computeFullSurahAyahIndex(quranAudio.currentTime || 0, duration);
    if (idx === activeAyahIndex || !currentAyahs[idx]) return;

    activeAyahIndex = idx;
    if (!isReadingSurahMode || isUntimedFullSurah()) return;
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

      timingCheckedKey = '';
      updatePlayerPageNav();
      const timingKey = `${currentReciterId}|${currentSurahNum}`;
      if (isUntimedFullSurah()) highlightActiveAyahOnPage(activeAyahIndex, false);
      ensureFullSurahTimings().finally(() => {
        timingCheckedKey = timingKey;
        updatePlayerPageNav();
        // توفرت توقيتات رسمية: يعود التظليل الدقيق
        if (timingKey === `${currentReciterId}|${currentSurahNum}` && !isUntimedFullSurah()) {
          highlightActiveAyahOnPage(activeAyahIndex, false);
        }
      });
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

    // انقطاع الملف أثناء التلاوة نفسها (فشل البداية يعالجه playAyahAtIndex)
    let playingSrc = '';
    let playingSecond = 0;
    quranAudio.addEventListener('playing', () => {
      playingSrc = currentQuranSrc;
      quranFailedUrls.clear(); // نجح التشغيل: تنتهي محاولة الإنقاذ
    });
    quranAudio.addEventListener('timeupdate', () => {
      if (quranAudio.currentTime > 0) playingSecond = quranAudio.currentTime;
    });
    quranAudio.addEventListener('pause', () => {
      if (!quranAudio.error) playingSrc = '';
    });
    quranAudio.addEventListener('error', () => {
      if (!playingSrc || playingSrc !== currentQuranSrc) return;
      playingSrc = '';
      const full = currentAyahs[activeAyahIndex] && currentAyahs[activeAyahIndex].isFullSurahAudio;
      recoverQuranAudio(activeAyahIndex, full ? playingSecond : 0);
    });

    quranAudio.addEventListener('playing', startSoftScroll);

    quranAudio.addEventListener('pause', () => {
      stopSoftScroll();
      updatePlayerIcons(false);
      persistResumeState(false);
    });

    quranAudio.addEventListener('playing', hidePlayHint);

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

  // ثانية التوقف تخص تسجيل القارئ الذي حُفظت معه؛ مع قارئ آخر نبدأ من أول الآية نفسها
  function getResumeSecond(saved) {
    return !saved.reciter || saved.reciter === currentReciterId ? saved.second || 0 : 0;
  }

  async function resumeSavedPosition(enableMomMode = false) {
    if (enableMomMode) {
      momModeActive = true;
      App.storage.set('mihrab_mom_mode', true);
      applyMomModeUI();
    }

    const saved = getSavedResume();
    App.switchTab('quran');

    if (currentSurahNum === saved.surahNumber && currentAyahs.length > 0) {
      enterReadingMode();
      await playAyahAtIndex(saved.ayahIndex, getResumeSecond(saved), true);
    } else {
      await loadSurah(saved.surahNumber, {
        targetAyahIndex: saved.ayahIndex,
        targetSecond: getResumeSecond(saved),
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
          `<option value="${m.num}">${App.toArabicDigits(m.num)}. سورة ${m.name} (${App.toArabicDigits(m.count)} ${m.count <= 10 ? 'آيات' : 'آية'})</option>`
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
    // لا نستبدل القارئ المختار أبداً إن لم تكتمل القائمة بعد؛ يبقى معرّفه محفوظاً كما هو
    rememberSelectedReciter(currentReciterId);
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
    rememberSelectedReciter(currentReciterId);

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

    bindAyahJump();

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
        if (e.target.closest('#readingTopBar, #quranPlayerBar, #landscapeHudBar')) {
          return;
        }
        toggleReadingBarsOnSingleTap();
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

    // تبويب «التفسير» المستقل (المختصر في تفسير القرآن الكريم صوتياً)
    bindTafsirTab();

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
        pauseTafsirPlayer();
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
    // Archive.org: رابط صفحة العنصر أو رابط ملف باسم طويل يتحول إلى رابط مجلده
    if (/^https?:\/\/(?:www\.)?archive\.org\//i.test(u)) {
      u = u.replace(/\/details\//i, '/download/').replace(/\/[^/]+\.mp3$/i, '/');
    }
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

  // published = القائمة كتبها هذا الهاتف للتو: نتجاهل نسخة GitHub المؤقتة القديمة لبضع دقائق
  function adoptCloudReciters(list, published = false) {
    const items = cleanCloudReciters(list);
    const holdUntil = published ? Date.now() + 6 * 60 * 1000 : 0;
    const changed = JSON.stringify(items) !== JSON.stringify(readCloudRecitersCache().items);
    App.storage.set(CLOUD_RECITERS_KEY, { items, holdUntil });
    if (!changed) return;
    for (let i = RECITERS_LIST.length - 1; i >= 0; i--) {
      if (RECITERS_LIST[i].cloud) RECITERS_LIST.splice(i, 1);
    }
    mergeCustomRecitersIntoList();
    populateFullRecitersSelect();
    renderDirectServerRecitersList();
  }

  async function syncCloudReciters() {
    if (Date.now() - cloudRecitersSyncedAt < 60 * 1000) return;
    cloudRecitersSyncedAt = Date.now();
    try {
      const res = await fetch(`${CLOUD_RECITERS_URL}?t=` + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && Date.now() >= readCloudRecitersCache().holdUntil) adoptCloudReciters(data);
    } catch (e) {
      // بلا إنترنت: تبقى النسخة المحفوظة
    }
  }

  // المشرف: يحفظ القارئ في المستودع ليصل للجميع، ويعيد معرّفه عند النجاح
  async function publishCloudReciter(nameRaw, serverRaw) {
    const admin = window.MihrabAdmin;
    if (!admin.hasToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً من لوحة المشرف في شاشة الأذان', 'warn');
      return null;
    }
    const server = normalizeDirectServerUrl(serverRaw);
    if (!server || !/^https:\/\/[^\s"'<>]+\/$/i.test(server)) {
      App.showToast('رابط الخادم غير صالح: يجب أن يبدأ بـ https:// ويشير إلى مجلد الملفات', 'warn');
      return null;
    }
    const name = String(nameRaw || '').replace(/[<>"`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
    if (!name) {
      App.showToast('اكتب اسم القارئ أولاً', 'warn');
      return null;
    }
    const id = `srv.${hashServerForReciterId(server)}`;
    let isNew = true;
    try {
      const next = await admin.updateRepoArray(
        CLOUD_RECITERS_PATH,
        (list) => {
          const others = list.filter((r) => r && r.id !== id);
          isNew = others.length === list.length;
          return others.concat({ id, name, server, surahList: '' });
        },
        `قارئ للجميع: ${name}`
      );
      adoptCloudReciters(next, true);
    } catch (e) {
      App.showToast(`تعذر النشر: ${e.message}`, 'warn');
      return null;
    }
    App.showToast(`✓ نُشر «${name}» لجميع المشتركين (قد يظهر عندهم خلال دقائق)`, 'success');
    if (isNew) {
      admin.announce({
        title: '🎙️ قارئ جديد في القرآن',
        details: `أُضيف القارئ «${name}». ابحث عن اسمه في قسم القرآن.`,
        section: 'quran'
      });
    }
    return id;
  }

  function confirmDeleteCloudReciter(reciter) {
    const admin = window.MihrabAdmin;
    if (!admin || !admin.isOn()) return;
    if (!admin.hasToken()) {
      App.showToast('احفظ مفتاح GitHub أولاً من لوحة المشرف في شاشة الأذان', 'warn');
      return;
    }
    admin.openModal({
      title: '⚠️ حذف قارئ من الجميع',
      bodyHtml: `<p>سيُحذف «${escapeReciterHtml(reciter.name)}» من قائمة <b>جميع المشتركين</b>.</p>`,
      okText: 'نعم، احذف',
      onOk: async () => {
        try {
          const next = await admin.updateRepoArray(
            CLOUD_RECITERS_PATH,
            (list) => list.filter((r) => r && r.id !== reciter.id),
            `حذف قارئ: ${reciter.name}`
          );
          adoptCloudReciters(next, true);
          App.showToast('✓ تم الحذف من قائمة جميع المشتركين', 'success');
          return true;
        } catch (e) {
          App.showToast(`تعذر الحذف: ${e.message}`, 'warn');
          return false;
        }
      }
    });
  }

  // القراء المنشورون للجميع: التشغيل لكل مستخدم، وزر الحذف في وضع المشرف فقط
  function appendCloudRecitersList(box) {
    const items = readCloudRecitersCache().items;
    if (!items.length) return;
    const title = document.createElement('div');
    title.className = 'global-reciter-status';
    title.textContent = 'قراء أضافهم المشرف للجميع:';
    box.appendChild(title);

    items.forEach((r) => {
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

      if (window.MihrabAdmin && window.MihrabAdmin.isOn()) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.textContent = '🗑️ حذف';
        delBtn.addEventListener('click', () => confirmDeleteCloudReciter(r));
        actions.appendChild(delBtn);
      }
      row.appendChild(actions);
      box.appendChild(row);
    });
  }

  function renderDirectServerRecitersList() {
    const box = document.getElementById('directServerRecitersList');
    if (!box) return;
    box.innerHTML = '';
    appendCloudRecitersList(box);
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
    addBtn.addEventListener('click', async () => {
      if (window.MihrabAdmin && window.MihrabAdmin.isOn()) {
        addBtn.disabled = true;
        const cloudId = await publishCloudReciter(nameInput.value, urlInput.value);
        addBtn.disabled = false;
        if (!cloudId) return;
        nameInput.value = '';
        urlInput.value = '';
        nameInput.blur();
        urlInput.blur();
        selectNewReciterAndPlayImmediately(cloudId);
        return;
      }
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

    const applyAdminLabels = () => {
      const on = !!(window.MihrabAdmin && window.MihrabAdmin.isOn());
      openBtn.textContent = on ? '➕ إضافة قارئ جديد (Archive.org / رابط مباشر)' : '➕ إضافة قارئ برابط خادم مباشر';
      addBtn.textContent = on ? '📤 حفظ ونشر للجميع' : '➕ إضافة وتشغيل فوراً';
      renderDirectServerRecitersList();
    };
    window.addEventListener('mihrab:adminchange', applyAdminLabels);
    applyAdminLabels();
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
      targetSecond: getResumeSecond(saved),
      autoPlay: false,
      scrollToTarget: false,
      openReader: false
    });

    loadDailyAyahCard();
    loadAllUnlimitedReciters();

    syncCloudReciters();
    window.addEventListener('mihrab:tabchange', (e) => {
      if (e.detail && e.detail.tab === 'quran') syncCloudReciters();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') syncCloudReciters();
    });
  }

  window.MihrabQuran = {
    activateMomModeAndResume: () => resumeSavedPosition(true),
    stopAllQuranAudio: () => {
      cancelQuranRecovery();
      if (!quranAudio.paused) quranAudio.pause();
      stopDailyAudio();
      pauseTafsirPlayer();
    }
  };

  document.addEventListener('DOMContentLoaded', initQuranModule);
})();
