// Modul 6 — satuan: markup HTML modul (disisipkan ke <section id="mod-satuan"> oleh core/mount.js)
ModuleTemplates.satuan = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="gauge" class="w-3.5 h-3.5"></i> Modul 06 • Satuan Teknik
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Satuan Teknik (mm, cm², bar, kPa, Nm)</h2>
    </div>
    <button onclick="resetModule('satuan')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Di dunia bengkel dan industri, insinyur wajib peka terhadap intuisi fisik satuan: mengapa <strong>1 cm² = 100 mm²</strong> (bukan 10), bagaimana <strong>bar</strong> berhubungan dengan <strong>kPa & PSI</strong> pada sistem pneumatik/ban, serta bagaimana <strong>Torsi (Nm)</strong> bekerja saat mengencangkan baut.
    </div>
</div>

<!-- Sub-tab Switcher -->
<div class="flex flex-wrap gap-2">
    <button data-subtab="area" class="unit-tab-btn px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-cyan-600 text-white">
        1. Luas (mm vs cm²)
    </button>
    <button data-subtab="pressure" class="unit-tab-btn px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">
        2. Tekanan (bar, kPa, PSI)
    </button>
    <button data-subtab="torque" class="unit-tab-btn px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">
        3. Torsi (Nm)
    </button>
</div>

<!-- Subtab 1: Area (mm vs cm²) -->
<div id="subtab-area" class="unit-subtab grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-7 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Grid Skala 1 cm² = 100 mm²</span>
            <span class="text-xs font-mono text-cyan-600 dark:text-cyan-400">1 kotak besar = 10×10 mm</span>
        </div>
        <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-area"></canvas>
        </div>
    </div>
    <div class="lg:col-span-5 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Dimensi Persegi</h3>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-side" class="font-medium text-cyan-600 dark:text-cyan-400">Panjang Sisi (s)</label>
                    <span id="val-side" class="font-mono font-semibold">20 mm (2.0 cm)</span>
                </div>
                <input type="range" id="slider-side" min="5" max="50" value="20" step="1">
            </div>
        </div>
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Konversi Luas</h3>
            <div class="grid grid-cols-2 gap-3">
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Dalam mm²</div>
                    <div id="out-area-mm" class="text-lg font-mono font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">400 mm²</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Dalam cm²</div>
                    <div id="out-area-cm" class="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">4.00 cm²</div>
                </div>
            </div>
            <div class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs text-slate-600 dark:text-slate-300">
                Karena 1 cm = 10 mm, maka 1 cm² = 10 mm × 10 mm = 100 mm².
            </div>
        </div>
    </div>
</div>

<!-- Subtab 2: Pressure (bar, kPa, PSI) -->
<div id="subtab-pressure" class="unit-subtab hidden grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-7 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Manometer & Ruang Partikel Gas</span>
            <span id="pressure-ref-tag" class="text-xs font-mono px-2.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">~ Ban Motor / Mobil</span>
        </div>
        <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-pressure"></canvas>
        </div>
    </div>
    <div class="lg:col-span-5 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Kontrol Tekanan</h3>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-bar" class="font-medium text-cyan-600 dark:text-cyan-400">Tekanan (bar)</label>
                    <span id="val-bar" class="font-mono font-semibold">2.2 bar</span>
                </div>
                <input type="range" id="slider-bar" min="0" max="10" value="2.2" step="0.1">
            </div>
        </div>
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Konversi Tekanan Real-Time</h3>
            <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">bar</div>
                    <div id="out-p-bar" class="text-lg font-mono font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">2.2</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">kPa</div>
                    <div id="out-p-kpa" class="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">220</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">PSI</div>
                    <div id="out-p-psi" class="text-lg font-mono font-bold text-amber-600 dark:text-amber-400 mt-0.5">31.9</div>
                </div>
            </div>
            <div class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs text-slate-600 dark:text-slate-300">
                1 bar = 100 kPa = 100.000 Pa ≈ 14.50 PSI
            </div>
        </div>
    </div>
</div>

<!-- Subtab 3: Torque (Nm) -->
<div id="subtab-torque" class="unit-subtab hidden grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-7 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Simulasi Kunci Torsi (τ = F × r)</span>
            <span class="text-xs font-mono text-amber-600 dark:text-amber-400">Momen Puntir</span>
        </div>
        <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-torque"></canvas>
        </div>
    </div>
    <div class="lg:col-span-5 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Parameter Kunci Torsi</h3>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-tf" class="font-medium text-rose-600 dark:text-rose-400">Gaya Dorong (F)</label>
                    <span id="val-tf" class="font-mono font-semibold">80 N</span>
                </div>
                <input type="range" id="slider-tf" min="10" max="200" value="80" step="5">
            </div>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-tr" class="font-medium text-cyan-600 dark:text-cyan-400">Panjang Lengan (r)</label>
                    <span id="val-tr" class="font-mono font-semibold">0.50 m</span>
                </div>
                <input type="range" id="slider-tr" min="0.1" max="1.0" value="0.5" step="0.05">
            </div>
        </div>
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hasil Torsi (Newton-meter)</h3>
            <div class="flex items-baseline justify-between">
                <span class="text-xs font-mono text-slate-500">τ = F × r</span>
                <span id="out-torque-val" class="text-2xl font-mono font-bold text-amber-600 dark:text-amber-400">40.0 Nm</span>
            </div>
            <div class="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div id="torque-bar-fill" class="h-full bg-gradient-to-r from-cyan-500 via-amber-500 to-rose-500 transition-all duration-150" style="width: 20%;"></div>
            </div>
            <div class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs text-slate-600 dark:text-slate-300">
                Lengan kunci lebih panjang = torsi lebih besar dengan gaya tangan yang sama.
            </div>
        </div>
    </div>
</div>
`;
