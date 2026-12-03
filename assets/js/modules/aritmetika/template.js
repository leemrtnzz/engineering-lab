// Modul 1 — aritmetika: markup HTML modul (disisipkan ke <section id="mod-aritmetika"> oleh core/mount.js)
ModuleTemplates.aritmetika = String.raw`
<!-- Header & Context -->
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="cog" class="w-3.5 h-3.5"></i> Modul 01 • Aritmetika Terapan
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Rasio Roda Gigi & Toleransi Dimensi</h2>
    </div>
    <button onclick="resetModule('aritmetika')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<!-- Engineering Context Banner -->
<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Dalam transmisi mesin (gearbox mobil, motor, atau robot), aritmetika rasio menentukan keseimbangan antara <em>kecepatan putar (RPM)</em> dan <em>torsi</em>. Sementara itu, di manufaktur CNC, tidak ada komponen yang 100% presisi—insinyur menggunakan persentase toleransi untuk menentukan batas aman ukuran.
    </div>
</div>

<!-- Gear Simulation Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Canvas Area -->
    <div class="lg:col-span-7 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Simulasi Transmisi Roda Gigi</span>
            <button id="gear-play-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">
                <i data-lucide="pause" class="w-3.5 h-3.5"></i> <span>Pause</span>
            </button>
        </div>
        <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-gears"></canvas>
        </div>
    </div>

    <!-- Controls & Readout -->
    <div class="lg:col-span-5 space-y-4">
        <!-- Controls Card -->
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Parameter Transmisi</h3>

            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-z1" class="font-medium text-cyan-700 dark:text-cyan-400">Gigi Penggerak (Z₁)</label>
                    <span id="val-z1" class="font-mono font-semibold">12 gigi</span>
                </div>
                <input type="range" id="slider-z1" min="8" max="32" value="12" step="1">
            </div>

            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-z2" class="font-medium text-amber-600 dark:text-amber-400">Gigi Digerakkan (Z₂)</label>
                    <span id="val-z2" class="font-mono font-semibold">24 gigi</span>
                </div>
                <input type="range" id="slider-z2" min="8" max="48" value="24" step="1">
            </div>

            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-rpm" class="font-medium">Input Kecepatan (RPM₁)</label>
                    <span id="val-rpm" class="font-mono font-semibold">60 RPM</span>
                </div>
                <input type="range" id="slider-rpm" min="10" max="120" value="60" step="5">
            </div>
        </div>

        <!-- Live Readout Card -->
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Perhitungan Real-Time</h3>
            <div class="grid grid-cols-3 gap-3">
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Rasio (i)</div>
                    <div id="out-gear-ratio" class="text-lg font-mono font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">2.00 : 1</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Output RPM₂</div>
                    <div id="out-gear-rpm" class="text-lg font-mono font-bold text-amber-600 dark:text-amber-400 mt-0.5">30.0</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Pengali Torsi</div>
                    <div id="out-gear-torque" class="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">2.00×</div>
                </div>
            </div>
            <div id="formula-gear" class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                i = Z₂ / Z₁ = 24 / 12 = 2.00<br>
                RPM₂ = RPM₁ × (Z₁ / Z₂) = 60 × (12 / 24) = 30.0 RPM
            </div>
        </div>
    </div>
</div>

<!-- Sub-section: Tolerance Visualizer -->
<div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
            <h3 class="text-sm font-bold flex items-center gap-2">
                <i data-lucide="ruler" class="w-4 h-4 text-cyan-600 dark:text-cyan-400"></i> Visualizer Toleransi Dimensi (Manufaktur)
            </h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Hitung batas ukuran minimum dan maksimum yang masih lolos uji kualitas (QC).</p>
        </div>
        <div id="tol-badge" class="font-mono text-xs px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            Rentang Aman: 49.00 mm — 51.00 mm
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <div class="flex justify-between text-xs mb-1">
                <label for="slider-nominal" class="font-medium">Ukuran Nominal (Target)</label>
                <span id="val-nominal" class="font-mono font-semibold">50.0 mm</span>
            </div>
            <input type="range" id="slider-nominal" min="10" max="100" value="50" step="1">
        </div>
        <div>
            <div class="flex justify-between text-xs mb-1">
                <label for="slider-tol" class="font-medium">Toleransi (±%)</label>
                <span id="val-tol" class="font-mono font-semibold">±2.0 % (±1.00 mm)</span>
            </div>
            <input type="range" id="slider-tol" min="0.5" max="10" value="2" step="0.5">
        </div>
    </div>

    <!-- Visual Ruler Bar -->
    <div class="pt-2">
        <div class="relative h-12 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center">
            <!-- Safe Zone Highlight -->
            <div id="tol-zone-bar" class="absolute h-full bg-emerald-500/20 dark:bg-emerald-500/25 border-x-2 border-emerald-500 transition-all duration-150" style="left: 40%; width: 20%;"></div>
            <!-- Nominal Center Line -->
            <div class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-cyan-600 dark:bg-cyan-400 z-10"></div>
            <!-- Labels inside bar -->
            <div class="w-full flex justify-between px-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 relative z-20 pointer-events-none">
                <span id="tol-scale-left">40.0 mm</span>
                <span id="tol-scale-mid" class="font-bold text-cyan-700 dark:text-cyan-300 bg-white/80 dark:bg-slate-900/80 px-1.5 rounded">50.0 mm</span>
                <span id="tol-scale-right">60.0 mm</span>
            </div>
        </div>
        <div class="flex justify-between text-xs font-mono mt-2 text-slate-600 dark:text-slate-400">
            <span>Min: <strong id="tol-min" class="text-slate-900 dark:text-white">49.00 mm</strong></span>
            <span>Delta: <strong id="tol-delta" class="text-emerald-600 dark:text-emerald-400">±1.00 mm</strong></span>
            <span>Max: <strong id="tol-max" class="text-slate-900 dark:text-white">51.00 mm</strong></span>
        </div>
    </div>
</div>
`;
