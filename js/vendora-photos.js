/* VENDORA: foto lokal. Taruh file di assets/products/ dengan nama KODE.jpg (mis. VDR-0073.jpg, VDR-0073-2.jpg, VDR-0073-3.jpg);
   foto itu otomatis menggantikan foto kata kunci/ilustrasi untuk produk tersebut. Format: jpg, png, webp. */
(() => {
  const exts = ["jpg", "png", "webp"];
  const probe = src => new Promise(r => { const i = new Image(); i.onload = () => r(src); i.onerror = () => r(null); i.src = src; });
  const find = async base => { for (const e of exts) { const s = await probe(`assets/products/${base}.${e}`); if (s) return s; } return null; };
  const targets = products.filter(p => !/images\.unsplash\.com/.test(p.images[0]));
  (async () => {
    for (const p of targets) {
      const first = await find(p.code); if (!first) continue;
      const list = [first];
      for (const n of [2, 3, 4, 5]) { const s = await find(`${p.code}-${n}`); if (!s) break; list.push(s); }
      p.images = list; p.image = list[0];
      document.querySelectorAll(`[data-detail="${p.id}"] .product-image-wrap img, .rail-top[data-open="${p.id}"] img`).forEach(img => { delete img.dataset.fallbackUsed; img.classList.remove("is-fallback"); img.src = list[0]; });
    }
  })();
})();
