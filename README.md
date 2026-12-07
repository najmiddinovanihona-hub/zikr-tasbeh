# Zikr — elektron tasbeh

Zikrlarni sanash uchun oddiy, tez va oflayn ishlaydigan veb-ilova.

**Ochish:** https://najmiddinovanihona-hub.github.io/zikr-tasbeh/

## Imkoniyatlar

- Neon yashil zamonaviy dizayn (Unbounded, Manrope va arabcha Amiri shriftlari), pastki menyu: **Zikr · 99 ism · Savol-javob · Tarix**
- ✨ **99 ism (Asmaul Husna):** har bir ism arabcha, o'qilishi, ma'nosi va nima uchun zikr qilinishi bilan; bir bosishda zikr qilishga o'tish; «Asmaul Husna — 99 ism» to'plami
- 📊 **Tarix:** bugun, hafta, oy va jami statistika, ketma-ket necha kun zikr qilinganligi (seriya), so'nggi 14 kun grafigi, oylik taqvim (kunni bosib o'sha kungi zikrlarni ko'rish), eng ko'p aytilgan zikrlar
- 💾 **Zaxira:** barcha ma'lumotlarni faylga saqlash va boshqa telefonda tiklash (mavjud ma'lumot bilan birlashtiriladi, hech narsa o'chmaydi)
- ❓ **Savol-javob:** iymon, Islom arkonlari, tahorat, namoz, ro'za, zakot va haj, zikr, Qur'on va siyrat bo'yicha 41 ta aylanadigan kartochka (manbalari bilan), «Bilaman» belgisi va progress, tasodifiy savol
- Realistik 3D sahna (Three.js, birinchi shaxs): siz harakatlanuvchi lava va olov ustidagi ingichka ko'prikda turibsiz, har bir zikrda keyingi toshga sakraysiz; ko'prik oxiridagi darvoza ichidan jannat ko'rinadi, maqsadga yetganda unga kirasiz (o'tlar, mevali daraxtlar, daryo, saroy). Telefonlarda yengil rejim (30 fps, bloom'siz, kamroq zarra), juda sekin qurilmalarda sifat avtomatik pasayadi; eski qurilmalarda 2D sahnaga o'tadi
- 📚 Zikrlar to'plami: 143 ta zikr 8 kategoriyada (99 ism bilan) (tasbeh, tavhid, istig'for, salovat, tong va kech, Alloh ismlari, Qur'on duolari) — arabcha matn, o'qilishi, ma'nosi va tavsiya etilgan sanog'i bilan; qidiruv va sevimlilar (★)
- Tayyor to'plamlar: namozdan keyingi tasbehot, tong va kech zikrlari, istig'for, salovat, jannat so'rash, boqiyotus-solihot — zikrlar ketma-ket avtomatik almashadi
- Sahnani butun ekranga yoyish (⛶)
- Ovozlar (🔊, fayllarsiz — Web Audio): do'zaxda olov gumburlashi va chirsillashi, jannatda shabada, daryo, qushlar va yumshoq musiqa; har bosishda tasbeh doni, sakrash va toshga qo'nish tovushi, maqsadga yetganda qo'ng'iroqcha. Qurilmada arabcha ovoz bo'lsa — zikrni tinglash (🔈)
- O'z zikringizni qo'shish va o'chirish
- Maqsad: 1 dan 1000 gacha yoki cheksiz; maqsadga yetganda tebranish va animatsiya
- Har bir zikr uchun alohida hisob, `−1` va nolga tushirish
- Bugungi zikrlar statistikasi va umumiy hisob
- Qorong'i / yorug' mavzu
- Klaviatura: `Probel` yoki `Enter` — sanash, `Backspace` — bitta orqaga
- Telefonga o'rnatish mumkin (PWA), internetsiz ishlaydi
- Barcha ma'lumotlar faqat qurilmangizda (`localStorage`) saqlanadi

## Ishga tushirish

Hech narsa o'rnatish shart emas — `index.html` faylini brauzerda oching.
Service worker (oflayn rejim) ishlashi uchun mahalliy server orqali oching:

```bash
npx serve .
```

## Texnologiyalar

HTML, CSS, JavaScript va [Three.js](https://threejs.org) (3D sahna uchun, CDN orqali).
