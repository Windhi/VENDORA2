# VENDORA — Ultimate Local Prototype

Website toko online multi-kategori yang dibuat menggunakan HTML, CSS, dan JavaScript. Project ini mempertahankan katalog dan identitas visual VENDORA, lalu menambahkan pengalaman produk, checkout lebih lengkap, riwayat pesanan, profil pelanggan lokal, serta panel pengelola lokal.

## Menjalankan website

1. Ekstrak ZIP.
2. Buka `index.html` menggunakan browser.
3. Untuk pengujian yang lebih konsisten, jalankan server lokal dari folder project:

   ```bash
   python3 -m http.server 8000
   ```

4. Buka `http://localhost:8000`.

`pedora.html` disertakan sebagai alias halaman utama agar nama file lama tetap tersedia.

## Fitur storefront

- Katalog 100 produk awal dalam 9 kategori (produk elektronik dilengkapi tabel spesifikasi).
- Pencarian langsung, saran produk, dan riwayat pencarian.
- Filter kategori, harga, rating, diskon, dan ketersediaan stok.
- Pengurutan rekomendasi, rating, terbaru, harga, nama, dan terlaris berdasarkan pesanan lokal.
- Detail produk, galeri foto, spesifikasi, varian ukuran/warna pada produk yang memilikinya.
- Ulasan dan rating dari pengunjung yang disimpan secara lokal.
- Rekomendasi produk serupa dalam kategori yang sama.
- Favorit, riwayat produk, serta perbandingan hingga empat produk.
- Keranjang, pembatasan jumlah berdasarkan stok, voucher awal, voucher tambahan, dan bungkus kado.
- Checkout dengan nama, telepon, email opsional, alamat, kota, kode pos, catatan, metode pengiriman, dan pilihan pembayaran simulasi.
- Riwayat pesanan dengan detail alamat, rincian biaya, status, riwayat status, pembatalan pesanan yang belum diproses, dan pesan ulang.
- Bukti pesanan yang dapat dicetak atau disimpan sebagai PDF melalui browser.
- Profil pelanggan lokal, tema terang/gelap, pusat bantuan, dan navigasi responsif Android/PC.

## Panel pengelola lokal

Buka tautan **Panel pengelola lokal** di footer. Panel menyediakan:

- Ringkasan jumlah produk, pesanan, nilai pesanan lokal, stok rendah, serta grafik 7 hari.
- Tambah, edit, dan hapus produk.
- Pengelolaan harga, harga sebelum diskon, deskripsi, rating, label, dan stok.
- Pengelolaan status pesanan.
- Pembuatan, pengaktifan/nonaktifkan, dan penghapusan voucher lokal.
- Melihat profil pelanggan pada browser yang sedang digunakan.

## Voucher

- `VENDORA10`: diskon 10%, maksimal Rp50.000.
- `HEMAT25`: potongan Rp25.000 untuk subtotal minimal Rp250.000.
- Voucher tambahan dapat dibuat melalui Panel Pengelola Lokal.

## Batasan prototype — penting

Project ini adalah **prototype front-end lokal**, bukan toko online yang sudah beroperasi.

- Data keranjang, profil, favorit, ulasan, pesanan, produk tambahan/perubahan produk, dan voucher tersimpan di `localStorage` browser. Data tidak tersinkron antarperangkat dan dapat hilang saat data situs dibersihkan.
- Profil pelanggan bukan sistem login. Tidak ada password, autentikasi server, atau pemisahan akun antar pengguna.
- Panel pengelola lokal tidak dilindungi autentikasi server. Jangan gunakan untuk data pelanggan atau operasional bisnis sungguhan.
- Checkout hanya menyimpan catatan pesanan di browser. Pilihan transfer/QRIS adalah simulasi; tidak memproses pembayaran.
- Tidak ada koneksi kurir, pelacakan paket, database server, atau sinkronisasi stok lintas pengguna.
- Katalog awal disimpan di JavaScript sebagai data contoh. Produk baru dari panel admin menggunakan gambar fallback kategori; belum ada upload gambar ke media server.
- Foto produk utama mengambil gambar dari Unsplash saat internet tersedia. Aset kategori lokal digunakan sebagai fallback.
- Data ulasan lokal belum diverifikasi sebagai pembelian.

Untuk menjadi e-commerce produksi, project perlu backend, database, autentikasi, storage gambar, proteksi akses admin, validasi stok di server, serta integrasi pembayaran/pengiriman yang sah.

## Struktur project

```text
VENDORA-REFINED/
├── index.html
├── pedora.html
├── css/
│   ├── pedora.css
│   ├── vendora-refresh.css
│   ├── vendora-extras.css
│   ├── vendora-toko.css
│   └── vendora-upgrades.css
├── js/
│   ├── pedora.js
│   ├── vendora-upgrades.js
│   ├── vendora-extras.js
│   ├── vendora-fx.js
│   ├── vendora-photos.js
│   └── vendora-art.js
├── assets/
│   ├── categories/
│   └── icons/
└── docs/
    ├── PANDUAN-PRESENTASI-VENDORA.md
    └── VENDORA-FITUR-DAN-BATASAN.md
```
