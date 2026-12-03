/* VENDORA extras: panel samping, zoom modal dari kartu, miring kartu, riak, terbang ke keranjang, muncul saat scroll. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rupiah = n => "Rp" + Number(n).toLocaleString("id-ID");

  /* Bilah progres scroll */
  const bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.append(bar);
  addEventListener("scroll", () => {
    const h = document.documentElement; const max = h.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  }, { passive: true });

  /* Panel samping (tampil di layar >= 1780 px) */
  function buildRails() {
    const cats = [{ name: "Semua", label: "Semua produk", count: products.length }, ...categoryMeta.map(c => ({ name: c.name, label: c.name, count: products.filter(p => p.category === c.name).length }))];
    const left = document.createElement("aside"); left.className = "side-rail rail-left"; left.setAttribute("aria-label", "Pintasan kategori");
    left.innerHTML = `<div class="rail-card"><h3>Kategori</h3><div class="rail-list">${cats.map((c, i) => `<button class="rail-link${i === 0 ? " is-on" : ""}" data-rail-cat="${esc(c.name)}">${esc(c.label)}<small>${c.count}</small></button>`).join("")}</div></div>
      <div class="rail-card sky"><h3>Gratis ongkir</h3><p>Untuk belanja mulai Rp250.000. Kode promo ada di panel kanan.</p></div>`;
    const top = [...products].sort((a, b) => b.rating - a.rating || a.stock - b.stock).slice(0, 4);
    const right = document.createElement("aside"); right.className = "side-rail rail-right"; right.setAttribute("aria-label", "Pintasan belanja");
    right.innerHTML = `<div class="rail-card butter"><h3>Kode promo</h3><p>Klik untuk menyalin.</p><button class="rail-code" data-copy="VENDORA10">VENDORA10<small>10%</small></button><button class="rail-code" data-copy="HEMAT25">HEMAT25<small>Rp25 rb</small></button></div>
      <div class="rail-card"><h3>Rating tertinggi</h3>${top.map(p => `<button class="rail-top" data-open="${p.id}"><img src="${esc(p.image)}" data-fallback="${esc(p.fallbackImage)}" alt="" loading="lazy"><span><b>${esc(p.name)}</b><small>${rupiah(p.price)} · ${String(p.rating).replace(".", ",")}</small></span></button>`).join("")}</div>
      <div class="rail-card lilac"><h3>Keranjangmu</h3><p id="railCart">Belum ada barang.</p><button class="button button-primary" id="railCartBtn" style="margin-top:10px;width:100%">Buka keranjang</button></div>`;
    document.body.append(left, right);
    left.addEventListener("click", e => {
      const b = e.target.closest("[data-rail-cat]"); if (!b) return;
      const name = b.dataset.railCat;
      $(`.category-card[data-category="${CSS.escape(name)}"]`)?.click();
      $$(".rail-link", left).forEach(x => x.classList.toggle("is-on", x === b));
      $("#produk")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
    right.addEventListener("click", e => {
      const o = e.target.closest("[data-open]"); if (o) { openProduct(Number(o.dataset.open)); return; }
      const c = e.target.closest("[data-copy]");
      if (c) { navigator.clipboard?.writeText(c.dataset.copy).catch(() => {}); showToast(`Kode ${c.dataset.copy} disalin. Tempel di keranjang.`); }
    });
    $("#railCartBtn").addEventListener("click", () => $("#openCart")?.click());
    const sync = () => { const n = Number($("#cartCount")?.textContent) || 0; $("#railCart").textContent = n ? `${n} barang di keranjang.` : "Belum ada barang."; };
    sync(); new MutationObserver(sync).observe($("#cartCount"), { childList: true, characterData: true, subtree: true });
  }
  try { buildRails(); } catch (e) { console.warn("Panel samping dilewati:", e); }

  const grid = $("#productGrid");

  /* Zoom modal dari posisi kartu + efek tekan */
  document.addEventListener("click", e => {
    const card = e.target.closest(".product-card, .recent-card, .search-result, .rail-top"); if (!card) return;
    const m = $("#productModal"); if (!m) return;
    m.style.setProperty("--ox", (e.clientX - (innerWidth - m.offsetWidth) / 2) + "px");
    m.style.setProperty("--oy", (e.clientY - (innerHeight - m.offsetHeight) / 2) + "px");
  }, true);
  document.addEventListener("pointerdown", e => e.target.closest(".product-card")?.classList.add("is-pressed"));
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => document.addEventListener(t, () => $$(".product-card.is-pressed").forEach(c => c.classList.remove("is-pressed")), true));

  /* Kartu miring halus mengikuti kursor */
  if (fine && !reduce && grid) {
    grid.addEventListener("pointermove", e => {
      const c = e.target.closest(".product-card"); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 7 + "deg");
      c.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 7 + "deg");
    });
    grid.addEventListener("pointerout", e => { const c = e.target.closest(".product-card"); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); } });
  }

  /* Kartu muncul saat masuk layar */
  if (grid && !reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("vx-ready");
    const io = new IntersectionObserver(items => items.forEach(i => { if (i.isIntersecting) { const t = i.target; t.classList.add("vx-in"); setTimeout(() => { t.style.transitionDelay = ""; }, 900); io.unobserve(t); } }), { rootMargin: "0px 0px -6% 0px" });
    const watch = () => $$(".product-card:not(.vx-seen)", grid).forEach((c, i) => { c.classList.add("vx-seen"); c.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(c); });
    watch(); new MutationObserver(watch).observe(grid, { childList: true });
    setTimeout(() => $$(".product-card", grid).forEach(c => c.classList.add("vx-in")), 2500);
  }

  /* Riak tombol + terbang ke keranjang */
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".button, .quick-add, .cart-button"); if (!b || reduce) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement("span");
    s.className = "ripple"; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.append(s); setTimeout(() => s.remove(), 600);
  });
  document.addEventListener("click", e => {
    const b = e.target.closest(".quick-add"); const cart = $("#openCart"); if (!b || !cart || reduce) return;
    const a = b.getBoundingClientRect(), t = cart.getBoundingClientRect(), dot = document.createElement("i");
    dot.className = "fly-dot"; dot.style.left = a.left + a.width / 2 - 8 + "px"; dot.style.top = a.top + a.height / 2 - 8 + "px"; document.body.append(dot);
    requestAnimationFrame(() => { dot.style.transform = `translate(${t.left + t.width / 2 - a.left - a.width / 2}px,${t.top + t.height / 2 - a.top - a.height / 2}px) scale(.4)`; dot.style.opacity = ".2"; });
    setTimeout(() => dot.remove(), 750);
  });
  const badge = $("#cartCount");
  if (badge) new MutationObserver(() => { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }).observe(badge, { childList: true, characterData: true, subtree: true });
})();
