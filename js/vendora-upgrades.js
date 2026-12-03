/*
 * VENDORA ULTIMATE — Local prototype enhancements
 * Customer profile, product reviews, richer checkout/orders,
 * local admin CRUD, inventory and custom promo management.
 * This file intentionally does not pretend to provide server auth or payments.
 */
(() => {
  const $v = (s, r = document) => r.querySelector(s);
  const $$v = (s, r = document) => [...r.querySelectorAll(s)];
  const readV = (key, fallback) => {
    try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
    catch { return fallback; }
  };
  const writeV = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  };
  const escV = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const moneyV = value => rupiah(Math.max(0, Number(value) || 0));
  const todayV = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
  const uidV = prefix => `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  const STORE = {
    profile: "vendora-profile-local-v1",
    reviews: "vendora-reviews-local-v1",
    productOverrides: "vendora-admin-product-overrides-v1",
    addedProducts: "vendora-admin-added-products-v1",
    deletedProducts: "vendora-admin-deleted-products-v1",
    promotions: "vendora-admin-promotions-v1",
    orders: "vendora-orders-v1"
  };

  let profile = readV(STORE.profile, { name: "", email: "", phone: "", address: "", city: "", postalCode: "" });
  let reviews = readV(STORE.reviews, {});
  let productOverrides = readV(STORE.productOverrides, {});
  let addedProducts = readV(STORE.addedProducts, []);
  let deletedProducts = readV(STORE.deletedProducts, []);
  let promotions = readV(STORE.promotions, []);
  let adminTab = "ringkasan";
  let productSearchAdmin = "";
  let orderSearchAdmin = "";
  let editingProductId = null;
  let latestOrderCode = "";

  const statuses = ["Menunggu konfirmasi", "Diproses", "Dikemas", "Dikirim", "Selesai", "Dibatalkan"];
  const paymentNames = {
    cod: "Bayar di tempat (simulasi)",
    transfer: "Transfer bank (simulasi)",
    qris: "QRIS (simulasi)"
  };
  const baseDiscountAmount = discountAmount;

  // Restore local admin changes before users interact with the catalog.
  function applyLocalCatalogChanges() {
    if (!Array.isArray(addedProducts)) addedProducts = [];
    if (!Array.isArray(deletedProducts)) deletedProducts = [];
    for (const item of addedProducts) {
      if (!item || !Number.isFinite(Number(item.id)) || products.some(p => p.id === Number(item.id))) continue;
      products.push({ ...item, id: Number(item.id), images: Array.isArray(item.images) && item.images.length ? item.images : [item.fallbackImage || "assets/categories/all.png"], sizes: item.sizes || [], colors: item.colors || [] });
    }
    for (const id of deletedProducts) {
      const index = products.findIndex(p => p.id === Number(id));
      if (index >= 0) products.splice(index, 1);
    }
    Object.entries(productOverrides || {}).forEach(([id, changes]) => {
      const p = products.find(item => item.id === Number(id));
      if (!p || !changes || typeof changes !== "object") return;
      ["name", "price", "oldPrice", "description", "stock", "tag", "rating", "material"].forEach(key => {
        if (Object.prototype.hasOwnProperty.call(changes, key)) p[key] = changes[key];
      });
      p.image = p.images?.[0] || p.fallbackImage;
    });
  }
  applyLocalCatalogChanges();
  if (!Array.isArray(reviews)) reviews = {};
  if (!Array.isArray(promotions)) promotions = [];

  function getCustomPromotion(code) {
    const key = String(code || "").trim().toUpperCase();
    return promotions.find(p => p.code === key && p.active !== false && (!p.expires || p.expires >= todayV()));
  }
  discountAmount = function () {
    const promo = getCustomPromotion(activeVoucher);
    if (promo && subtotal() >= Number(promo.minimum || 0)) {
      const raw = promo.type === "percent" ? subtotal() * Number(promo.value) / 100 : Number(promo.value);
      return Math.min(subtotal(), Math.max(0, Math.round(raw)));
    }
    return baseDiscountAmount();
  };

  function saveProfile() { writeV(STORE.profile, profile); }
  function setToast(message) {
    if (typeof showToast === "function") showToast(message);
  }
  function setModalOpen(element) {
    if (typeof closeAll === "function") closeAll();
    if (typeof showOverlay === "function") showOverlay();
    element.classList.add("open");
    element.setAttribute("aria-hidden", "false");
  }

  // Patch the shared close routine so add-on dialogs follow the original overlay behavior.
  const originalCloseAll = closeAll;
  closeAll = function () {
    originalCloseAll();
    [accountModal, adminModal].forEach(modal => {
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
  };

  // Add a compact customer-profile entry beside the existing utility icons.
  const headerRight = $v(".header-right");
  if (headerRight && !$v("#openAccount")) {
    const accountButton = document.createElement("button");
    accountButton.className = "icon-button account-shortcut";
    accountButton.id = "openAccount";
    accountButton.type = "button";
    accountButton.setAttribute("aria-label", "Profil lokal");
    accountButton.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M4.8 20c.7-3.4 3.2-5.2 7.2-5.2s6.5 1.8 7.2 5.2"/></svg>';
    const ordersButton = $v("#openOrders", headerRight);
    headerRight.insertBefore(accountButton, ordersButton || null);
  }
  const footerHelp = $v(".footer-column:last-child");
  if (footerHelp && !$v("#openAdmin")) {
    const adminButton = document.createElement("button");
    adminButton.className = "footer-action admin-footer-link";
    adminButton.id = "openAdmin";
    adminButton.type = "button";
    adminButton.textContent = "Panel pengelola lokal";
    footerHelp.append(adminButton);
  }

  const accountModal = document.createElement("section");
  accountModal.className = "modal vnd-modal account-modal";
  accountModal.id = "accountModal";
  accountModal.setAttribute("role", "dialog");
  accountModal.setAttribute("aria-modal", "true");
  accountModal.setAttribute("aria-hidden", "true");
  accountModal.setAttribute("aria-label", "Profil pelanggan lokal");
  accountModal.innerHTML = `
    <button class="close-button modal-close" type="button" data-addon-close aria-label="Tutup">×</button>
    <div class="vnd-modal-head"><span class="vnd-eyebrow">AREA PELANGGAN</span><h2>Profil saya</h2><p>Isi data agar checkout berikutnya lebih praktis. Data profil ini tersimpan di browser perangkat ini.</p></div>
    <form id="profileForm" class="vnd-form-grid">
      <label>Nama lengkap<input name="name" required maxlength="70" autocomplete="name" placeholder="Nama kamu" /></label>
      <label>Email<input name="email" type="email" maxlength="120" autocomplete="email" placeholder="nama@email.com" /></label>
      <label>Nomor telepon<input name="phone" type="tel" maxlength="24" autocomplete="tel" placeholder="08xxxxxxxxxx" /></label>
      <label>Kota / Kabupaten<input name="city" maxlength="70" autocomplete="address-level2" placeholder="Semarang" /></label>
      <label class="full">Alamat utama<textarea name="address" rows="3" maxlength="240" autocomplete="street-address" placeholder="Nama jalan, nomor rumah, kecamatan"></textarea></label>
      <label>Kode pos<input name="postalCode" inputmode="numeric" maxlength="10" autocomplete="postal-code" placeholder="50100" /></label>
      <div class="vnd-form-note full"><b>Info prototipe:</b> profil bukan akun login sungguhan. Belum ada server, kata sandi, atau sinkronisasi lintas perangkat.</div>
      <div class="vnd-form-actions full"><button class="button button-primary" type="submit">Simpan profil</button><button class="button button-outline" type="button" id="clearProfile">Hapus data profil</button></div>
    </form>`;
  document.body.append(accountModal);

  const adminModal = document.createElement("section");
  adminModal.className = "modal vnd-modal admin-modal";
  adminModal.id = "adminModal";
  adminModal.setAttribute("role", "dialog");
  adminModal.setAttribute("aria-modal", "true");
  adminModal.setAttribute("aria-hidden", "true");
  adminModal.setAttribute("aria-label", "Panel pengelola VENDORA");
  adminModal.innerHTML = `
    <button class="close-button modal-close" type="button" data-addon-close aria-label="Tutup">×</button>
    <div class="vnd-modal-head admin-modal-heading"><div><span class="vnd-eyebrow">VENDORA MANAGEMENT</span><h2>Panel pengelola</h2><p>Kelola katalog, stok, promo, dan pesanan dalam prototipe lokal.</p></div><span class="local-mode-badge">MODE LOKAL</span></div>
    <div class="local-warning"><b>Perlu diketahui:</b> panel ini belum dilindungi autentikasi server. Perubahan hanya tersimpan pada browser ini dan tidak aman untuk mengelola toko sungguhan.</div>
    <div class="admin-tabs" role="tablist" aria-label="Bagian panel pengelola">
      <button type="button" data-admin-tab="ringkasan" class="active">Ringkasan</button>
      <button type="button" data-admin-tab="produk">Produk & stok</button>
      <button type="button" data-admin-tab="pesanan">Pesanan</button>
      <button type="button" data-admin-tab="promo">Voucher</button>
      <button type="button" data-admin-tab="pelanggan">Profil</button>
    </div>
    <div id="adminPanelContent" class="admin-panel-content"></div>`;
  document.body.append(adminModal);

  function openAccount() {
    const form = $v("#profileForm");
    Object.entries(profile || {}).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value || ""; });
    setModalOpen(accountModal);
  }
  function openAdmin() {
    adminTab = "ringkasan";
    renderAdmin();
    setModalOpen(adminModal);
  }
  $v("#openAccount")?.addEventListener("click", openAccount);
  $v("#openAdmin")?.addEventListener("click", openAdmin);
  document.addEventListener("click", event => {
    if (event.target.closest("[data-addon-close]")) closeAll();
  });
  $v("#profileForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    profile = Object.fromEntries(["name", "email", "phone", "address", "city", "postalCode"].map(key => [key, String(data.get(key) || "").trim()]));
    saveProfile();
    setToast("Profil berhasil disimpan di perangkat ini.");
    closeAll();
  });
  $v("#clearProfile").addEventListener("click", () => {
    profile = { name: "", email: "", phone: "", address: "", city: "", postalCode: "" };
    saveProfile(); $v("#profileForm").reset(); setToast("Data profil lokal dihapus.");
  });

  // Product reviews are user-submitted local notes, never represented as verified purchases.
  function getReviews(id) { return Array.isArray(reviews[String(id)]) ? reviews[String(id)] : []; }
  function renderReviewWidget() {
    const detail = $v("#productModalContent .detail-info");
    if (!detail || detail.querySelector("[data-review-widget]")) return;
    const id = Number(currentProductId);
    const list = getReviews(id).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    const average = list.length ? (list.reduce((sum, item) => sum + Number(item.rating || 0), 0) / list.length).toFixed(1).replace(".", ",") : "—";
    const block = document.createElement("section");
    block.className = "vnd-reviews";
    block.dataset.reviewWidget = "1";
    block.innerHTML = `
      <div class="vnd-reviews-head"><div><span class="vnd-eyebrow">PENGALAMAN PENGGUNA</span><h3>Ulasan produk</h3></div><div class="vnd-review-average"><b>${average}</b><span>★</span><small>${list.length} ulasan lokal</small></div></div>
      <form class="vnd-review-form" data-review-form="${id}">
        <label>Rating<select name="rating" required><option value="5">★★★★★ · Sangat suka</option><option value="4">★★★★☆ · Suka</option><option value="3">★★★☆☆ · Cukup</option><option value="2">★★☆☆☆ · Kurang</option><option value="1">★☆☆☆☆ · Tidak suka</option></select></label>
        <label class="review-copy">Ceritakan pendapatmu<textarea name="comment" required minlength="8" maxlength="420" rows="3" placeholder="Apa yang kamu suka atau ingin ditingkatkan dari produk ini?"></textarea></label>
        <button class="button button-outline" type="submit">Kirim ulasan</button>
        <small>Ulasan disimpan di browser ini. Belum ada verifikasi pembelian.</small>
      </form>
      <div class="vnd-review-list">${list.length ? list.slice(0, 6).map(item => `<article class="vnd-review-item"><div><b>${escV(item.name || "Pengunjung")}</b><span>${"★".repeat(Number(item.rating) || 0)}${"☆".repeat(5 - (Number(item.rating) || 0))}</span></div><time>${escV(new Date(item.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }))}</time><p>${escV(item.comment)}</p></article>`).join("") : `<p class="vnd-empty-note">Belum ada ulasan. Jadilah yang pertama membagikan pendapat.</p>`}</div>
      <div class="vnd-related-products"><div><span class="vnd-eyebrow">MASIH DALAM KATEGORI INI</span><h3>Produk serupa</h3></div><div class="vnd-related-list">${products.filter(p => p.category === (getProduct(id)?.category || "") && p.id !== id && Number(p.stock) > 0).slice(0, 3).map(p => `<button type="button" data-related-open="${p.id}"><img src="${escV(p.images?.[0] || p.fallbackImage)}" alt="" /><span><b>${escV(p.name)}</b><small>${moneyV(p.price)}</small></span></button>`).join("") || `<p class="vnd-empty-note">Belum ada produk serupa yang tersedia.</p>`}</div></div>`;
    detail.append(block);
  }
  const reviewObserver = new MutationObserver(() => renderReviewWidget());
  reviewObserver.observe($v("#productModalContent"), { childList: true, subtree: true });
  $v("#productModalContent").addEventListener("click", event => {
    const related = event.target.closest("[data-related-open]");
    if (related) openProduct(Number(related.dataset.relatedOpen));
  });
  $v("#productModalContent").addEventListener("submit", event => {
    const form = event.target.closest("[data-review-form]");
    if (!form) return;
    event.preventDefault();
    const id = Number(form.dataset.reviewForm);
    const data = new FormData(form);
    const comment = String(data.get("comment") || "").trim();
    const rating = Math.min(5, Math.max(1, Number(data.get("rating") || 5)));
    if (comment.length < 8) { setToast("Ulasan minimal 8 karakter."); return; }
    const list = getReviews(id);
    list.push({ id: uidV("REV"), name: profile.name || "Pengunjung VENDORA", rating, comment, date: new Date().toISOString() });
    reviews[String(id)] = list.slice(-30);
    writeV(STORE.reviews, reviews);
    $v("#productModalContent [data-review-widget]")?.remove();
    renderReviewWidget();
    setToast("Ulasan berhasil disimpan secara lokal.");
  });

  // Voucher calculation supports the two original vouchers and extra locally-created codes.
  $v("#voucherForm").addEventListener("submit", event => {
    const code = String($v("#voucherInput").value || "").trim().toUpperCase();
    const promo = getCustomPromotion(code);
    if (!promo) return; // Let the original handler process VENDORA10 / HEMAT25.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (subtotal() < Number(promo.minimum || 0)) {
      activeVoucher = ""; persistAll(); renderCart();
      $v("#voucherMessage").textContent = `Minimum belanja ${moneyV(promo.minimum)} belum tercapai.`;
      setToast("Minimum voucher belum tercapai.");
      return;
    }
    activeVoucher = code; persistAll(); renderCart();
    setToast(`Voucher ${code} berhasil digunakan.`);
  }, true);

  // Rich checkout. Shipping remains a local estimate and payment is a selectable demo option.
  function checkoutSummaryMarkup(method) {
    const lines = cartEntries();
    const itemsSum = subtotal() - discountAmount();
    const shipping = shippingCost(method);
    const total = itemsSum + shipping + giftWrapCost();
    return `<div class="checkout-summary">${lines.map(line => `<div><span>${escV(line.product.name)} × ${line.quantity}</span><b>${moneyV(line.product.price * line.quantity)}</b></div>`).join("")}${discountAmount() ? `<div><span>Diskon ${escV(activeVoucher)}</span><b>−${moneyV(discountAmount())}</b></div>` : ""}<div class="checkout-shipping-line"><span>Pengiriman</span><b>${shipping ? moneyV(shipping) : "Gratis"}</b></div>${giftWrapCost() ? `<div><span>Bungkus hadiah</span><b>${moneyV(giftWrapCost())}</b></div>` : ""}<div class="checkout-total"><span>Total</span><b>${moneyV(total)}</b></div></div>`;
  }
  function openCheckoutEnhanced() {
    if (!cartEntries().length) { setToast("Keranjang masih kosong."); return; }
    const method = "reguler";
    $v("#checkoutContent").innerHTML = `<div class="checkout-content vnd-checkout"><span class="vnd-eyebrow">LANGKAH TERAKHIR</span><h2>Detail pengiriman</h2><p class="checkout-intro">Periksa pesanan dan isi informasi penerima. Ini adalah checkout prototipe, bukan transaksi sungguhan.</p>
      ${checkoutSummaryMarkup(method)}
      <form class="checkout-form vnd-checkout-form" id="checkoutForm">
        <div class="vnd-form-section-title">Informasi penerima</div>
        <div class="vnd-form-two"><div class="form-field"><label for="buyerName">Nama lengkap</label><input id="buyerName" name="buyerName" required maxlength="70" autocomplete="name" value="${escV(profile.name)}" placeholder="Nama penerima" /></div><div class="form-field"><label for="buyerPhone">Nomor telepon</label><input id="buyerPhone" name="buyerPhone" required type="tel" maxlength="24" autocomplete="tel" value="${escV(profile.phone)}" placeholder="08xxxxxxxxxx" /></div></div>
        <div class="form-field"><label for="buyerEmail">Email (opsional)</label><input id="buyerEmail" name="buyerEmail" type="email" maxlength="120" autocomplete="email" value="${escV(profile.email)}" placeholder="nama@email.com" /></div>
        <div class="form-field"><label for="buyerAddress">Alamat lengkap</label><textarea id="buyerAddress" name="buyerAddress" required minlength="8" maxlength="240" autocomplete="street-address" rows="2" placeholder="Jalan, nomor rumah, RT/RW">${escV(profile.address)}</textarea></div>
        <div class="vnd-form-two"><div class="form-field"><label for="buyerCity">Kota / Kabupaten</label><input id="buyerCity" name="buyerCity" required maxlength="70" value="${escV(profile.city)}" placeholder="Kota tujuan" /></div><div class="form-field"><label for="buyerPostal">Kode pos</label><input id="buyerPostal" name="buyerPostal" required inputmode="numeric" maxlength="10" value="${escV(profile.postalCode)}" placeholder="Kode pos" /></div></div>
        <div class="vnd-form-two"><div class="form-field"><label for="shippingMethod">Metode pengiriman</label><select id="shippingMethod" name="shippingMethod"><option value="reguler">Reguler · Rp12.000</option><option value="kilat">Kilat · Rp25.000</option></select></div><div class="form-field"><label for="paymentMethod">Metode pembayaran</label><select id="paymentMethod" name="paymentMethod"><option value="cod">Bayar di tempat (simulasi)</option><option value="transfer">Transfer bank (simulasi)</option><option value="qris">QRIS (simulasi)</option></select></div></div>
        <div class="form-field"><label for="deliveryNote">Catatan pengiriman (opsional)</label><textarea id="deliveryNote" name="deliveryNote" rows="2" maxlength="180" placeholder="Contoh: rumah pagar putih, titip ke satpam"></textarea></div>
        <div class="vnd-form-note"><b>Simulasi:</b> pemilihan metode pembayaran hanya dicatat pada ringkasan pesanan. Tidak ada uang yang ditagih dan tidak ada kurir yang dihubungi.</div>
        <button class="button button-primary" type="submit">Simpan pesanan</button>
      </form></div>`;
    setModalOpen(checkoutModal);
  }
  $v("#checkoutButton").addEventListener("click", event => {
    event.preventDefault(); event.stopImmediatePropagation();
    openCheckoutEnhanced();
  }, true);
  $v("#checkoutContent").addEventListener("change", event => {
    if (!["shippingMethod", "paymentMethod"].includes(event.target.id)) return;
    const summary = $v(".checkout-summary", $v("#checkoutContent"));
    if (summary) {
      const method = $v("#shippingMethod")?.value || "reguler";
      const ship = shippingCost(method);
      const total = Math.max(0, subtotal() - discountAmount()) + ship + giftWrapCost();
      const shipText = $v(".checkout-shipping-line b", summary);
      const totalText = $v(".checkout-total b", summary);
      if (shipText) shipText.textContent = ship ? moneyV(ship) : "Gratis";
      if (totalText) totalText.textContent = moneyV(total);
    }
  });
  function invoiceDocument(order) {
    const lines = (order.items || []).map(item => `<tr><td>${escV(item.name)}<small>${escV(item.size || "")}${item.color ? ` · ${escV(item.color)}` : ""}</small></td><td>${Number(item.quantity) || 0}</td><td>${moneyV(item.price)}</td><td>${moneyV((Number(item.price) || 0) * (Number(item.quantity) || 0))}</td></tr>`).join("");
    const buyer = order.customer || { name: "", address: "", city: order.city || "", phone: "" };
    return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Nota ${escV(order.code)} — VENDORA</title><style>body{font:14px/1.6 Arial,sans-serif;color:#1d2b40;margin:32px}main{max-width:760px;margin:auto}.top{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #183b60;padding-bottom:18px}.brand{font-size:25px;font-weight:bold;color:#183b60}h1{font-size:23px}table{border-collapse:collapse;width:100%;margin:24px 0}th,td{text-align:left;padding:10px;border-bottom:1px solid #dce4ec}th{background:#f1f6fa}td small{display:block;color:#68788a}.totals{margin-left:auto;width:min(340px,100%)}.totals div{display:flex;justify-content:space-between;padding:5px}.total{font-size:18px;font-weight:bold;border-top:2px solid #183b60;margin-top:8px;padding-top:12px!important}.note{background:#fff5df;padding:12px;border-radius:8px;margin:24px 0;color:#684c18}@media print{body{margin:10mm}.no-print{display:none}}</style></head><body><main><div class="top"><div><div class="brand">VENDORA.</div><div>Katalog belanja multi-kategori</div></div><div><b>BUKTI PESANAN</b><br>${escV(order.code)}<br>${escV(new Date(order.date).toLocaleString("id-ID"))}</div></div><h1>Informasi penerima</h1><p><b>${escV(buyer.name)}</b><br>${escV(buyer.address)}<br>${escV(buyer.city)} ${escV(buyer.postalCode || "")}<br>${escV(buyer.phone)}</p><table><thead><tr><th>Produk</th><th>Qty</th><th>Harga</th><th>Jumlah</th></tr></thead><tbody>${lines}</tbody></table><div class="totals"><div><span>Subtotal</span><b>${moneyV(order.subtotal)}</b></div><div><span>Diskon</span><b>−${moneyV(order.discount)}</b></div><div><span>Pengiriman</span><b>${moneyV(order.shipping)}</b></div><div><span>Bungkus kado</span><b>${moneyV(order.giftWrap)}</b></div><div class="total"><span>Total</span><b>${moneyV(order.total)}</b></div></div><div class="note">Ini adalah bukti pesanan dari prototipe VENDORA. Bukan invoice pajak, bukti pembayaran, atau konfirmasi pengiriman sungguhan.</div><button class="no-print" onclick="window.print()">Cetak / Simpan PDF</button></main></body></html>`;
  }
  function printOrder(order) {
    const blob = new Blob([invoiceDocument(order)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (!win) {
      const link = document.createElement("a"); link.href = url; link.download = `VENDORA-${order.code}.html`; document.body.append(link); link.click(); link.remove();
      setToast("Popup diblokir. Bukti pesanan diunduh sebagai HTML.");
    } else { try { win.opener = null; } catch {} setToast("Bukti pesanan dibuka. Pilih Cetak atau Simpan PDF."); }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  function finishOrderEnhanced(form) {
    const data = new FormData(form);
    const name = String(data.get("buyerName") || "").trim();
    const phone = String(data.get("buyerPhone") || "").trim();
    const address = String(data.get("buyerAddress") || "").trim();
    const city = String(data.get("buyerCity") || "").trim();
    const postalCode = String(data.get("buyerPostal") || "").trim();
    const method = String(data.get("shippingMethod") || "reguler");
    const payment = String(data.get("paymentMethod") || "cod");
    if (!cartEntries().length) { setToast("Keranjang kosong. Tambahkan produk terlebih dahulu."); return; }
    if (!name || !phone || address.length < 8 || !city || !postalCode || phone.replace(/\D/g, "").length < 8) {
      const phoneInput = form.elements.buyerPhone;
      if (phone.replace(/\D/g, "").length < 8) phoneInput.setCustomValidity("Masukkan nomor telepon yang valid (minimal 8 angka).");
      form.reportValidity(); phoneInput.setCustomValidity(""); return;
    }
    const orderLines = cartEntries();
    const shortage = orderLines.find(line => line.quantity > Number(line.product.stock || 0));
    if (shortage) { setToast(`Stok ${shortage.product.name} tidak mencukupi. Periksa kembali keranjang.`); closeAll(); return; }
    const itemsSubtotal = subtotal();
    const discount = discountAmount();
    const shipping = shippingCost(method);
    const gift = giftWrapCost();
    const total = Math.max(0, itemsSubtotal - discount) + shipping + gift;
    const orderCode = uidV("VDR").replaceAll("-", "").slice(-12);
    const order = {
      code: `VDR-${orderCode}`, date: new Date().toISOString(),
      customer: { name, phone, email: String(data.get("buyerEmail") || "").trim(), address, city, postalCode, note: String(data.get("deliveryNote") || "").trim() },
      city, total, subtotal: itemsSubtotal, discount, shipping, giftWrap: gift,
      voucher: activeVoucher || "", shippingMethod: method, paymentMethod: payment,
      paymentLabel: paymentNames[payment] || paymentNames.cod,
      paymentStatus: payment === "cod" ? "Bayar di tempat (simulasi)" : "Belum dibayar (simulasi)",
      status: "Menunggu konfirmasi", statusHistory: [{ status: "Menunggu konfirmasi", date: new Date().toISOString() }],
      items: orderLines.map(line => ({ id: line.id, name: line.product.name, quantity: line.quantity, price: line.product.price, size: line.size || "", color: line.color || "" }))
    };
    savedOrders = [order, ...savedOrders].slice(0, 50);
    latestOrderCode = order.code;
    writeV(STORE.orders, savedOrders);
    profile = { ...profile, name, phone, email: order.customer.email, address, city, postalCode };
    saveProfile();
    cart = {}; activeVoucher = ""; giftWrapEnabled = false; persistAll(); renderCart(); updateCounts();
    $v("#checkoutContent").innerHTML = `<div class="order-success vnd-order-success"><div class="success-icon">✓</div><span class="vnd-eyebrow">PESANAN TERSIMPAN</span><h2>Terima kasih, ${escV(name)}.</h2><p>Rincian pesanan sudah disimpan di browser ini. Nomor referensi dapat digunakan untuk melihat detail dan status di halaman riwayat.</p><div class="order-code">Nomor referensi<br><b>${escV(order.code)}</b><br><br>Total pesanan<br><b>${moneyV(total)}</b><small>${escV(order.paymentLabel)}</small></div><div class="vnd-success-actions"><button class="button button-outline" id="printLatestOrder">Cetak bukti</button><button class="button button-primary" id="viewEnhancedOrders">Lihat pesanan</button></div><p class="vnd-demo-note">Prototype lokal · Tidak ada pembayaran atau pengiriman sungguhan.</p></div>`;
    $v("#printLatestOrder").addEventListener("click", () => printOrder(order));
    $v("#viewEnhancedOrders").addEventListener("click", openEnhancedOrders);
  }
  $v("#checkoutContent").addEventListener("submit", event => {
    if (event.target.id !== "checkoutForm") return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (event.target.reportValidity()) finishOrderEnhanced(event.target);
  }, true);

  function changeOrderStatus(order, status) {
    if (!statuses.includes(status)) return;
    order.status = status;
    order.statusHistory = Array.isArray(order.statusHistory) ? order.statusHistory : [];
    order.statusHistory.push({ status, date: new Date().toISOString() });
    writeV(STORE.orders, savedOrders);
  }
  function orderCardMarkup(order) {
    const buyer = order.customer || { name: "Pelanggan", address: "", city: order.city || "", phone: "" };
    const status = statuses.includes(order.status) ? order.status : "Menunggu konfirmasi";
    return `<article class="vnd-order-card" data-order-card="${escV(order.code)}">
      <div class="vnd-order-top"><div><span class="vnd-order-date">${escV(new Date(order.date).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }))}</span><b>${escV(order.code)}</b></div><span class="vnd-status status-${statuses.indexOf(status)}">${escV(status)}</span></div>
      <div class="vnd-order-summary"><b>${escV(buyer.name)}</b><span>${(order.items || []).length} jenis barang · ${escV(buyer.city || order.city || "")}</span><strong>${moneyV(order.total)}</strong></div>
      <div class="vnd-order-items">${(order.items || []).map(item => `<span>${escV(item.name)} × ${Number(item.quantity) || 0}</span>`).join("")}</div>
      <div class="vnd-order-meta"><span>${escV(order.paymentLabel || paymentNames[order.paymentMethod] || "Metode belum dicatat")}</span><span>${escV(order.shippingMethod === "kilat" ? "Pengiriman kilat" : "Pengiriman reguler")}</span></div>
      <div class="vnd-order-actions"><button type="button" class="button button-outline" data-order-action="detail" data-order="${escV(order.code)}">Detail</button><button type="button" class="button button-outline" data-order-action="invoice" data-order="${escV(order.code)}">Bukti pesanan</button>${status === "Menunggu konfirmasi" ? `<button type="button" class="button button-quiet" data-order-action="cancel" data-order="${escV(order.code)}">Batalkan</button>` : ""}<button type="button" class="button button-quiet" data-order-action="reorder" data-order="${escV(order.code)}">Pesan lagi</button></div>
      <div class="vnd-order-detail" hidden>${orderDetailMarkup(order)}</div>
    </article>`;
  }
  function orderDetailMarkup(order) {
    const buyer = order.customer || { name: "Pelanggan", phone: "", address: "", city: order.city || "", postalCode: "", note: "" };
    return `<div class="vnd-order-detail-inner"><div><b>Alamat penerima</b><p>${escV(buyer.name)}<br>${escV(buyer.phone)}<br>${escV(buyer.address)}<br>${escV(buyer.city)} ${escV(buyer.postalCode || "")}</p></div><div><b>Rincian biaya</b><p>Subtotal: ${moneyV(order.subtotal ?? order.total)}<br>Diskon: −${moneyV(order.discount)}<br>Ongkir: ${moneyV(order.shipping)}<br>Bungkus kado: ${moneyV(order.giftWrap)}</p></div>${buyer.note ? `<div class="full"><b>Catatan</b><p>${escV(buyer.note)}</p></div>` : ""}<div class="full"><b>Riwayat status</b><ol>${(order.statusHistory || [{ status: order.status || "Menunggu konfirmasi", date: order.date }]).map(item => `<li><b>${escV(item.status)}</b><small>${escV(new Date(item.date).toLocaleString("id-ID"))}</small></li>`).join("")}</ol></div></div>`;
  }
  function openEnhancedOrders() {
    const target = $v("#ordersContent");
    target.innerHTML = savedOrders.length ? `<div class="vnd-orders-wrap"><div class="vnd-modal-head"><span class="vnd-eyebrow">CATATAN BELANJA</span><h2>Pesanan saya</h2><p>Daftar berikut disimpan di browser perangkat ini.</p></div><div class="vnd-orders-list">${savedOrders.map(orderCardMarkup).join("")}</div></div>` : `<div class="orders-empty"><div class="success-icon">✓</div><h2>Belum ada pesanan.</h2><p>Pesanan yang disimpan dari checkout akan muncul di sini.</p><button class="button button-primary" id="ordersBrowse">Jelajahi produk</button></div>`;
    if (!savedOrders.length) $v("#ordersBrowse")?.addEventListener("click", () => { closeAll(); $v("#produk").scrollIntoView({ behavior: "smooth" }); });
    setModalOpen(ordersModal);
  }
  // Intercept all existing order-history shortcuts without changing the original catalog behavior.
  document.addEventListener("click", event => {
    const trigger = event.target.closest("#openOrders, [data-open-orders], #viewOrderHistory");
    if (trigger) { event.preventDefault(); event.stopImmediatePropagation(); openEnhancedOrders(); }
  }, true);
  $v("#ordersContent").addEventListener("click", event => {
    const button = event.target.closest("[data-order-action]");
    if (!button) return;
    const order = savedOrders.find(item => item.code === button.dataset.order);
    if (!order) return;
    const action = button.dataset.orderAction;
    if (action === "detail") {
      const details = button.closest(".vnd-order-card").querySelector(".vnd-order-detail");
      details.hidden = !details.hidden; button.textContent = details.hidden ? "Detail" : "Tutup detail";
    } else if (action === "invoice") printOrder(order);
    else if (action === "cancel") {
      if (order.status !== "Menunggu konfirmasi") { setToast("Pesanan yang sudah diproses tidak bisa dibatalkan dari prototipe."); return; }
      if (!confirm(`Batalkan pesanan ${order.code}?`)) return;
      changeOrderStatus(order, "Dibatalkan"); openEnhancedOrders(); setToast("Status pesanan diperbarui.");
    } else if (action === "reorder") {
      let added = 0;
      (order.items || []).forEach(item => {
        const product = getProduct(item.id);
        if (!product || Number(product.stock) <= 0) return;
        addToCart(product.id, { size: item.size || "", color: item.color || "", quantity: item.quantity || 1 }); added++;
      });
      if (added) { closeAll(); openCart(); setToast(`${added} produk dari pesanan ditambahkan kembali.`); }
      else setToast("Produk pada pesanan ini tidak tersedia lagi.");
    }
  });

  // Admin dashboard: real local CRUD for this browser's product dataset, orders and promotions.
  // Additional discovery filters: stock availability and popularity from local order history.
  const stockFilter = $v("#stockFilter");
  if ($v("#sortSelect") && !$v('#sortSelect option[value="popular"]')) {
    const option = document.createElement("option"); option.value = "popular"; option.textContent = "Terlaris"; $v("#sortSelect").append(option);
  }
  const baseVisibleProducts = getVisibleProducts;
  getVisibleProducts = function () {
    let list = baseVisibleProducts();
    if (stockFilter?.checked) list = list.filter(p => Number(p.stock) > 0);
    if ($v("#sortSelect")?.value === "popular") {
      const counts = new Map();
      savedOrders.filter(o => o.status !== "Dibatalkan").forEach(o => (o.items || []).forEach(item => counts.set(Number(item.id), (counts.get(Number(item.id)) || 0) + Number(item.quantity || 0))));
      list.sort((a, b) => (counts.get(b.id) || 0) - (counts.get(a.id) || 0) || Number(b.rating || 0) - Number(a.rating || 0) || Number(b.stock || 0) - Number(a.stock || 0));
    }
    return list;
  };
  const baseActiveFilters = activeFilterList;
  activeFilterList = function () {
    const filters = baseActiveFilters();
    if (stockFilter?.checked) filters.push(["Stok tersedia", () => { stockFilter.checked = false; }]);
    return filters;
  };
  const baseClearFilters = clearFilters;
  clearFilters = function () { if (stockFilter) stockFilter.checked = false; baseClearFilters(); };
  stockFilter?.addEventListener("change", () => { visibleLimit = 16; renderProducts(); });
  const baseUpdateCounts = updateCounts;
  updateCounts = function () {
    baseUpdateCounts();
    const count = Number(Number($v("#priceRange").value) < MAX_PRICE) + Number($v("#discountFilter").checked) + Number($v("#categoryFilter").value !== "Semua") + Number(ratingMin > 0) + Number(Boolean(stockFilter?.checked));
    $v("#filterCount").textContent = count;
  };
  $v("#activeFilters").addEventListener("click", event => {
    if (event.target.closest("[data-remove-filter]") && stockFilter?.checked) {
      const label = event.target.closest(".active-filter-pill")?.textContent || "";
      if (label.includes("Stok tersedia")) { event.preventDefault(); event.stopImmediatePropagation(); stockFilter.checked = false; renderProducts(); }
    }
  }, true);

  function saveCatalogState() {
    writeV(STORE.productOverrides, productOverrides);
    writeV(STORE.addedProducts, addedProducts);
    writeV(STORE.deletedProducts, deletedProducts);
  }
  function setProductOverride(product, changes) {
    productOverrides[String(product.id)] = { ...(productOverrides[String(product.id)] || {}), ...changes };
    Object.assign(product, changes); saveCatalogState(); renderProducts(); renderCart();
  }
  function adminSummaryMarkup() {
    const totalOrders = savedOrders.length;
    const totalRevenue = savedOrders.filter(o => o.status !== "Dibatalkan").reduce((sum, o) => sum + Number(o.total || 0), 0);
    const lowStock = products.filter(p => Number(p.stock) <= 5).length;
    const pending = savedOrders.filter(o => !["Selesai", "Dibatalkan"].includes(o.status)).length;
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(); date.setDate(date.getDate() - (6 - i));
      const key = date.toISOString().slice(0, 10);
      const val = savedOrders.filter(o => String(o.date).slice(0, 10) === key && o.status !== "Dibatalkan").reduce((s, o) => s + Number(o.total || 0), 0);
      return { label: date.toLocaleDateString("id-ID", { day: "numeric", month: "short" }), value: val };
    });
    const max = Math.max(1, ...days.map(d => d.value));
    return `<div class="vnd-stat-grid"><article><span>Total katalog</span><b>${products.length}</b><small>Produk aktif</small></article><article><span>Pesanan lokal</span><b>${totalOrders}</b><small>${pending} perlu ditinjau</small></article><article><span>Nilai pesanan</span><b>${moneyV(totalRevenue)}</b><small>Akumulasi prototipe</small></article><article><span>Stok rendah</span><b>${lowStock}</b><small>Stok ≤ 5 unit</small></article></div>
      <div class="vnd-admin-columns"><section class="vnd-admin-box"><div class="vnd-box-heading"><div><span class="vnd-eyebrow">AKTIVITAS</span><h3>Ringkasan 7 hari</h3></div><small>Nilai order tersimpan</small></div><div class="vnd-chart">${days.map(d => `<div class="vnd-chart-col"><div class="vnd-chart-bar-wrap"><i style="height:${Math.max(4, d.value / max * 100)}%" title="${moneyV(d.value)}"></i></div><small>${escV(d.label)}</small></div>`).join("")}</div>${!totalOrders ? `<p class="vnd-empty-note">Grafik akan terisi setelah ada pesanan checkout lokal.</p>` : ""}</section><section class="vnd-admin-box"><span class="vnd-eyebrow">PERLU DIPERHATIKAN</span><h3>Aktivitas toko</h3><div class="vnd-admin-quick"><button type="button" data-admin-tab="produk"><b>${lowStock}</b><span>Produk dengan stok rendah</span></button><button type="button" data-admin-tab="pesanan"><b>${pending}</b><span>Pesanan belum selesai</span></button><button type="button" data-admin-tab="promo"><b>${promotions.filter(p => p.active !== false).length + 2}</b><span>Voucher yang tersedia</span></button></div></section></div>
      <p class="vnd-demo-note">Statistik hanya menghitung data pesanan yang tersimpan pada browser ini. Angka tersebut bukan laporan penjualan toko sungguhan.</p>`;
  }
  function renderAdminProducts() {
    const search = productSearchAdmin.toLocaleLowerCase("id-ID");
    const list = products.filter(p => `${p.name} ${p.category} ${p.code}`.toLocaleLowerCase("id-ID").includes(search));
    return `<div class="vnd-admin-toolbar"><div><span class="vnd-eyebrow">KATALOG PRODUK</span><h3>Kelola produk dan stok</h3><p>${products.length} produk tersedia di katalog lokal.</p></div><button class="button button-primary" type="button" id="adminAddProduct">+ Tambah produk</button></div>
      <label class="vnd-admin-search">Cari produk<input id="adminProductSearch" value="${escV(productSearchAdmin)}" placeholder="Nama, kategori, atau kode produk" /></label>
      <div id="adminProductFormWrap"></div>
      <div class="vnd-admin-table-wrap"><table class="vnd-admin-table"><thead><tr><th>Produk</th><th>Harga</th><th>Stok</th><th>Rating</th><th>Aksi</th></tr></thead><tbody>${list.map(p => `<tr><td><b>${escV(p.name)}</b><small>${escV(p.category)} · ${escV(p.code)}</small></td><td>${moneyV(p.price)}</td><td><span class="vnd-stock ${Number(p.stock) <= 5 ? "low" : ""}">${Number(p.stock)}</span></td><td>${String(p.rating).replace(".", ",")}</td><td><button type="button" class="vnd-table-action" data-edit-product="${p.id}">Edit</button><button type="button" class="vnd-table-action danger" data-delete-product="${p.id}">Hapus</button></td></tr>${editingProductId === p.id ? `<tr class="vnd-edit-row"><td colspan="5">${productEditForm(p)}</td></tr>` : ""}`).join("") || `<tr><td colspan="5" class="vnd-empty-cell">Produk tidak ditemukan.</td></tr>`}</tbody></table></div>`;
  }
  function productEditForm(p) {
    return `<form class="vnd-inline-edit" data-edit-form="${p.id}"><label>Nama<input name="name" required maxlength="80" value="${escV(p.name)}" /></label><label>Harga (Rp)<input name="price" type="number" min="1000" max="100000000" required value="${Number(p.price)}" /></label><label>Harga sebelum diskon<input name="oldPrice" type="number" min="0" max="100000000" value="${Number(p.oldPrice || 0)}" /></label><label>Stok<input name="stock" type="number" min="0" max="100000" required value="${Number(p.stock)}" /></label><label>Rating<input name="rating" type="number" min="1" max="5" step="0.1" value="${Number(p.rating) || 4.5}" /></label><label>Label<input name="tag" maxlength="24" value="${escV(p.tag || "")}" /></label><label class="full">Deskripsi<textarea name="description" rows="2" maxlength="320">${escV(p.description)}</textarea></label><div class="full vnd-form-actions"><button class="button button-primary" type="submit">Simpan perubahan</button><button class="button button-outline" type="button" data-cancel-edit>Batal</button></div></form>`;
  }
  function productAddForm() {
    return `<form class="vnd-inline-edit vnd-add-product" id="adminNewProductForm"><div class="vnd-form-section-title full">Tambah produk baru</div><label>Nama produk<input name="name" required maxlength="80" /></label><label>Kategori<select name="category">${categoryMeta.map(c => `<option>${escV(c.name)}</option>`).join("")}</select></label><label>Harga (Rp)<input name="price" type="number" min="1000" max="100000000" required /></label><label>Harga sebelum diskon (opsional)<input name="oldPrice" type="number" min="0" max="100000000" /></label><label>Stok awal<input name="stock" type="number" min="0" max="100000" value="10" required /></label><label>Material<input name="material" maxlength="50" value="Campuran" /></label><label class="full">Deskripsi<textarea name="description" rows="2" maxlength="320" required></textarea></label><div class="vnd-form-note full">Foto awal memakai ilustrasi kategori lokal. Upload foto dan penyimpanan gambar akan membutuhkan media storage tersendiri.</div><div class="full vnd-form-actions"><button class="button button-primary" type="submit">Tambahkan produk</button><button class="button button-outline" type="button" id="cancelNewProduct">Batal</button></div></form>`;
  }
  function renderAdminOrders() {
    const q = orderSearchAdmin.toLocaleLowerCase("id-ID");
    const list = savedOrders.filter(o => `${o.code} ${o.customer?.name || ""} ${o.city || ""} ${o.status || ""}`.toLocaleLowerCase("id-ID").includes(q));
    return `<div class="vnd-admin-toolbar"><div><span class="vnd-eyebrow">ORDER MANAGEMENT</span><h3>Daftar pesanan</h3><p>Ubah status untuk menguji alur pengelolaan pesanan.</p></div><b class="vnd-count-badge">${savedOrders.length} pesanan</b></div><label class="vnd-admin-search">Cari pesanan<input id="adminOrderSearch" value="${escV(orderSearchAdmin)}" placeholder="Nomor referensi, nama, atau kota" /></label><div class="vnd-admin-table-wrap"><table class="vnd-admin-table"><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Total</th><th>Status</th></tr></thead><tbody>${list.map(o => `<tr><td><b>${escV(o.code)}</b><small>${escV(new Date(o.date).toLocaleDateString("id-ID"))}</small></td><td>${escV(o.customer?.name || "Pelanggan")}<small>${escV(o.city || "")}</small></td><td>${moneyV(o.total)}</td><td><select class="vnd-status-select" data-order-status="${escV(o.code)}">${statuses.map(s => `<option ${s === o.status ? "selected" : ""}>${escV(s)}</option>`).join("")}</select></td></tr>`).join("") || `<tr><td colspan="4" class="vnd-empty-cell">Belum ada pesanan yang cocok.</td></tr>`}</tbody></table></div><p class="vnd-demo-note">Mengubah status hanya mengubah catatan lokal, tidak mengirim barang atau menghubungi kurir.</p>`;
  }
  function renderAdminPromos() {
    const original = `<tr><td><b>VENDORA10</b><small>Diskon 10%, maksimal Rp50.000</small></td><td>${moneyV(0)}</td><td><span class="vnd-status status-4">Aktif</span></td><td>Default</td></tr><tr><td><b>HEMAT25</b><small>Potongan tetap Rp25.000</small></td><td>${moneyV(250000)}</td><td><span class="vnd-status status-4">Aktif</span></td><td>Default</td></tr>`;
    return `<div class="vnd-admin-toolbar"><div><span class="vnd-eyebrow">PROMOTION MANAGER</span><h3>Kelola voucher</h3><p>Buat kode diskon tambahan untuk keranjang lokal.</p></div></div><form id="adminPromoForm" class="vnd-inline-edit vnd-promo-form"><label>Kode voucher<input name="code" required maxlength="18" placeholder="MISALHEMAT" /></label><label>Jenis diskon<select name="type"><option value="percent">Persentase (%)</option><option value="fixed">Nominal (Rp)</option></select></label><label>Nilai diskon<input name="value" type="number" min="1" max="1000000" required /></label><label>Minimum belanja<input name="minimum" type="number" min="0" max="100000000" value="0" /></label><label>Berlaku sampai<input name="expires" type="date" min="${todayV()}" /></label><div class="vnd-form-actions"><button class="button button-primary" type="submit">Buat voucher</button></div></form><div class="vnd-admin-table-wrap"><table class="vnd-admin-table"><thead><tr><th>Voucher</th><th>Minimum</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${original}${promotions.map(p => `<tr><td><b>${escV(p.code)}</b><small>${p.type === "percent" ? `${p.value}%` : moneyV(p.value)} · ${p.expires ? `sampai ${escV(p.expires)}` : "tanpa tanggal akhir"}</small></td><td>${moneyV(p.minimum || 0)}</td><td><span class="vnd-status ${p.active === false ? "status-5" : "status-4"}">${p.active === false ? "Nonaktif" : "Aktif"}</span></td><td><button class="vnd-table-action" type="button" data-toggle-promo="${escV(p.code)}">${p.active === false ? "Aktifkan" : "Nonaktifkan"}</button><button class="vnd-table-action danger" type="button" data-delete-promo="${escV(p.code)}">Hapus</button></td></tr>`).join("")}</tbody></table></div>`;
  }
  function renderAdminProfile() {
    return `<div class="vnd-admin-toolbar"><div><span class="vnd-eyebrow">CUSTOMER PROFILE</span><h3>Profil pada perangkat ini</h3><p>Tanpa backend, hanya satu profil yang tersimpan di browser saat ini.</p></div></div>${profile.name ? `<div class="vnd-profile-card"><div class="vnd-profile-avatar">${escV(profile.name.slice(0, 1).toUpperCase())}</div><div><b>${escV(profile.name)}</b><span>${escV(profile.email || "Email belum diisi")}</span><small>${escV(profile.phone || "Telepon belum diisi")} · ${escV(profile.city || "Kota belum diisi")}</small></div><button type="button" class="button button-outline" id="adminEditProfile">Edit profil</button></div>` : `<p class="vnd-empty-note">Belum ada profil yang disimpan. Pengunjung dapat mengisi profil melalui ikon akun di bagian atas.</p>`}<div class="local-warning">Untuk multi-pelanggan, login aman, dan data lintas perangkat, VENDORA harus memakai autentikasi serta database di backend.</div>`;
  }
  function renderAdmin() {
    const target = $v("#adminPanelContent");
    $$v("[data-admin-tab]", adminModal).forEach(button => button.classList.toggle("active", button.dataset.adminTab === adminTab));
    if (adminTab === "ringkasan") target.innerHTML = adminSummaryMarkup();
    if (adminTab === "produk") target.innerHTML = renderAdminProducts();
    if (adminTab === "pesanan") target.innerHTML = renderAdminOrders();
    if (adminTab === "promo") target.innerHTML = renderAdminPromos();
    if (adminTab === "pelanggan") target.innerHTML = renderAdminProfile();
  }
  adminModal.addEventListener("click", event => {
    const tab = event.target.closest("[data-admin-tab]");
    if (tab) { adminTab = tab.dataset.adminTab; editingProductId = null; renderAdmin(); return; }
    if (event.target.closest("#adminAddProduct")) { $v("#adminProductFormWrap").innerHTML = productAddForm(); return; }
    if (event.target.closest("#cancelNewProduct")) { $v("#adminProductFormWrap").innerHTML = ""; return; }
    const edit = event.target.closest("[data-edit-product]");
    if (edit) { editingProductId = Number(edit.dataset.editProduct); renderAdmin(); return; }
    if (event.target.closest("[data-cancel-edit]")) { editingProductId = null; renderAdmin(); return; }
    const del = event.target.closest("[data-delete-product]");
    if (del) {
      const id = Number(del.dataset.deleteProduct); const product = getProduct(id);
      if (!product || !confirm(`Hapus ${product.name} dari katalog lokal?`)) return;
      deletedProducts = [...new Set([...deletedProducts, id])]; products.splice(products.findIndex(p => p.id === id), 1);
      addedProducts = addedProducts.filter(p => p.id !== id); delete productOverrides[String(id)];
      favorites = favorites.filter(v => v !== id); compareList = compareList.filter(v => v !== id); recentlyViewed = recentlyViewed.filter(v => v !== id);
      Object.keys(cart).forEach(key => { if (Number(cart[key].id) === id) delete cart[key]; });
      persistAll(); saveCatalogState(); renderProducts(); renderCart(); updateCounts(); renderAdmin(); setToast("Produk dihapus dari katalog lokal."); return;
    }
    const toggle = event.target.closest("[data-toggle-promo]");
    if (toggle) { const p = promotions.find(item => item.code === toggle.dataset.togglePromo); if (p) p.active = p.active === false; writeV(STORE.promotions, promotions); renderAdmin(); return; }
    const deletePromo = event.target.closest("[data-delete-promo]");
    if (deletePromo) { if (!confirm(`Hapus voucher ${deletePromo.dataset.deletePromo}?`)) return; promotions = promotions.filter(item => item.code !== deletePromo.dataset.deletePromo); writeV(STORE.promotions, promotions); renderAdmin(); return; }
    if (event.target.closest("#adminEditProfile")) { closeAll(); openAccount(); }
  });
  adminModal.addEventListener("input", event => {
    if (event.target.id === "adminProductSearch") {
      productSearchAdmin = event.target.value; const pos = event.target.selectionStart; renderAdmin(); const input = $v("#adminProductSearch"); input?.focus(); input?.setSelectionRange(pos, pos);
    }
    if (event.target.id === "adminOrderSearch") {
      orderSearchAdmin = event.target.value; const pos = event.target.selectionStart; renderAdmin(); const input = $v("#adminOrderSearch"); input?.focus(); input?.setSelectionRange(pos, pos);
    }
  });
  adminModal.addEventListener("submit", event => {
    const editForm = event.target.closest("[data-edit-form]");
    if (editForm) {
      event.preventDefault();
      const id = Number(editForm.dataset.editForm); const product = getProduct(id); if (!product) return;
      const fd = new FormData(editForm); const price = Number(fd.get("price")); const oldPrice = Number(fd.get("oldPrice")); const stock = Number(fd.get("stock")); const rating = Number(fd.get("rating"));
      if (!(price >= 1000) || !(stock >= 0) || !(rating >= 1 && rating <= 5)) { setToast("Periksa harga, stok, dan rating."); return; }
      setProductOverride(product, { name: String(fd.get("name")).trim(), price, oldPrice: oldPrice > price ? oldPrice : null, stock: Math.floor(stock), rating, tag: String(fd.get("tag") || "").trim(), description: String(fd.get("description") || "").trim() });
      Object.keys(cart).forEach(key => { if (Number(cart[key].id) === id && cart[key].quantity > product.stock) { if (product.stock > 0) cart[key].quantity = product.stock; else delete cart[key]; } });
      persistAll(); renderCart();
      editingProductId = null; renderAdmin(); setToast("Data produk berhasil diperbarui."); return;
    }
    if (event.target.id === "adminNewProductForm") {
      event.preventDefault(); const fd = new FormData(event.target); const name = String(fd.get("name") || "").trim(); const category = String(fd.get("category") || "Mainan"); const price = Number(fd.get("price")); const stock = Number(fd.get("stock")); const oldPriceValue = Number(fd.get("oldPrice"));
      if (!name || !(price >= 1000) || !(stock >= 0)) { setToast("Lengkapi nama, harga, dan stok dengan benar."); return; }
      const id = Math.max(0, ...products.map(p => Number(p.id) || 0), ...addedProducts.map(p => Number(p.id) || 0), ...deletedProducts.map(Number)) + 1;
      const fallbackImage = fallbackForCategory(category);
      const product = { id, name, category, price, oldPrice: oldPriceValue > price ? oldPriceValue : null, tag: "Baru", rating: 5, stock: Math.floor(stock), code: `VDR-${String(id).padStart(4, "0")}`, description: String(fd.get("description") || "").trim(), material: String(fd.get("material") || "Campuran").trim(), sizes: [], colors: [], images: [fallbackImage], image: fallbackImage, fallbackImage };
      products.push(product); addedProducts.push(product); saveCatalogState(); renderProducts(); renderAdmin(); setToast("Produk baru ditambahkan ke katalog."); return;
    }
    if (event.target.id === "adminPromoForm") {
      event.preventDefault(); const fd = new FormData(event.target); const code = String(fd.get("code") || "").trim().toUpperCase(); const type = String(fd.get("type") || "percent"); const value = Number(fd.get("value")); const minimum = Number(fd.get("minimum") || 0); const expires = String(fd.get("expires") || "");
      const valid = /^[A-Z0-9_-]{4,18}$/.test(code) && value > 0 && (type !== "percent" || value <= 100) && !["VENDORA10", "HEMAT25"].includes(code) && !promotions.some(p => p.code === code);
      if (!valid) { setToast("Kode harus unik (4–18 karakter), diskon harus valid."); return; }
      promotions.push({ code, type, value, minimum, expires, active: true }); writeV(STORE.promotions, promotions); renderAdmin(); setToast(`Voucher ${code} dibuat.`);
    }
  });
  adminModal.addEventListener("change", event => {
    const select = event.target.closest("[data-order-status]"); if (!select) return;
    const order = savedOrders.find(o => o.code === select.dataset.orderStatus); if (!order) return;
    changeOrderStatus(order, select.value); renderAdmin(); setToast("Status pesanan diperbarui.");
  });

  // Add an account/profile shortcut in the mobile bottom bar if space allows.
  const mobileNav = $v(".mobile-bottom-nav");
  if (mobileNav && !$v("#mobileAccount")) {
    const button = document.createElement("button"); button.id = "mobileAccount"; button.type = "button";
    button.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M4.8 20c.7-3.4 3.2-5.2 7.2-5.2s6.5 1.8 7.2 5.2"/></svg>Profil';
    mobileNav.append(button); button.addEventListener("click", openAccount);
  }

  // Keep local account information visible but compact in the header shortcut.
  function refreshProfileShortcut() {
    const button = $v("#openAccount"); if (!button) return;
    button.title = profile.name ? `Profil: ${profile.name}` : "Profil lokal";
    button.setAttribute("aria-label", button.title);
  }
  refreshProfileShortcut();
  $v("#profileForm").addEventListener("submit", refreshProfileShortcut);

  // Re-render the storefront once the saved catalog customizations are restored.
  renderProducts(); updateCounts();
  if (typeof renderCart === "function") renderCart();
})();
