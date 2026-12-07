# Zikr — elektron tasbeh

Zikrlarni sanash uchun oddiy, tez va oflayn ishlaydigan veb-ilova.

**Ochish:** https://najmiddinovanihona-hub.github.io/zikr-tasbeh/

## Imkoniyatlar

- Realistik 3D sahna (Three.js, birinchi shaxs): siz harakatlanuvchi lava va olov ustidagi ingichka ko'prikda turibsiz, har bir zikrda keyingi toshga sakraysiz; ko'prik oxiridagi darvoza ichidan jannat ko'rinadi, maqsadga yetganda unga kirasiz (o'tlar, mevali daraxtlar, daryo, saroy). Eski qurilmalarda avtomatik 2D sahnaga o'tadi
- 📚 Zikrlar to'plami: 44 ta zikr 7 kategoriyada (tasbeh, tavhid, istig'for, salovat, tong va kech, Alloh ismlari, Qur'on duolari) — arabcha matn, o'qilishi, ma'nosi va tavsiya etilgan sanog'i bilan; qidiruv va sevimlilar (★)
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
