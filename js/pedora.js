
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const rupiah = value => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
const photo = (id, c) => `https://images.unsplash.com/${id}?auto=format&fm=webp&fit=crop&w=800&q=78${c ? `&crop=focalpoint&fp-x=${c.x}&fp-y=${c.y}&fp-z=${c.z}` : ""}`;
const framings = [null, { x: .28, y: .3, z: 1.9 }, { x: .72, y: .7, z: 1.6 }];

const customPhotos = Object.assign({}, window.vxManualPhotos || {});
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));

const categoryMeta = [
  { name: "Mainan", image: "toys.png", description: "Permainan dan kreativitas" },
  { name: "Pakaian", image: "clothes.png", description: "Pakaian dan alas kaki" },
  { name: "Rumah Tangga", image: "home.png", description: "Perlengkapan ruang" },
  { name: "Elektronik", image: "electronics.png", description: "Perangkat dan aksesori" },
  { name: "Aksesori", image: "accessories.png", description: "Pelengkap aktivitas" },
  { name: "Olahraga", image: "sports-ball.png", description: "Perlengkapan aktivitas" },
  { name: "Dapur", image: "kitchen.png", description: "Peralatan dapur" },
  { name: "Perawatan", image: "care.png", description: "Perawatan pribadi" },
  { name: "Hobi", image: "hobby.png", description: "Peralatan berkarya" }
];


const categoryFallbacks = {
  "Mainan": "toys.png", "Pakaian": "clothes.png", "Rumah Tangga": "home.png",
  "Elektronik": "electronics.png", "Aksesori": "accessories.png", "Olahraga": "sports-ball.png",
  "Dapur": "kitchen.png", "Perawatan": "care.png", "Hobi": "hobby.png"
};
const fallbackForCategory = category => `assets/categories/${categoryFallbacks[category] || "all.png"}`;

document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  const fallback = image.dataset.fallback;
  if (!fallback || image.dataset.fallbackUsed === "true") return;
  image.dataset.fallbackUsed = "true";
  image.classList.add("is-fallback");
  image.src = fallback;
}, true);

const productSeed = [
  ["Boneka Beruang", "Mainan", 99000, "photo-1559454403-b8fb88521f11", "Boneka lembut yang cocok untuk teman bermain atau hadiah sederhana.", "Terlaris", 4.9, 125000, "Kain plush", 20],
  ["Balok Susun Kreatif", "Mainan", 149000, "photo-1587654780291-39c9404d746b", "Balok warna-warni untuk menyusun bentuk dan mengembangkan imajinasi.", "Unggulan", 4.9, null, "Kayu", 13],
  ["Mobil Mini Koleksi", "Mainan", 45000, "photo-1594787318286-3d835c1d207f", "Mobil mini dengan detail menarik untuk koleksi atau permainan.", "Baru", 4.7, null, "Die-cast", 34],
  ["Robot Edukasi", "Mainan", 185000, "photo-1535378620166-273708d44e4c", "Mainan robot untuk menemani eksplorasi dan permainan kreatif.", "Unggulan", 4.8, 210000, "Plastik ABS", 11],
  ["Puzzle Pemandangan", "Mainan", 79000, "photo-1606509036992-5e5177c7c1f9", "Puzzle bergambar untuk mengisi waktu santai bersama keluarga.", "Hemat", 4.6, 95000, "Karton tebal", 18],
  ["Boneka Kelinci", "Mainan", 89000, "photo-1562040506-a9b32cb51b94", "Boneka kelinci dengan tekstur halus dan bentuk yang menggemaskan.", "Favorit", 4.8, null, "Kain plush", 22],
  ["Kereta Kayu Mini", "Mainan", 125000, "photo-1599629954294-14df9ec8e3a4", "Kereta kayu sederhana untuk permainan imajinatif di rumah.", "Baru", 4.7, null, "Kayu", 9],
  ["Set Alat Musik Anak", "Mainan", 219000, "photo-1516280440614-37939bbacd81", "Set alat musik mini untuk mengenal ritme dan bunyi sejak dini.", "Spesial", 4.8, 249000, "Kayu dan logam", 8],
  // PAKAIAN
  ["Kaos Basic Harian", "Pakaian", 89000, "photo-1521572163474-6864f9cf17ab", "Kaos sederhana berbahan nyaman untuk menemani aktivitas harian.", "Hemat", 4.8, 119000, "Katun", 32],
  ["Hoodie Everyday", "Pakaian", 225000, "photo-1556821840-3a63f95609a7", "Hoodie santai dengan potongan sederhana dan bahan lembut.", "Baru", 4.8, null, "Fleece", 26],
  ["Sepatu Urban", "Pakaian", 379000, "photo-1542291026-7eec264c27ff", "Sepatu kasual yang mudah dipadukan dengan berbagai gaya.", "Unggulan", 4.9, null, "Kanvas dan karet", 14],
  ["Kemeja Linen", "Pakaian", 249000, "photo-1598033129183-c4f50c736f10", "Kemeja berpotongan santai untuk tampilan rapi tanpa berlebihan.", "Favorit", 4.7, 289000, "Linen campuran", 17],
  ["Jaket Ringan", "Pakaian", 329000, "photo-1551028719-00167b16eac5", "Jaket ringan untuk aktivitas luar ruangan dan perjalanan.", "Baru", 4.8, null, "Poliester", 12],
  ["Celana Chino", "Pakaian", 199000, "photo-1473966968600-fa801b869a1a", "Celana kasual dengan potongan bersih untuk berbagai kesempatan.", "Hemat", 4.6, 239000, "Katun twill", 21],
  ["Topi Baseball", "Pakaian", 79000, "photo-1588850561407-ed78c282e89b", "Topi klasik untuk melengkapi gaya kasual sehari-hari.", "Hemat", 4.7, 99000, "Katun", 33],
  ["Tas Selempang Kanvas", "Pakaian", 139000, "photo-1548036328-c9fa89d128fa", "Tas selempang ringkas untuk membawa barang esensial.", "Unggulan", 4.7, null, "Kanvas", 19],
  // RUMAH TANGGA
  ["Kursi Santai Modern", "Rumah Tangga", 649000, "photo-1503602642458-232111445657", "Kursi nyaman untuk sudut baca atau ruang keluarga.", "Hemat", 4.7, 729000, "Kayu dan kain", 7],
  ["Lampu Meja Nordic", "Rumah Tangga", 185000, "photo-1507473885765-e6ed057f782c", "Lampu meja dengan cahaya hangat untuk ruang kerja atau kamar.", "Hemat", 4.7, 220000, "Logam", 16],
  ["Tanaman Hias Mini", "Rumah Tangga", 45000, "photo-1485955900006-10f4d324d411", "Tanaman mini untuk memberi sentuhan segar di meja dan rak.", "Baru", 4.8, null, "Tanaman hidup", 25],
  ["Bantal Sofa Lembut", "Rumah Tangga", 69000, "photo-1584100936595-c0654b55a2e2", "Bantal dekorasi untuk menambah kenyamanan sofa atau tempat tidur.", "Unggulan", 4.6, null, "Kain lembut", 28],
  ["Meja Samping Kayu", "Rumah Tangga", 315000, "photo-1499933374294-4584851497cc", "Meja multifungsi untuk buku, lampu, atau dekorasi ruangan.", "Hemat", 4.6, 359000, "Kayu", 8],
  ["Cermin Dinding Bulat", "Rumah Tangga", 179000, "photo-1618221195710-1a9c5d1a0f9f", "Cermin berbentuk sederhana untuk melengkapi sudut ruangan.", "Baru", 4.7, null, "Kaca dan kayu", 10],
  ["Rak Serbaguna", "Rumah Tangga", 289000, "photo-1595428774223-ef52624120d2", "Rak praktis untuk menyimpan buku, dekorasi, dan perlengkapan.", "Fungsional", 4.8, 329000, "Kayu olahan", 6],
  ["Karpet Ruang Tamu", "Rumah Tangga", 359000, "photo-1600210492486-724fe5c67fb0", "Karpet lembut dengan tampilan netral untuk ruang keluarga.", "Unggulan", 4.8, null, "Serat sintetis", 8],
  // ELEKTRONIK
  ["Headphone Studio", "Elektronik", 289000, "photo-1505740420928-5e560c06d30e", "Headphone nyaman dengan suara jernih untuk musik dan aktivitas.", "Terlaris", 4.9, 349000, "Bantalan empuk", 18],
  ["Papan Ketik Nirkabel", "Elektronik", 275000, "photo-1587829741301-dc798b83add3", "Papan ketik ringkas untuk meja kerja yang lebih rapi.", "Terlaris", 4.9, 315000, "ABS", 19],
  ["Speaker Bluetooth", "Elektronik", 239000, "photo-1608043152269-423dbba4e7e1", "Speaker ringkas untuk mendengarkan musik di rumah atau perjalanan.", "Terlaris", 4.8, null, "Plastik ABS", 23],
  ["Kamera Digital", "Elektronik", 899000, "photo-1516035069371-29a1b244cc32", "Kamera praktis untuk mengabadikan momen favorit.", "Spesial", 4.8, 999000, "Bodi polimer", 6],
  ["Mouse Nirkabel", "Elektronik", 129000, "photo-1527814050087-3793815479db", "Mouse ringan dengan bentuk ergonomis untuk kerja harian.", "Hemat", 4.7, 159000, "Plastik ABS", 27],
  ["Monitor Desktop", "Elektronik", 1799000, "photo-1527443224154-c4a3942d3acf", "Monitor dengan tampilan luas untuk belajar dan produktivitas.", "Unggulan", 4.8, null, "Panel LED", 5],
  ["Tablet Stand", "Elektronik", 99000, "photo-1588872657578-7efd1f1555ed", "Penyangga perangkat untuk menonton dan bekerja lebih nyaman.", "Baru", 4.6, null, "Aluminium", 24],
  ["Power Bank Ringkas", "Elektronik", 199000, "photo-1609091839311-d5365f9ff1c5", "Baterai portabel untuk menemani perangkat saat bepergian.", "Hemat", 4.7, 229000, "Polikarbonat", 15],
  // AKSESORI
  ["Botol Minum Termal", "Aksesori", 79000, "photo-1602143407151-7111542de6e8", "Botol minum praktis untuk sekolah, kerja, atau bepergian.", "Favorit", 4.8, null, "Stainless steel", 41],
  ["Tas Ransel Daily", "Aksesori", 215000, "photo-1553062407-98eeb64c6a62", "Ransel serbaguna dengan ruang penyimpanan untuk kebutuhan harian.", "Hemat", 4.8, 259000, "Poliester", 22],
  ["Jam Tangan Minimalis", "Aksesori", 325000, "photo-1523275335684-37898b6baf30", "Jam tangan bergaya sederhana untuk tampilan santai maupun rapi.", "Unggulan", 4.9, null, "Tali kulit sintetis", 11],
  ["Kacamata Kasual", "Aksesori", 119000, "photo-1511499767150-a48a237f0083", "Aksesori simpel untuk melengkapi gaya sehari-hari.", "Baru", 4.7, null, "Asetat", 15],
  ["Dompet Lipat", "Aksesori", 99000, "photo-1627123424574-724758594e93", "Dompet ringkas dengan ruang kartu dan uang secukupnya.", "Hemat", 4.6, 119000, "Kulit sintetis", 28],
  ["Koper Perjalanan", "Aksesori", 549000, "photo-1565026057447-bc90a3dceb87", "Koper dengan ruang lega untuk perjalanan singkat maupun jauh.", "Hemat", 4.8, 629000, "Polikarbonat", 9],
  ["Payung Lipat", "Aksesori", 69000, "photo-1521369909029-2afed882baee", "Payung ringkas yang mudah disimpan di tas sehari-hari.", "Unggulan", 4.6, null, "Poliester", 31],
  ["Ikat Pinggang Klasik", "Aksesori", 109000, "photo-1553062407-98eeb64c6a62", "Ikat pinggang simpel untuk tampilan kasual dan formal.", "Baru", 4.6, null, "Kulit sintetis", 17],
  // OLAHRAGA
  ["Matras Yoga", "Olahraga", 135000, "photo-1592432678016-e910b452f9a2", "Matras untuk peregangan, yoga, dan latihan ringan di rumah.", "Unggulan", 4.7, 159000, "Busa TPE", 17],
  ["Bola Basket", "Olahraga", 189000, "photo-1519861531473-9200262188bf", "Bola basket untuk latihan dan permainan bersama teman.", "Unggulan", 4.7, null, "Karet komposit", 12],
  ["Dumbel Pasangan", "Olahraga", 159000, "photo-1517836357463-d25dfeac3438", "Dumbel untuk latihan kekuatan ringan di rumah.", "Baru", 4.8, null, "Besi berlapis", 14],
  ["Tali Lompat", "Olahraga", 49000, "photo-1518611012118-696072aa579a", "Perlengkapan latihan sederhana untuk aktivitas kardio.", "Hemat", 4.6, 59000, "PVC", 35],
  ["Tas Olahraga", "Olahraga", 179000, "photo-1517838277536-f2f4d5c8c5c4", "Tas dengan ruang utama untuk perlengkapan olahraga.", "Favorit", 4.7, null, "Poliester", 20],
  ["Blok Yoga", "Olahraga", 79000, "photo-1599447292180-45fd84092ef4", "Blok penyangga untuk membantu variasi gerakan yoga.", "Unggulan", 4.7, null, "Busa EVA", 23],
  ["Raket Badminton", "Olahraga", 229000, "photo-1626224583764-f87db24ac4ea", "Raket ringan untuk latihan dan permainan santai.", "Baru", 4.8, 259000, "Paduan aluminium", 9],
  ["Bola Sepak", "Olahraga", 169000, "photo-1521412644187-c49fa049e84d", "Bola untuk bermain bersama teman di lapangan.", "Hemat", 4.7, 199000, "Kulit sintetis", 18],
  // DAPUR
  ["Set Cangkir Keramik", "Dapur", 115000, "photo-1514228742587-6b1558feca3d", "Sepasang cangkir keramik untuk menemani waktu minum.", "Baru", 4.8, null, "Keramik", 21],
  ["Wadah Makanan", "Dapur", 69000, "photo-1608686207856-001b95cf60ca", "Wadah praktis untuk menyimpan makanan dan bekal.", "Fungsional", 4.7, null, "Plastik food grade", 40],
  ["Teko Minimalis", "Dapur", 189000, "photo-1495474472287-4d71bcdd2085", "Teko dengan bentuk sederhana untuk menyajikan minuman hangat.", "Unggulan", 4.7, 219000, "Kaca tahan panas", 13],
  ["Panci Serbaguna", "Dapur", 249000, "photo-1556911220-bff31c812dba", "Panci untuk membantu menyiapkan masakan sehari-hari.", "Hemat", 4.8, 289000, "Aluminium", 10],
  ["Talenan Kayu", "Dapur", 85000, "photo-1547592180-85f173990554", "Talenan kayu untuk persiapan bahan makanan di dapur.", "Baru", 4.6, null, "Kayu", 24],
  ["Set Sendok Garpu", "Dapur", 129000, "photo-1498837167922-ddd27525d352", "Set alat makan untuk melengkapi kebutuhan meja makan.", "Unggulan", 4.7, null, "Stainless steel", 16],
  ["Blender Praktis", "Dapur", 329000, "photo-1570222094114-d054a817e56b", "Blender ringkas untuk membuat minuman dan olahan sederhana.", "Spesial", 4.8, 369000, "Plastik dan baja", 8],
  ["Toples Kaca Set", "Dapur", 99000, "photo-1603199506016-b9a594b593c0", "Toples kaca untuk menyimpan bahan kering di dapur.", "Hemat", 4.6, 119000, "Kaca", 19],
  // PERAWATAN
  ["Parfum Daily", "Perawatan", 159000, "photo-1541643600914-78b084683601", "Aroma ringan untuk menemani aktivitas sehari-hari.", "Favorit", 4.8, null, "Botol kaca", 18],
  ["Paket Perawatan Wajah", "Perawatan", 229000, "photo-1608248543803-ba4f8c70ae0b", "Rangkaian perawatan sederhana untuk rutinitas harian.", "Unggulan", 4.7, 259000, "Beragam bahan", 14],
  ["Sisir Kayu", "Perawatan", 39000, "photo-1522335789203-aabd1fc54bc9", "Sisir sederhana untuk merapikan rambut dengan mudah.", "Baru", 4.6, null, "Kayu", 32],
  ["Cermin Rias", "Perawatan", 89000, "photo-1526045478516-99145907023c", "Cermin meja untuk membantu rutinitas berdandan.", "Hemat", 4.7, 109000, "Kaca", 22],
  ["Tas Perlengkapan", "Perawatan", 75000, "photo-1556229010-6c3f2c9ca5f8", "Pouch untuk menyimpan perlengkapan pribadi saat bepergian.", "Unggulan", 4.7, null, "Kanvas", 27],
  ["Handuk Lembut", "Perawatan", 59000, "photo-1600369671236-e74521d4b6ad", "Handuk lembut untuk kebutuhan setelah mandi atau olahraga.", "Hemat", 4.6, 69000, "Katun", 38],
  ["Botol Sabun Isi Ulang", "Perawatan", 49000, "photo-1608571423902-eed4a5ad8108", "Botol isi ulang untuk membuat area wastafel lebih rapi.", "Fungsional", 4.6, null, "Plastik PET", 34],
  ["Pengering Rambut", "Perawatan", 279000, "photo-1522338140262-1f0b0f0f8b3a", "Pengering rambut praktis untuk digunakan di rumah.", "Spesial", 4.8, 319000, "Plastik tahan panas", 7],
  // HOBI
  ["Buku Catatan", "Hobi", 49000, "photo-1455390582262-044cdead277a", "Buku catatan untuk menuangkan ide, rencana, dan hal penting.", "Unggulan", 4.7, null, "Kertas", 45],
  ["Set Cat Air", "Hobi", 129000, "photo-1513364776144-60967b0f800f", "Perlengkapan melukis untuk mencoba warna dan ide baru.", "Baru", 4.8, 149000, "Cat air", 18],
  ["Pensil Warna", "Hobi", 79000, "photo-1513475382585-d06e58bcb0e0", "Pensil warna untuk menggambar dan aktivitas kreatif.", "Hemat", 4.7, 95000, "Kayu dan pigmen", 26],
  ["Buku Sketsa", "Hobi", 65000, "photo-1519682337058-a94d519337bc", "Buku dengan kertas tebal untuk sketsa dan ilustrasi.", "Unggulan", 4.8, null, "Kertas tebal", 29],
  ["Novel Cerita", "Hobi", 89000, "photo-1524995997946-a1c2e315a42f", "Bacaan untuk menemani waktu luang dan perjalanan.", "Favorit", 4.8, null, "Kertas", 16],
  ["Ukulele Pemula", "Hobi", 329000, "photo-1510915361894-db8b60106cb1", "Alat musik ringkas untuk mulai belajar memainkan lagu.", "Spesial", 4.8, 359000, "Kayu", 6],
  ["Kuas Lukis Set", "Hobi", 59000, "photo-1513364776144-60967b0f800f", "Set kuas dengan beberapa ukuran untuk karya seni.", "Baru", 4.6, null, "Serat sintetis", 24],
  ["Lilin Aromaterapi", "Hobi", 99000, "photo-1602874801007-bd458bb1b8b6", "Lilin beraroma lembut untuk suasana santai di rumah.", "Unggulan", 4.7, null, "Lilin dan minyak aroma", 13],
  // TAMBAHAN: VDR-0073 sampai VDR-0100
  ["Adaptor Multifungsi DC 12V 1A", "Elektronik", 59000, null, "Adaptor untuk STB ZTE / TV Box, kamera CCTV, router, LED, kipas, peralatan elektronik, praktikum, dan proyek elektronika lain yang memakai adaptor 12 Volt 1 Ampere.", "Unggulan", 4.8, null, "Plastik ABS, kabel tembaga", 48, [["Input", "100–240 VAC"], ["Frekuensi", "50/60 Hz"], ["Output", "DC 12V 1A"], ["Panjang kabel", "±1 m"], ["Overjack DC", "5,5 × 2,5 mm (ukuran standar)"], ["Kompatibel", "5,5 × 2,1 mm"], ["Indikator", "Lampu LED 1 warna"], ["Warna", "Hitam"]]],
  ["Adaptor DC 5V 2A", "Elektronik", 49000, null, "Adaptor 5 Volt untuk perangkat kecil, modul elektronik, LED strip 5V, dan proyek praktikum.", "Baru", 4.7, null, "Plastik ABS, kabel tembaga", 40, [["Input", "100–240 VAC, 50/60 Hz"], ["Output", "DC 5V 2A"], ["Panjang kabel", "±1 m"], ["Overjack DC", "5,5 × 2,1 mm"], ["Indikator", "Lampu LED 1 warna"], ["Warna", "Hitam"]]],
  ["Kabel Data USB-C 1 m", "Elektronik", 35000, null, "Kabel pengisian dan transfer data untuk ponsel dan perangkat dengan port USB-C.", "Hemat", 4.6, 45000, "TPE, tembaga", 90, [["Konektor", "USB-A ke USB-C"], ["Panjang", "1 m"], ["Kecepatan data", "hingga 480 Mbps (USB 2.0)"], ["Arus maksimum", "3A"], ["Warna", "Putih"]]],
  ["Charger Dinding USB-C 20W", "Elektronik", 119000, null, "Kepala charger ringkas dengan satu port USB-C untuk pengisian cepat.", "Favorit", 4.8, 139000, "Plastik tahan api", 35, [["Input", "100–240V~ 50/60 Hz"], ["Output", "5V 3A / 9V 2,2A (maks 20W)"], ["Port", "1 × USB-C"], ["Proteksi", "Arus lebih, korsleting, suhu berlebih"], ["Warna", "Putih"]]],
  ["Stop Kontak 4 Lubang Kabel 3 m", "Elektronik", 89000, null, "Stop kontak dengan saklar utama dan lampu indikator untuk meja kerja atau ruang keluarga.", "Fungsional", 4.7, null, "Plastik PC, kabel 3 × 0,75 mm", 28, [["Jumlah lubang", "4"], ["Tegangan", "250V~"], ["Arus maksimum", "10A (beban maks ±2200W)"], ["Panjang kabel", "3 m"], ["Fitur", "Saklar utama dengan indikator"], ["Warna", "Putih"]]],
  ["Lampu LED Strip 12V 5 m", "Elektronik", 99000, null, "Lampu strip untuk dekorasi rak, meja, dan dinding. Perlu adaptor 12V (dijual terpisah).", "Baru", 4.6, 119000, "PCB fleksibel, LED SMD 2835", 30, [["Tegangan", "DC 12V"], ["Panjang", "5 m"], ["Jumlah LED", "300 (60 LED/m)"], ["Warna cahaya", "Putih hangat"], ["Daya", "±24 W"], ["Ketahanan air", "IP20 (tidak tahan air)"], ["Pemasangan", "Perekat di bagian belakang"]]],
  ["Kipas Mini USB", "Elektronik", 45000, null, "Kipas meja berukuran kecil yang bisa dihubungkan ke power bank atau laptop.", "Hemat", 4.5, 55000, "Plastik ABS", 52, [["Tegangan", "5V DC (USB)"], ["Daya", "±2,5 W"], ["Kecepatan", "3 tingkat"], ["Panjang kabel", "±1,2 m"], ["Warna", "Putih"]]],
  ["Baterai AA Isi Ulang 4 pcs", "Elektronik", 79000, null, "Baterai isi ulang untuk remote, mouse, dan perangkat yang memakai AA.", "Unggulan", 4.7, null, "Ni-MH", 60, [["Ukuran", "AA"], ["Tipe", "Ni-MH"], ["Tegangan", "1,2V"], ["Kapasitas", "2000 mAh"], ["Isi kemasan", "4 pcs"], ["Siklus isi ulang", "±500 kali"]]],
  ["Kabel HDMI 1,5 m", "Elektronik", 55000, null, "Kabel untuk menghubungkan laptop, konsol, atau STB ke TV dan monitor.", "Fungsional", 4.6, null, "PVC, tembaga", 44, [["Versi", "HDMI 2.0"], ["Resolusi", "hingga 4K 60 Hz"], ["Panjang", "1,5 m"], ["Konektor", "HDMI jantan–jantan"], ["Warna", "Hitam"]]],
  ["USB Hub 4 Port", "Elektronik", 109000, null, "Hub untuk menambah port USB-A pada laptop yang portnya terbatas.", "Spesial", 4.7, 129000, "Aluminium", 25, [["Antarmuka", "USB 3.0"], ["Port", "4 × USB-A"], ["Kecepatan", "hingga 5 Gbps"], ["Panjang kabel", "±20 cm"], ["Kompatibel", "Windows, macOS, Linux"]]],
  ["Puzzle Kayu 100 Keping", "Mainan", 75000, null, "Puzzle kayu bergambar hewan untuk melatih kesabaran dan koordinasi tangan.", "Baru", 4.7, null, "Kayu", 30, null],
  ["Mobil Remote Kontrol", "Mainan", 189000, null, "Mobil remote dengan roda karet yang cocok untuk lantai rumah dan halaman.", "Favorit", 4.6, 219000, "Plastik ABS", 14, null],
  ["Kaos Katun Polos", "Pakaian", 69000, null, "Kaos katun berpotongan longgar untuk dipakai sehari-hari.", "Hemat", 4.7, 85000, "Katun combed", 60, null],
  ["Hoodie Fleece", "Pakaian", 179000, null, "Hoodie hangat dengan kantong depan dan tali serut.", "Unggulan", 4.8, null, "Katun fleece", 22, null],
  ["Lampu Meja Baca", "Rumah Tangga", 129000, null, "Lampu meja dengan leher fleksibel untuk membaca dan bekerja.", "Fungsional", 4.7, null, "Logam dan plastik", 20, null],
  ["Rak Susun Serbaguna", "Rumah Tangga", 149000, null, "Rak tiga tingkat untuk buku, tanaman, atau perlengkapan kecil.", "Baru", 4.6, 169000, "Besi powder coating", 15, null],
  ["Topi Bucket", "Aksesori", 65000, null, "Topi dengan ukuran yang bisa diatur di bagian belakang.", "Hemat", 4.6, 79000, "Katun twill", 40, null],
  ["Dompet Kulit Sintetis", "Aksesori", 95000, null, "Dompet lipat dengan slot kartu dan kantong uang.", "Unggulan", 4.7, null, "Kulit sintetis", 26, null],
  ["Matras Yoga 6 mm", "Olahraga", 139000, null, "Matras anti selip untuk yoga, peregangan, dan latihan di rumah.", "Favorit", 4.8, 159000, "TPE", 24, null],
  ["Tali Skipping", "Olahraga", 39000, null, "Tali lompat dengan panjang yang bisa disesuaikan.", "Hemat", 4.5, 49000, "PVC dan busa", 50, null],
  ["Panci Anti Lengket 24 cm", "Dapur", 169000, null, "Panci dengan lapisan anti lengket untuk menumis dan merebus.", "Spesial", 4.7, 189000, "Aluminium", 18, null],
  ["Set Pisau Dapur 3 pcs", "Dapur", 119000, null, "Tiga pisau untuk memotong sayur, daging, dan buah.", "Unggulan", 4.8, null, "Stainless steel", 21, null],
  ["Pelembap Wajah", "Perawatan", 89000, null, "Pelembap ringan untuk dipakai pagi dan malam.", "Baru", 4.6, null, "Krim", 33, null],
  ["Sikat Gigi Bambu Set", "Perawatan", 45000, null, "Satu set sikat gigi bergagang bambu.", "Fungsional", 4.5, null, "Bambu", 70, null],
  ["Kanvas Lukis 30 × 40 cm", "Hobi", 59000, null, "Kanvas siap pakai untuk cat akrilik dan cat minyak.", "Baru", 4.7, null, "Katun dan rangka kayu", 38, null],
  ["Papan Catur Lipat", "Hobi", 99000, null, "Papan catur lipat dengan bidak di dalamnya, mudah dibawa.", "Favorit", 4.7, 119000, "Kayu MDF", 17, null],
  ["Senter LED Isi Ulang", "Elektronik", 85000, null, "Senter genggam terang dengan baterai isi ulang, cocok untuk dibawa keluar rumah atau disimpan saat listrik padam.", "Fungsional", 4.7, 99000, "Aluminium", 32, [["Sumber cahaya", "LED"], ["Mode", "3 (terang, sedang, kedip)"], ["Baterai", "1 × 18650 (sudah termasuk)"], ["Pengisian", "Micro USB"], ["Bahan", "Aluminium"], ["Warna", "Hitam"]]],
  ["Botol Minum 750 ml", "Olahraga", 59000, null, "Botol minum dengan tutup anti bocor untuk olahraga dan aktivitas harian.", "Favorit", 4.7, 69000, "Tritan bebas BPA", 46, null]
];

const electronicSpecs = {
  "Headphone Studio": [["Jenis","Over-ear tertutup"],["Koneksi","Kabel 3,5 mm"],["Panjang kabel","±1,5 m"],["Driver","40 mm"],["Impedansi","32 Ω"],["Warna","Hitam"]],
  "Papan Ketik Nirkabel": [["Koneksi","2,4 GHz (receiver USB)"],["Jumlah tombol","87"],["Daya","2 × baterai AAA"],["Jangkauan","±10 m"],["Kompatibel","Windows, macOS"]],
  "Speaker Bluetooth": [["Bluetooth","5.0"],["Daya","5 W"],["Baterai","1200 mAh"],["Waktu putar","±6 jam"],["Pengisian","USB-C"]],
  "Kamera Digital": [["Sensor","20 MP"],["Layar","2,7 inci"],["Video","Full HD 1080p"],["Penyimpanan","microSD hingga 128 GB"],["Baterai","Isi ulang"]],
  "Mouse Nirkabel": [["Koneksi","2,4 GHz (receiver USB)"],["Resolusi","1000 / 1600 DPI"],["Tombol","4"],["Daya","1 × baterai AA"],["Jangkauan","±10 m"]],
  "Monitor Desktop": [["Ukuran","24 inci"],["Resolusi","1920 × 1080"],["Panel","IPS"],["Refresh rate","75 Hz"],["Port","HDMI, VGA"]],
  "Tablet Stand": [["Bahan","Aluminium"],["Kompatibel","Tablet 7–12,9 inci"],["Sudut","Dapat diatur"],["Alas","Anti selip"],["Bentuk","Dapat dilipat"]],
  "Power Bank Ringkas": [["Kapasitas","10.000 mAh"],["Output","5V 2,1A"],["Port","USB-A dan USB-C"],["Input","USB-C"],["Indikator","Lampu LED"]]
};
function renderSpecTable(product) {
  if (!product.specs || !product.specs.length) return "";
  return `<table class="spec-table"><caption>Spesifikasi</caption><tbody>${product.specs.map(([k, v]) => `<tr><th scope="row">${escapeHTML(k)}</th><td>${escapeHTML(v)}</td></tr>`).join("")}</tbody></table>`;
}

const products = productSeed.map((row, index) => {
  const [name, category, price, imageId, description, tag, rating, oldPrice, material, stock, specs] = row;
  const clothing = category === "Pakaian";
  const colors = [{ name: "Hitam", hex: "#262a27" }, { name: "Krem", hex: "#d6c9b2" }, { name: "Hijau", hex: "#74856c" }, { name: "Putih", hex: "#efeee8" }];
  const code = `VDR-${String(index + 1).padStart(4, "0")}`;
  return {
    id: index + 1, name, category, price, oldPrice, tag, description, rating, stock, code,
    images: customPhotos[code] || ((window.vxUnsplash && vxUnsplash[name]) ? (vxUnsplash[name].length > 1 ? vxUnsplash[name].map(i => photo(i)) : framings.map(c => photo(vxUnsplash[name][0], c))) : imageId && !(window.vxForceArt && vxForceArt.has(name)) ? framings.map(c => photo(imageId, c)) : ((window.vxProductPhotos && vxProductPhotos(name, code)) || (window.vxProductArt && vxProductArt(name)) || [fallbackForCategory(category)])), specs: specs || electronicSpecs[name] || [],
    fallbackImage: (window.vxProductArt && (vxProductArt(name) || [])[0]) || fallbackForCategory(category), material,
    sizes: clothing ? (name.includes("Sepatu") ? ["39", "40", "41", "42", "43"] : ["S", "M", "L", "XL"]) : [],
    colors: ["Mainan", "Rumah Tangga", "Elektronik", "Aksesori", "Pakaian"].includes(category) ? colors.slice(0, 3) : []
  };
});
products.forEach(p => { p.image = p.images[0]; });
const MAX_PRICE = 2000000;

const readStore = (key, fallback) => {
  try { const parsed = JSON.parse(localStorage.getItem(key)); return parsed ?? fallback; }
  catch { return fallback; }
};
const writeStore = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Penyimpanan lokal dapat dinonaktifkan browser. */ } };

let cart = readStore("vendora-cart-v3", {});
let favorites = readStore("vendora-favorites-v3", []);
let compareList = readStore("vendora-compare-v3", []);
let recentlyViewed = readStore("vendora-recent-v3", []);
let recentSearches = readStore("vendora-searches-v3", []);
let activeVoucher = readStore("vendora-voucher-v3", "");
let giftWrapEnabled = readStore("vendora-gift-wrap-v1", false);
let savedOrders = readStore("vendora-orders-v1", []);
let activeCategory = "Semua";
let favoritesOnly = false;
let searchTerm = "";
let visibleLimit = 16;
let currentProductId = null;
let currentDetailOptions = { size: "", color: "" };
let detailQuantity = 1;
let detailTab = "deskripsi";
let toastTimer = null;
let searchDebounce = null;
let compactView = false;
let ratingMin = 0;
let galleryIndex = 0;
let searchActive = -1;

const overlay = $("#overlay");
const cartDrawer = $("#cartDrawer");
const productModal = $("#productModal");
const compareModal = $("#compareModal");
const checkoutModal = $("#checkoutModal");
const ordersModal = $("#ordersModal");
const productGrid = $("#productGrid");
const searchInput = $("#searchInput");
const searchPopover = $("#searchPopover");

function persistAll() {
  writeStore("vendora-cart-v3", cart);
  writeStore("vendora-favorites-v3", favorites);
  writeStore("vendora-compare-v3", compareList);
  writeStore("vendora-voucher-v3", activeVoucher);
  writeStore("vendora-gift-wrap-v1", giftWrapEnabled);
  writeStore("vendora-orders-v1", savedOrders);
}
function getProduct(id) { return products.find(product => product.id === Number(id)); }
function cartEntries() {
  return Object.values(cart).map(line => ({ ...line, product: getProduct(line.id) })).filter(line => line.product);
}
function cartQuantity() { return cartEntries().reduce((sum, line) => sum + line.quantity, 0); }
function subtotal() { return cartEntries().reduce((sum, line) => sum + line.product.price * line.quantity, 0); }
function giftWrapCost() { return giftWrapEnabled && cartQuantity() > 0 ? 5000 : 0; }
function cartTotal(method = "reguler") { return Math.max(0, subtotal() - discountAmount()) + shippingCost(method) + giftWrapCost(); }
function discountAmount() {
  if (activeVoucher === "VENDORA10" && subtotal() > 0) return Math.min(Math.round(subtotal() * .1), 50000);
  if (activeVoucher === "HEMAT25" && subtotal() >= 250000) return 25000;
  return 0;
}
function shippingCost(method = "reguler") {
  if (subtotal() >= 250000) return 0;
  return method === "kilat" ? 25000 : 12000;
}
function saveRecentSearch(term) {
  const clean = term.trim();
  if (!clean) return;
  recentSearches = [clean, ...recentSearches.filter(item => item.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
  writeStore("vendora-searches-v3", recentSearches);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function updateCounts() {
  $("#favoriteCount").textContent = favorites.length; $("#favoriteCount").hidden = !favorites.length;
  $("#favoriteFilterCount").textContent = favorites.length;
  $("#cartCount").textContent = cartQuantity();
  $("#drawerCount").textContent = `${cartQuantity()} barang`;
  $("#compareCount").textContent = compareList.length;
  $("#compareTray").hidden = compareList.length === 0;
  $("#filterCount").textContent = Number($("#priceRange").value < MAX_PRICE) + Number($("#discountFilter").checked) + Number($("#categoryFilter").value !== "Semua") + Number(ratingMin > 0);
}

function renderCategories() {
  const rail = $("#categoryRail");
  const categories = [{ name: "Semua", image: "all.png", description: "Lihat seluruh katalog", count: products.length },
    ...categoryMeta.map(item => ({ ...item, count: products.filter(p => p.category === item.name).length }))];
  rail.innerHTML = categories.map(item => `
    <button type="button" class="category-card ${activeCategory === item.name ? "active" : ""}" data-category="${escapeHTML(item.name)}" aria-pressed="${activeCategory === item.name}" aria-label="Tampilkan ${escapeHTML(item.name === "Semua" ? "semua produk" : item.name)}, ${item.count} produk">
      <span class="category-card-copy"><b>${escapeHTML(item.name === "Semua" ? "Semua Produk" : item.name)}</b><small>${escapeHTML(item.description)}</small><span class="category-card-count">${item.count} produk</span></span>
      <img class="category-art" src="assets/categories/${escapeHTML(item.image)}" alt="" width="120" height="100" loading="lazy" draggable="false" />
    </button>`).join("");
  const select = $("#categoryFilter");
  select.innerHTML = `<option value="Semua">Semua kategori</option>` + categoryMeta.map(item => `<option value="${escapeHTML(item.name)}">${escapeHTML(item.name)}</option>`).join("");
  select.value = activeCategory;
}

function getVisibleProducts() {
  let list = [...products];
  if (activeCategory !== "Semua") list = list.filter(p => p.category === activeCategory);
  if (searchTerm) {
    const query = searchTerm.toLocaleLowerCase("id-ID");
    list = list.filter(p => `${p.name} ${p.category} ${p.description} ${p.material} ${p.tag}`.toLocaleLowerCase("id-ID").includes(query));
  }
  if (favoritesOnly) list = list.filter(p => favorites.includes(p.id));
  const maxPrice = Number($("#priceRange").value);
  list = list.filter(p => p.price <= maxPrice && p.rating >= ratingMin);
  if ($("#discountFilter").checked) list = list.filter(p => p.oldPrice && p.oldPrice > p.price);
  switch ($("#sortSelect").value) {
    case "rating": list.sort((a, b) => b.rating - a.rating); break;
    case "newest": list.sort((a, b) => b.id - a.id); break;
    case "price-low": list.sort((a, b) => a.price - b.price); break;
    case "price-high": list.sort((a, b) => b.price - a.price); break;
    case "name": list.sort((a, b) => a.name.localeCompare(b.name, "id")); break;
  }
  return list;
}
function activeFilterList() {
  const f = [];
  if (activeCategory !== "Semua") f.push([activeCategory, () => { activeCategory = "Semua"; $("#categoryFilter").value = "Semua"; }]);
  if (Number($("#priceRange").value) < MAX_PRICE) f.push([`Maks. ${rupiah(Number($("#priceRange").value))}`, () => { $("#priceRange").value = MAX_PRICE; updatePriceLabel(); }]);
  if (ratingMin > 0) f.push([`Rating ${String(ratingMin).replace(".", ",")}+`, () => { ratingMin = 0; $("#ratingFilter").value = "0"; }]);
  if ($("#discountFilter").checked) f.push(["Sedang diskon", () => { $("#discountFilter").checked = false; }]);
  if (favoritesOnly) f.push(["Favorit saya", () => { favoritesOnly = false; $("#favoritesOnly").setAttribute("aria-pressed", "false"); }]);
  return f;
}
function activeFilterMarkup() {
  return activeFilterList().map(([label], i) => `<span class="active-filter-pill">${escapeHTML(label)}<button data-remove-filter="${i}" aria-label="Hapus filter ${escapeHTML(label)}">×</button></span>`).join("");
}
const icon = (id, cls = "") => `<svg class="ic ${cls}"><use href="#i-${id}"/></svg>`;
const ratingText = value => String(value).replace(".", ",");
function productCard(product, index) {
  const favorite = favorites.includes(product.id), compared = compareList.includes(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const wide = index % 9 === 0 && !compactView;
  return `<article class="product-card${wide ? " is-wide" : ""}" data-detail="${product.id}" tabindex="0" aria-label="Lihat detail ${escapeHTML(product.name)}">
    <div class="product-image-wrap">
      <img src="${product.images[0]}" data-fallback="${product.fallbackImage}" alt="${escapeHTML(product.name)}" width="600" height="600" decoding="async" loading="${index < 4 ? "eager" : "lazy"}" />
      ${discount ? `<span class="product-badge">Hemat ${discount}%</span>` : ""}
      <button class="heart-button ${favorite ? "active" : ""}" data-action="favorite" data-id="${product.id}" aria-pressed="${favorite}" aria-label="${favorite ? "Hapus dari favorit" : "Simpan ke favorit"}">${icon("heart")}</button>
      <button class="compare-icon-button ${compared ? "active" : ""}" data-action="compare" data-id="${product.id}" aria-pressed="${compared}" aria-label="${compared ? "Hapus dari perbandingan" : "Tambah ke perbandingan"}">${icon("compare")}</button>
    </div>
    <div class="product-info">
      <div class="product-meta"><span>${escapeHTML(product.category)}</span><span>${product.code}</span></div>
      <span class="product-name">${escapeHTML(product.name)}</span>
      <span class="rating-line">${icon("star")}<b>${ratingText(product.rating)}</b><span>Stok ${product.stock}</span></span>
      <p class="product-description">${escapeHTML(product.description)}</p>
      <div class="price-row"><span class="product-price">${rupiah(product.price)}</span>${product.oldPrice ? `<span class="old-price">${rupiah(product.oldPrice)}</span>` : ""}</div>
      <div class="card-actions"><button class="quick-add" data-action="add" data-id="${product.id}">Tambah ke keranjang</button><button class="detail-link" data-action="quick-view" data-id="${product.id}">Detail</button></div>
    </div>
  </article>`;
}
function renderProducts() {
  const list = getVisibleProducts();
  const shown = list.slice(0, visibleLimit);
  productGrid.innerHTML = shown.map(productCard).join("");
  productGrid.classList.toggle("compact-grid", compactView);
  productGrid.hidden = list.length === 0;
  $("#emptyState").hidden = list.length !== 0;
  $("#catalogTitle").textContent = favoritesOnly ? "Favorit saya" : activeCategory === "Semua" ? "Semua produk" : activeCategory;
  $("#resultCount").textContent = searchTerm ? `${list.length} hasil untuk “${searchTerm}”` : `${list.length} produk`;
  $("#showingCount").textContent = list.length ? `Menampilkan ${shown.length} dari ${list.length} produk` : "";
  $("#showMore").hidden = shown.length >= list.length || list.length === 0;
  $("#activeFilters").innerHTML = activeFilterMarkup();
  updateCounts();
}
function updatePriceLabel() { $("#priceRangeLabel").textContent = rupiah(Number($("#priceRange").value)); }
function setCategory(category, scroll = true) {
  activeCategory = category;
  favoritesOnly = false;
  $("#favoritesOnly").setAttribute("aria-pressed", "false");
  $("#categoryFilter").value = category;
  visibleLimit = 16;
  renderCategories(); renderProducts();
  if (scroll) $("#produk").scrollIntoView({ behavior: "smooth", block: "start" });
}
function clearFilters() {
  activeCategory = "Semua"; favoritesOnly = false; searchTerm = ""; visibleLimit = 16;
  searchInput.value = "";
  $("#categoryFilter").value = "Semua";
  $("#priceRange").value = MAX_PRICE; ratingMin = 0; $("#ratingFilter").value = "0";
  $("#discountFilter").checked = false;
  $("#sortSelect").value = "featured";
  $("#favoritesOnly").setAttribute("aria-pressed", "false");
  updatePriceLabel(); renderCategories(); renderProducts(); searchPopover.hidden = true;
}

function saveFavorites() { writeStore("vendora-favorites-v3", favorites); }
function toggleFavorite(id) {
  id = Number(id);
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  saveFavorites(); renderProducts();
  if (currentProductId === id && productModal.classList.contains("open")) renderProductDetail(id);
  showToast(favorites.includes(id) ? "Produk disimpan ke favorit." : "Produk dihapus dari favorit.");
}
function addToCart(id, options = {}) {
  const product = getProduct(id);
  if (!product) return;
  const size = options.size || "";
  const color = options.color || product.colors?.[0]?.name || "";
  const key = `${product.id}|${size}|${color}`;
  const requested = Number(options.quantity || 1);
  const quantity = Number.isFinite(requested) ? Math.max(1, Math.min(20, Math.floor(requested))) : 1;
  const current = Number.isFinite(Number(cart[key]?.quantity)) ? Number(cart[key].quantity) : 0;
  const nextQuantity = Math.min(Math.max(1, Number(product.stock) || 99), current + quantity);
  if (nextQuantity <= current) { showToast("Jumlah sudah mencapai stok yang tersedia."); return; }
  if (cart[key]) cart[key].quantity = nextQuantity;
  else cart[key] = { key, id: product.id, quantity: nextQuantity, size, color };
  if (nextQuantity < current + quantity) showToast(`Jumlah disesuaikan dengan stok: ${nextQuantity} barang.`);
  persistAll(); renderCart(); updateCounts();
  showToast(`${product.name} ditambahkan ke keranjang.`);
}
function renderCart() {
  const entries = cartEntries();
  const qty = cartQuantity();
  const total = subtotal();
  $("#cartCount").textContent = qty;
  $("#drawerCount").textContent = `${qty} barang`;
  $("#cartSubtotal").textContent = rupiah(total);
  $("#cartDiscount").textContent = `−${rupiah(discountAmount())}`;
  $("#cartShipping").textContent = shippingCost() === 0 ? "Gratis" : rupiah(shippingCost());
  $("#cartTotal").textContent = rupiah(cartTotal());
  $("#giftWrap").checked = giftWrapEnabled;
  $("#giftWrapSummary").hidden = giftWrapCost() === 0;
  $("#discountRow").hidden = discountAmount() === 0;
  $("#cartFooter").hidden = entries.length === 0;
  $("#shippingProgress").hidden = entries.length === 0;
  const progress = Math.min(100, Math.round(total / 250000 * 100));
  $("#shippingBar").style.width = `${progress}%`;
  $("#shippingMessage").textContent = total >= 250000 ? "Ongkir gratis untuk belanja ini." : `Tambah ${rupiah(250000 - total)} lagi untuk gratis ongkir.`;
  $("#shippingTarget").textContent = total >= 250000 ? "Tercapai ✓" : rupiah(250000);
  if (!entries.length) {
    activeVoucher = ""; giftWrapEnabled = false; persistAll();
    $("#giftWrap").checked = false; $("#giftWrapSummary").hidden = true;
    $("#cartContent").innerHTML = `<div class="cart-empty"><svg class="ic big"><use href="#i-bag"/></svg><h3>Keranjangmu masih kosong.</h3><p>Produk yang kamu pilih akan muncul di sini. Yuk, temukan sesuatu yang kamu suka.</p><button data-action="continue-shopping">Mulai belanja</button></div>`;
    $("#voucherInput").value = "";
    return;
  }
  $("#cartContent").innerHTML = `<div class="cart-tools"><span>${entries.length} jenis produk · ${qty} barang</span><button data-action="clear-cart">Kosongkan keranjang</button></div>` + entries.map(line => `
    <div class="cart-item"><img src="${line.product.image}" data-fallback="${line.product.fallbackImage}" alt="${escapeHTML(line.product.name)}" />
      <div class="cart-item-info"><b>${escapeHTML(line.product.name)}</b><small>${escapeHTML(line.product.category)}${line.size ? ` · Ukuran ${escapeHTML(line.size)}` : ""}${line.color ? ` · ${escapeHTML(line.color)}` : ""}</small><span class="cart-item-price">${rupiah(line.product.price * line.quantity)}</span>
        <div class="quantity-control"><button data-action="decrease" data-key="${escapeHTML(line.key)}" aria-label="Kurangi jumlah">−</button><span>${line.quantity}</span><button data-action="increase" data-key="${escapeHTML(line.key)}" aria-label="Tambah jumlah">+</button></div>
      </div><button class="remove-item" data-action="remove" data-key="${escapeHTML(line.key)}" aria-label="Hapus ${escapeHTML(line.product.name)}">×</button>
    </div>`).join("");
  $("#voucherMessage").textContent = activeVoucher ? `Kode ${activeVoucher} sedang digunakan.` : "Masukkan kode VENDORA10 atau HEMAT25.";
  $("#voucherInput").value = activeVoucher;
}

function showOverlay() { overlay.classList.add("show"); document.body.classList.add("no-scroll"); }
function closeAll() {
  overlay.classList.remove("show");
  [cartDrawer, productModal, compareModal, checkoutModal, ordersModal].forEach(panel => { panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); });
  document.body.classList.remove("no-scroll");
}
function openCart() { closeAll(); renderCart(); showOverlay(); cartDrawer.classList.add("open"); cartDrawer.setAttribute("aria-hidden", "false"); }
function addRecent(id) {
  recentlyViewed = [Number(id), ...recentlyViewed.filter(item => Number(item) !== Number(id))].slice(0, 6);
  writeStore("vendora-recent-v3", recentlyViewed); renderRecent();
}
function openProduct(id) {
  const product = getProduct(id);
  if (!product) return;
  currentProductId = product.id;
  currentDetailOptions = { size: product.sizes?.[0] || "", color: product.colors?.[0]?.name || "" };
  detailQuantity = 1; detailTab = "deskripsi"; galleryIndex = 0;
  addRecent(product.id); renderProductDetail(product.id);
  closeAll(); showOverlay(); productModal.classList.add("open"); productModal.setAttribute("aria-hidden", "false");
}
function renderDetailTab(product) {
  if (detailTab === "spesifikasi") return `<div class="detail-tab-copy"><div class="detail-specs"><div><small>Kategori</small><b>${escapeHTML(product.category)}</b></div><div><small>Material</small><b>${escapeHTML(product.material)}</b></div><div><small>Kode produk</small><b>${product.code}</b></div><div><small>Varian</small><b>${product.sizes.length ? product.sizes.join(", ") : "Lihat pilihan warna"}</b></div></div>${renderSpecTable(product)}</div>`;
  return `<div class="detail-tab-copy"><p>${escapeHTML(product.description)}</p><p>Detail material dan karakter produk tercantum pada bagian spesifikasi.</p></div>`;
}
function galleryMarkup(p) {
  const n = p.images.length;
  const slides = p.images.map((src, i) => `<div class="gallery-slide"><img src="${src}" data-fallback="${p.fallbackImage}" alt="${escapeHTML(p.name)}, foto ${i + 1} dari ${n}" draggable="false" ${i ? 'loading="lazy"' : ""} /></div>`).join("");
  const dots = p.images.map((_, i) => `<button data-gallery-go="${i}" class="${i === galleryIndex ? "active" : ""}" aria-label="Foto ${i + 1}"></button>`).join("");
  const thumbs = p.images.map((src, i) => `<button data-gallery-go="${i}" class="${i === galleryIndex ? "active" : ""}" aria-label="Lihat foto ${i + 1}"><img src="${src}" data-fallback="${p.fallbackImage}" alt="" loading="lazy" /></button>`).join("");
  return `<div class="gallery-stage"><div class="gallery-track" id="galleryTrack" tabindex="0" role="group" aria-label="Galeri foto ${escapeHTML(p.name)}">${slides}</div>
    <button class="gallery-arrow prev" data-gallery="prev" aria-label="Foto sebelumnya">${icon("left")}</button><button class="gallery-arrow next" data-gallery="next" aria-label="Foto berikutnya">${icon("right")}</button>
    <span class="gallery-count" id="galleryCount">${galleryIndex + 1} / ${n}</span><button class="gallery-zoom" data-gallery="zoom">Perbesar</button></div>
    <div class="gallery-dots" id="galleryDots">${dots}</div><div class="gallery-thumbs" id="galleryThumbs">${thumbs}</div>`;
}
function renderProductDetail(id) {
  const product = getProduct(id);
  if (!product) return;
  const favorite = favorites.includes(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const sizes = product.sizes.length ? `<div class="option-group"><div class="option-heading"><span>Pilih ukuran</span><b>${escapeHTML(currentDetailOptions.size || "Pilih")}</b></div><div class="variant-options">${product.sizes.map(size => `<button class="variant-button ${currentDetailOptions.size === size ? "selected" : ""}" data-detail-size="${size}">${size}</button>`).join("")}</div></div>` : "";
  const colors = product.colors.length ? `<div class="option-group"><div class="option-heading"><span>Pilih warna</span><b>${escapeHTML(currentDetailOptions.color || "Warna saat ini")}</b></div><div class="variant-options">${product.colors.map(color => `<button class="color-swatch ${currentDetailOptions.color === color.name ? "selected" : ""}" style="background:${color.hex}" title="${escapeHTML(color.name)}" aria-label="${escapeHTML(color.name)}" data-detail-color="${escapeHTML(color.name)}"></button>`).join("")}</div></div>` : "";
  $("#productModalContent").innerHTML = `<div class="product-detail">
    <div class="detail-gallery">${galleryMarkup(product)}</div>
    <div class="detail-info"><span class="detail-category">${escapeHTML(product.category)}</span><h2>${escapeHTML(product.name)}</h2>
      <div class="detail-rating-line">${icon("star")}<b>${ratingText(product.rating)}</b><span>Stok tersisa ${product.stock} · ${product.code}</span></div>
      <p class="detail-description">${escapeHTML(product.description)}</p>
      <div class="detail-price-line"><b class="detail-price">${rupiah(product.price)}</b>${product.oldPrice ? `<span class="old-price">${rupiah(product.oldPrice)}</span><span class="product-badge">Hemat ${discount}%</span>` : ""}</div>
      <div class="detail-tabs" role="tablist"><button class="${detailTab === "deskripsi" ? "active" : ""}" data-detail-tab="deskripsi">Deskripsi</button><button class="${detailTab === "spesifikasi" ? "active" : ""}" data-detail-tab="spesifikasi">Spesifikasi</button></div>
      <div class="detail-tab-panel">${renderDetailTab(product)}</div>
      ${sizes}${colors}
      <div class="detail-quantity-row"><span>Jumlah</span><div class="quantity-control"><button data-action="detail-down" aria-label="Kurangi jumlah">−</button><span id="detailQuantity">${detailQuantity}</span><button data-action="detail-up" aria-label="Tambah jumlah">+</button></div></div>
      <div class="detail-actions"><button class="button button-primary" data-action="detail-add" data-id="${product.id}">Tambah ke keranjang</button><button class="detail-favorite ${favorite ? "active" : ""}" data-action="detail-favorite" data-id="${product.id}" aria-label="${favorite ? "Hapus dari favorit" : "Simpan ke favorit"}">${icon("heart")}</button></div>
      <div class="detail-share-row"><button data-action="copy-product" data-id="${product.id}">Salin info produk</button><button data-action="compare-from-detail" data-id="${product.id}">Bandingkan</button></div>
    </div></div>`;
  initGallery(product);
}
function initGallery(product) {
  const track = $("#galleryTrack"); if (!track) return;
  const n = product.images.length;
  const sync = () => {
    const i = Math.max(0, Math.min(n - 1, Math.round(track.scrollLeft / track.clientWidth)));
    galleryIndex = i;
    $$("#galleryDots button").forEach((b, k) => b.classList.toggle("active", k === i));
    $$("#galleryThumbs button").forEach((b, k) => b.classList.toggle("active", k === i));
    $("#galleryCount").textContent = `${i + 1} / ${n}`;
  };
  let raf = 0; track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
  requestAnimationFrame(() => { track.style.scrollBehavior = "auto"; track.scrollLeft = galleryIndex * track.clientWidth; track.style.scrollBehavior = ""; });
  let drag = null;
  track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = { x: e.clientX, left: track.scrollLeft, moved: 0, dx: 0, from: galleryIndex }; track.setPointerCapture(e.pointerId); track.classList.add("dragging"); });
  track.addEventListener("pointermove", e => { if (!drag) return; drag.dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(drag.dx)); track.scrollLeft = drag.left - drag.dx; });
  const end = () => {
    if (!drag) return;
    track.classList.remove("dragging");
    const far = Math.abs(drag.dx) > track.clientWidth * .15;
    galleryGo(drag.from + (far ? (drag.dx < 0 ? 1 : -1) : 0), false);
    track.dataset.dragged = drag.moved > 6 ? "1" : ""; drag = null;
  };
  track.addEventListener("pointerup", end); track.addEventListener("pointercancel", end);
  track.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); galleryGo(galleryIndex + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); galleryGo(galleryIndex - 1); } });
}
function galleryGo(i, wrap = true) {
  const track = $("#galleryTrack"); if (!track) return;
  const n = track.children.length; i = wrap ? (i + n) % n : Math.max(0, Math.min(n - 1, i));
  track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
}
function openLightbox(start) {
  const p = getProduct(currentProductId); let i = start;
  const box = document.createElement("div"); box.className = "zoom-view"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", `Foto ${p.name}`);
  const draw = () => { box.innerHTML = `<img src="${p.images[i]}" data-fallback="${p.fallbackImage}" alt="${escapeHTML(p.name)}, foto ${i + 1} dari ${p.images.length}" /><button class="zx" aria-label="Tutup">${icon("x")}</button><button class="zp" aria-label="Foto sebelumnya">${icon("left")}</button><button class="zn" aria-label="Foto berikutnya">${icon("right")}</button>`; };
  box.step = d => { i = (i + d + p.images.length) % p.images.length; draw(); };
  box.addEventListener("click", e => { if (e.target.closest(".zp")) box.step(-1); else if (e.target.closest(".zn")) box.step(1); else if (!e.target.matches("img")) box.remove(); });
  draw(); document.body.append(box); box.querySelector(".zx").focus();
}
function renderRecent() {
  const items = recentlyViewed.map(getProduct).filter(Boolean);
  $("#recentSection").hidden = items.length === 0;
  $("#recentGrid").innerHTML = items.map(product => `<button class="recent-card" data-recent="${product.id}"><img src="${product.image}" data-fallback="${product.fallbackImage}" alt="${escapeHTML(product.name)}" loading="lazy" /><span><b>${escapeHTML(product.name)}</b><small>${rupiah(product.price)}</small></span></button>`).join("");
}

function toggleCompare(id) {
  id = Number(id);
  if (compareList.includes(id)) compareList = compareList.filter(item => item !== id);
  else {
    if (compareList.length >= 4) { showToast("Kamu bisa membandingkan maksimal 4 produk."); return; }
    compareList.push(id);
  }
  writeStore("vendora-compare-v3", compareList); updateCounts(); renderProducts();
  showToast(compareList.includes(id) ? "Produk masuk daftar perbandingan." : "Produk dihapus dari perbandingan.");
}
function openCompare() {
  if (compareList.length < 2) { showToast("Pilih minimal 2 produk untuk dibandingkan."); return; }
  const items = compareList.map(getProduct).filter(Boolean);
  const rows = [
    ["Harga", product => rupiah(product.price)], ["Kategori", product => product.category],
    ["Kode produk", product => product.code], ["Material", product => product.material],
    ["Deskripsi", product => product.description]
  ];
  $("#compareContent").innerHTML = `<div class="compare-content"><h2>Lihat perbedaannya.</h2><div class="compare-table-wrap"><table class="compare-table"><tbody>
    <tr><th>Produk</th>${items.map(product => `<td><img src="${product.image}" data-fallback="${product.fallbackImage}" alt="${escapeHTML(product.name)}" /><span class="compare-product-name">${escapeHTML(product.name)}</span></td>`).join("")}</tr>
    ${rows.map(([label, getter]) => `<tr><th>${label}</th>${items.map(product => `<td>${escapeHTML(getter(product))}</td>`).join("")}</tr>`).join("")}
    <tr><th>Aksi</th>${items.map(product => `<td><button data-action="compare-detail" data-id="${product.id}">Lihat detail</button></td>`).join("")}</tr>
    </tbody></table></div></div>`;
  closeAll(); showOverlay(); compareModal.classList.add("open"); compareModal.setAttribute("aria-hidden", "false");
}

function renderSearchPopover() {
  const query = searchInput.value.trim().toLocaleLowerCase("id-ID");
  searchActive = -1;
  if (!query) {
    searchPopover.innerHTML = recentSearches.length
      ? `<div class="search-history-top"><span>Pencarian terakhir</span><button type="button" data-search-action="clear-history">Hapus riwayat</button></div>${recentSearches.map(t => `<button type="button" role="option" class="search-history-item" data-search-term="${escapeHTML(t)}">${icon("clock")}<span>${escapeHTML(t)}</span></button>`).join("")}`
      : `<div class="search-empty">Ketik nama produk atau kategori, misalnya “headphone”.</div>`;
    searchPopover.hidden = false; return;
  }
  const matches = products.filter(p => `${p.name} ${p.category} ${p.description}`.toLocaleLowerCase("id-ID").includes(query)).slice(0, 6);
  searchPopover.innerHTML = matches.length
    ? `<div class="search-popover-title">Produk yang cocok</div>${matches.map(p => `<button type="button" role="option" class="search-result" data-search-product="${p.id}"><img src="${p.images[0]}" data-fallback="${p.fallbackImage}" alt="" width="48" height="48" loading="lazy" /><span><b>${escapeHTML(p.name)}</b><small>${escapeHTML(p.category)} · ${rupiah(p.price)}</small></span></button>`).join("")}`
    : `<div class="search-empty">Tidak ada produk untuk “${escapeHTML(searchInput.value.trim())}”.</div>`;
  searchPopover.hidden = false;
}
function moveSearchActive(step) {
  const items = $$(".search-result, .search-history-item", searchPopover); if (!items.length) return;
  searchActive = (searchActive + step + items.length) % items.length;
  items.forEach((el, i) => el.classList.toggle("is-active", i === searchActive));
  items[searchActive].scrollIntoView({ block: "nearest" });
}
function runSearch(term = searchInput.value) {
  searchTerm = term.trim(); searchInput.value = searchTerm; visibleLimit = 16;
  if (searchTerm) saveRecentSearch(searchTerm);
  searchPopover.hidden = true; renderProducts();
  $("#produk").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openCheckout() {
  if (!cartEntries().length) { showToast("Keranjang masih kosong."); return; }
  const lines = cartEntries();
  const itemsSum = subtotal() - discountAmount();
  const shipping = shippingCost();
  const total = itemsSum + shipping + giftWrapCost();
  $("#checkoutContent").innerHTML = `<div class="checkout-content"><h2>Lengkapi informasi penerima.</h2><p class="checkout-intro">Periksa barang, pilih pengiriman, lalu simpan rincian pesanan.</p>
    <div class="checkout-summary">${lines.map(line => `<div><span>${escapeHTML(line.product.name)} × ${line.quantity}</span><b>${rupiah(line.product.price * line.quantity)}</b></div>`).join("")}${discountAmount() ? `<div><span>Diskon ${activeVoucher}</span><b>−${rupiah(discountAmount())}</b></div>` : ""}<div class="checkout-shipping-line"><span>Pengiriman</span><b>${shipping ? rupiah(shipping) : "Gratis"}</b></div>${giftWrapCost() ? `<div class="checkout-gift-line"><span>Bungkus hadiah</span><b>${rupiah(giftWrapCost())}</b></div>` : ""}<div class="checkout-total"><span>Total</span><b>${rupiah(total)}</b></div></div>
    <form class="checkout-form" id="checkoutForm">
      <div class="form-field"><label for="buyerName">Nama penerima</label><input id="buyerName" name="buyerName" required maxlength="70" placeholder="Nama penerima" /></div>
      <div class="form-field"><label for="buyerCity">Kota / Kabupaten</label><input id="buyerCity" name="buyerCity" required placeholder="Kota tujuan" /></div>
      <div class="form-field"><label for="shippingMethod">Pengiriman</label><select id="shippingMethod" name="shippingMethod"><option value="reguler">Reguler · Rp12.000</option><option value="kilat">Kilat · Rp25.000</option></select></div>
      <button class="button button-primary" type="submit">Simpan rincian pesanan</button>
    </form></div>`;
  closeAll(); showOverlay(); checkoutModal.classList.add("open"); checkoutModal.setAttribute("aria-hidden", "false");
}
function finishOrder(form) {
  const name = form.elements.buyerName.value.trim();
  const city = form.elements.buyerCity.value.trim();
  const method = form.elements.shippingMethod.value;
  const shipping = shippingCost(method);
  const total = Math.max(0, subtotal() - discountAmount()) + shipping + giftWrapCost();
  const orderCode = `VDR-${Date.now().toString().slice(-7)}`;
  const orderItems = cartEntries().map(line => ({ id: line.id, name: line.product.name, quantity: line.quantity, price: line.product.price, size: line.size || "", color: line.color || "" }));
  savedOrders = [{ code: orderCode, date: new Date().toISOString(), city, total, shippingMethod: method, items: orderItems }, ...savedOrders].slice(0, 20);
  writeStore("vendora-orders-v1", savedOrders);
  $("#checkoutContent").innerHTML = `<div class="order-success"><div class="success-icon"><svg class="ic"><use href="#i-check"/></svg></div><h2>Terima kasih, ${escapeHTML(name)}.</h2><p>Rincian pesanan untuk ${escapeHTML(city)} sudah disimpan. Gunakan nomor referensi ini untuk membuka kembali detailnya.</p><div class="order-code">Nomor referensi<br /><b id="orderCodeText">${orderCode}</b><br /><br />Total pesanan<br /><b>${rupiah(total)}</b></div><button class="button button-outline" id="copyOrderCode">Salin nomor referensi</button><button class="button button-primary" id="viewOrderHistory">Lihat riwayat pesanan</button></div>`;
  cart = {}; activeVoucher = ""; giftWrapEnabled = false; persistAll(); renderCart(); updateCounts();
  $("#copyOrderCode").addEventListener("click", () => copyText(orderCode, "Nomor referensi disalin."));
  $("#viewOrderHistory").addEventListener("click", openOrders);
}
function renderOrders() {
  const target = $("#ordersContent");
  if (!savedOrders.length) {
    target.innerHTML = `<div class="orders-empty"><div class="success-icon"><svg class="ic"><use href="#i-receipt"/></svg></div><h2>Belum ada pesanan.</h2><p>Pesanan yang kamu simpan akan muncul di sini.</p><button class="button button-primary" id="ordersBrowse">Jelajahi produk</button></div>`;
    $("#ordersBrowse").addEventListener("click", () => { closeAll(); $("#produk").scrollIntoView({behavior:"smooth"}); });
    return;
  }
  target.innerHTML = `<div class="orders-list">${savedOrders.map(order => `<article class="saved-order"><div class="saved-order-head"><div><span class="saved-date">${new Date(order.date).toLocaleDateString("id-ID", { day:"2-digit", month:"long", year:"numeric" })}</span><b>${order.code}</b></div><strong>${rupiah(order.total)}</strong></div><p>${order.items.length} jenis barang · Tujuan ${escapeHTML(order.city)}</p><div class="saved-order-items">${order.items.map(item => `<span>${escapeHTML(item.name)} × ${item.quantity}</span>`).join("")}</div></article>`).join("")}</div>`;
}
function openOrders() {
  renderOrders(); closeAll(); showOverlay(); ordersModal.classList.add("open"); ordersModal.setAttribute("aria-hidden", "false");
}
async function copyText(value, successMessage) {
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
    else {
      const helper = document.createElement("textarea"); helper.value = value; helper.style.position = "fixed"; helper.style.opacity = "0"; document.body.append(helper); helper.select(); document.execCommand("copy"); helper.remove();
    }
    showToast(successMessage);
  } catch { showToast("Tidak dapat menyalin di browser ini."); }
}

// Kategori, katalog, urutan, filter, dan tata letak.
$("#categoryRail").addEventListener("click", event => { const button = event.target.closest("[data-category]"); if (button) setCategory(button.dataset.category); });
$("#categoryFilter").addEventListener("change", event => setCategory(event.target.value, false));
$("#sortSelect").addEventListener("change", () => { visibleLimit = 16; renderProducts(); });
$("#filterToggle").addEventListener("click", () => { const panel = $("#filterPanel"); panel.hidden = !panel.hidden; $("#filterToggle").setAttribute("aria-expanded", String(!panel.hidden)); });
$("#ratingFilter").addEventListener("change", event => { ratingMin = Number(event.target.value); visibleLimit = 16; renderProducts(); });
["priceRange", "discountFilter"].forEach(id => $(`#${id}`).addEventListener("input", () => { visibleLimit = 16; if (id === "priceRange") updatePriceLabel(); renderProducts(); }));
$("#resetFilters").addEventListener("click", clearFilters);
$("#clearAllFilters").addEventListener("click", clearFilters);
$("#showMore").addEventListener("click", () => { visibleLimit += 16; renderProducts(); });
$("#favoritesOnly").addEventListener("click", () => { favoritesOnly = !favoritesOnly; activeCategory = "Semua"; $("#categoryFilter").value = "Semua"; $("#favoritesOnly").setAttribute("aria-pressed", String(favoritesOnly)); renderCategories(); renderProducts(); });
$("#favoriteShortcut").addEventListener("click", () => { favoritesOnly = true; activeCategory = "Semua"; $("#favoritesOnly").setAttribute("aria-pressed", "true"); renderCategories(); renderProducts(); $("#produk").scrollIntoView({ behavior: "smooth" }); });
$("#mobileFavorite").addEventListener("click", () => $("#favoriteShortcut").click());
$("#viewToggle").addEventListener("click", () => { compactView = !compactView; productGrid.classList.toggle("compact-grid", compactView); $("#viewToggle").setAttribute("aria-pressed", String(compactView)); showToast(compactView ? "Tampilan ringkas diaktifkan." : "Tampilan normal diaktifkan."); });
$("#activeFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-filter]"); if (!button) return;
  const filters = [];
  if (activeCategory !== "Semua") filters.push(() => { activeCategory = "Semua"; $("#categoryFilter").value = "Semua"; });
  if (Number($("#priceRange").value) < MAX_PRICE) filters.push(() => { $("#priceRange").value = MAX_PRICE; updatePriceLabel(); });
  if (ratingMin > 0) filters.push(() => { ratingMin = 0; $("#ratingFilter").value = "0"; });
  if ($("#discountFilter").checked) filters.push(() => { $("#discountFilter").checked = false; });
  if (favoritesOnly) filters.push(() => { favoritesOnly = false; $("#favoritesOnly").setAttribute("aria-pressed", "false"); });
  filters[Number(button.dataset.removeFilter)]?.(); renderCategories(); renderProducts();
});

// Pencarian, saran otomatis, dan riwayat pencarian.
$("#searchForm").addEventListener("click", event => {
  if (window.matchMedia("(max-width: 560px)").matches && event.target === $("#searchForm")) searchInput.focus();
});
$("#searchForm").addEventListener("submit", event => { event.preventDefault(); runSearch(); });
searchInput.addEventListener("input", () => {
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => { searchTerm = searchInput.value.trim(); visibleLimit = 16; renderProducts(); renderSearchPopover(); }, 160);
});
searchInput.addEventListener("keydown", event => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); if (searchPopover.hidden) renderSearchPopover(); moveSearchActive(event.key === "ArrowDown" ? 1 : -1); }
  else if (event.key === "Enter" && searchActive >= 0) { event.preventDefault(); $$(".search-result, .search-history-item", searchPopover)[searchActive]?.click(); }
  else if (event.key === "Escape") { searchPopover.hidden = true; searchActive = -1; }
});
searchInput.addEventListener("focus", renderSearchPopover);
searchPopover.addEventListener("click", event => {
  const productButton = event.target.closest("[data-search-product]");
  const termButton = event.target.closest("[data-search-term]");
  if (event.target.closest('[data-search-action="clear-history"]')) { recentSearches = []; writeStore("vendora-searches-v3", []); renderSearchPopover(); return; }
  if (productButton) { const product = getProduct(productButton.dataset.searchProduct); if (product) { runSearch(product.name); openProduct(product.id); } return; }
  if (termButton) { runSearch(termButton.dataset.searchTerm); return; }
});
document.addEventListener("click", event => { if (!event.target.closest(".search-box")) searchPopover.hidden = true; });
$("#promoCta").addEventListener("click", () => setCategory("Rumah Tangga"));

// Kartu produk, favorit, quick view, tambah ke keranjang, dan bandingkan.
productGrid.addEventListener("click", event => {
  const action = event.target.closest("[data-action]");
  if (action) {
    event.preventDefault(); event.stopPropagation();
    const id = Number(action.dataset.id);
    if (action.dataset.action === "favorite") toggleFavorite(id);
    if (action.dataset.action === "add") addToCart(id);
    if (action.dataset.action === "quick-view") openProduct(id);
    if (action.dataset.action === "compare") toggleCompare(id);
    return;
  }
  const card = event.target.closest("[data-detail]"); if (card) openProduct(card.dataset.detail);
});
productGrid.addEventListener("keydown", event => { if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-card")) { event.preventDefault(); openProduct(event.target.dataset.detail); } });

// Detail produk, varian, zoom gambar, tab, dan tombol berbagi.
$("#productModalContent").addEventListener("click", event => {
  const go = event.target.closest("[data-gallery-go]");
  if (go) { galleryGo(Number(go.dataset.galleryGo)); return; }
  const gal = event.target.closest("[data-gallery]");
  if (gal) { const t = gal.dataset.gallery; if (t === "prev") galleryGo(galleryIndex - 1); if (t === "next") galleryGo(galleryIndex + 1); if (t === "zoom") openLightbox(galleryIndex); return; }
  if (event.target.closest(".gallery-slide img")) { if ($("#galleryTrack").dataset.dragged === "1") { $("#galleryTrack").dataset.dragged = ""; return; } openLightbox(galleryIndex); return; }
  const size = event.target.closest("[data-detail-size]");
  if (size) { currentDetailOptions.size = size.dataset.detailSize; renderProductDetail(currentProductId); return; }
  const color = event.target.closest("[data-detail-color]");
  if (color) { currentDetailOptions.color = color.dataset.detailColor; renderProductDetail(currentProductId); return; }
  const tab = event.target.closest("[data-detail-tab]");
  if (tab) { detailTab = tab.dataset.detailTab; renderProductDetail(currentProductId); return; }
  const action = event.target.closest("[data-action]"); if (!action) return;
  const type = action.dataset.action;
  if (type === "detail-up") { detailQuantity = Math.min(20, detailQuantity + 1); $("#detailQuantity").textContent = detailQuantity; }
  if (type === "detail-down") { detailQuantity = Math.max(1, detailQuantity - 1); $("#detailQuantity").textContent = detailQuantity; }
  if (type === "detail-add") { addToCart(currentProductId, { ...currentDetailOptions, quantity: detailQuantity }); closeAll(); }
  if (type === "detail-favorite") toggleFavorite(currentProductId);
  if (type === "copy-product") { const product = getProduct(currentProductId); copyText(`${product.name} — ${rupiah(product.price)} | VENDORA`, "Info produk disalin."); }
  if (type === "compare-from-detail") { toggleCompare(currentProductId); }
});

// Keranjang.
document.body.addEventListener("click", event => {
  const action = event.target.closest("[data-action]"); if (!action) return;
  const type = action.dataset.action;
  if (type === "continue-shopping") { closeAll(); $("#produk").scrollIntoView({ behavior: "smooth" }); }
  if (type === "increase" || type === "decrease") {
    const line = cart[action.dataset.key]; if (!line) return;
    if (type === "increase") {
      const product = getProduct(line.id);
      if (product && line.quantity >= product.stock) { showToast("Jumlah sudah mencapai stok yang tersedia."); return; }
      line.quantity += 1;
    } else {
      line.quantity -= 1;
    }
    if (line.quantity <= 0) delete cart[action.dataset.key];
    persistAll(); renderCart(); updateCounts();
  }
  if (type === "remove") { delete cart[action.dataset.key]; persistAll(); renderCart(); updateCounts(); showToast("Produk dihapus dari keranjang."); }
  if (type === "clear-cart") { cart = {}; activeVoucher = ""; persistAll(); renderCart(); updateCounts(); showToast("Keranjang dikosongkan."); }
});
$("#openCart").addEventListener("click", openCart);
$("#mobileCart").addEventListener("click", openCart);
$("#openOrders").addEventListener("click", openOrders);
$$('[data-open-orders]').forEach(button => button.addEventListener("click", openOrders));
$("#giftWrap").addEventListener("change", event => { giftWrapEnabled = event.target.checked; persistAll(); renderCart(); updateCounts(); });
$("#checkoutButton").addEventListener("click", openCheckout);
$("#voucherForm").addEventListener("submit", event => {
  event.preventDefault(); const code = $("#voucherInput").value.trim().toUpperCase();
  if (code === "VENDORA10" && subtotal() > 0) { activeVoucher = code; showToast("Diskon 10% berhasil digunakan!"); }
  else if (code === "HEMAT25" && subtotal() >= 250000) { activeVoucher = code; showToast("Potongan Rp25.000 berhasil digunakan!"); }
  else { activeVoucher = ""; $("#voucherMessage").textContent = "Kode tidak berlaku atau minimum belanja belum tercapai."; showToast("Kode promo belum dapat digunakan."); }
  persistAll(); renderCart(); updateCounts();
});
$("#checkoutContent").addEventListener("change", event => {
  if (event.target.id !== "shippingMethod") return;
  const shipping = shippingCost(event.target.value);
  const total = Math.max(0, subtotal() - discountAmount()) + shipping + giftWrapCost();
  const summary = $(".checkout-summary", $("#checkoutContent"));
  const shippingLine = summary?.querySelector(".checkout-shipping-line b");
  const totalLine = summary?.querySelector(".checkout-total b");
  if (shippingLine) shippingLine.textContent = shipping ? rupiah(shipping) : "Gratis";
  if (totalLine) totalLine.textContent = rupiah(total);
});
$("#checkoutContent").addEventListener("submit", event => { if (event.target.id !== "checkoutForm") return; event.preventDefault(); if (event.target.reportValidity()) finishOrder(event.target); });

// Perbandingan dan riwayat.
$("#compareButton").addEventListener("click", openCompare);
$("#clearCompare").addEventListener("click", () => { compareList = []; persistAll(); renderProducts(); showToast("Daftar perbandingan dikosongkan."); });
$("#compareContent").addEventListener("click", event => { const button = event.target.closest('[data-action="compare-detail"]'); if (button) openProduct(button.dataset.id); });
$("#recentGrid").addEventListener("click", event => { const card = event.target.closest("[data-recent]"); if (card) openProduct(card.dataset.recent); });
$("#clearRecent").addEventListener("click", () => { recentlyViewed = []; writeStore("vendora-recent-v3", []); renderRecent(); showToast("Riwayat produk dihapus."); });

// Tema gelap/terang dan navigasi.
function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#themeToggle use").setAttribute("href", dark ? "#i-sun" : "#i-moon");
  $("#themeToggle").setAttribute("aria-label", dark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#0a1830" : "#0f2747");
  writeStore("vendora-theme-v3", dark ? "dark" : "light");
}
applyTheme(readStore("vendora-theme-v3", "light") === "dark");
$("#themeToggle").addEventListener("click", () => { const next = document.documentElement.dataset.theme !== "dark"; applyTheme(next); showToast(next ? "Tema gelap aktif." : "Tema terang aktif."); });
$("#mobileMenu").addEventListener("click", () => {
  const nav = $("#mobileNav");
  const opening = nav.hidden;
  nav.hidden = !opening;
  nav.classList.toggle("open", opening);
  $("#mobileMenu").setAttribute("aria-expanded", String(opening));
});
$$("#mobileNav a").forEach(link => link.addEventListener("click", () => { $("#mobileNav").hidden = true; $("#mobileNav").classList.remove("open"); }));
$$(".desktop-nav a").forEach(link => link.addEventListener("click", () => { $$(".desktop-nav a").forEach(item => item.classList.remove("active")); link.classList.add("active"); }));
$$("[data-close]").forEach(button => button.addEventListener("click", closeAll));
overlay.addEventListener("click", closeAll);
document.addEventListener("keydown", event => {
  const zv = $(".zoom-view");
  if (zv && event.key === "Escape") { zv.remove(); return; }
  if (zv && (event.key === "ArrowRight" || event.key === "ArrowLeft")) { zv.step(event.key === "ArrowRight" ? 1 : -1); return; }
  if (event.key === "Escape") { closeAll(); toggleHelp(false); searchPopover.hidden = true; $("#mobileNav").hidden = true; $("#mobileNav").classList.remove("open"); $("#mobileMenu").setAttribute("aria-expanded", "false"); }
  if ((event.key === "/" || (event.ctrlKey && event.key.toLowerCase() === "k")) && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) { event.preventDefault(); searchInput.focus(); }
});
$("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => $("#backToTop").classList.toggle("visible", window.scrollY > 600), { passive: true });
// Pusat bantuan: FAQ interaktif. Jawaban disusun dari daftar di bawah, bukan dari petugas atau layanan AI.
const helpFab = $("#helpFab"), helpPanel = $("#helpPanel");
const helpTopics = ["Semua", "Belanja", "Promo", "Pengiriman", "Pesanan"];
const faq = [
  { t: "Belanja", q: "Bagaimana cara belanja?", a: "Pilih produk, buka detailnya, tentukan ukuran atau warna jika ada, lalu tekan Tambah ke keranjang. Jumlah barang bisa diubah di panel keranjang." },
  { t: "Belanja", q: "Bagaimana cara membandingkan produk?", a: "Tekan ikon panah ganda di pojok foto produk. Pilih 2 sampai 4 produk, lalu tekan Bandingkan di bagian bawah layar." },
  { t: "Belanja", q: "Bagaimana menyimpan produk favorit?", a: "Tekan ikon hati pada kartu atau halaman detail. Daftar favorit bisa dibuka lewat ikon hati di bagian atas halaman." },
  { t: "Promo", q: "Kode promo apa yang tersedia?", a: "VENDORA10 memotong 10% dengan potongan maksimal Rp50.000. HEMAT25 memotong Rp25.000 untuk belanja mulai Rp250.000. Masukkan kodenya di panel keranjang." },
  { t: "Promo", q: "Kapan gratis ongkir?", a: "Belanja dengan subtotal mulai Rp250.000 gratis ongkir. Bilah di panel keranjang menunjukkan sisa belanja yang dibutuhkan." },
  { t: "Pengiriman", q: "Berapa biaya pengiriman?", a: "Reguler Rp12.000 dan Kilat Rp25.000. Biaya ini gratis bila subtotal belanja mencapai Rp250.000." },
  { t: "Pesanan", q: "Di mana riwayat pesanan saya?", a: () => savedOrders.length ? "Buka ikon riwayat di bagian atas halaman atau tautan Riwayat pesanan di footer. Rincian tersimpan di browser ini." : "Belum ada rincian pesanan tersimpan. Setelah kamu menyimpan rincian dari checkout, pesanan muncul di Riwayat pesanan." },
  { t: "Pesanan", q: "Apakah checkout langsung membayar?", a: "Belum. Checkout saat ini hanya menyimpan rincian pesanan di browser ini. Pembayaran dan pengiriman belum tersambung ke sistem toko." }
];
let helpTopic = "Semua", helpOpened = false;
const answerText = item => typeof item.a === "function" ? item.a() : item.a;
function renderHelpList() {
  const q = $("#helpSearchInput").value.trim().toLocaleLowerCase("id-ID");
  $("#helpTopics").innerHTML = helpTopics.map(t => `<button type="button" role="tab" aria-selected="${t === helpTopic}" class="${t === helpTopic ? "active" : ""}" data-help-topic="${t}">${t}</button>`).join("");
  const list = faq.filter(f => (helpTopic === "Semua" || f.t === helpTopic) && (!q || `${f.q} ${answerText(f)}`.toLocaleLowerCase("id-ID").includes(q)));
  $("#helpFaq").innerHTML = list.length ? list.map(f => `<button type="button" class="faq-item" data-faq="${faq.indexOf(f)}">${escapeHTML(f.q)}</button>`).join("") : `<div class="help-empty"><b>Topik tidak ditemukan</b><span>Coba kata kunci lain, misalnya ongkir, promo, atau pesanan.</span></div>`;
}
function addChatMessage(text, type) {
  const bubble = document.createElement("div"); bubble.className = `chat-bubble ${type}`; bubble.textContent = text;
  $("#chatMessages").append(bubble); $("#helpBody").scrollTop = $("#helpBody").scrollHeight;
}
function findAnswer(question) {
  const words = question.toLocaleLowerCase("id-ID").split(/\W+/).filter(w => w.length > 2);
  let best = null, score = 0;
  faq.forEach(f => { const hay = `${f.q} ${answerText(f)}`.toLocaleLowerCase("id-ID"); const sc = words.filter(w => hay.includes(w)).length; if (sc > score) { score = sc; best = f; } });
  return best ? answerText(best) : "Belum ada jawaban untuk itu. Coba kata kunci seperti ongkir, kode promo, favorit, atau riwayat pesanan.";
}
function ask(question) { addChatMessage(question, "user"); setTimeout(() => addChatMessage(findAnswer(question), "bot"), 200); }
function toggleHelp(open = !helpPanel.classList.contains("open")) {
  helpPanel.classList.toggle("open", open); helpPanel.setAttribute("aria-hidden", String(!open)); helpFab.setAttribute("aria-expanded", String(open));
  if (open) { helpOpened = true; $("#helpBadge").hidden = true; $("#helpSearchInput").focus(); }
}
addChatMessage("Halo, ini pusat bantuan VENDORA. Pilih pertanyaan di bawah atau ketik kata kunci. Jawabannya diambil dari daftar pertanyaan umum, bukan dari percakapan dengan petugas.", "bot");
renderHelpList();
helpFab.addEventListener("click", () => toggleHelp());
$("#closeHelp").addEventListener("click", () => toggleHelp(false));
$$("[data-open-help]").forEach(b => b.addEventListener("click", () => toggleHelp(true)));
$("#helpTopics").addEventListener("click", e => { const b = e.target.closest("[data-help-topic]"); if (b) { helpTopic = b.dataset.helpTopic; renderHelpList(); } });
$("#helpFaq").addEventListener("click", e => { const b = e.target.closest("[data-faq]"); if (b) ask(faq[Number(b.dataset.faq)].q); });
$("#helpSearch").addEventListener("submit", e => e.preventDefault());
$("#helpSearchInput").addEventListener("input", renderHelpList);
$("#chatForm").addEventListener("submit", e => { e.preventDefault(); const input = $("#chatInput"); const q = input.value.trim(); if (!q) return; input.value = ""; ask(q); });

// Inisialisasi katalog.
renderCategories();
updatePriceLabel();
renderProducts();
renderCart();
renderRecent();
updateCounts();

$("#factProducts").textContent = products.length;
// Tandai menu sesuai bagian yang sedang dilihat.
(() => {
  const links = $$(".desktop-nav a");
  const sections = ["beranda", "kategori", "produk", "promo", "tentang"].map(id => document.getElementById(id)).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(entries => {
    const hit = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    const id = window.scrollY < 260 ? "beranda" : hit?.target.id;
    if (id) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
  }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .2, .5] });
  sections.forEach(sec => io.observe(sec));
  window.addEventListener("scroll", () => { if (window.scrollY < 260) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#beranda")); }, { passive: true });
})();

// Motion polish: reveal sections on scroll and gently stagger dynamic cards.
(() => {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const header = $('.site-header');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  if (reduceMotion) return;

  document.documentElement.classList.add('motion-ready');
  if (!('IntersectionObserver' in window)) return;

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const prepareReveal = () => {
    $$('.hero-content,.hero-visual,.section-heading,.catalog-head,.promo-copy,.promo-image,.newsletter-section>div,.site-footer .footer-main>div').forEach((el, index) => {
      if (el.dataset.motionReady) return;
      el.dataset.motionReady = '1';
      el.classList.add('reveal');
      if (index % 4 === 1) el.classList.add('reveal-scale');
      revealObserver.observe(el);
    });
  };

  const prepareStagger = root => {
    if (!root) return;
    [...root.children].forEach((el, index) => {
      if (el.dataset.motionReady) return;
      el.dataset.motionReady = '1';
      el.classList.add('stagger-item');
      el.style.setProperty('--stagger', `${Math.min(index % 8, 7) * 55}ms`);
      revealObserver.observe(el);
    });
  };

  prepareReveal();
  prepareStagger($('#categoryRail'));
  prepareStagger($('#productGrid'));
  prepareStagger($('#recentGrid'));

  const mutationObserver = new MutationObserver(records => {
    const targets = new Set(records.map(record => record.target));
    targets.forEach(target => {
      if (target.id === 'categoryRail' || target.id === 'productGrid' || target.id === 'recentGrid') prepareStagger(target);
    });
  });
  ['categoryRail', 'productGrid', 'recentGrid'].forEach(id => {
    const node = document.getElementById(id);
    if (node) mutationObserver.observe(node, { childList: true });
  });
})();


// Signature pointer interactions: subtle spotlight and a global reading-progress line.
(() => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty('--scroll-progress', max > 0 ? String(window.scrollY / max) : '0');
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  if (reduced || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
  const bindSpotlight = (selector, xName='--pointer-x', yName='--pointer-y') => {
    document.querySelectorAll(selector).forEach(el => {
      if (el.dataset.spotlightBound) return;
      el.dataset.spotlightBound='1';
      el.addEventListener('pointermove', event => {
        const rect=el.getBoundingClientRect();
        el.style.setProperty(xName, `${event.clientX-rect.left}px`);
        el.style.setProperty(yName, `${event.clientY-rect.top}px`);
      }, {passive:true});
      el.addEventListener('pointerleave', () => {el.style.setProperty(xName,'50%');el.style.setProperty(yName,'50%');}, {passive:true});
    });
  };
  bindSpotlight('.product-card');
  bindSpotlight('.hero-visual','--spot-x','--spot-y');
  const grid=document.getElementById('productGrid');
  if(grid && 'MutationObserver' in window) new MutationObserver(()=>bindSpotlight('.product-card')).observe(grid,{childList:true});
})();
