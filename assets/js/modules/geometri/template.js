// Modul 3 — geometri: markup HTML modul (disisipkan ke <section id="mod-geometri"> oleh core/mount.js)
ModuleTemplates.geometri = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="cylinder" class="w-3.5 h-3.5"></i> Modul 03 • Geometri Teknik
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Penampang & Volume Silinder (Bore & Stroke)</h2>
    </div>
    <button onclick="resetModule('geometri')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Kapasitas mesin (seperti 150 cc atau 2000 cc) dihitung langsung dari geometri tabung: diameter silinder (<strong>Bore / d</strong>) dan panjang langkah piston (<strong>Stroke / h</strong>). Luas penampang piston juga menentukan gaya dorong pada aktuator hidrolik.
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Cylinder Canvas -->
    <div class="lg:col-span-7 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Penampang Silinder Mesin</span>
            <button id="piston-play-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">
                <i data-lucide="pause" class="w-3.5 h-3.5"></i> <span>Pause Piston</span>
            </button>
        </div>
        <div class="relative w-full h-80 sm:h-96 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-cylinder"></canvas>
        </div>
    </div>

    <!-- Controls & Geometry Readout -->
    <div class="lg:col-span-5 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Dimensi Silinder</h3>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-bore" class="font-medium text-cyan-600 dark:text-cyan-400">Diameter / Bore (d)</label>
                    <span id="val-bore" class="font-mono font-semibold">60 mm</span>
                </div>
                <input type="range" id="slider-bore" min="20" max="100" value="60" step="1">
            </div>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-stroke" class="font-medium text-amber-600 dark:text-amber-400">Langkah / Stroke (h)</label>
                    <span id="val-stroke" class="font-mono font-semibold">55 mm</span>
                </div>
                <input type="range" id="slider-stroke" min="20" max="100" value="55" step="1">
            </div>
        </div>

        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hasil Perhitungan Geometri</h3>
            <div class="grid grid-cols-2 gap-3">
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Jari-jari (r = d/2)</div>
                    <div id="out-cyl-r" class="text-base font-mono font-bold mt-0.5">30.0 mm</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Keliling (π · d)</div>
                    <div id="out-cyl-c" class="text-base font-mono font-bold mt-0.5">188.5 mm</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Luas Penampang (A)</div>
                    <div id="out-cyl-a-mm" class="text-sm font-mono font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">2,827 mm²</div>
                    <div id="out-cyl-a-cm" class="text-xs font-mono text-slate-500">28.27 cm²</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Volume Silinder (V)</div>
                    <div id="out-cyl-v-cc" class="text-base font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">155.5 cc</div>
                    <div id="out-cyl-v-mm" class="text-xs font-mono text-slate-500">155,509 mm³</div>
                </div>
            </div>
            <div class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs text-slate-600 dark:text-slate-300">
                A = ¼ × π × d² &nbsp;|&nbsp; V = A × h (1 cm³ = 1 cc = 1000 mm³)
            </div>
        </div>
    </div>
</div>
`;
