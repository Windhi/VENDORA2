# Changelog: VENDORA refresh

## File baru
- `css/vendora-refresh.css`: lapisan gaya yang dimuat paling akhir. File CSS/JS lama tidak diubah, jadi semua fitur (galeri, keranjang, checkout, panel, bantuan, dark mode) tetap memakai logika yang sama.

## Perubahan tampilan
- Huruf: Bricolage Grotesque untuk judul dan harga, Figtree untuk teks. Menggantikan Plus Jakarta Sans dan Inter.
- Latar krem hangat polos. Gradasi warna di latar dihapus.
- Hero: foto lebar penuh dengan kartu teks solid di atasnya. Bentuk melayang dan gambar kecil dihapus.
- Strip teks berjalan (marquee) dihapus.
- Kartu produk dan kategori memakai satu radius dan satu gaya bayangan. Sudut berselang-seling, efek kilap, dan angkat saat hover dihapus.
- Navigasi aktif memakai garis bawah coral, bukan pil gelap.
- Coral hanya untuk label diskon, penghitung, dan penanda aktif.
- Animasi muncul otomatis pada tiap bagian dimatikan. Gerak yang tersisa muncul sebagai respons klik (laci, modal, toast).
- Dark mode tetap solid, tanpa efek kaca.

## Perubahan teks
- Paragraf hero ditulis ulang agar lebih natural.

## Catatan pengujian
Perubahan ini belum dibuka di browser oleh pembuatnya. Periksa manual: hero, rak kategori, kartu produk, galeri, keranjang, checkout, dark mode, dan layar ponsel.

`index.html` dan `pedora.html` identik, keduanya diperbarui.

## Perombakan tata letak (tahap 2)
- Rak kategori: grid 5 x 2 dengan ubin sama ukuran (sebelumnya bento dengan ukuran acak). Tablet 3 kolom, ponsel 2 kolom.
- Grid produk: semua kartu seragam, foto rasio 4:5, tanpa kartu lebar. Desktop 4 kolom, tablet 3, ponsel 2.
- Header: kolom pencarian lebih lebar.
- Kepala katalog diberi garis pemisah. Jarak antarbagian dibuat konsisten.
- Bagian promo dan tentang: dua kolom sejajar, satu kolom di ponsel.

## Tahap 3
- Katalog 72 menjadi 100 produk (VDR-0073 sampai VDR-0100). Elektronik bertambah 11 produk dan seluruh 19 produk elektronik punya tabel spesifikasi di tab Spesifikasi. Adaptor Multifungsi DC 12V 1A memakai spesifikasi dari pemilik toko; spesifikasi produk lain adalah data contoh dan harus dicocokkan dengan barang asli.
- 28 produk baru belum punya foto sendiri dan memakai gambar kategori. Cara memasang foto asli ada di `assets/products/README.txt`.
- Foto produk: satu bingkai seragam dengan latar berwarna bergantian (sky, butter, lilac, sage). Foto berlatar putih menyatu dengan bingkai.
- Layar lebar (1780 px ke atas): panel kiri (pintasan kategori) dan kanan (kode promo, rating tertinggi, keranjang) mengisi sisi halaman.
- Latar di belakang laci, keranjang, dan modal diburamkan.
- Modal produk membesar dari titik kartu yang diklik. Kartu miring halus mengikuti kursor, mengecil saat ditekan, dan muncul bergantian saat scroll.
- Riak pada tombol, animasi terbang ke keranjang, lencana keranjang membal, bilah progres scroll.
- Pita warna pada bagian kategori dan tentang. Stiker miring di hero.
- Header kembali satu baris di desktop. Aturan pencarian di ponsel dipulihkan.
- Aset: favicon.svg dan logo.svg di `assets/brand/`.
- Semua animasi mengikuti pengaturan "kurangi gerakan" dari perangkat.
- Belum diuji di browser oleh pembuatnya.

## Tahap 4
- Foto produk baru: 28 produk tanpa foto kini punya ilustrasi SVG sendiri (adaptor, kabel, charger, stop kontak, kaos, panci, dan seterusnya), masing-masing 3 tampilan untuk galeri. Ini ilustrasi, bukan foto asli; ganti lewat `customPhotos` (lihat `assets/products/README.txt`). File: `js/vendora-art.js`.
- Perbaikan bug sulit diklik: aturan hover lama menimpa efek miring kartu, dan jeda animasi muncul menempel di kartu. Keduanya diperbaiki. Hero yang bertumpuk dengan stiker tidak lagi menangkap klik.
- Panel samping kiri-kanan muncul setelah hero dan hilang otomatis menjelang bagian "Tentang", saat modal/laci terbuka, atau jika ruang sisi kurang.
- Animasi tambahan (`js/vendora-fx.js`): judul hero muncul per kata, angka hero menghitung naik, foto hero bergerak halus dan paralaks, stiker mengambang, judul dan bagian muncul saat scroll, cahaya mengikuti kursor di kartu, foto kedua tampil saat hover, partikel saat favorit/tambah keranjang, tombol magnet, isi modal masuk bergantian, kilau pada tombol tambah, kategori memantul.
- Semua animasi mati bila perangkat memakai "kurangi gerakan".
- Belum diuji di browser oleh pembuatnya.

## Tahap 5: konsep "Toko Pojok"
- Foto yang tidak cocok dengan nama produknya (handuk berfoto anjing, wadah makanan berfoto tas, bola sepak berfoto bola basket, dan lainnya, 24 produk) diganti ilustrasi yang pas lewat daftar `vxForceArt` di `js/vendora-art.js`. Ditambah 21 ilustrasi baru. Ilustrasi kini berlatar lingkaran krem agar sama di mode terang dan gelap.
- Latar foto produk memakai warna terang tetap di mode terang maupun gelap, jadi foto berlatar putih dan tanpa latar tampil seragam.
- Layout dirombak dengan satu konsep toko (`css/vendora-toko.css`): tenda belang di atas halaman, hero sebagai jendela etalase berbingkai kayu dengan papan kapur, kartu produk dengan rak kayu dan label harga, kategori seperti lembar stiker, promo sebagai papan kapur, panel samping seperti kertas bersolotip, keranjang bergaya struk (angka monospasi), footer bergerigi.
- Belum diuji di browser oleh pembuatnya. Foto asli selain yang diganti belum diperiksa satu per satu; kirim screenshot jika masih ada yang salah.

## Tahap 6
- Ilustrasi tidak lagi jadi gambar utama. Produk tanpa foto yang cocok kini memakai 3 foto asli berbasis kata kunci (loremflickr.com / Flickr, butuh internet); ilustrasi hanya menjadi cadangan bila foto gagal dimuat. Relevansi foto kata kunci tidak dijamin dan belum diperiksa oleh pembuatnya.
- Foto lokal: simpan `assets/products/KODE.jpg` (mis. `VDR-0073.jpg`, `VDR-0073-2.jpg`) dan otomatis menggantikan foto lain (`js/vendora-photos.js`).
- Perbaikan klik di Firefox: transform 3D (perspective) pada kartu dihapus, diganti angkat halus. Efek magnet hanya untuk tombol hero.
- Belum diuji di browser oleh pembuatnya.

## Tahap 7
- Hero dirapikan: kotak teks "Satu katalog..." yang menumpuk di atas foto ruang tamu dihapus. Teks kini langsung di halaman (tanpa kotak) di kiri, foto di jendela etalase di kanan, satu kolom di ponsel.

## Tahap 8
- Layanan foto kata kunci (loremflickr) dimatikan karena gagal dimuat; itu sebabnya sketsa tetap tampil.
- 7 produk yang fotonya sebenarnya masih layak (Tablet Stand, Power Bank Ringkas, Matras Yoga, Dumbel Pasangan, Tali Lompat, Toples Kaca Set, Talenan Kayu) kembali memakai foto aslinya.
- Produk baru "Topi Baseball" (Aksesori) diganti nama menjadi "Topi Bucket" agar tidak kembar dengan produk lama.
- Foto manual: `assets/products/foto-manual.js` (alamat gambar) atau file `KODE.jpg` di `assets/products/`.
- `FOTO-PRODUK-CHECKLIST.html`: daftar produk yang masih butuh foto, nama file, dan tautan pencarian Unsplash/Pexels.

## Tahap 9
- Foto asli Unsplash yang sudah dicocokkan dengan nama produknya (`js/vendora-foto-unsplash.js`): Teko Minimalis (teko keramik), Raket Badminton (raket dan kok, bukan orang smash), Dumbel Pasangan, Bola Sepak (bola sepak asli). Alamat foto diambil dari halaman Unsplash dan judul fotonya dicocokkan dengan nama produk.
- 11 produk baru memakai ulang foto produk lama yang sudah cocok: Kaos Katun Polos, Hoodie Fleece, Topi Bucket, Dompet Kulit Sintetis, Lampu Meja Baca, Rak Susun Serbaguna, Matras Yoga 6 mm, Botol Minum 750 ml, Panci Anti Lengket 24 cm, Mobil Remote Kontrol, Kanvas Lukis. Fotonya sama dengan produk lama yang serupa.
- Produk yang belum ada fotonya tetap memakai ilustrasi cadangan dan terdaftar di `FOTO-PRODUK-CHECKLIST.html`.
- Belum diuji di browser oleh pembuatnya.
