# ALJEBRA - Langkah Langkah Menuju Aljabar

ALJEBRA adalah game edukasi matematika berbasis web yang dirancang khusus untuk siswa SMP usia 12-15 tahun. Game ini menggabungkan konsep petualangan fantasi dengan kurikulum aljabar untuk menciptakan pengalaman belajar yang menyenangkan dan interaktif.

## 🚀 Fitur Utama
- **UI Android Modern:** Desain mobile-first dengan estetika *playful* (seperti Duolingo).
- **Sistem RPG:** Fitur XP, level up, dan 5 tingkatan Rank (Warrior hingga Grandmaster).
- **World Map:** 5 pulau fantasi yang merepresentasikan materi berbeda (Operasi Hitung, Variabel, Persamaan, dll).
- **Gameplay Interaktif:** Soal pilihan ganda dengan efek visual *bounce*, *glow*, dan *shake*.
- **Animasi GSAP:** Efek transisi halus dan elemen melayang untuk visual yang hidup.
- **Persistence:** Progress permainan tersimpan secara otomatis menggunakan `localStorage`.

## 🛠️ Tech Stack
- **HTML5 & CSS3** (Mobile-first responsive)
- **JavaScript ES6** (State management & Game logic)
- **Tailwind CSS** (UI styling via CDN)
- **GSAP (GreenSock)** (High-performance animations)
- **Animate.css** (Simple UI transitions)
- **Google Fonts** (Fredoka One & Quicksand)

## 📁 Struktur Folder
```text
aljebra-game/
├── assets/         # Ikon dan ilustrasi
├── css/
│   └── style.css   # Custom styling & tema
├── js/
│   ├── state.js    # Logika penyimpanan & rank
│   ├── game.js     # Engine permainan & soal
│   └── animations.js # Pengaturan animasi GSAP
└── index.html      # Entry point utama (SPA)
```

## 💻 Cara Menjalankan di VS Code
1. Pastikan Anda memiliki ekstensi **Live Server** di VS Code.
2. Buka folder `aljebra-game`.
3. Klik kanan pada `index.html` dan pilih **"Open with Live Server"**.
4. Browser akan terbuka di alamat `http://127.0.0.1:5500`.
5. Tekan `F12` dan aktifkan **Device Toolbar** (mode HP) untuk pengalaman terbaik.

## 🌐 Cara Deploy
### Menggunakan GitHub Pages:
1. Upload folder ini ke repository GitHub.
2. Buka **Settings** > **Pages**.
3. Pilih branch `main` dan folder `/ (root)`.
4. Website game akan live dalam beberapa menit.

### Menggunakan Netlify/Vercel:
- Cukup drag and drop folder `aljebra-game` ke dashboard Netlify.

## 📱 Konversi ke Aplikasi Android (WebView)
Anda dapat mengubah game ini menjadi aplikasi `.apk` menggunakan dua cara:

### Opsi A: Capacitor (Modern & Direkomendasikan)
1. Jalankan `npm init` di folder game.
2. Install Capacitor: `npm install @capacitor/core @capacitor/cli @capacitor/android`.
3. Inisialisasi: `npx cap init ALJEBRA id.aljebra.game`.
4. Tambah Android: `npx cap add android`.
5. Copy file game ke folder `www`.
6. Sinkronisasi: `npx cap sync`.
7. Buka di Android Studio: `npx cap open android`.
8. Build APK dari Android Studio.

### Opsi B: Android Studio WebView (Manual)
1. Buat project baru di Android Studio dengan template **Empty Activity**.
2. Masukkan `WebView` ke dalam `activity_main.xml`.
3. Aktifkan JavaScript di `MainActivity.java`:
   ```java
   WebView myWebView = findViewById(R.id.webview);
   WebSettings webSettings = myWebView.getSettings();
   webSettings.setJavaScriptEnabled(true);
   webSettings.setDomStorageEnabled(true); // Wajib untuk progress save
   myWebView.loadUrl("https://url-game-anda.com");
   ```
4. Build APK.

---
*Dibuat untuk membantu siswa SMP menguasai Aljabar dengan cara yang seru!*
