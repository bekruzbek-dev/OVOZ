# OVOZ 0.1

O‘zbekcha ovozli yordamchi uchun brauzer prototipi.

## Talablar
- Windows 10/11
- Node.js 20 yoki undan yangi (Node.js 22 tavsiya qilinadi)
- Google Chrome
- Internet (npm paketlarini o‘rnatish va brauzer Speech Recognition ishlashi uchun)

## Windows CMD orqali ishga tushirish

```cmd
cd /d C:\OVOZ-0.1
npm install
npm run dev
```

Terminal ko‘rsatgan manzilni Chrome’da oching (odatda http://localhost:5173).

## Build
```cmd
npm run build
npm run preview
```

## Sinash uchun buyruqlar
- Salom
- Yordam
- Soat necha?
- Bugun sana
- Qayd yoz Pythonni o‘rganish
- Eslatma ertaga kitob o‘qish
- Google saytini och
- Maktab saytini och

## Muhim cheklovlar
- Nutqni aniqlash `SpeechRecognition` / `webkitSpeechRecognition` orqali ishlaydi. Brauzer va til qo‘llovi farq qilishi mumkin.
- `uz-UZ` tanlangan, ammo barcha Chrome o‘rnatmalarida o‘zbekcha nutq tanilishi kafolatlanmaydi.
- Matnni ovoz chiqarib o‘qish `speechSynthesis` va qurilmadagi o‘zbekcha ovoz mavjudligiga bog‘liq.
- “OVOZ” chaqiruv rejimi brauzer sahifasi ochiq turganida ishlaydi. Brauzer mikrofon sessiyasini to‘xtatishi mumkin; bu doimiy fon rejimidagi wake-word qurilmasi emas.
- Eslatmalar hozircha localStorage’da matn sifatida saqlanadi; belgilangan vaqtda bildirishnoma yuborish hali qo‘shilmagan.
- Buyruqlar hozircha lokal qoidalar asosida bajariladi; bu hali generativ AI emas.
- Google Fonts ishlatiladi. Internet bo‘lmasa tizim standart shriftga qaytadi.

## Maxfiylik
Mikrofonni foydalanuvchi o‘zi yoqadi. Brauzerning nutqni aniqlash xizmati ovozni qurilmadan tashqarida qayta ishlashi mumkin. Maxfiy ma’lumotlarni sinov buyruqlariga kiritmang.

## Keyingi bosqichlar
1. O‘zbekcha STT provayderlarini sifat va maxfiylik bo‘yicha taqqoslash.
2. O‘zbekcha buyruqlar korpusini tuzish va intent aniqligini o‘lchash.
3. Real bildirishnomali eslatmalar.
4. Xavfsiz action registry va foydalanuvchi tasdiqlari.
5. Kerak bo‘lsa backend va foydalanuvchi profillari.