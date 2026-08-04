"use strict";

/* ================================================================
   MİZAN PRO — Demo Verileri (sahte, örnek amaçlı)
   ================================================================ */

const fmtTL = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 2 });

const DATA = {
  cariler: [
    { id: "CR-1001", unvan: "İstanbul Tekstil Ltd. Şti.", grup: "Toptan", bakiye: 184750.5, tip: "borçlu", sonIslem: "12.07.2026", telefon: "0212 555 01 10" },
    { id: "CR-1002", unvan: "Anadolu Konfeksiyon A.Ş.", grup: "Toptan", bakiye: -96320.25, tip: "alacaklı", sonIslem: "10.07.2026", telefon: "0312 555 02 20" },
    { id: "CR-1003", unvan: "Ege Giyim Mağazacılık", grup: "Perakende", bakiye: 42180.0, tip: "borçlu", sonIslem: "08.07.2026", telefon: "0232 555 03 30" },
    { id: "CR-1004", unvan: "Karadeniz İhracat A.Ş.", grup: "İhracat", bakiye: 512900.0, tip: "borçlu", sonIslem: "05.07.2026", telefon: "0462 555 04 40" },
    { id: "CR-1005", unvan: "Akdeniz Hazır Giyim", grup: "Perakende", bakiye: 0, tip: "kapalı", sonIslem: "02.07.2026", telefon: "0324 555 05 50" },
    { id: "CR-1006", unvan: "Bursa Kumaş Sanayi", grup: "Tedarikçi", bakiye: -212450.75, tip: "alacaklı", sonIslem: "30.06.2026", telefon: "0224 555 06 60" },
    { id: "CR-1007", unvan: "Marmara Moda Ticaret", grup: "Toptan", bakiye: 67230.4, tip: "borçlu", sonIslem: "28.06.2026", telefon: "0216 555 07 70" },
    { id: "CR-1008", unvan: "Doğu Anadolu Giyim", grup: "Perakende", bakiye: -15400.0, tip: "alacaklı", sonIslem: "25.06.2026", telefon: "0442 555 08 80" },
  ],
  urunler: [
    { id: "SKU-1001", ad: "Erkek Pamuklu Gömlek", kategori: "Gömlek", kdv: 20, fiyat: 549.0, stok: 320, kritik: 50, depo: "Merkez", birim: "Adet" },
    { id: "SKU-1002", ad: "Kadın Bluz Koleksiyon", kategori: "Bluz", kdv: 20, fiyat: 689.0, stok: 18, kritik: 40, depo: "Merkez", birim: "Adet" },
    { id: "SKU-1003", ad: "Kot Pantolon Slim", kategori: "Pantolon", kdv: 20, fiyat: 899.0, stok: 245, kritik: 30, depo: "Merkez", birim: "Adet" },
    { id: "SKU-1004", ad: "Mont Kışlık Su Geçirmez", kategori: "Dış Giyim", kdv: 20, fiyat: 2490.0, stok: 12, kritik: 25, depo: "Mağaza 1", birim: "Adet" },
    { id: "SKU-1005", ad: "Spor Ayakkabı Kış Serisi", kategori: "Ayakkabı", kdv: 20, fiyat: 1299.0, stok: 0, kritik: 20, depo: "Mağaza 2", birim: "Çift" },
    { id: "SKU-1006", ad: "Şal Koleksiyon Mevsimlik", kategori: "Aksesuar", kdv: 20, fiyat: 349.0, stok: 640, kritik: 100, depo: "Merkez", birim: "Adet" },
    { id: "SKU-1007", ad: "Takım Elbise Klasik", kategori: "Takım", kdv: 20, fiyat: 5490.0, stok: 42, kritik: 10, depo: "Mağaza 1", birim: "Adet" },
    { id: "SKU-1008", ad: "Eşarp İpek Karışımlı", kategori: "Aksesuar", kdv: 20, fiyat: 419.0, stok: 88, kritik: 15, depo: "Mağaza 2", birim: "Adet" },
  ],
  varyantlar: {
    "SKU-1001": [["Siyah", "38"], ["Siyah", "40"], ["Beyaz", "38"], ["Beyaz", "40"], ["Mavi", "42"]],
    "SKU-1002": [["S", "Kırmızı"], ["M", "Kırmızı"], ["L", "Beyaz"], ["M", "Siyah"], ["XL", "Siyah"]],
    "SKU-1003": [["30", "Lacivert"], ["32", "Lacivert"], ["34", "Siyah"], ["36", "Siyah"]],
    "SKU-1004": [["M", "Antrasit"], ["L", "Antrasit"], ["XL", "Yeşil"]],
  },
  cekler: [
    { no: "ÇK-784512", tur: "Çek", cari: "İstanbul Tekstil Ltd. Şti.", tutar: 84500.0, vade: "18.08.2026", kalanGun: 13, durum: "Portföyde", banka: "Akbank" },
    { no: "ÇK-784520", tur: "Çek", cari: "Karadeniz İhracat A.Ş.", tutar: 156000.0, vade: "02.08.2026", kalanGun: -3, durum: "Bankada", banka: "Garanti" },
    { no: "SN-220114", tur: "Senet", cari: "Marmara Moda Ticaret", tutar: 27900.0, vade: "25.08.2026", kalanGun: 20, durum: "Portföyde", banka: "-" },
    { no: "ÇK-784533", tur: "Çek", cari: "Ege Giyim Mağazacılık", tutar: 42180.0, vade: "05.09.2026", kalanGun: 31, durum: "Portföyde", banka: "İş Bankası" },
    { no: "SN-220118", tur: "Senet", cari: "Anadolu Konfeksiyon A.Ş.", tutar: 64750.0, vade: "12.09.2026", kalanGun: 38, durum: "Tahsil Edildi", banka: "-" },
    { no: "ÇK-784540", tur: "Çek", cari: "İstanbul Tekstil Ltd. Şti.", tutar: 12200.0, vade: "01.07.2026", kalanGun: -34, durum: "Protesto", banka: "Akbank" },
  ],
  hareketler: [
    { tarih: "18.07.2026", aciklama: "Tahsilat — İstanbul Tekstil (Banka Havale)", hesap: "Garanti · TR21 0006", tur: "giren", tutar: 84500.0 },
    { tarih: "17.07.2026", aciklama: "Ödeme — Bursa Kumaş Sanayi (Havale)", hesap: "Akbank · TR12 0006", tur: "cikan", tutar: 150000.0 },
    { tarih: "16.07.2026", aciklama: "Kasa Sayım Farkı (Pozitif)", hesap: "Kasa 1", tur: "giren", tutar: 1250.5 },
    { tarih: "15.07.2026", aciklama: "Çek Tahsilatı — Ege Giyim", hesap: "İş Bankası · TR33 0006", tur: "giren", tutar: 42180.0 },
    { tarih: "14.07.2026", aciklama: "Tedarikçi Ödemesi — Bursa Kumaş (Kısmi)", hesap: "Kasa 1", tur: "cikan", tutar: 62450.0 },
    { tarih: "12.07.2026", aciklama: "Mağaza 2 Ciro Transferi", hesap: "Garanti · TR21 0006", tur: "giren", tutar: 18320.0 },
  ],
  ebelge: [
    { no: "FTR2026000012847", tip: "E-Fatura", cari: "Karadeniz İhracat A.Ş.", tutar: 512900.0, tarih: "17.07.2026", durum: "Kabul Edildi", zarf: "GİB-Z-2026/17-8841" },
    { no: "FTR2026000012846", tip: "E-Fatura", cari: "İstanbul Tekstil Ltd. Şti.", tutar: 184750.5, tarih: "17.07.2026", durum: "Kabul Edildi", zarf: "GİB-Z-2026/17-8839" },
    { no: "FTR2026000012845", tip: "E-Arşiv", cari: "Akdeniz Hazır Giyim", tutar: 32640.0, tarih: "16.07.2026", durum: "Kayıt Bekliyor", zarf: "-" },
    { no: "IRS2026000009821", tip: "E-İrsaliye", cari: "Marmara Moda Ticaret", tutar: 0, tarih: "16.07.2026", durum: "Gönderildi", zarf: "GİB-Z-2026/16-7712" },
    { no: "SMM2026000004412", tip: "E-SMM", cari: "Danışmanlık — A. Yılmaz", tutar: 28500.0, tarih: "15.07.2026", durum: "Kabul Edildi", zarf: "GİB-Z-2026/15-6601" },
    { no: "FTR2026000012844", tip: "E-Fatura", cari: "Ege Giyim Mağazacılık", tutar: 42180.0, tarih: "15.07.2026", durum: "Reddedildi", zarf: "GİB-Z-2026/15-6590" },
    { no: "FTR2026000012843", tip: "E-Arşiv", cari: "Doğu Anadolu Giyim", tutar: 15200.0, tarih: "14.07.2026", durum: "Kabul Edildi", zarf: "GİB-Z-2026/14-6488" },
  ],
  bayiler: [
    { id: "MTR-0421", ad: "Merter Giyim A.Ş.", kullanici: 14, faturaKota: 3500, kullanilan: 2140, durum: "Aktif", plan: "Kurumsal" },
    { id: "ANK-1102", ad: "Ankara Moda Merkezi", kullanici: 6, faturaKota: 1200, kullanilan: 930, durum: "Aktif", plan: "Profesyonel" },
    { id: "IZM-3317", ad: "İzmir Butik Evim", kullanici: 3, faturaKota: 500, kullanilan: 462, durum: "Aktif", plan: "Başlangıç" },
    { id: "TSK-5580", ad: "Trabzon Tekstil Yatırım", kullanici: 8, faturaKota: 1500, kullanilan: 1488, durum: "Kota Doldu", plan: "Profesyonel" },
    { id: "BRS-7721", ad: "Bursa İplik ve Kumaş", kullanici: 2, faturaKota: 300, kullanilan: 84, durum: "Askıda", plan: "Başlangıç" },
  ],
  satislar: [
    { ay: "Oca", tutar: 612000 }, { ay: "Şub", tutar: 688000 }, { ay: "Mar", tutar: 745000 },
    { ay: "Nis", tutar: 702000 }, { ay: "May", tutar: 834000 }, { ay: "Haz", tutar: 918000 },
    { ay: "Tem", tutar: 1046000 },
  ],
  nakitAkis: [
    { ay: "Şub", giren: 610000, cikan: 540000 }, { ay: "Mar", giren: 700000, cikan: 620000 },
    { ay: "Nis", giren: 640000, cikan: 670000 }, { ay: "May", giren: 790000, cikan: 700000 },
    { ay: "Haz", giren: 880000, cikan: 810000 }, { ay: "Tem", giren: 990000, cikan: 870000 },
  ],
  kritikStok: [
    { ad: "Spor Ayakkabı Kış Serisi", stok: 0, kritik: 20, durum: "Tükendi" },
    { ad: "Mont Kışlık Su Geçirmez", stok: 12, kritik: 25, durum: "Kritik" },
    { ad: "Kadın Bluz Koleksiyon", stok: 18, kritik: 40, durum: "Kritik" },
  ],
  cariDagilim: { borclu: 807060.9, alacakli: 324171.0, kapali: 1 },
};

/* ================================================================
   Yardımcılar
   ================================================================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function icon(name) {
  const paths = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    arrowUp: '<path d="M12 19V5"/><path d="M5 12l7-7 7 7"/>',
    arrowDown: '<path d="M12 5v14"/><path d="M19 12l-7 7-7-7"/>',
    bank: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 8V6h14v2M8 12v6M12 12v6M16 12v6M3 20h18"/>',
    wallet: '<rect x="2.5" y="6" width="19" height="14" rx="2"/><path d="M2.5 10.5h19"/><path d="M6 15.5h3"/>',
    box: '<path d="M12 2l8 4v12l-8 4-8-4V6z"/><path d="M12 6v12M4 6l8 4M20 6l-8 4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5"/>',
    alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6M9 12h4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.3"/><path d="M21 3v6h-6"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  };
  return '<svg viewBox="0 0 24 24">' + (paths[name] || paths.doc) + "</svg>";
}

function toast(msg) {
  const wrap = $("#toastWrap");
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = icon("check") + `<span>${esc(msg)}</span>`;
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 260); }, 3200);
}

function statusPill(durum) {
  const map = {
    "Kabul Edildi": ["green", "Kabul Edildi"], "Gönderildi": ["blue", "Gönderildi"],
    "Kayıt Bekliyor": ["amber", "Kayıt Bekliyor"], "Reddedildi": ["red", "Reddedildi"],
    "Portföyde": ["blue", "Portföyde"], "Bankada": ["purple", "Bankada"],
    "Tahsil Edildi": ["green", "Tahsil Edildi"], "Protesto": ["red", "Protesto"],
    "Aktif": ["green", "Aktif"], "Askıda": ["gray", "Askıda"], "Kota Doldu": ["amber", "Kota Doldu"],
    "borçlu": ["red", "Borçlu"], "alacaklı": ["green", "Alacaklı"], "kapalı": ["gray", "Kapalı"],
  };
  const [c, l] = map[durum] || ["gray", durum];
  return `<span class="pill ${c}"><span class="dot"></span>${l}</span>`;
}

function kpi({ label, value, delta, deltaDir = "up", note, iconName, accent = "#0fae7c", bg = "#e6f7f0" }) {
  const d = delta
    ? deltaDir === "up" ? `<span class="up">▲ ${delta}</span>`
      : deltaDir === "down" ? `<span class="down">▼ ${delta}</span>`
      : `<span class="flat">• ${delta}</span>`
    : "";
  return `
  <div class="kpi" style="--kpi-accent:${accent};--kpi-bg:${bg}">
    <div class="kpi-top">
      <span class="kpi-label">${label}</span>
      <span class="kpi-icon">${icon(iconName)}</span>
    </div>
    <div class="kpi-value" data-count="${value}">0</div>
    ${delta ? `<div class="kpi-delta">${d}<span style="color:var(--faint);font-weight:500">${esc(note || "")}</span></div>` : `<div class="kpi-note">${esc(note || "")}</div>`}
  </div>`;
}

function countUpAll() {
  $$(".kpi-value[data-count]").forEach(el => {
    const target = parseFloat(el.dataset.count);
    const dec = target % 1 !== 0 ? 2 : 0;
    const dur = 900, t0 = performance.now();
    function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmtTL.format(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ================================================================
   GÖRÜNÜMLER
   ================================================================ */

const Views = {

  /* ---------- 1. GENEL BAKIŞ ---------- */
  dashboard() {
    const max = Math.max(...DATA.satislar.map(s => s.tutar));
    const bars = DATA.satislar.map((s, i) => `
      <div class="bar-wrap">
        <div class="bar ${i === DATA.satislar.length - 1 ? "" : "muted"}" style="height:0%" data-tl="${fmtTL.format(s.tutar)}" data-h="${(s.tutar / max) * 100}"></div>
        <span class="bar-label">${s.ay}</span>
      </div>`).join("");

    const last = DATA.satislar[DATA.satislar.length - 1];
    const prev = DATA.satislar[DATA.satislar.length - 2];
    const aylikArtis = ((last.tutar - prev.tutar) / prev.tutar * 100).toFixed(1);

    const donut = donutSvg([
      { v: DATA.cariDagilim.borclu, c: "#e5484d" },
      { v: DATA.cariDagilim.alacakli, c: "#0fae7c" },
    ], "Cari Bakiye");

    return `
      <section class="view-head">
        <div>
          <h1>Genel Bakış</h1>
          <div class="sub">Merhaba <b>Ayşe</b> 👋 · Bugün <b>18 Temmuz 2026</b> — tüm işletme verileri tek ekranda</div>
        </div>
        <div class="head-actions">
          <button class="btn primary" data-action="modal" data-modal="fatura">${icon("plus")} Yeni E-Fatura</button>
          <button class="btn dark" data-action="modal" data-modal="tahsilat">${icon("arrowDown")} Hızlı Tahsilat</button>
        </div>
      </section>

      <div class="alert good">
        ${icon("check")}
        <span><b>E-Belge entegrasyonu aktif.</b> GİB / ESS bağlantısı sağlıklı · son senkronizasyon 2 dk önce · 4. belge sırada bekliyor.</span>
      </div>

      <div class="kpi-grid">
        ${kpi({ label: "Toplam Cari Bakiye", value: 482889.9, delta: "+%4.2", note: "aylık değişim", iconName: "users", accent: "#2f6fed", bg: "#eaf0fe" })}
        ${kpi({ label: "Bu Ay Tahsilat", value: 683420.5, delta: "%12.4", note: "geçen aya göre", iconName: "arrowDown", accent: "#0fae7c", bg: "#e6f7f0" })}
        ${kpi({ label: "Bu Ay Satış", value: 1046000, delta: "%14.1", note: "geçen aya göre", iconName: "chart", accent: "#0fae7c", bg: "#e6f7f0" })}
        ${kpi({ label: "Kasa + Banka", value: 1842745.9, delta: "", note: "6 hesap · ₺1.412.500 banka + ₺430.246 kasa", iconName: "wallet", accent: "#7c5cd6", bg: "#f0ecfc" })}
        ${kpi({ label: "Kritik Stok Kalemi", value: 3, delta: "", note: "1 kalem tükendi · 2 kalem kritik seviyede", iconName: "alert", accent: "#e8960c", bg: "#fdf3e0" })}
      </div>

      <div class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <h3>Satış Trendi <span class="hl">· 2026</span></h3>
            <span class="pill green">▲ ${aylikArtis}% aylık büyüme</span>
          </div>
          <div class="panel-body">
            <div class="mini-chart">${bars}</div>
            <div class="chart-legend">
              <span class="lg"><span class="sw" style="background:#19c992"></span> Cari ay</span>
              <span class="lg"><span class="sw" style="background:#cdd7e4"></span> Önceki aylar</span>
              <span style="margin-left:auto" class="lg"><b>${fmtTL.format(last.tutar)}</b> — Temmuz 2026</span>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Cari Dağılımı</h3>
            <button class="link" data-goto="cari">Tümünü Gör</button>
          </div>
          <div class="panel-body">
            <div class="donut-wrap">
              <div class="donut">${donut}</div>
              <div class="donut-legend">
                <div class="row"><span class="sw" style="background:#e5484d"></span><span class="lab">Borçlu</span><span class="val">${fmtTL.format(DATA.cariDagilim.borclu)}</span></div>
                <div class="row"><span class="sw" style="background:#0fae7c"></span><span class="lab">Alacaklı</span><span class="val">${fmtTL.format(DATA.cariDagilim.alacakli)}</span></div>
                <div class="row"><span class="sw" style="background:#d8e0ea"></span><span class="lab">Net Bakiye</span><span class="val">${fmtTL.format(DATA.cariDagilim.borclu - DATA.cariDagilim.alacakli)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-top:14px">
        <div class="panel">
          <div class="panel-head">
            <h3>Son Hareketler</h3>
            <button class="link" data-goto="kasa">Kasa & Banka</button>
          </div>
          <table class="tbl">
            <thead><tr><th>Tarih</th><th>Açıklama</th><th>Tür</th><th style="text-align:right">Tutar</th></tr></thead>
            <tbody>
              ${DATA.hareketler.slice(0, 5).map(h => `
                <tr>
                  <td class="mono">${h.tarih}</td>
                  <td><span class="cell-main">${esc(h.aciklama)}</span><span class="cell-sub">${esc(h.hesap)}</span></td>
                  <td>${h.tur === "giren" ? statusPill("Tahsil Edildi") : '<span class="pill red"><span class="dot"></span>Ödeme</span>'}</td>
                  <td class="num ${h.tur === "giren" ? "pos" : "neg"}" style="text-align:right">${h.tur === "giren" ? "+" : "−"}${fmtTL.format(h.tutar)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="stack">
          <div class="panel">
            <div class="panel-head">
              <h3>Vadesi Yaklaşan Çek/Senet</h3>
              <button class="link" data-goto="ceksenet">Hepsi</button>
            </div>
            <div>
              ${DATA.cekler.slice(0, 4).map(c => {
                const risk = c.kalanGun < 0 ? "red" : c.kalanGun < 7 ? "amber" : "blue";
                return `
                <div class="list-item">
                  <div class="li-icon" style="background:${c.tur === "Çek" ? "var(--blue-soft)" : "var(--emerald-soft)"};color:${c.tur === "Çek" ? "var(--blue)" : "var(--emerald-2)"}">${c.tur === "Çek" ? "ÇK" : "SN"}</div>
                  <div class="li-body">
                    <strong>${esc(c.cari)}</strong>
                    <span>${c.no} · vade ${c.vade}</span>
                  </div>
                  <span class="pill ${risk}">${c.kalanGun < 0 ? Math.abs(c.kalanGun) + " gün gecikti" : c.kalanGun + " gün"}</span>
                  <span class="li-val">${fmtTL.format(c.tutar)}</span>
                </div>`;
              }).join("")}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Kritik Stok Uyarıları</h3>
              <button class="link" data-goto="stok">Stoğa Git</button>
            </div>
            <div>
              ${DATA.kritikStok.map(k => `
                <div class="list-item">
                  <div class="li-icon" style="background:${k.durum === "Tükendi" ? "var(--red-soft)" : "var(--amber-soft)"};color:${k.durum === "Tükendi" ? "var(--red)" : "var(--amber)"}">${icon("alert")}</div>
                  <div class="li-body">
                    <strong>${esc(k.ad)}</strong>
                    <span>${k.stok} adet · kritik seviye ${k.kritik}</span>
                  </div>
                  ${k.durum === "Tükendi" ? statusPill("Reddedildi") : statusPill("Kayıt Bekliyor")}
                </div>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="footer-note">Mizan Pro <b>·</b> Demo verilerle görüntülenmektedir — gerçek işlem yapılmaz.</div>
    `;
  },

  /* ---------- 2. CARİ HESAP ---------- */
  cari() {
    const toplamBorclu = DATA.cariler.filter(c => c.tip === "borçlu").reduce((a, c) => a + c.bakiye, 0);
    const toplamAlacakli = Math.abs(DATA.cariler.filter(c => c.tip === "alacaklı").reduce((a, c) => a + c.bakiye, 0));
    return `
      <section class="view-head">
        <div>
          <h1>Cari Hesap</h1>
          <div class="sub"><b>${DATA.cariler.length}</b> kayıtlı cari · bakiye ve tahsilat/ödeme takibi</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost" data-action="modal" data-modal="cari">${icon("plus")} Yeni Cari</button>
          <button class="btn primary" data-action="modal" data-modal="tahsilat">${icon("arrowDown")} Tahsilat</button>
          <button class="btn dark" data-action="modal" data-modal="odeme">${icon("arrowUp")} Ödeme</button>
        </div>
      </section>

      <div class="stat-row">
        <div class="stat"><div class="stat-ic" style="background:var(--red-soft);color:var(--red)">${icon("users")}</div><div><strong>${fmtTL.format(toplamBorclu)}</strong><span>Toplam Borçlu Bakiye</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--emerald-soft);color:var(--emerald-2)">${icon("users")}</div><div><strong>${fmtTL.format(toplamAlacakli)}</strong><span>Toplam Alacaklı Bakiye</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--blue-soft);color:var(--blue)">${icon("chart")}</div><div><strong>${fmtTL.format(toplamBorclu - toplamAlacakli)}</strong><span>Net Cari Bakiye</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:#f0ecfc;color:var(--purple)">${icon("check")}</div><div><strong>${DATA.cariler.filter(c => c.tip === "kapalı").length}</strong><span>Kapalı Hesap</span></div></div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div style="display:flex;gap:10px;align-items:center">
            <div class="search" style="width:240px">
              ${icon("eye")}
              <input type="text" id="cariSearch" placeholder="Cari ara…" style="padding:7px 0">
            </div>
          </div>
          <div class="chips" style="margin:0">
            <button class="chip active" data-filter="all">Hepsi</button>
            <button class="chip" data-filter="borçlu">Borçlu</button>
            <button class="chip" data-filter="alacaklı">Alacaklı</button>
            <button class="chip" data-filter="kapalı">Kapalı</button>
          </div>
        </div>
        <table class="tbl" id="cariTbl">
          <thead><tr><th>Cari No</th><th>Unvan</th><th>Grup</th><th>Telefon</th><th>Son İşlem</th><th style="text-align:right">Bakiye</th><th>Durum</th><th></th></tr></thead>
          <tbody>
            ${DATA.cariler.map(c => cariRow(c)).join("")}
          </tbody>
        </table>
      </div>

      <div class="footer-note">Bayi bazlı yetkilendirme aktif — bu bakiye görünümü <b>MTR-0421</b> tenant verisine izole edildi.</div>
    `;
  },

  /* ---------- 3. STOK & DEPO ---------- */
  stok() {
    const depoUrt = (depo) => DATA.urunler.filter(u => u.depo === depo);
    return `
      <section class="view-head">
        <div>
          <h1>Stok & Depo</h1>
          <div class="sub"><b>3</b> depo · çoklu depo yönetimi ve kritik seviye takibi</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("box")} Yeni Depo</button>
          <button class="btn primary" data-action="modal" data-modal="stok">${icon("plus")} Stok Girişi</button>
        </div>
      </section>

      <div class="stat-row">
        <div class="stat"><div class="stat-ic" style="background:var(--emerald-soft);color:var(--emerald-2)">${icon("box")}</div><div><strong>1.365</strong><span>Toplam Kalem</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--amber-soft);color:var(--amber)">${icon("alert")}</div><div><strong>3</strong><span>Kritik Seviyede</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--blue-soft);color:var(--blue)">${icon("building")}</div><div><strong>3</strong><span>Depo</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:#f0ecfc;color:var(--purple)">${icon("chart")}</div><div><strong>₺2.847.300</strong><span>Stok Değeri</span></div></div>
      </div>

      <div class="tabs" id="depoTabs">
        <button class="tab active" data-depo="all">Tüm Depolar</button>
        <button class="tab" data-depo="Merkez">Merkez Depo</button>
        <button class="tab" data-depo="Mağaza 1">Mağaza 1</button>
        <button class="tab" data-depo="Mağaza 2">Mağaza 2</button>
      </div>

      <div class="panel">
        <table class="tbl">
          <thead><tr><th>Ürün / SKU</th><th>Kategori</th><th>Depo</th><th>Birim</th><th>Mevcut</th><th>Kritik</th><th>Doluluk</th><th style="text-align:right">Satış Fiyatı</th><th>Durum</th></tr></thead>
          <tbody id="stokBody">
            ${DATA.urunler.map(u => stokRow(u)).join("")}
          </tbody>
        </table>
      </div>

      <div class="footer-note">Kritik seviye altı kalemler otomatik işaretlenir; depo transferleri tek tıkla düzenlenebilir.</div>
    `;
  },

  /* ---------- 4. ÜRÜN & ENVANTER ---------- */
  urun() {
    return `
      <section class="view-head">
        <div>
          <h1>Ürün & Envanter</h1>
          <div class="sub"><b>1.365</b> ürün · varyant destekli envanter yönetimi</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("download")} Excel İçe Aktar</button>
          <button class="btn primary" data-action="modal" data-modal="urun">${icon("plus")} Yeni Ürün</button>
        </div>
      </section>

      <div class="panel">
        <table class="tbl">
          <thead><tr><th>Ürün</th><th>SKU</th><th>Kategori</th><th>Varyantlar</th><th style="text-align:right">Fiyat</th><th>KDV</th><th>Stok</th><th>Durum</th></tr></thead>
          <tbody>
            ${DATA.urunler.map(u => `
              <tr class="product-row" data-sku="${u.id}">
                <td><span class="cell-main">${esc(u.ad)}</span><span class="cell-sub">${esc(u.birim)} başına</span></td>
                <td class="mono">${u.id}</td>
                <td>${esc(u.kategori)}</td>
                <td>${DATA.varyantlar[u.id] ? `<span class="pill blue">${DATA.varyantlar[u.id].length} varyant</span>` : '<span class="pill gray">Yok</span>'}</td>
                <td class="num" style="text-align:right">${fmtTL.format(u.fiyat)}</td>
                <td class="mono">%${u.kdv}</td>
                <td><div style="display:flex;align-items:center;gap:8px"><div class="stock-gauge"><i style="width:${Math.min(100, (u.stok / (u.kritik * 4)) * 100)}%;background:${u.stok === 0 ? "var(--red)" : u.stok <= u.kritik ? "var(--amber)" : "var(--emerald)"}"></i></div><span class="num">${u.stok}</span></div></td>
                <td>${u.stok === 0 ? statusPill("Reddedildi") : u.stok <= u.kritik ? statusPill("Kayıt Bekliyor") : statusPill("Aktif")}</td>
              </tr>
              ${DATA.varyantlar[u.id] ? `<tr class="variant-row" data-sku="${u.id}"><td colspan="8">
                <div style="display:flex;flex-wrap:wrap;gap:7px;padding:4px 0">
                  ${DATA.varyantlar[u.id].map(v => `<span class="pill gray" style="background:#f3f5f9">${esc(v[0])} · ${esc(v[1])}</span>`).join("")}
                </div>
              </td></tr>` : ""}
            `).join("")}
          </tbody>
        </table>
      </div>

      <div class="footer-note">Barkod entegrasyonu bağlı: <b>BarkodX Pro</b> v3.2 · son etiket 128 adet yazdırıldı.</div>
    `;
  },

  /* ---------- 5. ÇEK & SENET ---------- */
  ceksenet() {
    const toplam = DATA.cekler.reduce((a, c) => a + c.tutar, 0);
    const portfoy = DATA.cekler.filter(c => c.durum === "Portföyde").reduce((a, c) => a + c.tutar, 0);
    const riskli = DATA.cekler.filter(c => c.kalanGun < 0);
    return `
      <section class="view-head">
        <div>
          <h1>Çek & Senet</h1>
          <div class="sub">Vade takibi, portföy ve tahsilat durumu</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("doc")} Dönem Raporu</button>
          <button class="btn primary" data-action="modal" data-modal="ceksenet">${icon("plus")} Yeni Çek/Senet</button>
        </div>
      </section>

      ${riskli.length ? `<div class="alert warn">${icon("alert")}<span><b>${riskli.length} belge vadesini geçmiş görünüyor.</b> Toplam <b>${fmtTL.format(riskli.reduce((a, c) => a + c.tutar, 0))}</b> tutarında riskli alacak — takip için satış ekibi bilgilendirildi.</span></div>` : ""}

      <div class="stat-row">
        <div class="stat"><div class="stat-ic" style="background:var(--blue-soft);color:var(--blue)">${icon("doc")}</div><div><strong>${fmtTL.format(toplam)}</strong><span>Toplam Portföy</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--emerald-soft);color:var(--emerald-2)">${icon("check")}</div><div><strong>${fmtTL.format(portfoy)}</strong><span>Portföydeki Belge</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--amber-soft);color:var(--amber)">${icon("alert")}</div><div><strong>${DATA.cekler.filter(c => c.kalanGun > 0 && c.kalanGun <= 7).length}</strong><span>7 Gün İçinde Vade</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--red-soft);color:var(--red)">${icon("alert")}</div><div><strong>${riskli.length}</strong><span>Gecikmiş Belge</span></div></div>
      </div>

      <div class="panel">
        <table class="tbl">
          <thead><tr><th>Belge No</th><th>Tür</th><th>Cari</th><th>Banka</th><th style="text-align:right">Tutar</th><th>Vade</th><th>Kalan Gün</th><th>Durum</th></tr></thead>
          <tbody>
            ${DATA.cekler.map(c => `
              <tr>
                <td class="mono">${c.no}</td>
                <td><span class="pill ${c.tur === "Çek" ? "blue" : "purple"}">${c.tur}</span></td>
                <td><span class="cell-main">${esc(c.cari)}</span></td>
                <td class="mono">${c.banka}</td>
                <td class="num" style="text-align:right">${fmtTL.format(c.tutar)}</td>
                <td class="mono">${c.vade}</td>
                <td><span class="pill ${c.kalanGun < 0 ? "red" : c.kalanGun <= 7 ? "amber" : "gray"}">${c.kalanGun < 0 ? Math.abs(c.kalanGun) + " gün gecikti" : c.kalanGun + " gün"}</span></td>
                <td>${statusPill(c.durum)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  /* ---------- 6. KASA & BANKA ---------- */
  kasa() {
    const max = Math.max(...DATA.nakitAkis.map(m => m.giren));
    const bars = DATA.nakitAkis.map(m => `
      <div class="bar-wrap">
        <div style="display:flex;align-items:flex-end;gap:3px;height:100%;width:100%;justify-content:center">
          <div class="bar" style="height:0%" data-h="${(m.giren / max) * 100}" data-tl="Giren ${fmtTL.format(m.giren)}"></div>
          <div class="bar" style="height:0%;background:linear-gradient(180deg,#e8913a,#c56e12)" data-h="${(m.cikan / max) * 100}" data-tl="Çıkan ${fmtTL.format(m.cikan)}"></div>
        </div>
        <span class="bar-label">${m.ay}</span>
      </div>`).join("");

    return `
      <section class="view-head">
        <div>
          <h1>Kasa & Banka</h1>
          <div class="sub">Nakit akışı ve hareket takibi</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("refresh")} Mutabakat</button>
          <button class="btn primary" data-action="modal" data-modal="kasa">${icon("plus")} Kasa Hareketi</button>
        </div>
      </section>

      <div class="grid-2 eq">
        <div class="grid-2 eq" style="grid-template-columns:1fr 1fr;gap:14px">
          <div class="kpi" style="--kpi-accent:#0fae7c;--kpi-bg:#e6f7f0">
            <div class="kpi-top"><span class="kpi-label">Kasa 1</span><span class="kpi-icon">${icon("wallet")}</span></div>
            <div class="kpi-value" data-count="430245.75">0</div>
            <div class="kpi-note">Nakit · ₺12.400 döviz dahil</div>
          </div>
          <div class="kpi" style="--kpi-accent:#2f6fed;--kpi-bg:#eaf0fe">
            <div class="kpi-top"><span class="kpi-label">Akbank</span><span class="kpi-icon">${icon("bank")}</span></div>
            <div class="kpi-value" data-count="487100.0">0</div>
            <div class="kpi-note">TR12 0006 4000 1122 · son senk 5 dk</div>
          </div>
          <div class="kpi" style="--kpi-accent:#7c5cd6;--kpi-bg:#f0ecfc">
            <div class="kpi-top"><span class="kpi-label">Garanti</span><span class="kpi-icon">${icon("bank")}</span></div>
            <div class="kpi-value" data-count="612345.0">0</div>
            <div class="kpi-note">TR21 0006 1000 9987 · son senk 5 dk</div>
          </div>
          <div class="kpi" style="--kpi-accent:#e8960c;--kpi-bg:#fdf3e0">
            <div class="kpi-top"><span class="kpi-label">İş Bankası</span><span class="kpi-icon">${icon("bank")}</span></div>
            <div class="kpi-value" data-count="313100.15">0</div>
            <div class="kpi-note">TR33 0006 4000 5566 · son senk 5 dk</div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>Nakit Akışı <span class="hl">· Son 6 Ay</span></h3></div>
          <div class="panel-body">
            <div class="mini-chart">${bars}</div>
            <div class="chart-legend">
              <span class="lg"><span class="sw" style="background:#19c992"></span> Giren</span>
              <span class="lg"><span class="sw" style="background:#e8913a"></span> Çıkan</span>
              <span style="margin-left:auto" class="lg"><b>₺120.000</b> — Temmuz net nakit</span>
            </div>
          </div>
        </div>
      </div>

      <div class="panel" style="margin-top:14px">
        <div class="panel-head"><h3>Son Hareketler</h3></div>
        <table class="tbl">
          <thead><tr><th>Tarih</th><th>Açıklama</th><th>Hesap</th><th>Tür</th><th style="text-align:right">Tutar</th></tr></thead>
          <tbody>
            ${DATA.hareketler.map(h => `
              <tr>
                <td class="mono">${h.tarih}</td>
                <td><span class="cell-main">${esc(h.aciklama)}</span></td>
                <td class="mono">${esc(h.hesap)}</td>
                <td>${h.tur === "giren" ? statusPill("Tahsil Edildi") : '<span class="pill red"><span class="dot"></span>Ödeme</span>'}</td>
                <td class="num ${h.tur === "giren" ? "pos" : "neg"}" style="text-align:right">${h.tur === "giren" ? "+" : "−"}${fmtTL.format(h.tutar)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  /* ---------- 7. RAPORLAMA ---------- */
  rapor() {
    return `
      <section class="view-head">
        <div>
          <h1>Raporlama</h1>
          <div class="sub">Satıştan stoğa mali raporlar · tek tıkla dışa aktar</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("print")} Yazdır</button>
          <button class="btn dark">${icon("download")} PDF İndir</button>
        </div>
      </section>

      <div class="grid-3" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
        <div class="report-card">
          <div class="rc-head"><h4>Toplam Satış</h4><span class="pill green">▲ %14,1</span></div>
          <div class="rc-val">${fmtTL.format(1046000)}</div>
          <div class="rc-sub">Temmuz 2026 · 412 fatura · 8.390 satır</div>
        </div>
        <div class="report-card">
          <div class="rc-head"><h4>Brüt Kâr</h4><span class="pill green">▲ %9,6</span></div>
          <div class="rc-val">${fmtTL.format(348000)}</div>
          <div class="rc-sub">%33,2 marj · geçen ay %31,8</div>
        </div>
        <div class="report-card">
          <div class="rc-head"><h4>Stok Değeri</h4><span class="pill gray">• Sabit</span></div>
          <div class="rc-val">${fmtTL.format(2847300)}</div>
          <div class="rc-sub">Ortalama maliyet yöntemi · 3 depo</div>
        </div>
        <div class="report-card">
          <div class="rc-head"><h4>Tahsilat / Ödeme</h4><span class="pill green">▲ %11,8</span></div>
          <div class="rc-val">₺683.420 / ₺572.100</div>
          <div class="rc-sub">Tahsilat oranı %119,4 · son 30 gün</div>
        </div>
        <div class="report-card">
          <div class="rc-head"><h4>Alacak Yaşlandırma</h4><span class="pill amber">3 riskli</span></div>
          <div class="rc-val">${fmtTL.format(807060.9)}</div>
          <div class="rc-sub">30+ gün gecikmeli: ₺96.400</div>
        </div>
        <div class="report-card">
          <div class="rc-head"><h4>Bayi Geliri</h4><span class="pill green">▲ %22,4</span></div>
          <div class="rc-val">₺1.284.500</div>
          <div class="rc-sub">5 aktif bayi · SaaS abonelik geliri</div>
        </div>
      </div>

      <div class="grid-2" style="margin-top:14px">
        <div class="panel">
          <div class="panel-head"><h3>En Çok Satan Ürünler <span class="hl">· Temmuz</span></h3><button class="link">Tüm Rapor</button></div>
          <div class="panel-body flush">
            ${[
              ["Erkek Pamuklu Gömlek", 1240, 549.0],
              ["Kot Pantolon Slim", 980, 899.0],
              ["Spor Ayakkabı Kış Serisi", 764, 1299.0],
              ["Şal Koleksiyon Mevsimlik", 610, 349.0],
              ["Takım Elbise Klasik", 142, 5490.0],
            ].map(([ad, adet, fiyat], i) => `
              <div class="list-item">
                <div class="li-icon" style="background:#f0ecfc;color:var(--purple);font-family:var(--font-m);font-weight:700;font-size:12px">#${i + 1}</div>
                <div class="li-body"><strong>${esc(ad)}</strong><span>${adet} adet satıldı</span></div>
                <span class="li-val">${fmtTL.format(adet * fiyat)}</span>
              </div>`).join("")}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>Alacak Yaşlandırma</h3><button class="link">Tahsilat Takibi</button></div>
          <div class="panel-body">
            ${[
              ["0–30 gün", 512000, 63.4, "var(--emerald)"],
              ["31–60 gün", 154300, 19.1, "var(--blue)"],
              ["61–90 gün", 44360, 5.5, "var(--amber)"],
              ["90+ gün", 96400, 11.9, "var(--red)"],
            ].map(([lab, val, pct, col]) => `
              <div style="display:flex;align-items:center;gap:12px;padding:8px 0">
                <span style="width:80px;font-size:12px;font-weight:700;color:var(--muted)">${esc(lab)}</span>
                <div class="prog" style="flex:1;width:auto"><i style="width:${pct}%;background:${col}"></i></div>
                <span class="num" style="width:110px;text-align:right">${fmtTL.format(val)}</span>
              </div>`).join("")}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:12px 14px;background:var(--canvas);border-radius:10px">
              <strong style="font-size:12px;color:var(--muted)">Toplam Alacak</strong>
              <span class="num" style="font-size:15px;font-weight:700">${fmtTL.format(807060.9)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* ---------- 8. E-BELGE ---------- */
  ebelge() {
    const turs = ["Tümü", "E-Fatura", "E-Arşiv", "E-İrsaliye", "E-SMM"];
    return `
      <section class="view-head">
        <div>
          <h1>E-Belge</h1>
          <div class="sub">GİB uyumlu e-fatura, e-arşiv, e-irsaliye ve e-SMM yönetimi</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("refresh")} Senkronize Et</button>
          <button class="btn primary" data-action="modal" data-modal="fatura">${icon("plus")} Yeni E-Fatura</button>
        </div>
      </section>

      <div class="gib-banner">
        <div class="gib-logo">GİB</div>
        <div>
          <strong>ESS Entegrasyonu Aktif — İzibiz Gateway v2.4</strong>
          <div class="gib-sub">GİB üretim ortamına bağlı · e-fatura, e-arşiv, e-irsaliye, e-SMM şablonları hazır · yanıt izleme çalışıyor</div>
        </div>
        <div class="gib-right">
          <span class="pill green"><span class="dot"></span> Üretim</span>
          <span class="pill blue"><span class="dot"></span> Şartname v2.3</span>
          <span class="live-dot"></span>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="stat-ic" style="background:var(--emerald-soft);color:var(--emerald-2)">${icon("doc")}</div><div><strong>1.284</strong><span>Bu Ay E-Fatura</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--blue-soft);color:var(--blue)">${icon("check")}</div><div><strong>%98,2</strong><span>Kabul Oranı</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--amber-soft);color:var(--amber)">${icon("alert")}</div><div><strong>4</strong><span>Kayıt Bekleyen</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--red-soft);color:var(--red)">${icon("alert")}</div><div><strong>1</strong><span>Reddedilen</span></div></div>
      </div>

      <div class="tabs" id="ebTabs">
        ${turs.map((t, i) => `<button class="tab ${i === 0 ? "active" : ""}" data-eb="${t}">${t}</button>`).join("")}
      </div>

      <div class="panel">
        <table class="tbl">
          <thead><tr><th>Belge No</th><th>Tip</th><th>Alıcı</th><th style="text-align:right">Tutar</th><th>Tarih</th><th>Zarf No</th><th>Durum</th><th></th></tr></thead>
          <tbody id="ebBody">
            ${DATA.ebelge.map(e => ebRow(e)).join("")}
          </tbody>
        </table>
      </div>

      <div class="footer-note">Belgeler GİB şartnamelerine uygun imzalanır, ESS üzerinden gönderilir ve 10 yıl süreyle saklanır.</div>
    `;
  },

  /* ---------- 9. BAYİLER ---------- */
  bayi() {
    return `
      <section class="view-head">
        <div>
          <h1>Bayiler</h1>
          <div class="sub">Bayi bazlı yetkilendirme, raporlama ve işlem izolasyonu</div>
        </div>
        <div class="head-actions">
          <button class="btn ghost">${icon("download")} Bayi Raporu</button>
          <button class="btn primary" data-action="modal" data-modal="bayi">${icon("plus")} Yeni Bayi</button>
        </div>
      </section>

      <div class="stat-row">
        <div class="stat"><div class="stat-ic" style="background:var(--emerald-soft);color:var(--emerald-2)">${icon("building")}</div><div><strong>5</strong><span>Aktif Bayi</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--blue-soft);color:var(--blue)">${icon("users")}</div><div><strong>33</strong><span>Toplam Kullanıcı</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:#f0ecfc;color:var(--purple)">${icon("doc")}</div><div><strong>5.104</strong><span>Bu Ay Toplam Fatura</span></div></div>
        <div class="stat"><div class="stat-ic" style="background:var(--amber-soft);color:var(--amber)">${icon("chart")}</div><div><strong>₺1.284.500</strong><span>Bayi Geliri</span></div></div>
      </div>

      <div class="alert good">${icon("check")}<span><b>Multi-tenant izolasyon aktif.</b> Her bayi yalnızca kendi <b>tenant_id</b> verisine erişir — schema bazlı bölümlendirme uygulanır.</span></div>

      <div class="panel">
        <table class="tbl">
          <thead><tr><th>Bayi</th><th>Tenant ID</th><th>Plan</th><th>Kullanıcı</th><th>Fatura Kotası</th><th style="text-align:right">Kullanım</th><th>Durum</th><th></th></tr></thead>
          <tbody>
            ${DATA.bayiler.map(b => {
              const pct = Math.round(b.kullanilan / b.faturaKota * 100);
              return `
              <tr>
                <td><span class="cell-main">${esc(b.ad)}</span></td>
                <td class="mono">${b.id}</td>
                <td><span class="pill ${b.plan === "Kurumsal" ? "purple" : b.plan === "Profesyonel" ? "blue" : "gray"}">${b.plan}</span></td>
                <td class="num">${b.kullanici}</td>
                <td class="mono">${b.faturaKota.toLocaleString("tr-TR")}/ay</td>
                <td><div style="display:flex;align-items:center;gap:9px;justify-content:flex-end"><div class="prog"><i style="width:${pct}%;${pct >= 95 ? "background:var(--amber)" : ""}"></i></div><span class="mono" style="font-size:11px">%${pct}</span></div></td>
                <td>${statusPill(b.durum)}</td>
                <td><button class="btn ghost sm" data-action="modal" data-modal="bayiDetay" data-bayi="${b.id}">${icon("eye")} Yönet</button></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="panel" style="margin-top:14px">
        <div class="panel-head"><h3>Entegrasyon Durumu <span class="hl">· 21 bağlantı</span></h3><span class="pill green"><span class="dot"></span> 19/21 aktif</span></div>
        <div class="panel-body">
          <div class="status-list">
            ${[
              ["Akbank", "T", "Banka · hesap senkronu 5 dk", "ok"],
              ["Garanti BBVA", "G", "Banka · hesap senkronu 5 dk", "ok"],
              ["İş Bankası", "İ", "Banka · hesap senkronu 5 dk", "ok"],
              ["Trendyol", "T", "Pazaryeri · sipariş + stok", "ok"],
              ["Hepsiburada", "H", "Pazaryeri · sipariş + stok", "ok"],
              ["Shopify", "S", "E-ticaret · ürün + sipariş", "ok"],
              ["iyzico", "i", "Tahsilat · sanal POS", "ok"],
              ["BarkodX Pro", "B", "Barkod yazılımı · etiket", "ok"],
              ["N11", "N", "Pazaryeri · sipariş + stok", "fail"],
              ["Papara Ticari", "P", "Tahsilat · dijital cüzdan", "fail"],
            ].map(([ad, l, detay, st]) => `
              <div class="connector">
                <div class="c-logo" style="background:${st === "ok" ? "linear-gradient(135deg,#14c98f,#0a8a63)" : "linear-gradient(135deg,#e5484d,#b02b30)"}">${l}</div>
                <div class="c-body"><strong>${esc(ad)}</strong><span>${esc(detay)}</span></div>
                <div class="c-status" style="color:${st === "ok" ? "var(--emerald-2)" : "var(--red)"}">
                  <span class="dot" style="width:7px;height:7px;border-radius:50%;background:currentColor"></span>
                  ${st === "ok" ? "Bağlı" : "Kesildi"}
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    `;
  },
};

/* ================================================================
   Satır yardımcıları
   ================================================================ */

function cariRow(c) {
  return `
    <tr data-tip="${c.tip}" data-query="${(c.unvan + " " + c.id + " " + c.grup).toLowerCase()}">
      <td class="mono">${c.id}</td>
      <td><span class="cell-main">${esc(c.unvan)}</span><span class="cell-sub">${esc(c.grup)}</span></td>
      <td><span class="pill gray">${esc(c.grup)}</span></td>
      <td class="mono">${esc(c.telefon)}</td>
      <td class="mono">${c.sonIslem}</td>
      <td class="num ${c.bakiye > 0 ? "neg" : c.bakiye < 0 ? "pos" : ""}" style="text-align:right">${c.bakiye === 0 ? "—" : fmtTL.format(Math.abs(c.bakiye))}</td>
      <td>${statusPill(c.tip)}</td>
      <td><button class="btn ghost sm" data-action="modal" data-modal="tahsilat">${icon("arrowDown")} İşlem</button></td>
    </tr>`;
}

function stokRow(u) {
  const pct = u.kritik > 0 ? Math.min(100, (u.stok / (u.kritik * 4)) * 100) : 0;
  const color = u.stok === 0 ? "var(--red)" : u.stok <= u.kritik ? "var(--amber)" : "var(--emerald)";
  return `
    <tr data-depo="${u.depo}">
      <td><span class="cell-main">${esc(u.ad)}</span><span class="cell-sub">${esc(u.birim)}</span></td>
      <td class="mono">${u.id}</td>
      <td><span class="pill gray">${esc(u.kategori)}</span></td>
      <td class="mono">${esc(u.depo)}</td>
      <td class="num">${u.stok}</td>
      <td class="num" style="color:var(--faint)">${u.kritik}</td>
      <td><div class="stock-gauge"><i style="width:${pct}%;background:${color}"></i></div></td>
      <td class="num" style="text-align:right">${fmtTL.format(u.fiyat)}</td>
      <td>${u.stok === 0 ? statusPill("Reddedildi") : u.stok <= u.kritik ? statusPill("Kayıt Bekliyor") : statusPill("Aktif")}</td>
    </tr>`;
}

function ebRow(e) {
  return `
    <tr data-eb="${e.tip}">
      <td class="mono">${e.no}</td>
      <td><span class="pill ${e.tip === "E-Fatura" ? "green" : e.tip === "E-Arşiv" ? "blue" : e.tip === "E-İrsaliye" ? "purple" : "amber"}">${e.tip}</span></td>
      <td><span class="cell-main">${esc(e.cari)}</span></td>
      <td class="num" style="text-align:right">${e.tutar === 0 ? "—" : fmtTL.format(e.tutar)}</td>
      <td class="mono">${e.tarih}</td>
      <td class="mono" style="color:${e.zarf === "-" ? "var(--faint)" : "var(--muted)"}">${e.zarf}</td>
      <td>${statusPill(e.durum)}</td>
      <td><button class="btn ghost sm" data-action="toast" data-msg="Belge ${e.no} indiriliyor (demo)">${icon("download")}</button></td>
    </tr>`;
}

/* ================================================================
   Donut SVG
   ================================================================ */

function donutSvg(parts, label) {
  const r = 52, c = 2 * Math.PI * r;
  const total = parts.reduce((a, p) => a + p.v, 0);
  let offset = 0;
  const segs = parts.map(p => {
    const len = (p.v / total) * c;
    const s = `<circle r="${r}" cx="64" cy="64" fill="none" stroke="${p.c}" stroke-width="13"
      stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 64 64)"/>`;
    offset += len;
    return s;
  }).join("");
  return `
    <svg viewBox="0 0 128 128" style="width:100%;height:100%">
      <circle r="${r}" cx="64" cy="64" fill="none" stroke="#eef1f6" stroke-width="13"/>
      ${segs}
      <text x="64" y="60" text-anchor="middle" font-family="var(--font-m)" font-size="13" font-weight="700" fill="var(--ink)">${label}</text>
      <text x="64" y="75" text-anchor="middle" font-family="var(--font-b)" font-size="9.5" fill="var(--faint)">%100 izole</text>
    </svg>`;
}

/* ================================================================
   Modal içerikleri
   ================================================================ */

const Modals = {
  fatura: `
    <div class="field-row">
      <div class="field"><label>Fatura Tipi</label><select><option>E-Fatura</option><option>E-Arşiv Fatura</option><option>E-İrsaliye</option><option>E-SMM</option></select></div>
      <div class="field"><label>Alıcı Cari</label><select><option>İstanbul Tekstil Ltd. Şti.</option><option>Karadeniz İhracat A.Ş.</option><option>Ege Giyim Mağazacılık</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Tarih</label><input type="date" value="2026-07-18"></div>
      <div class="field"><label>Vade</label><input type="date" value="2026-08-17"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>KDV Dahil Tutar (₺)</label><input type="number" value="184750.50"></div>
      <div class="field"><label>Para Birimi</label><select><option>TRY</option><option>USD</option><option>EUR</option></select></div>
    </div>
    <div class="field"><label>Açıklama</label><input type="text" placeholder="Fatura açıklaması…"></div>
    <div class="alert good" style="margin:0">${icon("check")}<span>Belge GİB şartnamesine uygun oluşturulur, ESS üzerinden imzalanır ve gönderilir.</span></div>
  `,
  tahsilat: `
    <div class="field"><label>Cari Hesap</label><select><option>İstanbul Tekstil Ltd. Şti. — ₺184.750,50 borçlu</option><option>Ege Giyim Mağazacılık — ₺42.180,00 borçlu</option></select></div>
    <div class="field-row">
      <div class="field"><label>Tutar (₺)</label><input type="number" value="84500.00"></div>
      <div class="field"><label>Yöntem</label><select><option>Banka Havalesi</option><option>Nakit</option><option>Çek</option><option>Senet</option><option>Kredi Kartı</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Hesap</label><select><option>Garanti · TR21 0006</option><option>Akbank · TR12 0006</option><option>Kasa 1</option></select></div>
      <div class="field"><label>Tarih</label><input type="date" value="2026-07-18"></div>
    </div>
  `,
  odeme: `
    <div class="field"><label>Tedarikçi Cari</label><select><option>Bursa Kumaş Sanayi — ₺212.450,75 alacaklı</option><option>Anadolu Konfeksiyon A.Ş.</option></select></div>
    <div class="field-row">
      <div class="field"><label>Tutar (₺)</label><input type="number" value="150000.00"></div>
      <div class="field"><label>Yöntem</label><select><option>Banka Havalesi</option><option>Nakit</option><option>Çek</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Hesap</label><select><option>Akbank · TR12 0006</option><option>Garanti · TR21 0006</option></select></div>
      <div class="field"><label>Tarih</label><input type="date" value="2026-07-18"></div>
    </div>
  `,
  cari: `
    <div class="field-row">
      <div class="field"><label>Unvan</label><input type="text" placeholder="Örn: Yeni Müşteri Ticaret A.Ş."></div>
      <div class="field"><label>Grup</label><select><option>Toptan</option><option>Perakende</option><option>Tedarikçi</option><option>İhracat</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Vergi No / TCKN</label><input type="text" placeholder="1112223334"></div>
      <div class="field"><label>Telefon</label><input type="text" placeholder="0212 555 00 00"></div>
    </div>
    <div class="field"><label>E-posta (e-belge için)</label><input type="email" placeholder="info@firma.com"></div>
  `,
  urun: `
    <div class="field-row">
      <div class="field"><label>Ürün Adı</label><input type="text" placeholder="Örn: Erkek Keten Gömlek"></div>
      <div class="field"><label>Kategori</label><select><option>Gömlek</option><option>Pantolon</option><option>Dış Giyim</option><option>Aksesuar</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Satış Fiyatı (₺)</label><input type="number" value="649.00"></div>
      <div class="field"><label>KDV</label><select><option>%20</option><option>%10</option><option>%1</option></select></div>
    </div>
    <div class="field"><label>Varyantlar</label><input type="text" placeholder="Renk: Siyah, Beyaz · Beden: 38, 40, 42"></div>
  `,
  stok: `
    <div class="field"><label>Ürün</label><select><option>Spor Ayakkabı Kış Serisi (SKU-1005)</option><option>Mont Kışlık Su Geçirmez</option><option>Kadın Bluz Koleksiyon</option></select></div>
    <div class="field-row">
      <div class="field"><label>Miktar</label><input type="number" value="50"></div>
      <div class="field"><label>Depo</label><select><option>Merkez Depo</option><option>Mağaza 1</option><option>Mağaza 2</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Birim Maliyet (₺)</label><input type="number" value="780.00"></div>
      <div class="field"><label>Tarih</label><input type="date" value="2026-07-18"></div>
    </div>
  `,
  ceksenet: `
    <div class="field-row">
      <div class="field"><label>Tür</label><select><option>Çek</option><option>Senet</option></select></div>
      <div class="field"><label>Cari</label><select><option>İstanbul Tekstil Ltd. Şti.</option><option>Karadeniz İhracat A.Ş.</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Tutar (₺)</label><input type="number" value="50000.00"></div>
      <div class="field"><label>Vade Tarihi</label><input type="date" value="2026-09-18"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Banka</label><select><option>Akbank</option><option>Garanti</option><option>İş Bankası</option><option>Diğer</option></select></div>
      <div class="field"><label>Belge No</label><input type="text" placeholder="ÇK-…"></div>
    </div>
  `,
  kasa: `
    <div class="field"><label>Hesap</label><select><option>Kasa 1</option><option>Akbank</option><option>Garanti</option><option>İş Bankası</option></select></div>
    <div class="field-row">
      <div class="field"><label>Tür</label><select><option>Giren</option><option>Çıkan</option></select></div>
      <div class="field"><label>Tutar (₺)</label><input type="number" value="1000.00"></div>
    </div>
    <div class="field"><label>Açıklama</label><input type="text" placeholder="Hareket açıklaması…"></div>
  `,
  bayi: `
    <div class="field-row">
      <div class="field"><label>Bayi Adı</label><input type="text" placeholder="Örn: Samsun Moda Ticaret"></div>
      <div class="field"><label>Plan</label><select><option>Başlangıç</option><option>Profesyonel</option><option>Kurumsal</option></select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Fatura Kotası (ay)</label><input type="number" value="500"></div>
      <div class="field"><label>Kullanıcı Sayısı</label><input type="number" value="5"></div>
    </div>
    <div class="alert good" style="margin:0">${icon("check")}<span>Yeni bayinin <b>tenant_id</b> ve schema izolasyonu otomatik oluşturulur.</span></div>
  `,
  bayiDetay: `
    <div class="alert good" style="margin:0">${icon("check")}<span>Bayi yönetimi demo modunda — canlı sistemde burada kota, kullanıcı ve raporlama yönetilir.</span></div>
  `,
};

/* ================================================================
   Uygulama
   ================================================================ */

let currentView = "dashboard";

function render(view) {
  const content = $("#content");
  content.innerHTML = Views[view] ? Views[view]() : "<div class='empty-hint'>Görünüm bulunamadı.</div>";
  $$("#nav .nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
  currentView = view;

  $$(".bar[data-h]").forEach(b => requestAnimationFrame(() => setTimeout(() => { b.style.height = b.dataset.h + "%"; }, 60)));
  countUpAll();
  bindViewEvents();
}

function bindViewEvents() {
  $$("[data-goto]").forEach(b => b.addEventListener("click", () => render(b.dataset.goto)));
  $$("[data-action]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.action === "modal") openModal(b.dataset.modal);
    if (b.dataset.action === "toast") toast(b.dataset.msg);
  }));

  const cariSearch = $("#cariSearch");
  if (cariSearch) cariSearch.addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    $$("#cariTbl tbody tr").forEach(tr => tr.style.display = tr.dataset.query.includes(q) ? "" : "none");
  });
  $$(".chips .chip").forEach(ch => ch.addEventListener("click", () => {
    $$(".chips .chip").forEach(c => c.classList.remove("active"));
    ch.classList.add("active");
    const f = ch.dataset.filter;
    $$("#cariTbl tbody tr").forEach(tr => tr.style.display = f === "all" || tr.dataset.tip === f ? "" : "none");
  }));

  $$("#depoTabs .tab").forEach(t => t.addEventListener("click", () => {
    $$("#depoTabs .tab").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    const d = t.dataset.depo;
    $$("#stokBody tr").forEach(tr => tr.style.display = d === "all" || tr.dataset.depo === d ? "" : "none");
  }));

  $$("#ebTabs .tab").forEach(t => t.addEventListener("click", () => {
    $$("#ebTabs .tab").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    const d = t.dataset.eb;
    $$("#ebBody tr").forEach(tr => tr.style.display = d === "Tümü" || tr.dataset.eb === d ? "" : "none");
  }));

  $$(".product-row").forEach(r => r.addEventListener("click", () => {
    $$(`.variant-row[data-sku="${r.dataset.sku}"]`).forEach(v => v.style.display = v.style.display === "none" ? "" : "none");
  }));
}

function openModal(name) {
  $("#modalTitle").textContent = ({ fatura: "Yeni E-Fatura", tahsilat: "Tahsilat Girişi", odeme: "Ödeme Girişi", cari: "Yeni Cari Hesap", urun: "Yeni Ürün", stok: "Stok Girişi", ceksenet: "Yeni Çek / Senet", kasa: "Kasa Hareketi", bayi: "Yeni Bayi", bayiDetay: "Bayi Yönetimi" })[name] || "Form";
  $("#modalBody").innerHTML = Modals[name] || "<div class='empty-hint'>İçerik yok.</div>";
  $("#modalBackdrop").hidden = false;
  setTimeout(() => $("#modalSave").focus(), 50);
}

function closeModal() { $("#modalBackdrop").hidden = true; }

function init() {
  $$("#nav .nav-item").forEach(n => n.addEventListener("click", () => {
    if (n.dataset.view === "logout") { toast("Demo oturumu kapatılıyor…"); return; }
    render(n.dataset.view);
  }));

  $("#modalClose").addEventListener("click", closeModal);
  $("#modalCancel").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", e => { if (e.target.id === "modalBackdrop") closeModal(); });
  $("#modalSave").addEventListener("click", () => {
    closeModal();
    toast("İşlem başarıyla kaydedildi (demo — veritabanına yazılmadı).");
  });
  $("#bellBtn").addEventListener("click", () => toast("3 yeni bildirim: 2 kritik stok, 1 e-fatura yanıtı."));

  const search = $("#globalSearch");
  search.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const q = search.value.trim().toLowerCase();
      if (q.includes("fatura") || q.includes("e-fatura")) { render("ebelge"); toast("E-Belge modülü açıldı."); }
      else if (q.includes("cari")) { render("cari"); toast("Cari hesap modülü açıldı."); }
      else if (q.includes("stok")) { render("stok"); toast("Stok modülü açıldı."); }
      else if (q.includes("rapor")) { render("rapor"); toast("Raporlama modülü açıldı."); }
      else if (q.trim()) { render("dashboard"); toast(`"${q}" için sonuç bulunamadı (demo).`); }
    }
  });

  render("dashboard");
}

document.addEventListener("DOMContentLoaded", init);
