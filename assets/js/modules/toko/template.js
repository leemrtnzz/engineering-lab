// Modul 14 — toko: markup HTML modul (disisipkan ke <section id="mod-toko"> oleh core/mount.js)
ModuleTemplates.toko = String.raw`
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div>
        <div class="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <i data-lucide="store" class="w-3.5 h-3.5"></i> Modul 14 • Data Referensi
        </div>
        <h2 class="text-2xl font-bold tracking-tight">Rekomendasi Toko Spare Part Online</h2>
    </div>
    <button onclick="resetModule('toko')" class="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Filter
    </button>
</div>

<div class="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/60 flex gap-3.5 items-start">
    <i data-lucide="info" class="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
    <div class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-white">Tips Pembelian:</strong> Cocokkan dulu nomor part di modul <em>Katalog Honda</em> sebelum membeli, lalu bandingkan harga dan ulasan di beberapa toko. Tanda <em>Official</em> mengikuti nama toko di Shopee; tetap periksa rating dan kebijakan retur tiap toko.
    </div>
</div>

<div class="bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm space-y-3">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div>
            <label for="toko-search" class="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Cari toko</label>
            <div class="relative">
                <i data-lucide="search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input id="toko-search" type="text" autocomplete="off" placeholder="Nama toko…"
                    class="w-full pl-9 pr-3 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500/60">
            </div>
        </div>
        <div>
            <label for="toko-part" class="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Cari part langsung di Shopee</label>
            <div class="flex gap-2">
                <input id="toko-part" type="text" autocomplete="off" placeholder="Contoh: kampas rem Vario 125, roller CVT"
                    class="flex-1 min-w-0 px-3 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500/60">
                <button id="toko-part-go" class="px-4 py-2.5 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-700 text-white transition-colors whitespace-nowrap">Cari</button>
            </div>
        </div>
    </div>
    <div id="toko-chips" class="flex gap-2 overflow-x-auto pb-1"></div>
    <div id="toko-count" class="text-xs font-mono text-slate-500 dark:text-slate-400"></div>
</div>

<div id="toko-grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"></div>
<div id="toko-empty" class="hidden text-center py-16 text-slate-500 dark:text-slate-400 text-sm">Toko yang dicari tidak ditemukan.</div>
`;
