// Modul 12 — dtc: markup HTML modul (disisipkan ke <section id="mod-dtc"> oleh core/mount.js)
ModuleTemplates.dtc = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="triangle-alert" class="w-3.5 h-3.5"></i> Modul 12 • Data Referensi
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Daftar Kode DTC Motor</h2>
    </div>
    <button onclick="resetModule('dtc')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Filter
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> DTC (<em>Diagnostic Trouble Code</em>) adalah kode kerusakan yang disimpan ECU saat sensor atau aktuator keluar dari batas normal. Daftar ini berisi kode generik <em>Powertrain</em> (P0xxx) standar ISO/SAE, dikelompokkan per sistem motor. Kode kedip khusus pabrikan (misalnya PGM-FI Honda) tidak termasuk di sini.
    </div>
</div>

<div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm space-y-3">
    <div class="flex flex-col md:flex-row gap-3">
        <div class="relative flex-1">
            <i data-lucide="search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input id="dtc-search" type="text" autocomplete="off" placeholder="Cari kode atau gejala (contoh: P0301, misfire, throttle, oksigen)…"
                class="w-full pl-9 pr-3 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500/60">
        </div>
        <div class="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden self-start text-xs font-mono font-semibold">
            <button id="dtc-lang-id" class="px-3.5 py-2.5">Indonesia</button>
            <button id="dtc-lang-en" class="px-3.5 py-2.5">English</button>
        </div>
    </div>
    <div id="dtc-chips" class="flex gap-2 overflow-x-auto pb-1"></div>
    <div id="dtc-count" class="text-xs font-mono text-slate-500 dark:text-slate-400"></div>
</div>

<div id="dtc-list" class="grid grid-cols-1 xl:grid-cols-2 gap-3"></div>
<div class="flex justify-center">
    <button id="dtc-more" class="hidden px-5 py-2.5 rounded-lg text-xs font-semibold font-mono bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">Tampilkan lebih banyak</button>
</div>
<div id="dtc-empty" class="hidden text-center py-16 text-slate-500 dark:text-slate-400 text-sm">Tidak ada kode yang cocok dengan pencarian.</div>
`;
