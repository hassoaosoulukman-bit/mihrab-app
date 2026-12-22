/* =========================================================
   مِحْرَاب — قسم «جميع الأذكار» (أذكار الصباح والمساء من حصن المسلم)
   ملف مستقل تماماً: لا يعدّل أي دالة أو قسم آخر في التطبيق
   ========================================================= */

(function () {
  'use strict';

  const FONT_KEY = 'mihrab_azkar_font';
  const PROGRESS_KEY = 'mihrab_azkar_progress';
  const FONT_MIN = 1.05;
  const FONT_MAX = 2.35;
  const FONT_STEP = 0.13;
  const FONT_DEFAULT = 1.35;

  const BASMALA = 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ';
  const TAAWWUDH = 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ';

  // m = نص الصباح ، e = نص المساء ، t = نص مشترك
  // only: 'm' للصباح فقط ، 'e' للمساء فقط
  const AZKAR = [
    {
      id: 'hamd', count: 1, source: 'أبو داود',
      t: 'الْحَمْدُ لِلَّهِ وَحْدَهُ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى مَنْ لَا نَبِيَّ بَعْدَهُ.'
    },
    {
      id: 'kursi', title: 'آية الكرسي — البقرة: ٢٥٥', count: 1, source: 'الحاكم', quran: true,
      pre: TAAWWUDH,
      t: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ'
    },
    {
      id: 'baqarah', title: 'خواتيم سورة البقرة: ٢٨٥ - ٢٨٦', count: 1, source: 'البخاري ومسلم', quran: true, only: 'e',
      note: 'تُقرأ في الليل، وقد أوردها «حصن المسلم» ضمن أذكار النوم.',
      pre: TAAWWUDH,
      t: 'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ﴿٢٨٥﴾ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ ﴿٢٨٦﴾'
    },
    {
      id: 'ikhlas', title: 'سورة الإخلاص', count: 3, source: 'أبو داود والترمذي', quran: true,
      pre: BASMALA,
      t: 'قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴿٤﴾'
    },
    {
      id: 'falaq', title: 'سورة الفلق', count: 3, source: 'أبو داود والترمذي', quran: true,
      pre: BASMALA,
      t: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾'
    },
    {
      id: 'nas', title: 'سورة الناس', count: 3, source: 'أبو داود والترمذي', quran: true,
      pre: BASMALA,
      t: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ ﴿٣﴾ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ﴿٤﴾ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ﴿٥﴾ مِنَ الْجِنَّةِ وَالنَّاسِ ﴿٦﴾'
    },
    {
      id: 'mulk', count: 1, source: 'مسلم',
      m: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',
      e: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.'
    },
    {
      id: 'bika', count: 1, source: 'الترمذي',
      m: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.',
      e: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.'
    },
    {
      id: 'sayyid', title: 'سيد الاستغفار', count: 1, source: 'البخاري',
      t: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.'
    },
    {
      id: 'ushhiduk', count: 4, source: 'أبو داود',
      m: 'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
      e: 'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.'
    },
    {
      id: 'nima', count: 1, source: 'أبو داود',
      m: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',
      e: 'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.'
    },
    {
      id: 'afini', count: 3, source: 'أبو داود',
      t: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ.'
    },
    {
      id: 'hasbi', count: 7, source: 'أبو داود وابن السني',
      t: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.'
    },
    {
      id: 'afw', count: 1, source: 'أبو داود وابن ماجه',
      t: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.'
    },
    {
      id: 'alim', count: 1, source: 'الترمذي وأبو داود',
      t: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.'
    },
    {
      id: 'bismillah', count: 3, source: 'أبو داود والترمذي',
      t: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.'
    },
    {
      id: 'raditu', count: 3, source: 'أحمد والترمذي',
      t: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.'
    },
    {
      id: 'hayy', count: 1, source: 'الحاكم',
      t: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.'
    },
    {
      id: 'alamin', count: 1, source: 'أبو داود',
      m: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ.',
      e: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا.'
    },
    {
      id: 'fitra', count: 1, source: 'أحمد',
      m: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.',
      e: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.'
    },
    {
      id: 'subhan100', count: 100, source: 'مسلم',
      t: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.'
    },
    {
      id: 'tahlil10', count: 10, source: 'النسائي',
      t: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.'
    },
    {
      id: 'tahlil100', count: 100, source: 'البخاري ومسلم', only: 'm',
      t: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.'
    },
    {
      id: 'adad', count: 3, source: 'مسلم', only: 'm',
      t: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.'
    },
    {
      id: 'ilm', count: 1, source: 'ابن ماجه', only: 'm',
      t: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.'
    },
    {
      id: 'istighfar', count: 100, source: 'البخاري ومسلم', only: 'm',
      t: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.'
    },
    {
      id: 'tammat', count: 3, source: 'أحمد ومسلم', only: 'e',
      t: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.'
    },
    {
      id: 'salat', count: 10, source: 'الطبراني',
      t: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.'
    }
  ];

  const PERIODS = {
    m: { title: 'أذكار الصباح' },
    e: { title: 'أذكار المساء' }
  };

  let activePeriod = null;
  let fontSize = FONT_DEFAULT;
  const els = {};

  // ==================== أدوات مساعدة ====================
  function storeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // تجاهل
    }
  }

  function arDigits(n) {
    return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  }

  function toast(message, type) {
    if (window.MihrabApp && typeof window.MihrabApp.showToast === 'function') {
      window.MihrabApp.showToast(message, type);
    }
  }

  function vibrate(completed) {
    try {
      const haptics = window.Capacitor?.Plugins?.Haptics;
      if (haptics && typeof haptics.impact === 'function') {
        const result = haptics.impact({ style: completed ? 'MEDIUM' : 'LIGHT' });
        if (result && typeof result.catch === 'function') result.catch(() => {});
        return;
      }
      if (navigator.vibrate) navigator.vibrate(completed ? 70 : 25);
    } catch (e) {
      // الجهاز لا يدعم الاهتزاز
    }
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  // التقدم يُحفظ ليوم واحد فقط، ويبدأ من جديد في اليوم التالي
  function loadProgress() {
    const data = storeGet(PROGRESS_KEY, null);
    if (data && data.date === todayKey() && data.m && data.e) return data;
    return { date: todayKey(), m: {}, e: {} };
  }

  function listFor(period) {
    return AZKAR.filter((z) => !z.only || z.only === period);
  }

  // ==================== العرض ====================
  function cardState(card, item, done) {
    const left = Math.max(0, item.count - done);
    const complete = left === 0;
    card.classList.toggle('is-done', complete);
    card.querySelector('.azkar-counter-num').textContent = complete ? '✓' : arDigits(left);
    card.querySelector('.azkar-counter-label').textContent = complete
      ? 'اكتمل'
      : `المتبقي من ${arDigits(item.count)}`;
    card.setAttribute(
      'aria-label',
      complete ? 'اكتمل هذا الذكر' : `المتبقي ${left} من ${item.count}، المس للعدّ`
    );
  }

  function updateSummary() {
    if (!activePeriod) return;
    const saved = loadProgress()[activePeriod];
    const list = listFor(activePeriod);
    const completed = list.filter((z) => (saved[z.id] || 0) >= z.count).length;
    els.summary.textContent = `أُنجز ${arDigits(completed)} من ${arDigits(list.length)}`;
  }

  function createLine(className, text) {
    const el = document.createElement('p');
    el.className = className;
    el.textContent = text;
    return el;
  }

  function buildCard(item, period) {
    const card = document.createElement('div');
    card.className = 'azkar-card';
    card.setAttribute('role', 'button');
    card.tabIndex = 0;

    if (item.title) card.appendChild(createLine('azkar-card-title', item.title));
    if (item.pre) card.appendChild(createLine('azkar-pre', item.pre));
    card.appendChild(createLine(item.quran ? 'azkar-text is-quran' : 'azkar-text', item.t || item[period]));

    if (item.note) card.appendChild(createLine('azkar-source', item.note));

    const footer = document.createElement('div');
    footer.className = 'azkar-card-footer';
    const meta = document.createElement('span');
    meta.className = 'azkar-source';
    meta.textContent = `رواه ${item.source} • التكرار: ${arDigits(item.count)}`;
    const counter = document.createElement('span');
    counter.className = 'azkar-counter';
    counter.innerHTML = '<strong class="azkar-counter-num"></strong><small class="azkar-counter-label"></small>';
    footer.append(meta, counter);
    card.appendChild(footer);

    const count = () => {
      const progress = loadProgress();
      const done = progress[period][item.id] || 0;
      if (done >= item.count) return;

      const next = done + 1;
      progress[period][item.id] = next;
      storeSet(PROGRESS_KEY, progress);
      cardState(card, item, next);
      vibrate(next >= item.count);
      updateSummary();

      if (next >= item.count && listFor(period).every((z) => (progress[period][z.id] || 0) >= z.count)) {
        toast(`تقبّل الله، أتممت ${PERIODS[period].title}`, 'success');
      }
    };

    card.addEventListener('click', count);
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
        e.preventDefault();
        count();
      }
    });

    cardState(card, item, loadProgress()[period][item.id] || 0);
    return card;
  }

  function renderList() {
    els.list.textContent = '';
    listFor(activePeriod).forEach((item) => {
      els.list.appendChild(buildCard(item, activePeriod));
    });
    updateSummary();
  }

  function applyFont() {
    fontSize = Math.min(FONT_MAX, Math.max(FONT_MIN, fontSize));
    els.reader.style.setProperty('--azkar-font', `${fontSize.toFixed(2)}rem`);
    els.fontMinus.disabled = fontSize <= FONT_MIN;
    els.fontPlus.disabled = fontSize >= FONT_MAX;
  }

  function changeFont(delta) {
    fontSize += delta;
    applyFont();
    storeSet(FONT_KEY, fontSize);
  }

  function openReader(period) {
    activePeriod = period;
    els.title.textContent = PERIODS[period].title;
    renderList();
    els.reader.classList.remove('hidden');
    window.scrollTo(0, 0);
  }

  function closeReader() {
    els.reader.classList.add('hidden');
    window.scrollTo(0, 0);
  }

  // ==================== التهيئة ====================
  function init() {
    const byId = (id) => document.getElementById(id);
    els.reader = byId('azkarReader');
    els.list = byId('azkarList');
    els.title = byId('azkarReaderTitle');
    els.summary = byId('azkarSummary');
    els.fontMinus = byId('btnAzkarFontMinus');
    els.fontPlus = byId('btnAzkarFontPlus');
    if (!els.reader || !els.list) return;

    const savedFont = Number(storeGet(FONT_KEY, FONT_DEFAULT));
    fontSize = Number.isFinite(savedFont) ? savedFont : FONT_DEFAULT;
    applyFont();

    byId('btnAzkarMorning').addEventListener('click', () => openReader('m'));
    byId('btnAzkarEvening').addEventListener('click', () => openReader('e'));
    byId('btnAzkarHome').addEventListener('click', () => window.MihrabApp.switchTab('home'));
    byId('btnAzkarBack').addEventListener('click', closeReader);
    els.fontMinus.addEventListener('click', () => changeFont(-FONT_STEP));
    els.fontPlus.addEventListener('click', () => changeFont(FONT_STEP));

    byId('btnAzkarReset').addEventListener('click', () => {
      if (!activePeriod) return;
      const progress = loadProgress();
      progress[activePeriod] = {};
      storeSet(PROGRESS_KEY, progress);
      renderList();
      window.scrollTo(0, 0);
      toast('تمت إعادة العدّادات', 'info');
    });

    // عند الانتقال لأي تبويب نغلق شاشة القراءة حتى لا تعترض زر الرجوع
    window.addEventListener('mihrab:tabchange', () => els.reader.classList.add('hidden'));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
