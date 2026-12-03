// Modul 5 — tangga: markup HTML modul (disisipkan ke <section id="mod-tangga"> oleh core/mount.js)
ModuleTemplates.tangga = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="arrow-down-up" class="w-3.5 h-3.5"></i> Modul 05 • Konversi Metrologi
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Tangga Satuan (Unit Conversion Staircase)</h2>
    </div>
    <button onclick="resetModule('tangga')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<!-- Engineering Context Banner -->
<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Kesalahan konversi satuan dapat berakibat fatal dalam proyek rekayasa. Gunakan tangga konversi untuk memahami aturan <strong>Turun = Kali</strong> dan <strong>Naik = Bagi</strong> pada dimensi linear (×10), luas (×100), volume kubik (×1000), hingga prefiks SI teknik (Giga hingga nano).
    </div>
</div>

<!-- Category Tabs -->
<div class="flex flex-wrap gap-2" id="stair-category-tabs">
    <button data-cat="panjang" class="stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-cyan-600 text-white">
        Panjang (×10)
    </button>
    <button data-cat="massa" class="stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
        Massa / Berat (×10)
    </button>
    <button data-cat="luas" class="stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
        Luas (×100)
    </button>
    <button data-cat="volume_kubik" class="stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
        Volume Kubik (×1000)
    </button>
    <button data-cat="volume_liter" class="stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
        Volume Liter (×10)
    </button>
    <button data-cat="si" class="stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
        Prefiks SI Teknik (×1000)
    </button>
</div>

<!-- Controls Card -->
<div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        <!-- Nilai Awal -->
        <div class="lg:col-span-3">
            <label for="stair-input" class="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Nilai Awal</label>
            <input type="number" id="stair-input" value="2.5" step="any" class="w-full px-3 py-2 rounded-lg font-mono text-sm font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500">
        </div>

        <!-- Satuan Dasar SI (Hanya tampil saat tab SI aktif) -->
        <div id="stair-si-base-wrap" class="lg:col-span-2 hidden">
            <label for="stair-si-base" class="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Satuan Dasar</label>
            <select id="stair-si-base" class="w-full px-3 py-2 rounded-lg font-mono text-sm font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option value="Pa">Pa (Pascal)</option>
                <option value="W">W (Watt)</option>
                <option value="V">V (Volt)</option>
                <option value="A">A (Ampere)</option>
                <option value="Ω">Ω (Ohm)</option>
                <option value="Hz">Hz (Hertz)</option>
                <option value="N">N (Newton)</option>
            </select>
        </div>

        <!-- Dari Satuan -->
        <div class="lg:col-span-3">
            <label for="stair-from" class="block text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1.5">Dari Satuan</label>
            <select id="stair-from" class="w-full px-3 py-2 rounded-lg font-mono text-sm font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"></select>
        </div>

        <!-- Swap Button -->
        <div class="lg:col-span-1 flex justify-center">
            <button id="stair-swap-btn" title="Tukar Satuan" class="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center">
                <i data-lucide="arrow-left-right" class="w-4 h-4"></i>
            </button>
        </div>

        <!-- Ke Satuan -->
        <div class="lg:col-span-3">
            <label for="stair-to" class="block text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">Ke Satuan</label>
            <select id="stair-to" class="w-full px-3 py-2 rounded-lg font-mono text-sm font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"></select>
        </div>

        <!-- Replay Animation -->
        <div class="lg:col-span-2 flex">
            <button id="stair-replay-btn" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">
                <i data-lucide="play" class="w-3.5 h-3.5"></i> Ulangi Animasi
            </button>
        </div>
    </div>
</div>

<!-- Main Staircase Canvas & Breakdown Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Canvas Area -->
    <div class="lg:col-span-8 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Visualisasi Tangga Konversi</span>
            <div class="flex items-center gap-2">
                <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Mode Klik Canvas:</span>
                <button id="stair-click-mode-btn" class="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-300/70 dark:border-amber-800/60 transition-colors">
                    Pilih Tujuan (Ke)
                </button>
            </div>
        </div>
        <div class="relative w-full h-80 sm:h-96 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-staircase" class="cursor-pointer"></canvas>
        </div>
        <p class="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-2">
            Tip: Klik langsung anak tangga pada canvas untuk mengubah satuan dengan cepat. Tekan tombol Mode Klik di atas untuk beralih antara memilih satuan Asal atau Tujuan.
        </p>
    </div>

    <!-- Breakdown & Equivalency Panel -->
    <div class="lg:col-span-4 space-y-4">
        <!-- Result Card -->
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hasil Konversi</h3>
            <div class="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                <div id="stair-res-main" class="text-xl sm:text-2xl font-mono font-bold text-emerald-600 dark:text-emerald-400 break-all">2,500 m</div>
                <div class="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-xs font-mono">
                    <span class="text-slate-500">Notasi Ilmiah:</span>
                    <span id="stair-res-sci" class="font-semibold text-cyan-600 dark:text-cyan-400">2.5 × 10³ m</span>
                </div>
            </div>
        </div>

        <!-- Step-by-Step Calculation -->
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Rincian Perhitungan</h3>
            <div class="space-y-2 text-xs font-mono">
                <div class="flex justify-between">
                    <span class="text-slate-500">Arah & Langkah:</span>
                    <span id="stair-step-dir" class="font-bold text-emerald-600 dark:text-emerald-400">Turun 3 tangga</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-slate-500">Faktor Operasi:</span>
                    <span id="stair-step-factor" class="font-semibold text-slate-800 dark:text-slate-200">× 1,000 (× 10³)</span>
                </div>
            </div>
            <div id="stair-step-formula" class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed break-words">
                2.5 km × 10 × 10 × 10 = 2,500 m
            </div>
        </div>

        <!-- Engineering Equivalency Box -->
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm space-y-2">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <i data-lucide="bookmark" class="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400"></i> Ekuivalensi Teknik Penting
            </h3>
            <ul id="stair-equiv-list" class="text-xs font-mono text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                <li>1 km = 1.000 m = 100.000 cm</li>
                <li>1 m = 1.000 mm (standar gambar teknik)</li>
            </ul>
        </div>
    </div>
</div>
`;
