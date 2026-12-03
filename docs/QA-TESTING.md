# VENDORA Ultimate — Catatan Pengujian

Tanggal pengujian: 29 November 2026  
Jenis aplikasi: prototype front-end lokal (HTML, CSS, JavaScript)

## Pemeriksaan statis

- `node --check js/pedora.js` — lulus.
- `node --check js/vendora-upgrades.js` — lulus.
- Referensi `src` dan `href` lokal pada `index.html` dan `pedora.html` — tidak ditemukan file yang hilang.
- `index.html` dan `pedora.html` — identik.

## Pengujian alur di browser

| Area | Pemeriksaan | Hasil |
|---|---|---|
| Profil | Simpan data profil lokal | Lulus |
| Ulasan | Simpan rating dan komentar produk | Lulus |
| Keranjang | Tambah produk dan perbarui jumlah | Lulus |
| Checkout | Form alamat dan metode pembayaran simulasi | Lulus |
| Pesanan | Pesanan tersimpan dan keranjang dikosongkan | Lulus |
| Riwayat | Pesanan muncul di riwayat | Lulus |
| Panel pengelola | Modal dan ringkasan terbuka | Lulus |
| Produk | Tambah produk baru dan tampil di katalog | Lulus |
| Produk | Edit harga/stok dan hapus produk lokal | Lulus |
| Voucher | Buat voucher lokal dan hitung diskon persentase | Lulus |
| Pesanan | Ubah status pesanan | Lulus |
| Filter stok | Produk dengan stok nol tidak ditampilkan saat filter aktif | Lulus |
| JavaScript | Tidak ditemukan runtime/page error selama skenario uji | Lulus |

## Pengujian responsif

Tidak ditemukan horizontal overflow pada viewport berikut:

`320`, `360`, `375`, `390`, `430`, `768`, `900`, `1024`, `1366`, dan `1920` piksel.

## Batas interpretasi hasil

Pengujian menggunakan browser Chromium dengan penyimpanan lokal terisolasi untuk menguji alur aplikasi. Ini membantu memeriksa fungsi antarmuka dan logika lokal, tetapi bukan pengujian beban, penetration test, audit keamanan, maupun validasi integrasi server eksternal.

Tidak ada dasar untuk menjamin aplikasi bebas dari semua bug pada setiap browser/perangkat. Hasil yang dapat dinyatakan adalah skenario uji di atas lulus dan tidak ada JavaScript runtime error yang terdeteksi selama pengujian.
