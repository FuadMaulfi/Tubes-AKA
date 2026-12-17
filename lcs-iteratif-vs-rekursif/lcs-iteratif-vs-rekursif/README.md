# LCS Urutan Kejadian Pertandingan: Iteratif vs Rekursif

Website statis (HTML/CSS/JS) yang membandingkan running time **LCS iteratif** vs **LCS rekursif**
untuk mencocokkan pola urutan kejadian (gol G, kartu kuning Y, kartu merah R) dua tim.

## Fitur
- Antarmuka utama: pilih Tim A, Tim B, input size, jumlah pengulangan
- Pilihan metode: iteratif, rekursif, atau keduanya
- Tabel perbandingan running time + grafik garis (Chart.js via CDN)

## Struktur
```
index.html            halaman utama
css/style.css         tampilan
js/algorithms.js      LCS iteratif & rekursif, pengukuran waktu
js/events.js          pembangkit urutan kejadian per tim
js/app.js             logika UI, tabel, grafik
data/                 FIFA17_official_data.csv (sumber) & teams.js (hasil build)
scripts/build_teams.py  membuat data/teams.js dari CSV
```

## Menjalankan
Buka `index.html` di browser, atau deploy lewat GitHub Pages (Settings -> Pages -> branch main, folder root).

## Catatan
- Iteratif: DP bottom-up, O(n^2) waktu, O(n) memori.
- Rekursif: top-down + memoization, O(n^2) waktu, kedalaman rekursi sampai 2n (maks input 1500 agar aman dari stack overflow;
  jika terjadi, tabel menampilkan "Stack overflow").
- Dataset FIFA17 tidak punya log kejadian pertandingan; urutan kejadian disimulasikan dengan seed nama klub
  (Finishing -> peluang gol, Aggression -> peluang kartu). Untuk data kejadian asli, ganti isi `eventSequence` di `js/events.js`.
- Ganti dataset: ganti CSV di `data/` lalu jalankan `python scripts/build_teams.py`.
