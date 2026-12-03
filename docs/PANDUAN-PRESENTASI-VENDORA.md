# PANDUAN PRESENTASI VENDORA

Panduan ini dibuat berdasarkan file proyek VENDORA yang berisi `index.html`, `style.css`, dan `script.js`. Gunakan sebagai bahan belajar dan pegangan saat presentasi.

**Catatan pembaruan build terbaru:** tulisan internal seperti “demo/simulasi” sudah dihapus dari tampilan publik. Checkout menyimpan ringkasan pesanan di `localStorage` browser, bukan mengirim pesanan ke penjual atau memproses pembayaran. Kategori memakai foto WebP khusus, layout kategori berbentuk bento asimetris, latar menggunakan beberapa lapisan warna dan tekstur, dan Liquid Glass hanya ada pada panel melayang. Efek kaca menyapu saat gesture geser dan berubah halus saat halaman discroll; sorot kursor dihilangkan. Data produk, harga, dan diskon saat ini disusun untuk proyek VENDORA; belum terhubung ke penjual atau sistem katalog perusahaan.

---

## 1. Penjelasan singkat tentang VENDORA

**VENDORA** adalah rancangan website toko online multi-kategori. Tujuannya adalah membuat pengunjung bisa mencari produk, melihat detail, menyaring katalog, membandingkan produk, menyimpan favorit, dan mencoba alur keranjang sampai rincian pesanan lokal dalam satu website.

Kategori contoh yang tersedia:

1. Mainan
2. Pakaian
3. Rumah Tangga
4. Elektronik
5. Aksesori
6. Olahraga
7. Dapur
8. Perawatan
9. Hobi

Katalog berisi **72 produk dalam katalog proyek**. Pada awal halaman katalog, website menampilkan 16 produk lebih dulu agar halaman tidak terlalu berat. Tombol **Tampilkan lebih banyak** akan menambah produk yang terlihat.

### Contoh kalimat pembukaan presentasi

> “Proyek yang saya buat bernama VENDORA, yaitu konsep website toko online yang menyediakan berbagai kategori produk dalam satu tempat. Pengguna dapat mencari barang, melihat detail, memilih varian, menyimpan favorit, membandingkan produk, dan mencoba proses belanja. Website ini dibuat menggunakan HTML, CSS, dan JavaScript.”

---

## 2. Sumber dan asal pembuatan

Bagian ini penting ketika guru bertanya, “Desain dan datanya berasal dari mana?”

### A. Referensi tampilan

- **DatascripMall** — https://datascripmall.id/ — referensi yang diberikan untuk mempelajari pola toko online, seperti susunan navigasi, area pencarian, promosi, kategori, dan daftar produk.
- **Brother Indonesia** — https://www.brother.co.id/id-id — referensi tambahan untuk melihat cara website perusahaan mengelompokkan menu produk, solusi, dukungan, dan informasi perusahaan.

Kedua website tersebut digunakan sebagai **referensi pola dan inspirasi tata letak**, bukan sebagai sumber kode HTML/CSS, bukan tempat mengambil database produk, dan bukan berarti desain VENDORA menyalin identitas mereka. Logo, nama, teks, data, dan identitas VENDORA dibuat terpisah.

Catatan jujur: file VENDORA ini tidak dibuat dengan menyalin source code dari website referensi. Referensi digunakan untuk membantu menentukan struktur dan pengalaman pengguna. Jika ditanya apakah hasilnya sama persis, jawab: “Tidak, saya mengambil inspirasi pada pola navigasi dan penyajian katalog, kemudian menyesuaikannya dengan identitas VENDORA.”

### B. Source code

Kode website dibuat khusus untuk proyek VENDORA dan dipisah menjadi tiga file utama:

| File | Fungsi | Contoh isi |
|---|---|---|
| `index.html` | Struktur dan konten halaman | Header, navigasi, hero, kategori, katalog, modal, footer |
| `style.css` | Tampilan visual | Warna, gradien, font, ukuran, grid produk, responsif, Liquid Glass, animasi |
| `script.js` | Perilaku dan interaksi | Data produk, pencarian, filter, favorit, keranjang, detail, perbandingan, checkout ringkasan lokal |

Website memakai HTML, CSS, dan JavaScript biasa (*vanilla JavaScript*). Proyek ini tidak menggunakan framework seperti React atau Vue.

### C. Sumber font

File `index.html` memanggil Google Fonts:

- **Inter** untuk teks isi, navigasi, label, deskripsi, dan informasi produk.
- **Plus Jakarta Sans** untuk judul, nama brand, dan beberapa heading.

Tujuannya agar teks isi mudah dibaca, sedangkan heading mempunyai karakter yang lebih kuat. Font diambil dari Google Fonts melalui jaringan internet, bukan diunduh lalu disimpan ke dalam folder proyek.

### D. Sumber foto

Foto produk dan foto banner menggunakan URL gambar dari domain `images.unsplash.com`. Di `script.js`, fungsi `photo()` membentuk alamat gambar dari ID foto Unsplash. Beberapa foto dekorasi/banner ditulis langsung pada `index.html`.

Foto tersebut adalah **gambar ilustrasi katalog**, bukan foto resmi dari merek tertentu. Untuk website komersial yang benar-benar dipakai berjualan, gantilah dengan foto produk milik sendiri atau foto yang izin penggunaannya jelas. Periksa ketentuan lisensi Unsplash: https://unsplash.com/license.

### E. Sumber data produk

Nama produk, deskripsi, harga, kategori, tag, dan material ditulis di array `productSeed` pada `script.js`. Artinya:

- Harga bukan harga pasar yang diperiksa secara langsung.
- Website tidak menampilkan rating atau ulasan pelanggan.
- Rating, ulasan, stok, dan jumlah terjual tidak ditampilkan pada antarmuka terbaru.
- Kode produk dibuat otomatis dari nomor urut.
- Data tidak diambil dari database DatascripMall atau Brother.

Jika guru bertanya sumber harga, jawab: “Harga pada prototype ini merupakan data dummy yang saya susun untuk menguji tampilan katalog dan alur belanja. Belum terhubung ke penjual atau database produk asli.”

---

## 3. Alasan pemilihan desain

### A. Warna

Identitas visual VENDORA pada edisi Color Story memakai palet campuran yang tetap serasi, bukan biru saja:

| Peran | Warna | Contoh nilai |
|---|---|---|
| Navy / teks utama | Biru arang | `#26394A` |
| Ocean / navigasi | Biru laut | `#315C70` |
| Sky / highlight | Biru langit | `#DCECF4` |
| Coral | Jingga kemerahan lembut | `#E78770` |
| Butter | Kuning mentega | `#E8C66F` |
| Sage | Hijau lembut | `#84A995` |
| Lilac | Ungu keabu-abuan | `#A99ACB` |
| Cream | Putih hangat | `#F7F3E9` |

Latar halaman menggabungkan semburat biru langit dan warna hangat yang sangat lembut. Kategori diberi warna latar berbeda: Mainan peach, Pakaian lilac, Rumah Tangga sage, Elektronik sky, Aksesori butter, Olahraga mint, Dapur peach, Perawatan blush, dan Hobi lavender. Tujuannya agar kategori mudah dibedakan tanpa membuat halaman terlalu ramai.

### B. Tipografi

- Inter dipakai pada teks yang sering dibaca, misalnya harga, menu, deskripsi, dan label.
- Plus Jakarta Sans dipakai pada heading agar judul bagian dan nama brand punya perbedaan visual.
- Heading dibuat lebih besar daripada isi, tetapi tidak semua teks dibuat tebal atau kapital.
- Harga diberi bobot lebih kuat karena menjadi informasi utama saat orang membandingkan produk.

### C. Tata letak

- Header menempatkan identitas brand, menu, pencarian, favorit, dan keranjang dalam satu area.
- Hero memakai komposisi dua kolom: pesan utama di kiri dan foto pilihan di kanan.
- Kategori memakai komposisi *bento grid* yang tidak seragam. Kartu Semua Produk dibuat lebih besar, sedangkan beberapa kategori memiliki lebar berbeda agar halaman tidak terlihat seperti deretan kartu yang sama.
- Setiap kartu kategori adalah tombol. Klik kartu mengubah kategori aktif, menyinkronkan dropdown filter, memperbarui jumlah hasil, dan menampilkan produk yang sesuai.
- Katalog menjadi area utama untuk mencari dan memilih produk.
- Foto produk diberi latar warna lembut yang bergantian untuk menambah ritme visual.
- Banner promosi, riwayat produk, newsletter, dan footer membagi halaman menjadi beberapa bab konten.

### D. Ilustrasi kategori dan bola olahraga

- Foto kategori WebP dibuat khusus untuk proyek VENDORA dan disimpan dalam `assets/categories/`.
- Kategori Olahraga menggunakan gambar bola sepak bergaya foto produk dengan latar transparan. Gambar tersebut dibuat khusus untuk proyek ini menggunakan generator gambar, lalu dioptimalkan menjadi `sports-ball.webp` agar ukurannya lebih ringan.
- Bola tersebut adalah ilustrasi visual kategori, bukan logo resmi klub, liga, merek, atau organisasi olahraga.

### E. Liquid Glass

Liquid Glass digunakan sebagai efek permukaan pada beberapa elemen seperti header, panel, drawer, modal, dan notifikasi. Ciri yang dituju adalah transparansi, blur ringan, garis pantulan pada tepi, dan sapuan refleksi singkat saat panel digeser; tidak ada sorot yang mengikuti kursor.

Efek ini hanya lapisan tampilan. Fungsi pencarian, keranjang, filter, atau tombol tidak berasal dari efek kaca; fungsi tersebut dijalankan oleh JavaScript.

---

## 4. Cara membuat desain VENDORA satu per satu di Figma

**Penting:** file HTML/CSS/JavaScript bukan file Figma `.fig`. Untuk membuat desain native yang bisa diedit sebagai layer, susun frame dan komponen di Figma. SVG yang pernah diimpor hanya menjadi artwork vektor dan tidak otomatis membawa fungsi JavaScript website.

### Langkah 1 — Siapkan file dan halaman

1. Buka Figma Design dan buat file baru bernama `VENDORA`.
2. Buat halaman (Pages) berikut agar pekerjaan rapi:
   - `01 — Desktop`
   - `02 — Mobile`
   - `03 — Product & Cart`
   - `04 — Components`
   - `05 — Prototype`
3. Di halaman Desktop, buat frame desktop sekitar **1440 px** lebar.
4. Siapkan area konten maksimal sekitar **1280 px**, supaya sisi kiri dan kanan tidak terlalu rapat.
5. Tambahkan layout grid 12 kolom pada frame desktop sebagai panduan penyusunan.
6. Di halaman Mobile, buat frame sekitar **390 px** lebar dan pakai grid 4 kolom.

### Langkah 2 — Buat warna dan text styles

1. Pilih panel Local Variables atau Styles di Figma.
2. Buat warna bernama `Blue / Primary`, `Blue / Light`, `Text / Main`, `Text / Muted`, `Border / Soft`, dan `Surface / White`.
3. Isi warna dengan nilai pada tabel bagian 3.
4. Buat text styles untuk `Heading 1`, `Heading 2`, `Body`, `Caption`, dan `Price`.
5. Gunakan Plus Jakarta Sans untuk heading dan Inter untuk body.
6. Terapkan style, jangan memilih ukuran font secara acak pada setiap frame. Konsistensi inilah yang membuat tampilannya rapi.

### Langkah 3 — Buat announcement bar

1. Buat rectangle di paling atas frame.
2. Atur tinggi sekitar 36–40 px.
3. Isi dengan teks informasi singkat dan link katalog.
4. Gunakan latar biru lebih kuat dan teks putih.
5. Kelompokkan elemen secara horizontal dengan jarak konsisten.

### Langkah 4 — Buat header/navbar

1. Buat frame horizontal di bawah announcement bar.
2. Letakkan teks logo `VENDORA` di kiri.
3. Letakkan menu `Beranda`, `Produk`, `Kategori`, `Penawaran`, `Bantuan`, dan `Tentang` di tengah.
4. Letakkan pencarian, tombol favorit, dan keranjang di kanan.
5. Beri background putih semi-transparan, border tipis, dan shadow ringan.
6. Untuk menu aktif, buat garis atau indikator biru di bawah menu.
7. Ubah susunan menjadi menu hamburger saat membuat versi mobile.

### Langkah 5 — Buat hero section

1. Buat frame besar di bawah navbar.
2. Bagi area menjadi dua kolom: teks di kiri dan gambar di kanan.
3. Isi sisi kiri dengan label kecil, headline, deskripsi singkat, dan dua tombol.
4. Isi sisi kanan dengan foto banner.
5. Tambahkan kartu kecil semi-transparan di atas gambar untuk informasi pilihan hari ini.
6. Gunakan gradien biru langit ke putih sebagai latar hero.
7. Pastikan teks tidak terlalu besar dan panjang barisnya nyaman dibaca.

### Langkah 6 — Buat benefit strip

1. Buat frame horizontal di bawah hero.
2. Isi dengan tiga manfaat, misalnya pilihan kategori, detail produk, dan pengalaman belanja.
3. Beri garis pemisah tipis antaritem.
4. Gunakan ikon sederhana atau angka kecil, jangan menambahkan terlalu banyak dekorasi.

### Langkah 7 — Buat kategori

1. Buat heading `Jelajahi berdasarkan kategori`.
2. Buat satu kartu kategori dengan foto WebP, nama kategori, deskripsi singkat, dan jumlah produk. Setiap foto kategori WebP disimpan di folder `assets/categories/`.
3. Buat sepuluh kartu: satu kartu Semua Produk dan sembilan kategori.
4. Susun dalam grid responsif: lima kolom di desktop, tiga kolom di tablet, dan dua kolom di ponsel. Jaga jarak antar kartu agar tiap item punya ruang yang cukup.
5. Buat variant `Default` dan `Active` untuk menandai kategori terpilih.
6. Gunakan ikon ilustrasi yang berbeda untuk Mainan, Pakaian, Rumah Tangga, Elektronik, Aksesori, Olahraga, Dapur, Perawatan, Hobi, dan Semua Produk.
7. Pastikan seluruh area kartu dapat diklik, bukan hanya tulisan atau gambarnya.

### Langkah 8 — Buat katalog dan toolbar

1. Buat heading `Pilihan untukmu` atau `Semua produk`.
2. Buat search/filter area.
3. Tambahkan dropdown pengurutan, tombol filter, dan tombol tampilan.
4. Buat grid produk desktop dengan **5 kolom**.
5. Untuk mobile, ubah menjadi **2 kolom**.
6. Gunakan jarak yang sama di seluruh kartu.

### Langkah 9 — Buat komponen product card

1. Buat frame kartu produk.
2. Letakkan gambar produk di bagian atas.
3. Tambahkan badge diskon/tag dan tombol favorit pada area gambar.
4. Di bawah gambar, susun kategori, kode produk, nama, deskripsi, harga, dan tombol tambah.
5. Buat komponen utama (Main Component).
6. Buat variants seperti `Default`, `Hover`, `Favorite`, dan `Added` jika diperlukan.
7. Gandakan sebagai instance untuk produk lainnya. Ganti foto dan teks tanpa mengubah struktur.

### Langkah 10 — Buat detail produk

1. Buat frame modal/overlay di atas halaman katalog.
2. Bagi menjadi dua kolom: foto produk di kiri dan informasi produk di kanan.
3. Tambahkan nama produk, deskripsi, harga, spesifikasi, dan kode produk.
4. Tambahkan tab `Deskripsi` dan `Spesifikasi`.
5. Tambahkan tombol varian ukuran dan pilihan warna jika produk membutuhkannya.
6. Tambahkan pengatur jumlah, tombol tambah ke keranjang, favorit, dan bandingkan.
7. Buat tombol `X` untuk menutup modal.

### Langkah 11 — Buat drawer keranjang

1. Buat frame tinggi hampir satu layar dan letakkan menempel di sisi kanan.
2. Tambahkan judul keranjang, jumlah barang, dan tombol tutup.
3. Buat komponen baris barang yang berisi thumbnail, nama produk, varian, harga, pengatur jumlah, dan hapus.
4. Tambahkan input voucher, opsi bungkus hadiah, subtotal, ongkir, diskon, dan total.
5. Tambahkan tombol lanjut checkout.
6. Buat state kosong dan state berisi barang sebagai dua tampilan.

### Langkah 12 — Buat perbandingan dan checkout

1. Buat modal perbandingan dengan tabel fitur dan kolom produk.
2. Buat modal checkout dengan field nama, alamat, kontak, dan pilihan pengiriman.
3. Tambahkan ringkasan pesanan.
4. Buat frame hasil sukses untuk menunjukkan contoh pesanan selesai.
5. Tambahkan langkah untuk menyimpan rincian pesanan dan menampilkan nomor referensi lokal.

### Langkah 13 — Buat promo, riwayat, newsletter, dan footer

1. Buat banner promosi dengan teks singkat dan foto.
2. Buat bagian produk yang baru dilihat.
3. Buat newsletter dengan satu field email dan tombol daftar.
4. Buat footer dengan kolom navigasi, bantuan, dan identitas VENDORA.
5. Jaga jarak dan ukuran teks agar tidak semua bagian terasa sama besar.

### Langkah 14 — Buat versi mobile

1. Duplikasi struktur yang diperlukan ke frame 390 px.
2. Ubah navbar menjadi logo, ikon pencarian, dan menu hamburger.
3. Susun hero menjadi satu kolom.
4. Kategori disusun menjadi grid dua kolom dengan ilustrasi masing-masing.
5. Produk disusun dua kolom.
6. Drawer dan modal dibuat hampir selebar layar.
7. Tambahkan bottom navigation bila diperlukan.
8. Periksa apakah teks, foto, dan tombol tidak keluar dari frame.

### Langkah 15 — Buat prototype interaktif

1. Pilih tombol atau komponen yang akan diberi aksi.
2. Buka tab `Prototype` di panel kanan.
3. Tarik node/connector dari elemen ke frame tujuan.
4. Pilih trigger seperti `On click` atau `While hovering`.
5. Pilih action seperti `Navigate to`, `Open overlay`, `Close overlay`, atau `Change to`.
6. Untuk modal detail produk, hubungkan kartu produk ke frame overlay detail.
7. Untuk tombol tutup, hubungkan kembali dengan action `Close overlay`.
8. Untuk tab atau favorit, gunakan component variants lalu `Change to`.
9. Gunakan animasi `Smart Animate` dengan durasi pendek dan easing yang halus.
10. Klik `Present` untuk mencoba prototype.

Figma Auto Layout dapat ditambahkan dengan memilih layer lalu menekan **Shift + A**. Auto Layout membantu menyusun item horizontal/vertikal dan membuat ukuran komponen menyesuaikan isi. Interactive Components menggunakan variants dalam satu component set; interaksi seperti hover/pressed dapat dibuat dengan action `Change to`.

**Batasan penting:** prototype Figma tidak otomatis menjadi website sungguhan dan tidak otomatis menjalankan semua logika JavaScript. Figma digunakan untuk simulasi alur dan tampilan; HTML/CSS/JavaScript digunakan untuk implementasi website yang berjalan di browser.

---

## 5. Penjelasan fitur website dan cara kerjanya

| Fitur | Cara kerja di proyek |
|---|---|
| Pencarian | JavaScript membaca kata kunci dan menyaring nama/deskripsi produk |
| Kategori | Katalog disaring berdasarkan kategori yang dipilih |
| Pengurutan | Produk diurutkan berdasarkan opsi pilihan pengguna |
| Filter | Filter kategori, harga maksimal, dan diskon |
| Favorit | ID produk disimpan di localStorage browser |
| Detail produk | Klik kartu atau tombol Lihat detail membuka modal produk |
| Varian | Tombol ukuran/warna mengubah pilihan aktif |
| Tab detail | Deskripsi dan spesifikasi berganti saat diklik |
| Zoom gambar | Klik foto utama membuka tampilan foto lebih besar |
| Keranjang | Produk dan jumlah disimpan secara lokal di browser |
| Voucher | `VENDORA10` memberi diskon 10% (maksimum Rp50.000); `HEMAT25` memberi potongan Rp25.000 dengan subtotal minimal Rp250.000 |
| Bungkus hadiah | Menambahkan biaya bungkus hadiah Rp5.000 |
| Ongkir | Menghitung ongkir reguler/kilat; gratis ketika subtotal mencapai Rp250.000 |
| Perbandingan | Memilih hingga 4 produk untuk dibandingkan |
| Riwayat dilihat | Menyimpan maksimal 6 produk terakhir yang dibuka |
| Checkout | Memvalidasi formulir lalu menyimpan ringkasan pesanan pada browser |
| Riwayat pesanan | Menampilkan ringkasan pesanan yang tersimpan pada browser |
| Chat bantuan | Menampilkan jawaban otomatis; bukan layanan pelanggan sungguhan |
| Mode gelap | Mengubah class tema pada body dan menyimpan preferensi lokal |

Keranjang, favorit, pencarian, perbandingan, dan riwayat ringkasan pesanan memakai `localStorage`, sehingga data tetap ada ketika halaman dibuka lagi di browser yang sama. Hapus data situs/browser atau gunakan mode penyamaran untuk mencoba kondisi awal yang kosong.

---

## 6. Perbaikan bug “Lihat Produk”

Pada versi sebelumnya, modal detail tidak muncul di tengah layar. Penyebabnya adalah class efek Liquid Glass menambahkan `position: relative` ke elemen yang juga membutuhkan `position: fixed`, termasuk modal produk dan drawer keranjang. Akibatnya modal mengikuti alur halaman, bukan tampil sebagai lapisan di atas halaman.

Perbaikan dilakukan di bagian akhir `style.css` dengan aturan posisi khusus untuk modal, drawer, dan elemen floating. Aturan mobile juga dibuat agar modal menggunakan jarak dari tepi layar dan tidak mempertahankan koordinat desktop.

### Hasil tes setelah perbaikan

- Desktop 1365 × 900: modal detail tampil dan berada di tengah layar.
- Mobile 390 × 844: modal detail tampil dalam layout inset dan isi tetap dapat digulir.
- Tab Spesifikasi bisa diklik.
- Tombol Tambah ke Keranjang menambah jumlah keranjang.
- Tidak ditemukan error JavaScript saat skenario tes tersebut dijalankan.

Foto dan Google Fonts tetap membutuhkan internet. Jika gambar eksternal gagal dimuat, script menampilkan gambar fallback VENDORA.

---

## 7. Pertanyaan yang mungkin ditanyakan guru

**Q: Apa itu VENDORA?**  
A: VENDORA adalah konsep toko online multi-kategori yang menyatukan fitur pencarian, katalog, detail produk, favorit, perbandingan, keranjang, dan rincian pesanan lokal.

**Q: Dari mana ide desainnya?**  
A: Saya menggunakan DatascripMall dan Brother Indonesia sebagai referensi pola navigasi, pengelompokan kategori, dan penyajian konten. Desain akhir, nama, warna, dan komponen disesuaikan untuk identitas VENDORA.

**Q: Apakah mengambil source code dari website tersebut?**  
A: Tidak. Kode VENDORA dibuat terpisah menggunakan HTML, CSS, dan JavaScript. Website referensi hanya digunakan untuk mengamati pola desain dan alur pengguna.

**Q: Mengapa memakai beberapa warna, bukan biru saja?**  
A: VENDORA memakai navy dan biru laut sebagai warna dasar, lalu coral, butter yellow, sage, lilac, mint, dan cream sebagai aksen. Warna kategori dibuat berbeda agar pengguna lebih mudah mengenali kelompok produk. Warna lembut dipilih supaya tetap serasi dan informasi produk tetap terbaca.

**Q: Mengapa menggunakan Inter dan Plus Jakarta Sans?**  
A: Inter mudah dibaca untuk teks dan informasi kecil. Plus Jakarta Sans dipakai pada heading agar judul memiliki karakter dan hierarki yang berbeda.

**Q: Mengapa memakai Liquid Glass?**  
A: Untuk memberi kesan lapisan transparan pada komponen yang mengambang seperti header dan modal. Efeknya dibatasi agar informasi tetap terbaca dan tidak menutupi konten.

**Q: Apakah produk dan harganya asli?**  
A: Belum. Nama, harga, dan diskon produk disusun sebagai data katalog proyek, bukan diambil dari penjual sungguhan.

**Q: Apakah pembayaran sudah sungguhan?**  
A: Checkout saat ini menyimpan ringkasan pesanan secara lokal di browser. Website belum terhubung ke backend, database, payment gateway, atau sistem kurir.

**Q: Apa bedanya Figma dan website?**  
A: Figma dipakai untuk merancang tampilan, komponen, dan prototype alur. HTML, CSS, dan JavaScript dipakai untuk membangun halaman yang berjalan di browser.

**Q: Bagaimana cara kerja desain responsif?**  
A: CSS memakai media query untuk menyesuaikan susunan layout berdasarkan lebar layar. Contohnya grid lima kolom di desktop berubah menjadi dua kolom di ponsel.

---

## 8. Contoh narasi presentasi 1–2 menit

> “Saya membuat website bernama VENDORA. VENDORA merupakan konsep toko online yang menyediakan beberapa kategori, seperti mainan, pakaian, elektronik, dan kebutuhan rumah tangga. Tujuan desainnya adalah memudahkan pengguna menemukan produk melalui pencarian, kategori, dan filter.
>
> Untuk referensi tampilan, saya mengamati pola navigasi dan katalog pada DatascripMall serta pengelompokan menu pada Brother Indonesia. Saya tidak mengambil source code atau database dari kedua website tersebut. Struktur website saya buat sendiri menggunakan HTML, CSS, dan JavaScript.
>
> HTML digunakan untuk menyusun bagian halaman, CSS untuk mengatur warna, layout, responsivitas, dan efek Liquid Glass, sedangkan JavaScript untuk menjalankan pencarian, filter, detail produk, favorit, keranjang, perbandingan, dan checkout ringkasan lokal.
>
> Warna yang saya pilih menggabungkan navy dan biru laut dengan aksen coral, butter yellow, sage, lilac, mint, dan cream. Setiap kategori memiliki warna berbeda agar lebih mudah dikenali. Font Inter digunakan untuk teks isi, sedangkan Plus Jakarta Sans digunakan untuk judul. Foto produk merupakan gambar ilustrasi dari Unsplash, dan gambar bola sepak kategori Olahraga dibuat khusus untuk proyek VENDORA. Harga dan diskon merupakan data katalog proyek. Karena itu website ini masih berupa prototype front-end dan belum terhubung ke database atau pembayaran sungguhan.”

---

## 9. Checklist sebelum presentasi

- [ ] Buka `index.html` dan pastikan halaman tampil.
- [ ] Coba pencarian satu produk.
- [ ] Klik kartu produk dan pastikan modal detail muncul.
- [ ] Pindah tab Deskripsi, Spesifikasi, dan Ulasan.
- [ ] Ubah ukuran atau warna bila tersedia.
- [ ] Tambahkan produk ke keranjang.
- [ ] Coba favorit dan bandingkan produk.
- [ ] Coba voucher.
- [ ] Buka checkout, tetapi jangan mengklaim ada pembayaran sungguhan.
- [ ] Pastikan koneksi internet aktif untuk font dan foto eksternal.
- [ ] Siapkan Figma file dengan halaman Desktop, Mobile, Product & Cart, Components, dan Prototype.
- [ ] Hafalkan perbedaan antara referensi desain, source code, aset visual, dan data dummy.

---

## 10. Referensi belajar

- DatascripMall: https://datascripmall.id/
- Brother Indonesia: https://www.brother.co.id/id-id
- Figma — Auto Layout: https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma
- Figma — Interactive Components and Variants: https://help.figma.com/hc/en-us/articles/360061175334-Create-interactive-components-with-variants
- Figma — Prototype tab and layer properties: https://help.figma.com/hc/en-us/articles/360039832014-Design-prototype-and-explore-layer-properties-in-the-right-sidebar
- Google Fonts: https://fonts.google.com/
- Unsplash License: https://unsplash.com/license



## Pembaruan visual dan interaksi terbaru

- Palet tidak hanya biru: ocean blue dan navy dipadukan dengan coral, butter yellow, sage, lilac, dan cream.
- Latar memakai beberapa radial gradient, tekstur noise halus, dan garis lengkung dekoratif agar halaman tidak terasa datar.
- Kartu kategori memakai komposisi bento asimetris: beberapa kartu lebih lebar/tinggi daripada yang lain.
- Setiap kategori memiliki gambar WebP tersendiri. Kategori Olahraga menggunakan bola sepak PNG transparan yang dikompresi ke WebP.
- Kartu produk dan kategori dibuat matte; Liquid Glass dibatasi pada header, pencarian, drawer, modal, toast, panel bantuan, dan navigasi mobile.
- Efek pointer spotlight telah dihapus. Gesture horizontal pada panel kaca memicu sapuan refleksi pendek, sedangkan scroll memperbarui intensitas kaca header secara halus.
- Salinan tampilan publik tidak lagi menampilkan label “demo” atau “simulasi”. Secara teknis, ringkasan pesanan disimpan lokal di browser. Website belum memiliki server, basis data, payment gateway, atau integrasi kurir.

## Pembaruan aset gambar (Image Fix Edition)
- Ilustrasi kategori memakai file PNG transparan agar kartu kategori menampilkan objek cutout tanpa bidang foto di belakangnya.
- Kategori olahraga menggunakan aset bola sepak cutout dengan alpha transparency.
- Foto produk utama masih memakai URL foto eksternal. Setiap produk sekarang mempunyai gambar fallback lokal sesuai kategori jika URL utama gagal dimuat.
- Mekanisme fallback juga dipasang pada detail produk, keranjang, riwayat dilihat, perbandingan, dan hasil pencarian.
- Saat presentasi, jelaskan bahwa fallback lokal adalah pengaman tampilan; foto produk utama tetap berasal dari URL gambar eksternal.
