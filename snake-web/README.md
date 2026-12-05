# 🐍🍓 Snake Game Web

Game Snake lucu bergaya pastel, dibuat dengan **HTML, CSS, dan JavaScript murni** (Canvas API).

🎮 **Demo:** https://<username>.github.io/snake-web/

## ✨ Fitur
- Ular pink dengan mata dan pipi, makan stroberi 🍓
- Kontrol **keyboard** (panah / WASD), **tombol layar**, dan **swipe** di HP
- Kecepatan naik setiap 5 skor
- Skor terbaik tersimpan di browser (`localStorage`)
- Jeda dengan tombol spasi
- Tampilan responsif

## 🚀 Cara Menjalankan
```bash
git clone https://github.com/<username>/snake-web.git
cd snake-web
```
Buka `index.html` di browser atau jalankan dengan Live Server di VS Code.

## 🎯 Cara Bermain
| Aksi | Kontrol |
|---|---|
| Gerak | Panah / WASD / tombol layar / swipe |
| Jeda / lanjut | Spasi atau tombol ❚❚ |

Makan stroberi untuk menambah skor. Jangan menabrak dinding atau badan sendiri!

## 🧠 Konsep yang Dipakai
- Array of objects untuk badan ular
- Game loop dengan `setInterval`
- Canvas 2D untuk menggambar
- Antrian input (queue) agar belokan cepat tetap akurat
- `localStorage` untuk skor terbaik

## 📁 Struktur
```
snake-web/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🗺️ Rencana
- [ ] Efek suara
- [ ] Pilihan tingkat kesulitan
- [ ] Mode tembus dinding
- [ ] Pilihan skin ular

## 👤 Pembuat
Dibuat oleh **<Nama Kamu>** — [GitHub](https://github.com/<username>)
