# ALJEBRA - Petualangan Menaklukkan Dunia Aljabar

Game media pembelajaran matematika berbasis web mobile untuk siswa SMP.

## 🚀 Cara Menjalankan Project
1. Buka folder `aljebra-game` di VS Code.
2. Jalankan `index.html` menggunakan **Live Server** (ekstensi VS Code) atau buka langsung file `index.html` di browser mobile/desktop.
3. Untuk tampilan terbaik, gunakan mode **Inspect Element -> Mobile View (Responsive)** di browser.

## 🛠 Struktur Folder
- `css/style.css`: Berisi styling kustom, animasi gradasi, dan glassmorphism.
- `js/data.js`: Bank data untuk map, materi pelajaran, dan bank soal aljabar.
- `js/state.js`: Logika penyimpanan progres, XP, dan sistem rank (LocalStorage).
- `js/ui.js`: Logika untuk merender layar menu, peta dunia, dan profil.
- `js/game.js`: Mesin utama permainan (timer, nyawa, evaluasi jawaban, result screen).
- `js/effects.js`: Animasi tambahan seperti confetti dan ikon melayang menggunakan GSAP.
- `js/sounds.js`: Manajer suara (placeholders).

## ✨ Fitur Utama
- **5 Peta Petualangan**: Operasi Hitung, Bilangan Negatif, Elemen Aljabar, Persamaan Linier, dan Aljabar Konkret.
- **Sistem XP & Rank**: Dari "Algebra Warrior" hingga "Algebra Grandmaster".
- **Interaktif**: Materi pembelajaran yang intuitif sebelum latihan soal.
- **Visual Modern**: Animasi halus dengan GSAP dan desain mobile-first menggunakan Tailwind CSS.
- **Save Progress**: Progres bermain tersimpan otomatis di browser.

## ☁️ Cara Deploy ke Vercel/Netlify
1. Hubungkan repository GitHub Anda ke Vercel atau Netlify.
2. Set direktori root ke `aljebra-game`.
3. Klik Deploy.

## 📱 Cara Convert ke Android (WebView)
1. Gunakan **Android Studio** dan buat proyek baru (Empty Activity).
2. Gunakan komponen `WebView`.
3. Masukkan URL hasil deploy Anda atau masukkan folder project ke dalam direktori `assets` di project Android Anda.
4. Pastikan `JavaScriptEnabled = true` di settings WebView.
