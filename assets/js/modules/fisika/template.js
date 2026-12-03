// Modul 7 — fisika: markup HTML modul (disisipkan ke <section id="mod-fisika"> oleh core/mount.js)
ModuleTemplates.fisika = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="box" class="w-3.5 h-3.5"></i> Modul 07 • Mekanika Klasik
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Hukum Newton II, Gesekan, Usaha & Daya</h2>
    </div>
    <button onclick="resetModule('fisika')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Sebelum memilih motor penggerak konveyor atau aktuator, insinyur membuat <em>Free Body Diagram (FBD)</em> untuk memastikan gaya dorong melampaui gaya gesek (<strong>F_dorong > μ · m · g</strong>), lalu menghitung kebutuhan daya (Watt).
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Physics Canvas -->
    <div class="lg:col-span-8 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span id="phys-status" class="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                Siap — Tekan "Mulai Dorong"
            </span>
            <div class="flex items-center gap-2">
                <button id="phys-play-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white transition-colors">
                    <i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Mulai Dorong</span>
                </button>
                <button id="phys-reset-pos-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <i data-lucide="skip-back" class="w-3.5 h-3.5"></i> <span>Reset Posisi</span>
                </button>
            </div>
        </div>
        <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-physics"></canvas>
        </div>
        <!-- Live Kinematics & Energy Bar -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                <div class="text-[11px] font-mono text-slate-500">Percepatan (a)</div>
                <div id="out-phys-a" class="text-base font-mono font-bold text-cyan-600 dark:text-cyan-400">0.00 m/s²</div>
            </div>
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                <div class="text-[11px] font-mono text-slate-500">Kecepatan (v)</div>
                <div id="out-phys-v" class="text-base font-mono font-bold">0.00 m/s</div>
            </div>
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                <div class="text-[11px] font-mono text-slate-500">Usaha (W = F·s)</div>
                <div id="out-phys-w" class="text-base font-mono font-bold text-amber-600 dark:text-amber-400">0.0 J</div>
            </div>
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                <div class="text-[11px] font-mono text-slate-500">Daya (P = W/t)</div>
                <div id="out-phys-p" class="text-base font-mono font-bold text-emerald-600 dark:text-emerald-400">0.0 W</div>
            </div>
        </div>
    </div>

    <!-- Physics Controls -->
    <div class="lg:col-span-4 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Parameter Gaya & Massa</h3>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-pf" class="font-medium text-cyan-600 dark:text-cyan-400">Gaya Dorong (F)</label>
                    <span id="val-pf" class="font-mono font-semibold">50 N</span>
                </div>
                <input type="range" id="slider-pf" min="0" max="100" value="50" step="1">
            </div>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-pm" class="font-medium">Massa Beban (m)</label>
                    <span id="val-pm" class="font-mono font-semibold">10 kg</span>
                </div>
                <input type="range" id="slider-pm" min="1" max="20" value="10" step="1">
            </div>
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-pmu" class="font-medium text-rose-600 dark:text-rose-400">Koefisien Gesek (μ)</label>
                    <span id="val-pmu" class="font-mono font-semibold">0.20</span>
                </div>
                <input type="range" id="slider-pmu" min="0" max="0.5" value="0.2" step="0.02">
            </div>
        </div>

        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-2 font-mono text-xs">
            <h3 class="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Ringkasan Gaya (g = 9.8 m/s²)</h3>
            <div class="flex justify-between">
                <span class="text-slate-500">Berat (W = N = m·g):</span>
                <span id="out-phys-weight" class="font-semibold">98.0 N</span>
            </div>
            <div class="flex justify-between">
                <span class="text-rose-600 dark:text-rose-400">Gaya Gesek Maks (f = μ·N):</span>
                <span id="out-phys-fric" class="font-semibold text-rose-600 dark:text-rose-400">19.6 N</span>
            </div>
            <div class="flex justify-between pt-1.5 border-t border-slate-200 dark:border-slate-800">
                <span class="text-cyan-600 dark:text-cyan-400">Gaya Resultan (F_net):</span>
                <span id="out-phys-fnet" class="font-bold text-cyan-600 dark:text-cyan-400">30.4 N</span>
            </div>
            <div class="flex justify-between">
                <span class="text-slate-500">Jarak Tempuh (s):</span>
                <span id="out-phys-s" class="font-semibold">0.00 m</span>
            </div>
        </div>
    </div>
</div>
`;
