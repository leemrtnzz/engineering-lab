// Modul 8 — cvt: markup HTML modul (disisipkan ke <section id="mod-cvt"> oleh core/mount.js)
ModuleTemplates.cvt = String.raw`
<!-- Header -->
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="sliders" class="w-3.5 h-3.5"></i> Modul 08 • Otomotif & Transmisi CVT
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Kalkulator & Simulasi Tuning CVT Motor Matic</h2>
    </div>
    <button onclick="resetModule('cvt')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset ke Standar
    </button>
</div>

<!-- Engineering Context Banner -->
<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Konteks Engineering:</strong> Transmisi CVT bekerja berdasarkan keseimbangan <strong>Gaya Sentrifugal Roller</strong> (<span class="font-mono">F = m·ω²·r</span>) melawan <strong>Gaya Pegas Per CVT Belakang</strong>. Mengubah berat roller, sudut derajat pulley, atau kekerasan per secara langsung mengubah <em>Shift RPM</em>, rasio transmisi, akselerasi jarak pendek, top speed jarak jauh, dan konsumsi BBM.
    </div>
</div>

<!-- Model Selector & Quick Presets -->
<div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
    <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <label for="cvt-model" class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">Model Motor:</label>
        <select id="cvt-model" class="px-3.5 py-2 rounded-lg font-mono text-sm font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500">
            <option value="vario160">Honda Vario 160 (156.9 cc • Roller 19g • Pulley 15°)</option>
            <option value="pcx160">Honda PCX 160 (156.9 cc • Roller 19g • Pulley 15°)</option>
            <option value="nmax155">Yamaha NMAX 155 (155 cc • Roller 13g • Pulley 14°)</option>
            <option value="aerox155">Yamaha Aerox 155 (155 cc • Roller 13g • Pulley 14°)</option>
            <option value="beat110">Honda BeAT eSP K81 (108.2 cc • Roller 15g • Pulley 15°)</option>
        </select>
    </div>
    <div class="flex flex-wrap items-center gap-2">
        <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400 mr-1">Preset Cepat:</span>
        <button onclick="applyCVTPreset('std')" class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Standar</button>
        <button onclick="applyCVTPreset('harian')" class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/70 hover:bg-cyan-100 dark:hover:bg-cyan-900/50 transition-colors">Harian / Anti Gredeg</button>
        <button onclick="applyCVTPreset('akselerasi')" class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/70 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors">Jarak Pendek / Tanjakan</button>
        <button onclick="applyCVTPreset('touring')" class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors">Touring / Top Speed</button>
    </div>
</div>

<!-- Main Simulator Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Left: Visual CVT Canvas + Live Telemetry -->
    <div class="lg:col-span-7 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Animasi Mekanisme CVT & Speedometer</span>
                <div class="flex items-center gap-2">
                    <button id="cvt-dyno-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors">
                        <i data-lucide="gauge" class="w-3.5 h-3.5"></i> <span>Tes Gas Pol (0–Top Speed)</span>
                    </button>
                    <button id="cvt-stop-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        <i data-lucide="square" class="w-3.5 h-3.5"></i> <span>Idle</span>
                    </button>
                </div>
            </div>
            <div class="relative w-full h-72 sm:h-80 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
                <canvas id="canvas-cvt"></canvas>
            </div>

            <!-- Manual Throttle Slider -->
            <div class="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div class="flex justify-between text-xs font-mono mb-1.5">
                    <label for="slider-cvt-throttle" class="font-semibold text-cyan-600 dark:text-cyan-400">Bukaan Gas (Throttle Manual)</label>
                    <span id="val-cvt-throttle" class="font-bold">0% (Idle)</span>
                </div>
                <input type="range" id="slider-cvt-throttle" min="0" max="100" value="0" step="1">
            </div>

            <!-- Live Telemetry Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Kecepatan</div>
                    <div id="out-cvt-speed" class="text-lg font-mono font-bold text-cyan-600 dark:text-cyan-400">0 km/j</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Putaran Mesin</div>
                    <div id="out-cvt-rpm" class="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">1,500 RPM</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Rasio CVT</div>
                    <div id="out-cvt-ratio" class="text-lg font-mono font-bold">2.50 : 1</div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="text-[11px] font-mono text-slate-500">Estimasi Top Speed</div>
                    <div id="out-cvt-top" class="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">115 km/j</div>
                </div>
            </div>
        </div>

        <!-- Engineering Diagnosis & Warning Box -->
        <div id="cvt-diagnosis-box" class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
                <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <i data-lucide="activity" class="w-4 h-4 text-cyan-600 dark:text-cyan-400"></i> Analisis Karakter & Diagnostik Setingan
                </h3>
                <span id="cvt-verdict-badge" class="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                    Seimbang (Standar)
                </span>
            </div>

            <!-- Performance Bars -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="flex justify-between text-[11px] font-mono mb-1">
                        <span class="text-slate-500">Jarak Pendek (0-60)</span>
                        <span id="cvt-stat-acc" class="font-bold text-cyan-600 dark:text-cyan-400">5.2 dtk</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div id="cvt-bar-acc" class="h-full bg-cyan-500 transition-all duration-200" style="width: 70%;"></div>
                    </div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="flex justify-between text-[11px] font-mono mb-1">
                        <span class="text-slate-500">Jarak Jauh (Top)</span>
                        <span id="cvt-stat-top" class="font-bold text-emerald-600 dark:text-emerald-400">115 km/j</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div id="cvt-bar-top" class="h-full bg-emerald-500 transition-all duration-200" style="width: 75%;"></div>
                    </div>
                </div>
                <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                    <div class="flex justify-between text-[11px] font-mono mb-1">
                        <span class="text-slate-500">Efisiensi BBM</span>
                        <span id="cvt-stat-eco" class="font-bold text-amber-600 dark:text-amber-400">Irit</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div id="cvt-bar-eco" class="h-full bg-amber-500 transition-all duration-200" style="width: 85%;"></div>
                    </div>
                </div>
            </div>

            <!-- Dynamic Warning / Insight Alert -->
            <div id="cvt-warning-alert" class="hidden p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 text-xs text-rose-800 dark:text-rose-300 leading-relaxed"></div>

            <!-- Bullet Notes -->
            <ul id="cvt-notes-list" class="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed"></ul>
        </div>
    </div>

    <!-- Right: Tuning Controls -->
    <div class="lg:col-span-5 space-y-4">
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-5">
            <h3 class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Parameter Setingan CVT</h3>

            <!-- 1. Berat Roller -->
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-cvt-roller" class="font-medium text-cyan-600 dark:text-cyan-400">Berat Roller (Rata-rata)</label>
                    <span id="val-cvt-roller" class="font-mono font-semibold">19.0 gram</span>
                </div>
                <input type="range" id="slider-cvt-roller" min="7" max="20" value="19" step="0.5">
                <div class="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                    <span>7g (Enteng / Bawah)</span>
                    <span id="lbl-cvt-std-roller" class="text-cyan-600 dark:text-cyan-400">Std: 19g</span>
                    <span>20g (Berat / Atas)</span>
                </div>
                <!-- Rekomendasi Kombinasi Roller Silang -->
                <div id="cvt-roller-mix-box" class="mt-2.5 p-2.5 rounded-lg bg-cyan-50/70 dark:bg-cyan-950/40 border border-cyan-200/80 dark:border-cyan-800/60 text-[11px] font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span class="font-bold text-cyan-700 dark:text-cyan-400">Opsi Pasang:</span> 6× 19g rata (Total 114g)
                </div>
            </div>

            <!-- 2. Derajat Pulley Depan -->
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="slider-cvt-pulley" class="font-medium text-amber-600 dark:text-amber-400">Derajat Pulley Depan</label>
                    <span id="val-cvt-pulley" class="font-mono font-semibold">15.0° (Standar)</span>
                </div>
                <input type="range" id="slider-cvt-pulley" min="13.0" max="15.0" value="15.0" step="0.1">
                <div class="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                    <span>13.0° (Ekstrem)</span>
                    <span>13.5° / 13.8° (Bubut)</span>
                    <span id="lbl-cvt-std-pulley" class="text-amber-600 dark:text-amber-400">Std: 15.0°</span>
                </div>
            </div>

            <!-- 3. Per Pulley Belakang (Per CVT) -->
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="select-cvt-per" class="font-medium text-emerald-600 dark:text-emerald-400">Per Pulley Belakang (Per CVT)</label>
                    <span id="val-cvt-per" class="font-mono text-xs font-semibold">1000 RPM</span>
                </div>
                <select id="select-cvt-per" class="w-full px-3 py-2 rounded-lg font-mono text-xs font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option value="1000">1000 RPM (Standar — Halus & Irit)</option>
                    <option value="1200">1200 RPM (Harian / Upgrade Ringan)</option>
                    <option value="1500">1500 RPM (Akselerasi / Tanjakan / Touring)</option>
                    <option value="2000">2000 RPM (Racing / Beban Berat — Keras)</option>
                </select>
            </div>

            <!-- 4. Per Kampas Ganda (Per Sentri) -->
            <div>
                <div class="flex justify-between text-sm mb-1.5">
                    <label for="select-cvt-sentri" class="font-medium text-rose-600 dark:text-rose-400">Per Kampas Ganda (Per Sentri)</label>
                    <span id="val-cvt-sentri" class="font-mono text-xs font-semibold">1000 RPM</span>
                </div>
                <select id="select-cvt-sentri" class="w-full px-3 py-2 rounded-lg font-mono text-xs font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-500">
                    <option value="1000">1000 RPM (Standar — Jalan Halus)</option>
                    <option value="1200">1200 RPM (Kurangi Gredeg Awal)</option>
                    <option value="1500">1500 RPM (Start Responsif / Galak)</option>
                    <option value="2000">2000 RPM (Start RPM Tinggi / Drag)</option>
                </select>
            </div>
        </div>

        <!-- Technical Spec & Formula Card -->
        <div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-2.5 font-mono text-xs">
            <h3 class="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Data Teknis & Titik Kerja</h3>
            <div class="flex justify-between">
                <span class="text-slate-500">RPM Kampas Gigit (Engage):</span>
                <span id="out-cvt-engage" class="font-semibold text-rose-600 dark:text-rose-400">2,400 RPM</span>
            </div>
            <div class="flex justify-between">
                <span class="text-slate-500">RPM Pulley Mulai Naik (Shift):</span>
                <span id="out-cvt-shift" class="font-semibold text-cyan-600 dark:text-cyan-400">5,600 RPM</span>
            </div>
            <div class="flex justify-between">
                <span class="text-slate-500">Rentang Rasio Efektif:</span>
                <span id="out-cvt-range" class="font-semibold">2.50 → 0.82</span>
            </div>
            <div class="flex justify-between">
                <span class="text-slate-500">Rasio Gardan & Keliling Ban:</span>
                <span id="out-cvt-spec" class="font-semibold">9.59 • 1.65 m</span>
            </div>
            <div class="flex justify-between">
                <span class="text-slate-500">Ref. Gigi & Ban Belakang:</span>
                <span id="out-cvt-oem" class="font-semibold text-slate-600 dark:text-slate-300">18/51 & 13/44T • 120/70-14</span>
            </div>
            <div class="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                v (km/j) = [ RPM / (Rasio CVT × Gardan) ] × Keliling Ban × 0.06
            </div>
        </div>
    </div>
</div>
`;
