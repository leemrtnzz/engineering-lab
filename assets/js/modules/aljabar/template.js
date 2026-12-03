// Modul 2 — aljabar: markup HTML modul (disisipkan ke <section id="mod-aljabar"> oleh core/mount.js)
ModuleTemplates.aljabar = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i> Modul 02 • Aljabar Linier
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Persamaan Linier (y = mx + c) & Hukum Hooke</h2>
    </div>
    <button onclick="resetModule('aljabar')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Simulasi
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Dalam desain suspensi kendaraan dan uji tarik material, hubungan antara Gaya (<em>F</em>) dan pertambahan panjang (<em>x</em>) mengikuti persamaan linier <strong>F = k · x</strong> (analog dengan <em>y = m · x + 0</em>). Gradien garis (<em>m</em>) pada grafik adalah <strong>konstanta kekakuan pegas (k)</strong>.
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Dual Synchronized Canvas -->
    <div class="lg:col-span-8 bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Simulasi Pegas Fisik & Grafik Kartesius Real-Time</span>
            <span class="text-xs font-mono text-cyan-600 dark:text-cyan-400">F = k · x</span>
        </div>
        <div class="relative w-full h-80 sm:h-96 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <canvas id="canvas-hooke"></canvas>
        </div>
    </div>

    <!-- Controls & Step-by-Step Algebra -->
    <div class="lg:col-span-4 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-5">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Parameter Pegas</h3>

            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-hooke-f" class="font-medium text-rose-600 dark:text-rose-400">Gaya Tarik (F)</label>
                    <span id="val-hooke-f" class="font-mono font-semibold">40 N</span>
                </div>
                <input type="range" id="slider-hooke-f" min="0" max="100" value="40" step="1">
            </div>

            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-hooke-k" class="font-medium text-cyan-600 dark:text-cyan-400">Kekakuan Pegas (k / Gradien)</label>
                    <span id="val-hooke-k" class="font-mono font-semibold">20 N/m</span>
                </div>
                <input type="range" id="slider-hooke-k" min="5" max="50" value="20" step="1">
            </div>
        </div>

        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Substitusi Aljabar Step-by-Step</h3>
            <div class="p-3.5 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs space-y-2 text-slate-700 dark:text-slate-300">
                <div class="text-slate-500 dark:text-slate-400">// Persamaan Hukum Hooke</div>
                <div>1. F = k × x</div>
                <div id="hooke-step-2">2. 40 = 20 × x</div>
                <div id="hooke-step-3">3. x = 40 / 20</div>
                <div class="pt-1 border-t border-slate-200 dark:border-slate-800 text-sm font-bold text-emerald-600 dark:text-emerald-400" id="hooke-step-4">
                    x = 2.00 meter
                </div>
            </div>
        </div>
    </div>
</div>
`;
