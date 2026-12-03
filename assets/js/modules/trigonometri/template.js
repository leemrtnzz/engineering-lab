// Modul 4 — trigonometri: markup HTML modul (disisipkan ke <section id="mod-trigonometri"> oleh core/mount.js)
ModuleTemplates.trigonometri = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i> Modul 04 • Trigonometri & Vektor
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Lingkaran Satuan, Vektor Gaya & Gelombang Sinus</h2>
    </div>
    <button onclick="resetModule('trigonometri')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Trigonometri digunakan untuk menguraikan gaya miring pada struktur jembatan/crane menjadi komponen horizontal (<strong>Fx = F · cos θ</strong>) dan vertikal (<strong>Fy = F · sin θ</strong>), serta memodelkan sinyal listrik AC dan getaran mekanik berbentuk gelombang sinus.
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Trig Canvas -->
    <div class="lg:col-span-8 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Proyeksi Lingkaran Satuan & Gelombang Sinus</span>
            <button id="trig-play-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">
                <i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Auto-Putar</span>
            </button>
        </div>
        <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-trig"></canvas>
        </div>
    </div>

    <!-- Controls & Readout -->
    <div class="lg:col-span-4 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Parameter Sudut & Gaya</h3>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-angle" class="font-medium text-amber-600 dark:text-amber-400">Sudut (θ)</label>
                    <span id="val-angle" class="font-mono font-semibold">45°</span>
                </div>
                <input type="range" id="slider-angle" min="0" max="360" value="45" step="1">
            </div>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-trig-f" class="font-medium text-cyan-600 dark:text-cyan-400">Besar Gaya Total (F)</label>
                    <span id="val-trig-f" class="font-mono font-semibold">100 N</span>
                </div>
                <input type="range" id="slider-trig-f" min="10" max="200" value="100" step="5">
            </div>
        </div>

        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Rasio & Uraian Vektor</h3>
            <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">sin(θ)</div>
                    <div id="out-sin" class="text-sm font-mono font-bold mt-0.5">0.707</div>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-blue-600 dark:text-blue-400">cos(θ)</div>
                    <div id="out-cos" class="text-sm font-mono font-bold mt-0.5">0.707</div>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">tan(θ)</div>
                    <div id="out-tan" class="text-sm font-mono font-bold mt-0.5">1.000</div>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-3 pt-1">
                <div class="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/60">
                    <div class="text-[11px] font-mono text-blue-700 dark:text-blue-400">Fx = F · cos(θ)</div>
                    <div id="out-fx" class="text-base font-mono font-bold mt-0.5">70.7 N</div>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/60">
                    <div class="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">Fy = F · sin(θ)</div>
                    <div id="out-fy" class="text-base font-mono font-bold mt-0.5">70.7 N</div>
                </div>
            </div>
        </div>
    </div>
</div>
`;
