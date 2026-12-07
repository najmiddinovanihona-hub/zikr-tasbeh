// Diniy savol-javob kartochkalari (asosiy savollar). Fiqhiy masalalar Hanafiy mazhabi bo'yicha.
window.QA_CATS = [
  { id: "iymon", name: "Iymon" },
  { id: "islom", name: "Islom arkonlari" },
  { id: "tahorat", name: "Tahorat" },
  { id: "namoz", name: "Namoz" },
  { id: "roza", name: "Ro'za" },
  { id: "zakot", name: "Zakot va Haj" },
  { id: "zikr", name: "Zikr va duo" },
  { id: "quron", name: "Qur'on" },
  { id: "sira", name: "Payg'ambarimiz ﷺ" },
];

window.QA = [
  // --- Iymon ---
  { cat: "iymon", q: "Iymon arkonlari nechta va qaysilar?", a: "Oltita: Allohga, Uning farishtalariga, kitoblariga, payg'ambarlariga, oxirat kuniga va qadarga — yaxshisi ham, yomoni ham Allohdan ekaniga iymon keltirish.", src: "Muslim (Jibril hadisi)" },
  { cat: "iymon", q: "Kalimai shahodat qanday aytiladi?", a: "«Ashhadu an la ilaha illallohu va ashhadu anna Muhammadan 'abduhu va rosuluh» — Guvohlik beramanki, Allohdan o'zga iloh yo'q va guvohlik beramanki, Muhammad Uning bandasi va elchisidir.", src: "" },
  { cat: "iymon", q: "Ihson nima?", a: "Allohni ko'rib turgandek ibodat qilish. Sen Uni ko'rmasang ham, U seni ko'rib turadi.", src: "Buxoriy, Muslim (Jibril hadisi)" },
  { cat: "iymon", q: "Samoviy kitoblar qaysilar?", a: "To'rtta katta kitob: Tavrot — Muso (a.s.)ga, Zabur — Dovud (a.s.)ga, Injil — Iso (a.s.)ga, Qur'on — Muhammad (s.a.v.)ga nozil qilingan. Bulardan tashqari, ba'zi payg'ambarlarga sahifalar (suhuflar) ham tushirilgan.", src: "" },
  { cat: "iymon", q: "Qur'onda nechta payg'ambarning nomi zikr qilingan?", a: "Yigirma beshta payg'ambarning nomi zikr qilingan. Ularning birinchisi Odam (a.s.), oxirgisi Muhammad (s.a.v.).", src: "" },
  { cat: "iymon", q: "To'rt ulug' farishta kimlar?", a: "Jabroil — vahiy yetkazuvchi, Mikoil — rizq va yomg'irga mas'ul, Isrofil — sur chaluvchi, Azroil — jon oluvchi farishta (Qur'onda «Malakul mavt»).", src: "" },

  // --- Islom arkonlari ---
  { cat: "islom", q: "Islom arkonlari nechta?", a: "Beshta: kalimai shahodat, besh vaqt namoz, zakot, Ramazon ro'zasi va imkoni borga haj.", src: "Buxoriy, Muslim" },
  { cat: "islom", q: "Besh vaqt namozning farz rakatlari nechta?", a: "Bomdod — 2, Peshin — 4, Asr — 4, Shom — 3, Xufton — 4 rakat farz. Jami 17 rakat. Hanafiy mazhabida Vitr namozi (3 rakat) vojib.", src: "" },
  { cat: "islom", q: "Musulmon kimga aytiladi?", a: "Allohdan o'zga iloh yo'qligiga va Muhammad (s.a.v.) Allohning elchisi ekaniga guvohlik bergan, Islom arkonlariga iqror bo'lgan kishiga. Hadisda: «Musulmon — musulmonlar uning tili va qo'lidan salomat bo'lgan kishidir».", src: "Buxoriy, Muslim" },

  // --- Tahorat ---
  { cat: "tahorat", q: "Tahoratning farzlari nechta?", a: "To'rtta: 1) yuzni yuvish; 2) qo'llarni tirsaklar bilan qo'shib yuvish; 3) boshning to'rtdan biriga mash tortish; 4) oyoqlarni to'piqlar bilan qo'shib yuvish.", src: "Moida, 6 (Hanafiy)" },
  { cat: "tahorat", q: "Tahoratni nimalar buzadi?", a: "Ikki yo'ldan (old va orqa) biror narsa chiqishi; badandan qon yoki yiring chiqib oqishi; og'iz to'lib qusish; yonboshlab yoki suyanib uxlash; hushdan ketish; balog'atga yetgan kishining ruku'-sajdali namozda ovoz chiqarib kulishi.", src: "Hanafiy" },
  { cat: "tahorat", q: "G'uslning farzlari nechta?", a: "Uchta: og'izni chayqash, burunga suv olish va butun badanni quruq joy qoldirmay yuvish.", src: "Hanafiy" },
  { cat: "tahorat", q: "Tayammum qachon qilinadi?", a: "Suv topilmaganda yoki suv ishlatish kasallikka zarar berganda. Niyat qilib, pok tuproqqa ikki marta qo'l urib, birinchisida yuzga, ikkinchisida qo'llarga tirsaklar bilan mash tortiladi.", src: "Niso, 43" },

  // --- Namoz ---
  { cat: "namoz", q: "Namozning farzlari nechta?", a: "O'n ikkita. Tashqi farzlar (shartlar): hadasdan poklik, najosatdan poklik, avratni yopish, qiblaga yuzlanish, vaqt, niyat. Ichki farzlar (arkonlar): iftitoh takbiri, qiyom, qiroat, ruku', ikki sajda, qa'dai oxir (oxirgi o'tirish).", src: "Hanafiy" },
  { cat: "namoz", q: "Sajdai sahv qachon va qanday qilinadi?", a: "Namozda vojiblardan birini unutib tark qilsa yoki kechiktirsa. Oxirgi o'tirishda tashahhuddan keyin o'ng tomonga bir salom berib, ikki sajda qilinadi, so'ng yana tashahhud, salovat va duo o'qib, ikki tomonga salom beriladi.", src: "Hanafiy" },
  { cat: "namoz", q: "Juma namozi kimga farz?", a: "Muqim, sog'lom, ozod, balog'atga yetgan erkaklarga. U peshin o'rniga o'qiladi: xutbadan keyin jamoat bilan 2 rakat farz.", src: "Juma, 9" },
  { cat: "namoz", q: "Safarda namoz qanday o'qiladi?", a: "Hanafiy mazhabida taxminan 90 km va undan uzoq safarga chiqqan, borgan joyida 15 kundan kam turmoqchi bo'lgan kishi musofir hisoblanadi. U to'rt rakatli farzlarni (peshin, asr, xufton) ikki rakat o'qiydi.", src: "Hanafiy" },
  { cat: "namoz", q: "Jamoat namozining fazilati qanday?", a: "Jamoat bilan o'qilgan namoz yolg'iz o'qilganidan yigirma yetti daraja afzal.", src: "Buxoriy, Muslim" },

  // --- Ro'za ---
  { cat: "roza", q: "Ro'zani nimalar buzadi?", a: "Qasddan yeyish, ichish va jinsiy yaqinlik qilish. Unutib yeb-ichsa, ro'za buzilmaydi — uni davom ettiradi.", src: "Buxoriy, Muslim" },
  { cat: "roza", q: "Kimlarga ro'za tutmaslikka ruxsat bor?", a: "Bemor va musofirga — keyin qazosini tutadi. Homilador va emizikli ayol o'ziga yoki bolasiga zarar yetishidan qo'rqsa — keyin qazo qiladi. Ro'za tutishga kuchi yetmaydigan keksalar fidya beradi.", src: "Baqara, 184–185" },
  { cat: "roza", q: "Fitr sadaqasi kimga vojib va qachon beriladi?", a: "Hanafiy mazhabida nisob miqdoridagi molga ega bo'lgan musulmonga — o'zi va qaramog'idagi yosh bolalari uchun. Hayit namozidan oldin berilishi afzal, Ramazon ichida berish ham joiz.", src: "Hanafiy" },
  { cat: "roza", q: "Qadr kechasi qachon?", a: "Ramazonning oxirgi o'n kunligidagi toq kechalarda izlanadi. U ming oydan yaxshiroqdir. Bu kechada «Allohumma innaka 'afuvvun tuhibbul 'afva fa'fu 'anni» duosini o'qish tavsiya qilingan.", src: "Qadr surasi; Termiziy" },

  // --- Zakot va Haj ---
  { cat: "zakot", q: "Zakot kimga farz?", a: "Aqli raso, balog'atga yetgan, asosiy ehtiyojlaridan ortiqcha nisob miqdoridagi (85 gramm oltin qiymatidagi) molga ega bo'lgan va ustidan bir qamariy yil o'tgan musulmonga. Pul va savdo mollaridan 2,5% beriladi.", src: "Hanafiy" },
  { cat: "zakot", q: "Zakot kimlarga beriladi?", a: "Sakkiz toifaga: faqirlar, miskinlar, zakot yig'uvchilar, qalbi Islomga moyil qilinadiganlar, qullarni ozod qilish, qarzdorlar, Alloh yo'lidagilar va yo'lda qolgan musofirlar.", src: "Tavba, 60" },
  { cat: "zakot", q: "Haj kimga farz?", a: "Umrida bir marta — sog'lig'i, yo'l xarajati va oilasining nafaqasiga yetarli mablag'i bor, yo'li xavfsiz bo'lgan balog'atga yetgan musulmonga.", src: "Oli Imron, 97" },

  // --- Zikr va duo ---
  { cat: "zikr", q: "Zikrning fazilati qanday?", a: "Alloh taolo aytadi: «Meni zikr qilinglar, Men ham sizlarni zikr qilaman» (Baqara, 152) va «Bilingki, qalblar Allohni zikr qilish bilan orom topadi» (Ra'd, 28).", src: "Qur'on" },
  { cat: "zikr", q: "Eng afzal zikr qaysi?", a: "Payg'ambarimiz (s.a.v.): «Eng afzal zikr — La ilaha illalloh, eng afzal duo — Alhamdulillah», dedilar.", src: "Termiziy, Ibn Moja" },
  { cat: "zikr", q: "Allohning ismlari bilan zikr qilsa bo'ladimi?", a: "Ha. «Allohning go'zal ismlari bor, U zotga o'sha ismlar bilan duo qilinglar» (A'rof, 180). Hadisda: «Allohning 99 ismi bor, kim ularni yod olsa, jannatga kiradi». Ilovadagi «99 ism» bo'limida har birining ma'nosi bor.", src: "Buxoriy, Muslim" },
  { cat: "zikr", q: "Namozdan keyingi tasbehotning fazilati?", a: "Kim har namozdan keyin 33 marta Subhanalloh, 33 marta Alhamdulillah, 33 marta Allohu akbar desa va yuzinchisini «La ilaha illallohu vahdahu la sharika lah...» bilan to'ldirsa, xatolari dengiz ko'pigicha bo'lsa ham kechiriladi.", src: "Muslim" },
  { cat: "zikr", q: "«Subhanallohi va bihamdihi»ning fazilati?", a: "Kim kuniga yuz marta «Subhanallohi va bihamdihi» desa, xatolari dengiz ko'pigicha bo'lsa ham o'chiriladi.", src: "Buxoriy, Muslim" },
  { cat: "zikr", q: "Tasbeh yoki sanagich bilan zikr qilsa bo'ladimi?", a: "Ko'pchilik ulamolar joiz deganlar. Payg'ambarimiz (s.a.v.) barmoqlari bilan sanaganlar va barmoqlar qiyomatda guvohlik berishini aytganlar, shuning uchun barmoq bilan sanash afzal hisoblanadi.", src: "Abu Dovud, Termiziy" },
  { cat: "zikr", q: "Duolar qabul bo'ladigan vaqtlar qaysilar?", a: "Kechaning oxirgi uchdan bir qismi, azon bilan iqomat orasi, sajda holati, juma kunidagi bir soat, ro'zadorning iftor payti, musofir duosi va yomg'ir yog'ayotgan payt.", src: "Hadislar" },

  // --- Qur'on ---
  { cat: "quron", q: "Qur'onda nechta sura bor?", a: "114 ta sura, 6236 oyat (mashhur hisob bo'yicha). Qur'on 30 poraga bo'lingan.", src: "" },
  { cat: "quron", q: "Birinchi nozil bo'lgan oyatlar qaysi?", a: "'Alaq surasining boshidagi «Iqro' bismi Robbikallaziy xolaq...» oyatlari. Ular Hiro g'orida, Ramazon oyida nozil bo'lgan.", src: "Buxoriy" },
  { cat: "quron", q: "Eng uzun va eng qisqa sura qaysi?", a: "Eng uzuni — Baqara surasi (286 oyat), eng qisqasi — Kavsar surasi (3 oyat).", src: "" },
  { cat: "quron", q: "Oyatal Kursi qaysi surada?", a: "Baqara surasining 255-oyati. U Qur'ondagi eng ulug' oyat deb ataladi. Har farz namozidan keyin o'qishning fazilati katta.", src: "Muslim; Nasoiy" },

  // --- Payg'ambarimiz ---
  { cat: "sira", q: "Payg'ambarimiz (s.a.v.) qachon va qayerda tug'ilganlar?", a: "Fil yili (milodiy taxminan 571-yil), Rabiul avval oyida, Makkai Mukarramada tug'ilganlar.", src: "" },
  { cat: "sira", q: "Payg'ambarimizning ota-onalari kimlar?", a: "Otalari — Abdulloh ibn Abdulmuttalib, onalari — Omina binti Vahb.", src: "" },
  { cat: "sira", q: "Payg'ambarlik necha yoshda berilgan?", a: "Qirq yoshlarida. Vahiy yigirma uch yil davomida nozil bo'lgan: 13 yil Makkada, 10 yil Madinada.", src: "" },
  { cat: "sira", q: "Hijrat qachon bo'lgan?", a: "Milodiy 622-yilda Payg'ambarimiz Makkadan Madinaga hijrat qilganlar. Hijriy taqvim shu yildan boshlanadi.", src: "" },
  { cat: "sira", q: "Payg'ambarimiz qachon vafot etganlar?", a: "Milodiy 632-yilda, 63 yoshlarida, Madinai Munavvarada vafot etganlar.", src: "" },
];
