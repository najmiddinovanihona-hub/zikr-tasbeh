# Zikr — elektron tasbeh

Zikrlarni sanash uchun oddiy, tez va oflayn ishlaydigan veb-ilova.

**Ochish:** https://najmiddinovanihona-hub.github.io/zikr-tasbeh/

## Imkoniyatlar

- Realistik 3D sahna (Three.js, birinchi shaxs): siz harakatlanuvchi lava va olov ustidagi ingichka ko'prikda turibsiz, har bir zikrda keyingi toshga sakraysiz; ko'prik oxiridagi darvoza ichidan jannat ko'rinadi, maqsadga yetganda unga kirasiz (o'tlar, mevali daraxtlar, daryo, saroy). Eski qurilmalarda avtomatik 2D sahnaga o'tadi
- 7 ta tayyor zikr (arabcha matn, o'qilishi va ma'nosi bilan)
- O'z zikringizni qo'shish va o'chirish
- Maqsad: 33, 99, 100, 1000 yoki cheksiz; maqsadga yetganda tebranish va animatsiya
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
