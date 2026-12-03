/* VENDORA fx: panel samping otomatis, hero, hitung naik, paralaks, partikel, magnet, ganti foto saat hover. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const root = document.documentElement;

  /* Panel samping: tampil setelah hero, hilang menjelang bagian bawah, saat modal terbuka, atau jika ruang sisi kurang */
  const hero = $(".hero"), prod = $("#produk"), about = $("#tentang");
  let tick = false;
  const rails = () => {
    tick = false;
    if (!hero || !prod) return;
    const side = (innerWidth - hero.getBoundingClientRect().width) / 2;
    const past = prod.getBoundingClientRect().top < innerHeight * .55;
    const end = about && about.getBoundingClientRect().top < innerHeight * .75;
    document.body.classList.toggle("rails-on", side >= 250 && innerHeight >= 620 && past && !end && !document.body.classList.contains("no-scroll"));
  };
  const queue = () => { if (!tick) { tick = true; requestAnimationFrame(rails); } };
  addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue);
  new MutationObserver(queue).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  rails();

  /* Judul hero muncul kata demi kata */
  const h1 = $(".hero-content h1");
  if (h1 && !reduce) h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span class="vx-w" style="--i:${i}">${w}</span>`).join(" ");

  /* Angka hero menghitung naik */
  if (!reduce) $$(".hero-facts dt").forEach(dt => {
    const m = dt.textContent.match(/^(\d+)(.*)$/); if (!m) return;
    const to = +m[1], suf = m[2], t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1100); dt.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  /* Bagian besar muncul saat scroll */
  if ("IntersectionObserver" in window && !reduce) {
    root.classList.add("vx-ready");
    const items = $$(".section-heading, .catalog-head, .category-rail, .promo-copy, .promo-image, .recent-section, .newsletter-section > *, .footer-main > *");
    items.forEach(e => e.classList.add("vx-rise"));
    const io = new IntersectionObserver(l => l.forEach(i => { if (i.isIntersecting) { i.target.classList.add("vx-in"); io.unobserve(i.target); } }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach(e => io.observe(e));
    setTimeout(() => items.forEach(e => e.classList.add("vx-in")), 3500);
  }

  /* Paralaks halus untuk foto hero dan promo */
  const heroImg = $(".hero-photo"), promoImg = $(".promo-image img");
  if (!reduce) addEventListener("scroll", () => requestAnimationFrame(() => {
    if (heroImg) heroImg.style.setProperty("--py", Math.min(scrollY, 700) * .06 + "px");
    if (promoImg) { const r = promoImg.parentElement.getBoundingClientRect(); promoImg.style.translate = `0 ${(r.top - innerHeight / 2) * -.05}px`; promoImg.style.scale = "1.1"; }
  }), { passive: true });

  /* Cahaya mengikuti kursor di kartu */
  const grid = $("#productGrid");
  if (grid && fine) grid.addEventListener("pointermove", e => {
    const c = e.target.closest(".product-card"); if (!c) return; const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* Foto kedua tampil saat kartu di-hover */
  if (grid && fine) {
    grid.addEventListener("pointerover", e => {
      const c = e.target.closest(".product-card"); if (!c || c.contains(e.relatedTarget)) return;
      const p = products.find(x => x.id == c.dataset.detail), img = $(".product-image-wrap img", c);
      if (!p || !img || p.images.length < 2 || img.dataset.fallbackUsed) return;
      img.dataset.src0 = img.dataset.src0 || img.src; img.src = p.images[1];
      if (!reduce) img.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 260 });
    });
    grid.addEventListener("pointerout", e => {
      const c = e.target.closest(".product-card"); if (!c || c.contains(e.relatedTarget)) return;
      const img = $(".product-image-wrap img", c); if (img?.dataset.src0 && !img.dataset.fallbackUsed) img.src = img.dataset.src0;
    });
  }

  /* Partikel saat favorit atau tambah ke keranjang */
  const cols = ["#f26b5b", "#f6dc8a", "#8ccbf0", "#9db59a", "#cfc3ea"];
  document.addEventListener("click", e => {
    if (reduce || !e.target.closest(".heart-button, .quick-add, .detail-favorite")) return;
    for (let i = 0; i < 12; i++) {
      const d = document.createElement("i"); d.className = "fx-dot"; d.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${cols[i % 5]}`;
      document.body.append(d);
      const a = Math.PI * 2 * i / 12, r = 34 + Math.random() * 30;
      d.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px)) scale(0)`, opacity: 0 }], { duration: 620, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => d.remove();
    }
  });

  /* Magnet halus untuk tombol hero, keranjang, dan bantuan */
  if (fine && !reduce) {
    const sel = ".hero-buttons .button";
    document.addEventListener("pointermove", e => {
      const b = e.target.closest(sel); if (!b) return; const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .1}px ${(e.clientY - r.top - r.height / 2) * .16}px`;
    });
    document.addEventListener("pointerout", e => { const b = e.target.closest(sel); if (b && !b.contains(e.relatedTarget)) b.style.translate = ""; });
  }
})();
