// Zikrlar kutubxonasi va tayyor to'plamlar.
// count — tavsiya etilgan sanoq (maqsad sifatida avtomatik qo'yiladi).
window.ZIKR_CATEGORIES = [
  { id: "tasbeh", name: "Tasbeh va hamd" },
  { id: "tavhid", name: "Tavhid" },
  { id: "istigfor", name: "Istig'for" },
  { id: "salovat", name: "Salovat" },
  { id: "tong", name: "Tong va kech" },
  { id: "asmo", name: "Alloh ismlari" },
  { id: "duo", name: "Qur'on duolari" },
  { id: "asmaul", name: "Asmaul Husna (99 ism)" },
];

window.ZIKR_LIBRARY = [
  // --- Tasbeh va hamd ---
  { id: "subhanalloh", cat: "tasbeh", count: 33, latin: "Subhanalloh", arabic: "سُبْحَانَ ٱللَّٰهِ", meaning: "Alloh pokdir" },
  { id: "alhamdulillah", cat: "tasbeh", count: 33, latin: "Alhamdulillah", arabic: "ٱلْحَمْدُ لِلَّٰهِ", meaning: "Hamd Allohgadir" },
  { id: "allohuakbar", cat: "tasbeh", count: 33, latin: "Allohu akbar", arabic: "ٱللَّٰهُ أَكْبَرُ", meaning: "Alloh ulug'dir" },
  { id: "subhanallohi-vabihamdihi", cat: "tasbeh", count: 100, latin: "Subhanallohi va bihamdihi", arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ", meaning: "Allohni hamd bilan poklayman" },
  { id: "subhanallohil-azim", cat: "tasbeh", count: 33, latin: "Subhanallohil 'azim", arabic: "سُبْحَانَ ٱللَّٰهِ ٱلْعَظِيمِ", meaning: "Ulug' Alloh pokdir" },
  { id: "ikki-kalima", cat: "tasbeh", count: 100, latin: "Subhanallohi va bihamdihi, subhanallohil 'azim", arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ، سُبْحَانَ ٱللَّٰهِ ٱلْعَظِيمِ", meaning: "Allohni hamd bilan poklayman, ulug' Alloh pokdir" },
  { id: "baqiyot", cat: "tasbeh", count: 33, latin: "Subhanalloh, val hamdulillah, va la ilaha illallohu vallohu akbar", arabic: "سُبْحَانَ ٱللَّٰهِ، وَٱلْحَمْدُ لِلَّٰهِ، وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ، وَٱللَّٰهُ أَكْبَرُ", meaning: "Alloh pokdir, hamd Allohga, Allohdan o'zga iloh yo'q, Alloh ulug'dir" },
  { id: "adada-xalqihi", cat: "tasbeh", count: 3, latin: "Subhanallohi va bihamdihi 'adada xalqihi va rizo nafsihi va zinata 'arshihi va midada kalimatihi", arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", meaning: "Allohni maxluqlari soni, O'zining roziligi, Arshining vazni va kalimalari siyohi miqdoricha hamd bilan poklayman" },

  // --- Tavhid ---
  { id: "lailaha", cat: "tavhid", count: 100, latin: "La ilaha illalloh", arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ", meaning: "Allohdan o'zga iloh yo'q" },
  { id: "tahlil", cat: "tavhid", count: 10, latin: "La ilaha illallohu vahdahu la sharika lah, lahul mulku va lahul hamdu va huva 'ala kulli shay'in qodir", arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", meaning: "Yolg'iz Allohdan o'zga iloh yo'q, Uning sherigi yo'q. Mulk ham, hamd ham Unikidir. U har narsaga qodirdir" },
  { id: "hawqala", cat: "tavhid", count: 33, latin: "La havla va la quvvata illa billah", arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ", meaning: "Kuch-quvvat faqat Alloh bilandir" },
  { id: "hasbunalloh", cat: "tavhid", count: 33, latin: "Hasbunallohu va ni'mal vakil", arabic: "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ", meaning: "Bizga Alloh kifoya, U naqadar yaxshi vakil" },
  { id: "hasbiyalloh", cat: "tavhid", count: 7, latin: "Hasbiyallohu la ilaha illa huva, 'alayhi tavakkaltu va huva Robbul 'arshil 'azim", arabic: "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ ٱلْعَرْشِ ٱلْعَظِيمِ", meaning: "Menga Alloh kifoya, Undan o'zga iloh yo'q, Unga tavakkul qildim, U ulug' Arshning Robbisidir" },

  // --- Istig'for ---
  { id: "astagfirulloh", cat: "istigfor", count: 100, latin: "Astag'firulloh", arabic: "أَسْتَغْفِرُ ٱللَّٰهَ", meaning: "Allohdan mag'firat so'rayman" },
  { id: "astagfirulloha-vatubu", cat: "istigfor", count: 100, latin: "Astag'firulloha va atubu ilayh", arabic: "أَسْتَغْفِرُ ٱللَّٰهَ وَأَتُوبُ إِلَيْهِ", meaning: "Allohdan mag'firat so'rayman va Unga tavba qilaman" },
  { id: "astagfirullohal-azim", cat: "istigfor", count: 3, latin: "Astag'firullohal 'aziymallaziy la ilaha illa huval hayyul qoyyumu va atubu ilayh", arabic: "أَسْتَغْفِرُ ٱللَّٰهَ ٱلْعَظِيمَ ٱلَّذِي لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيَّ ٱلْقَيُّومَ وَأَتُوبُ إِلَيْهِ", meaning: "Undan o'zga iloh yo'q, Tirik va Qoyim bo'lgan ulug' Allohdan mag'firat so'rayman va Unga tavba qilaman" },
  { id: "robbigfirli", cat: "istigfor", count: 100, latin: "Robbig'firli va tub 'alayya innaka antat-tavvabur-rohim", arabic: "رَبِّ ٱغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ ٱلتَّوَّابُ ٱلرَّحِيمُ", meaning: "Robbim, meni kechir va tavbamni qabul qil. Albatta, Sen tavbalarni qabul qiluvchi, Rahmlisan" },
  { id: "sayyidul-istigfor", cat: "istigfor", count: 1, latin: "Sayyidul istig'for: Allohumma anta Robbi, la ilaha illa anta, xolaqtaniy va ana 'abduk, va ana 'ala 'ahdika va va'dika mastato'tu, a'uzu bika min sharri ma sona'tu, abu'u laka bini'matika 'alayya va abu'u bizanbi, fag'firli, fa innahu la yag'firuz-zunuba illa ant", arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا ٱسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَٱغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ ٱلذُّنُوبَ إِلَّا أَنْتَ", meaning: "Istig'forlarning sayyidi — Allohim, Sen mening Robbimsan, Sendan o'zga iloh yo'q. Meni yaratding, men Sening bandangman... Meni kechir, gunohlarni Sendan boshqa hech kim kechirmaydi" },
  { id: "yunus-duosi", cat: "istigfor", count: 40, latin: "La ilaha illa anta subhanaka inni kuntu minaz-zolimin", arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ ٱلظَّالِمِينَ", meaning: "Sendan o'zga iloh yo'q, Sen poksan, albatta men zolimlardan bo'ldim (Yunus alayhissalom duosi)" },
  { id: "kaffaratul-majlis", cat: "istigfor", count: 1, latin: "Subhanakallohumma va bihamdik, ashhadu an la ilaha illa ant, astag'firuka va atubu ilayk", arabic: "سُبْحَانَكَ ٱللَّٰهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ", meaning: "Allohim, Seni hamd bilan poklayman. Sendan o'zga iloh yo'qligiga guvohlik beraman, Sendan mag'firat so'rab, Senga tavba qilaman (majlis kafforati)" },

  // --- Salovat ---
  { id: "salavot", cat: "salovat", count: 100, latin: "Allohumma solli 'ala Muhammad", arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ", meaning: "Allohim, Muhammadga salovot yo'lla" },
  { id: "salavot-ol", cat: "salovat", count: 100, latin: "Allohumma solli 'ala Muhammadin va 'ala ali Muhammad", arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ", meaning: "Allohim, Muhammadga va Muhammadning oilasiga salovot yo'lla" },
  { id: "sollallohu", cat: "salovat", count: 100, latin: "Sollallohu 'alayhi va sallam", arabic: "صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ", meaning: "Alloh unga salovot va salom yo'llasin" },
  { id: "ibrohimiy", cat: "salovat", count: 10, latin: "Allohumma solli 'ala Muhammadin va 'ala ali Muhammad, kama sollayta 'ala Ibrohima va 'ala ali Ibrohim, innaka hamidum majid. Allohumma barik 'ala Muhammadin va 'ala ali Muhammad, kama barakta 'ala Ibrohima va 'ala ali Ibrohim, innaka hamidum majid", arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ", meaning: "Ibrohimiy salovat (namozdagi salovat)" },

  // --- Tong va kech ---
  { id: "bismillahillaziy", cat: "tong", count: 3, latin: "Bismillahillaziy la yazurru ma'asmihi shay'un fil arzi va la fis-samai va huvas-sami'ul 'alim", arabic: "بِسْمِ ٱللَّٰهِ ٱلَّذِي لَا يَضُرُّ مَعَ ٱسْمِهِ شَيْءٌ فِي ٱلْأَرْضِ وَلَا فِي ٱلسَّمَاءِ، وَهُوَ ٱلسَّمِيعُ ٱلْعَلِيمُ", meaning: "Ismi bilan yerda ham, osmonda ham hech narsa zarar bera olmaydigan Allohning ismi bilan. U eshituvchi, biluvchidir" },
  { id: "auzu-bikalimat", cat: "tong", count: 3, latin: "A'uzu bikalimatillahit-tammati min sharri ma xolaq", arabic: "أَعُوذُ بِكَلِمَاتِ ٱللَّٰهِ ٱلتَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", meaning: "Allohning mukammal kalimalari bilan U yaratgan narsalarning yomonligidan panoh so'rayman" },
  { id: "roziytu", cat: "tong", count: 3, latin: "Roziytu billahi Robban, va bil islami dinan, va bi Muhammadin sollallohu 'alayhi va sallama nabiyya", arabic: "رَضِيتُ بِٱللَّٰهِ رَبًّا، وَبِٱلْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا", meaning: "Allohni Robb, Islomni din, Muhammadni (s.a.v.) payg'ambar deb rozi bo'ldim" },
  { id: "ya-hayyu", cat: "tong", count: 3, latin: "Ya Hayyu ya Qoyyum, birohmatika astag'is", arabic: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ", meaning: "Ey Tirik, ey Qoyim! Rahmating bilan yordam so'rayman" },
  { id: "ajirni", cat: "tong", count: 7, latin: "Allohumma ajirni minan-nar", arabic: "اللَّهُمَّ أَجِرْنِي مِنَ ٱلنَّارِ", meaning: "Allohim, meni do'zax olovidan qutqar" },
  { id: "asalukal-jannah", cat: "tong", count: 3, latin: "Allohumma inni as'alukal jannah", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ ٱلْجَنَّةَ", meaning: "Allohim, Sendan jannatni so'rayman" },

  // --- Alloh ismlari ---
  { id: "ya-alloh", cat: "asmo", count: 99, latin: "Ya Alloh", arabic: "يَا ٱللَّٰهُ", meaning: "Ey Alloh" },
  { id: "ya-rohman", cat: "asmo", count: 99, latin: "Ya Rohman, ya Rohim", arabic: "يَا رَحْمَٰنُ يَا رَحِيمُ", meaning: "Ey o'ta Mehribon, ey Rahmli" },
  { id: "ya-latif", cat: "asmo", count: 129, latin: "Ya Latif", arabic: "يَا لَطِيفُ", meaning: "Ey Lutfi keng (Mehribon)" },
  { id: "ya-vahhab", cat: "asmo", count: 99, latin: "Ya Vahhab", arabic: "يَا وَهَّابُ", meaning: "Ey beminnat Hadya qiluvchi" },
  { id: "ya-razzoq", cat: "asmo", count: 99, latin: "Ya Razzoq", arabic: "يَا رَزَّاقُ", meaning: "Ey Rizq beruvchi" },
  { id: "ya-fattah", cat: "asmo", count: 99, latin: "Ya Fattah", arabic: "يَا فَتَّاحُ", meaning: "Ey (barcha eshiklarni) Ochuvchi" },
  { id: "ya-zaljalal", cat: "asmo", count: 33, latin: "Ya Zal-jalali val-ikrom", arabic: "يَا ذَا ٱلْجَلَالِ وَٱلْإِكْرَامِ", meaning: "Ey Ulug'lik va Karam egasi" },
  { id: "ya-muqollib", cat: "asmo", count: 33, latin: "Ya Muqollibal qulub, sabbit qolbiy 'ala dinik", arabic: "يَا مُقَلِّبَ ٱلْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ", meaning: "Ey qalblarni o'zgartiruvchi, qalbimni diningda sobit qil" },

  // --- Qur'on duolari ---
  { id: "bismillah", cat: "duo", count: 21, latin: "Bismillahir-Rohmanir-Rohim", arabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", meaning: "Mehribon va Rahmli Allohning nomi bilan" },
  { id: "robbana-atina", cat: "duo", count: 7, latin: "Robbana atina fid-dunya hasanatan va fil axiroti hasanatan va qina 'azaban-nar", arabic: "رَبَّنَا آتِنَا فِي ٱلدُّنْيَا حَسَنَةً وَفِي ٱلْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ", meaning: "Robbimiz, bizga dunyoda ham yaxshilik, oxiratda ham yaxshilik ber va bizni do'zax azobidan saqla (Baqara, 201)" },
  { id: "robbi-zidni", cat: "duo", count: 33, latin: "Robbi zidni 'ilma", arabic: "رَبِّ زِدْنِي عِلْمًا", meaning: "Robbim, ilmimni ziyoda qil (Toha, 114)" },
  { id: "robbishroh", cat: "duo", count: 7, latin: "Robbishroh li sodri va yassir li amri", arabic: "رَبِّ ٱشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي", meaning: "Robbim, ko'ksimni keng qil va ishimni oson qil (Toha, 25–26)" },
  { id: "inna-lillahi", cat: "duo", count: 3, latin: "Inna lillahi va inna ilayhi roji'un", arabic: "إِنَّا لِلَّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", meaning: "Albatta biz Allohnikimiz va albatta Unga qaytuvchimiz (Baqara, 156)" },
  { id: "robbana-zolamna", cat: "duo", count: 7, latin: "Robbana zolamna anfusana va in lam tag'fir lana va tarhamna lanakunanna minal xosirin", arabic: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَاسِرِينَ", meaning: "Robbimiz, o'zimizga zulm qildik. Agar bizni kechirmasang va rahm qilmasang, albatta ziyon ko'ruvchilardan bo'lamiz (A'rof, 23)" },
];

// Tayyor to'plamlar: zikrlar ketma-ket o'qiladi, har biri o'z sanog'i bilan
window.ZIKR_SETS = [
  {
    id: "namozdan-keyin", name: "Namozdan keyingi tasbehot", desc: "Har farz namozidan keyin",
    items: [["astagfirulloh", 3], ["subhanalloh", 33], ["alhamdulillah", 33], ["allohuakbar", 33], ["tahlil", 1]],
  },
  {
    id: "tong", name: "Tong zikrlari", desc: "Bomdoddan keyin",
    items: [["sayyidul-istigfor", 1], ["bismillahillaziy", 3], ["roziytu", 3], ["ya-hayyu", 3], ["subhanallohi-vabihamdihi", 100], ["tahlil", 10], ["hasbiyalloh", 7]],
  },
  {
    id: "kech", name: "Kech zikrlari", desc: "Asrdan keyin yoki shomda",
    items: [["sayyidul-istigfor", 1], ["auzu-bikalimat", 3], ["bismillahillaziy", 3], ["roziytu", 3], ["subhanallohi-vabihamdihi", 100], ["hasbiyalloh", 7]],
  },
  {
    id: "jannat", name: "Jannat so'rash", desc: "Do'zaxdan panoh, jannatni so'rash",
    items: [["ajirni", 7], ["asalukal-jannah", 3], ["robbana-atina", 7]],
  },
  {
    id: "istigfor", name: "Istig'for to'plami", desc: "Gunohlarga kechirim so'rash",
    items: [["astagfirulloha-vatubu", 100], ["robbigfirli", 100], ["yunus-duosi", 40], ["sayyidul-istigfor", 1]],
  },
  {
    id: "salovat", name: "Salovatlar", desc: "Payg'ambarimizga (s.a.v.) salovat",
    items: [["salavot-ol", 100], ["ibrohimiy", 10]],
  },
  {
    id: "baqiyot", name: "Boqiyotus-solihot", desc: "To'rt ulug' kalima",
    items: [["subhanalloh", 33], ["alhamdulillah", 33], ["lailaha", 33], ["allohuakbar", 33], ["hawqala", 33]],
  },
];

// Allohning 99 ismi — har biri alohida zikr sifatida (asma.js dan)
(window.ASMA || []).forEach(([n, ar, lt, mn]) => {
  window.ZIKR_LIBRARY.push({ id: "asma-" + n, cat: "asmaul", count: 33, latin: lt, arabic: ar, meaning: n + ". " + lt + " — " + mn, asma: n });
});
window.ZIKR_SETS.push({
  id: "asmaul-husna", name: "Asmaul Husna — 99 ism", desc: "Allohning 99 go'zal ismini ketma-ket zikr qilish (har biri ×3)",
  items: (window.ASMA || []).map(([n]) => ["asma-" + n, 3]),
});
