# Engineering Fundamentals Lab

Simulasi interaktif matematika, fisika, dan mesin otomotif. Tanpa build step: buka `index.html` langsung di browser (butuh internet untuk Tailwind, Lucide, Three.js dari CDN).

## Struktur

```
engineering-lab/
├── index.html                 Shell halaman + meta SEO (tanpa logika, tanpa markup modul)
├── site.webmanifest, robots.txt, sitemap.xml
├── scripts/set-domain.mjs     Ganti domain placeholder di file SEO
├── data/                      Data statis (dtc-motor.js, katalog-honda.js, toko-online.js)
├── simulasi-3d/               3 simulasi Three.js (dimuat lewat iframe)
└── assets/
    ├── css/styles.css
    ├── img/                   favicon, og-image, ikon PWA
    └── js/
        ├── config/tailwind-config.js
        ├── core/
        │   ├── registry.js       ModuleTemplates, ModuleRegistry, registerModule(), resetModule()
        │   ├── modules-meta.js   Daftar modul: menu sidebar + judul/deskripsi SEO
        │   ├── utils.js          Warna tema, canvas DPI-aware, escHTML
        │   ├── mount.js          Membangun menu dan mengisi <section> dari template
        │   ├── seo.js            Update <title>/description/OG per modul
        │   ├── navigation.js     Sidebar, tema, pergantian modul, routing #/modul
        │   └── app.js            Init semua modul + loop animasi
        └── modules/<modul>/
            ├── template.js       Markup HTML modul
            └── <modul>.js        State, perhitungan, render, registerModule(...)
```

## Menambah modul baru

1. Buat `assets/js/modules/<kunci>/template.js` (isi `ModuleTemplates.<kunci> = String.raw\`...\``) dan `<kunci>.js` (panggil `registerModule('<kunci>', { init, render, reset, onEnter })`).
2. Tambahkan entri di `assets/js/core/modules-meta.js` (menu + judul/deskripsi SEO).
3. Tambahkan `<section id="mod-<kunci>" class="module-section hidden space-y-6"></section>` dan dua tag `<script>` di `index.html`.

## SEO

- Setelah tahu domain: `node scripts/set-domain.mjs https://domainanda.com` (mengganti `https://your-domain.com` di `index.html`, `robots.txt`, `sitemap.xml`).
- Tiap modul punya URL hash yang bisa dibagikan (`index.html#/dtc`), dan judul + deskripsi halaman ikut berubah saat modul dibuka.
- Hash tidak dihitung sebagai URL terpisah oleh mesin pencari; sitemap hanya berisi halaman utama.
