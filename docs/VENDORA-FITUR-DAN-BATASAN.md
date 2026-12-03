# VENDORA — Daftar Fitur dan Batasan Project

Dokumen ini menjelaskan fungsi yang dapat dicoba pada versi VENDORA Ultimate.

## 1. Pengunjung / storefront

### Jelajah produk
- Beranda, kategori, katalog, dan penawaran.
- Pencarian langsung dan riwayat kata kunci.
- Filter kategori, harga maksimum, rating minimum, diskon, serta produk dengan stok tersedia.
- Pengurutan rekomendasi, rating, terbaru, harga termurah/termahal, nama, dan terlaris.
- Kartu produk, detail, spesifikasi, galeri, serta varian yang tersedia.
- Produk serupa berdasarkan kategori.

### Simpan dan bandingkan
- Favorit produk.
- Produk yang baru dilihat.
- Perbandingan dua sampai empat produk.
- Ulasan bintang dan komentar yang disimpan lokal.

### Keranjang dan checkout
- Tambah/hapus barang dan atur jumlah.
- Jumlah maksimal mengikuti stok data lokal.
- Voucher bawaan dan voucher yang dibuat di panel pengelola.
- Bungkus kado dan estimasi ongkir.
- Checkout dengan informasi penerima lengkap.
- Pilihan metode pengiriman dan metode pembayaran simulasi.
- Bukti pesanan, riwayat pesanan, detail, status, pembatalan order yang belum diproses, dan pesan ulang.

## 2. Profil pelanggan lokal

Ikon profil di header membuka formulir nama, email, telepon, alamat, kota, serta kode pos. Data mengisi otomatis beberapa kolom checkout berikutnya.

Profil ini bukan akun terautentikasi. Data disimpan di browser yang sama.

## 3. Panel pengelola lokal

Tautan panel pengelola tersedia di footer.

- **Ringkasan:** menghitung katalog, pesanan, nilai total pesanan lokal, stok rendah, dan grafik aktivitas pesanan tujuh hari terakhir.
- **Produk & stok:** tambah, edit, dan hapus produk; perbarui harga, stok, rating, label, dan deskripsi.
- **Pesanan:** cari pesanan dan ubah status lokal dari menunggu konfirmasi sampai selesai/dibatalkan.
- **Voucher:** tambah, aktifkan/nonaktifkan, dan hapus voucher.
- **Profil:** lihat profil lokal perangkat dan buka formulir edit.

Panel ini bukan halaman admin produksi dan tidak memiliki perlindungan akun server.

## 4. Batasan teknis

Semua fitur yang mengubah data menggunakan `localStorage`. Tidak ada database server, API backend, login aman, payment gateway, integrasi kurir, atau sinkronisasi lintas perangkat. Metode pembayaran dan status pengiriman adalah catatan simulasi untuk demonstrasi alur antarmuka.

Untuk penggunaan nyata, perlu backend dan database terpusat; autentikasi yang aman; pemeriksaan stok dan harga di server; penyimpanan gambar; proteksi panel admin; serta integrasi pembayaran dan pengiriman.

## 5. Cara uji cepat

1. Buka website dan pilih satu produk dari katalog.
2. Coba galeri dan tab spesifikasi; kirim satu ulasan.
3. Tambahkan produk ke keranjang dan coba voucher bawaan.
4. Isi profil melalui ikon akun.
5. Checkout dengan alamat lengkap dan metode pembayaran simulasi.
6. Buka riwayat pesanan, cek detail, dan cetak bukti pesanan.
7. Buka **Panel pengelola lokal** dari footer.
8. Tambah produk, edit stok, ubah status pesanan, dan buat voucher.
9. Muat ulang website untuk melihat perubahan lokal yang masih tersimpan.
