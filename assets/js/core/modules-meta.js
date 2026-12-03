// Sumber tunggal metadata modul: navigasi sidebar + SEO (judul & deskripsi per modul)
const MODULE_GROUPS = [
    { id: 'belajar', label: 'Modul Pembelajaran' },
    { id: 'sim3d', label: 'Simulasi 3D Mesin' },
    { id: 'data', label: 'Data Referensi Motor' },
];

const MODULE_META = [
    {
        key: 'aritmetika', group: 'belajar', number: 1, icon: 'cog',
        label: "Aritmetika", subtitle: "Rasio Gigi & Toleransi",
        seoTitle: "Aritmetika Terapan: Rasio Roda Gigi & Toleransi Dimensi",
        seoDescription: "Simulasi interaktif rasio roda gigi (RPM dan torsi) serta toleransi dimensi manufaktur CNC. Belajar aritmetika terapan untuk teknik mesin dan otomotif."
    },
    {
        key: 'aljabar', group: 'belajar', number: 2, icon: 'trending-up',
        label: "Aljabar", subtitle: "Persamaan Linier & Hooke",
        seoTitle: "Aljabar: Persamaan Linier & Hukum Hooke",
        seoDescription: "Visualisasi persamaan linier lewat Hukum Hooke pada pegas: gaya, konstanta pegas, dan pertambahan panjang dengan grafik interaktif."
    },
    {
        key: 'geometri', group: 'belajar', number: 3, icon: 'cylinder',
        label: "Geometri", subtitle: "Bore, Stroke & Volume",
        seoTitle: "Geometri Silinder: Bore, Stroke & Volume Mesin",
        seoDescription: "Hitung volume silinder serta hubungan bore dan stroke pada mesin dengan animasi piston interaktif."
    },
    {
        key: 'trigonometri', group: 'belajar', number: 4, icon: 'compass',
        label: "Trigonometri", subtitle: "Vektor Gaya & Sinus",
        seoTitle: "Trigonometri: Vektor Gaya, Lingkaran Satuan & Gelombang Sinus",
        seoDescription: "Pelajari uraian vektor gaya, lingkaran satuan, dan gelombang sinus lewat simulasi interaktif untuk dunia teknik."
    },
    {
        key: 'tangga', group: 'belajar', number: 5, icon: 'arrow-down-up',
        label: "Tangga Satuan", subtitle: "Panjang, Massa, Luas, Vol, SI",
        seoTitle: "Tangga Satuan: Konversi Panjang, Massa, Luas & Volume",
        seoDescription: "Konversi satuan metrik dan prefiks SI teknik dengan metode tangga satuan: km sampai mm, kg sampai mg, cm³ ke cc, dan lainnya."
    },
    {
        key: 'satuan', group: 'belajar', number: 6, icon: 'gauge',
        label: "Satuan Teknik", subtitle: "mm, cm², bar, kPa, Nm",
        seoTitle: "Satuan Teknik: Luas Penampang, Tekanan (bar, kPa) & Torsi (Nm)",
        seoDescription: "Pahami luas penampang, tekanan (bar, kPa, MPa), dan torsi (Nm) lewat simulasi interaktif untuk teknik mesin."
    },
    {
        key: 'fisika', group: 'belajar', number: 7, icon: 'box',
        label: "Fisika Dasar", subtitle: "Newton II, Gesekan & Daya",
        seoTitle: "Fisika Dasar: Hukum Newton II, Gesekan, Usaha & Daya",
        seoDescription: "Simulasi gaya dorong, massa, dan koefisien gesek untuk memahami percepatan, usaha, dan daya."
    },
    {
        key: 'cvt', group: 'belajar', number: 8, icon: 'sliders',
        label: "Tuning CVT", subtitle: "Pulley, Roller, Per & km/j",
        seoTitle: "Tuning CVT Motor Matic: Pulley, Roller & Per CVT",
        seoDescription: "Kalkulator dan simulator CVT motor matic: pengaruh berat roller, per CVT, dan rasio gardan terhadap RPM dan kecepatan (km/jam)."
    },
    {
        key: 'noken', group: 'sim3d', number: 9, icon: 'camera',
        label: "Noken As", subtitle: "Klep Bebas vs Overlap",
        seoTitle: "Simulasi 3D Noken As: Klep Bebas vs Overlap",
        seoDescription: "Simulasi 3D noken as mesin 4-tak: posisi tonjolan, pelatuk, dan celah klep saat klep bebas (TOP kompresi) dan overlap."
    },
    {
        key: 'magnet', group: 'sim3d', number: 10, icon: 'zap',
        label: "Magnet TOP", subtitle: "Posisi Piston TMA",
        seoTitle: "Simulasi 3D Magnet TOP & Posisi Piston TMA",
        seoDescription: "Pelajari hubungan tanda TOP pada magnet dengan posisi piston di Titik Mati Atas (TMA) mesin 4-tak lewat simulasi 3D."
    },
    {
        key: 'ring', group: 'sim3d', number: 11, icon: 'circle-dot',
        label: "Ring Piston", subtitle: "Pemasangan Seher 4-Tak",
        seoTitle: "Simulasi 3D Pemasangan Ring Piston (Seher) 4-Tak",
        seoDescription: "Panduan 3D pemasangan ring piston (seher): urutan, arah, dan posisi celah ring pada mesin 4-tak."
    },
    {
        key: 'dtc', group: 'data', number: 12, icon: 'triangle-alert',
        label: "Kode DTC Motor", subtitle: "578 kode OBD-II (ID & EN)",
        seoTitle: "Daftar Kode DTC Motor (OBD-II P0xxx) Bahasa Indonesia",
        seoDescription: "578 kode DTC OBD-II beserta arti dalam bahasa Indonesia dan Inggris, dikelompokkan per sistem: injeksi, sensor, pengapian, dan emisi."
    },
    {
        key: 'katalog', group: 'data', number: 13, icon: 'book-open',
        label: "Katalog Honda", subtitle: "Suku cadang, Online & PDF",
        seoTitle: "Katalog Suku Cadang Honda: Bebek, Matic & Sport",
        seoDescription: "Cari katalog suku cadang Honda per model dan kode motor, lengkap dengan tautan katalog online dan PDF."
    },
    {
        key: 'toko', group: 'data', number: 14, icon: 'store',
        label: "Toko Spare Part", subtitle: "Rekomendasi toko online",
        seoTitle: "Rekomendasi Toko Spare Part Motor Online",
        seoDescription: "Daftar toko spare part motor di Shopee, termasuk toko official, plus pencarian cepat part langsung di Shopee."
    },
];

const DEFAULT_MODULE = 'aritmetika';

function getModuleMeta(key) {
    return MODULE_META.find(m => m.key === key) || null;
}
