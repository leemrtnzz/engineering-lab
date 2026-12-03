// Modul 9–11 — Simulasi 3D (Three.js) dimuat lewat iframe dari folder simulasi-3d/
// Tambah simulasi baru: tambahkan satu entri di sini + satu entri di core/modules-meta.js + satu <section> di index.html.
const SIM3D_CONFIG = [
    {
        key: 'noken', icon: 'camera', number: 9,
        title: "Simulasi 3D Noken As: Klep Bebas vs Overlap",
        src: 'simulasi-3d/noken-as.html',
        description: "Noken as (camshaft) mengatur kapan klep isap dan klep buang membuka. Pada posisi <em>klep bebas</em> (TOP kompresi) kedua pelatuk longgar sehingga celah klep bisa distel, sedangkan pada <em>overlap</em> kedua klep terbuka bersamaan di akhir langkah buang. Putar noken as, bandingkan posisi tonjolan, dan lakukan tes goyang pelatuk."
    },
    {
        key: 'magnet', icon: 'zap', number: 10,
        title: "Simulasi 3D Magnet TOP & Piston TMA",
        src: 'simulasi-3d/magnet-top.html',
        description: "Sebelum menyetel pengapian atau klep, piston harus berada di Titik Mati Atas (TMA) pada langkah kompresi. Simulasi ini menunjukkan hubungan tanda TOP pada magnet/rotor dengan posisi piston di dalam silinder mesin 4-tak."
    },
    {
        key: 'ring', icon: 'circle-dot', number: 11,
        title: "Simulasi 3D Pemasangan Ring Piston (Seher) 4-Tak",
        src: 'simulasi-3d/ring-piston.html',
        description: "Ring piston (seher) harus dipasang dengan urutan, arah, dan posisi celah (end gap) yang benar agar kompresi terjaga dan oli tidak naik ke ruang bakar. Simulasi ini memandu pemasangan ring langkah demi langkah pada piston mesin 4-tak."
    },
];

const SIM3D_BTN = 'inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors';

function buildSim3DTemplate(s) {
    return `
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="${s.icon}" class="w-3.5 h-3.5"></i> Modul ${s.number} • Simulasi 3D Mesin
        </div>
        <h2 class="text-2xl font-bold tracking-tight">${s.title}</h2>
    </div>
    <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
        <button onclick="sim3dFullscreen('${s.key}')" class="${SIM3D_BTN}">
            <i data-lucide="maximize" class="w-3.5 h-3.5"></i> Layar Penuh
        </button>
        <a href="${s.src}" target="_blank" rel="noopener" class="${SIM3D_BTN}">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Tab Baru
        </a>
        <button onclick="resetModule('${s.key}')" class="${SIM3D_BTN}">
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
        </button>
    </div>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> ${s.description}
        <span class="block mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">Kontrol: seret = putar kamera • scroll/pinch = zoom • klik kanan/dua jari = geser</span>
    </div>
</div>

<div class="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#080c14] shadow-sm" style="height:max(520px, calc(100vh - 17rem));">
    <div id="sim3d-loading-${s.key}" class="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400 text-xs font-mono pointer-events-none">
        <div class="w-8 h-8 rounded-full border-2 border-slate-600 border-t-cyan-400 animate-spin"></div>
        Memuat simulasi 3D…
    </div>
    <iframe id="sim3d-${s.key}" data-src="${s.src}" title="${s.title}" class="relative w-full h-full border-0" allow="fullscreen" allowfullscreen></iframe>
</div>
`;
}

SIM3D_CONFIG.forEach(s => { ModuleTemplates[s.key] = buildSim3DTemplate(s); });
