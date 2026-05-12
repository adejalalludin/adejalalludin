const GAME_DATA = {
    maps: [
        {
            id: 1,
            name: "Operasi Hitung",
            tagline: "Padang Rumput Matematika",
            theme: "grassland",
            color: "#4ade80",
            levels: 20,
            materi: {
                title: "Dasar Operasi Hitung",
                description: "Pelajari penjumlahan, pengurangan, perkalian, dan pembagian.",
                videoUrl: "placeholder",
                slides: [
                    "Penjumlahan & Pengurangan adalah dasar aljabar.",
                    "Perkalian & Pembagian harus didahulukan (Kabataku).",
                    "Contoh: 5 + 3 x 2 = 5 + 6 = 11"
                ]
            }
        },
        {
            id: 2,
            name: "Operasi Hitung X",
            tagline: "Gunung Es Matematika",
            theme: "ice",
            color: "#60a5fa",
            levels: 20,
            materi: {
                title: "Bilangan Negatif",
                description: "Memahami bilangan di bawah nol.",
                videoUrl: "placeholder",
                slides: [
                    "Negatif x Negatif = Positif.",
                    "Negatif + Positif = Lihat mana yang lebih besar.",
                    "Hutang vs Uang Tunai."
                ]
            }
        },
        {
            id: 3,
            name: "Elemen Aljabar",
            tagline: "Hutan Misterius Aljabar",
            theme: "forest",
            color: "#22c55e",
            levels: 20,
            materi: {
                title: "Variabel & Konstanta",
                description: "Mengenal x, y, dan angka tetap.",
                videoUrl: "placeholder",
                slides: [
                    "Variabel (x) adalah nilai yang belum diketahui.",
                    "Koefisien adalah angka di depan variabel.",
                    "Konstanta adalah angka tanpa variabel."
                ]
            }
        },
        {
            id: 4,
            name: "Persamaan Linier",
            tagline: "Kuil Matematika Kuno",
            theme: "temple",
            color: "#f59e0b",
            levels: 20,
            materi: {
                title: "Menyederhanakan Aljabar",
                description: "Gabungkan suku-suku sejenis.",
                videoUrl: "placeholder",
                slides: [
                    "Hanya suku sejenis yang bisa ditambah (3x + 2x = 5x).",
                    "3x + 5y tidak bisa digabung!",
                    "Pindahkan ruas = ganti tanda."
                ]
            }
        },
        {
            id: 5,
            name: "Aljabar Konkret",
            tagline: "Istana Grandmaster",
            theme: "palace",
            color: "#8b5cf6",
            levels: 20,
            materi: {
                title: "Soal Cerita Aljabar",
                description: "Terapkan aljabar di dunia nyata.",
                videoUrl: "placeholder",
                slides: [
                    "Ubah kalimat menjadi matematika.",
                    "'Harga 3 buku' menjadi 3x.",
                    "Selesaikan tantangan terakhir!"
                ]
            }
        }
    ],

    questions: {
        1: [ // Map 1
            { q: "5 + 3 * 2", a: "11", options: ["11", "16", "10", "13"] },
            { q: "20 / 4 + 6", a: "11", options: ["11", "10", "5", "15"] },
            { q: "8 * (2 + 3)", a: "40", options: ["40", "19", "25", "30"] },
            { q: "12 - 4 * 2", a: "4", options: ["4", "16", "8", "6"] },
            { q: "10 + 10 / 2", a: "15", options: ["15", "10", "20", "12"] }
        ],
        2: [ // Map 2
            { q: "-5 + 8", a: "3", options: ["3", "-3", "13", "-13"] },
            { q: "-4 * 3", a: "-12", options: ["-12", "12", "7", "-7"] },
            { q: "10 + (-7)", a: "3", options: ["3", "17", "-3", "7"] },
            { q: "-6 - (-2)", a: "-4", options: ["-4", "-8", "4", "8"] },
            { q: "-2 * -5", a: "10", options: ["10", "-10", "7", "-7"] }
        ],
        3: [ // Map 3
            { q: "Pada 3x + 5, variabelnya adalah...", a: "x", options: ["x", "3", "5", "3x"] },
            { q: "Pada 4y - 7, konstantanya adalah...", a: "-7", options: ["-7", "7", "4", "y"] },
            { q: "Koefisien dari 2x + 8 adalah...", a: "2", options: ["2", "8", "x", "10"] },
            { q: "Berapa banyak suku di 2x + 5y - 3?", a: "3", options: ["3", "2", "1", "4"] },
            { q: "Manakah yang merupakan konstanta di 5a + b - 10?", a: "-10", options: ["-10", "5", "1", "a"] }
        ],
        4: [ // Map 4
            { q: "3x + 2x = ...", a: "5x", options: ["5x", "5", "x", "6x"] },
            { q: "5y - 2y = ...", a: "3y", options: ["3y", "3", "7y", "10y"] },
            { q: "3x + 5 - 2x = ...", a: "x + 5", options: ["x + 5", "5x + 5", "x - 5", "5"] },
            { q: "2(a + 3) = ...", a: "2a + 6", options: ["2a + 6", "2a + 3", "a + 6", "5a"] },
            { q: "4x / 2 = ...", a: "2x", options: ["2x", "4x", "2", "x"] }
        ],
        5: [ // Map 5
            { q: "Harga 3 pensil (x) dan 2 buku (y) adalah...", a: "3x + 2y", options: ["3x + 2y", "5xy", "3y + 2x", "x+y+5"] },
            { q: "Jika x=2, maka 3x + 4 = ...", a: "10", options: ["10", "9", "12", "14"] },
            { q: "Umur Adi x th, umur kakak x+5 th. Total umur mereka...", a: "2x + 5", options: ["2x + 5", "x + 5", "2x", "7x"] },
            { q: "Keliling persegi sisi s adalah...", a: "4s", options: ["4s", "s+4", "s*s", "2s"] },
            { q: "Penyelesaian dari x + 5 = 12 adalah...", a: "7", options: ["7", "17", "5", "12"] }
        ]
    }
};
