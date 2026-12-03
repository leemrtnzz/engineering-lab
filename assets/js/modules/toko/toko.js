// Modul — Rekomendasi Toko Spare Part Online (data: data/toko-online.js)
const tokoState = { q: '', filter: 'all' };
const tokoData = Array.isArray(window.TOKO_ONLINE) ? window.TOKO_ONLINE : [];

function renderToko() {
    const nOff = tokoData.filter(t => t.official).length;
    const chips = [['all', 'Semua', tokoData.length], ['official', 'Official', nOff], ['other', 'Toko Lainnya', tokoData.length - nOff]];
    document.getElementById('toko-chips').innerHTML = chips.map(([k, l, n]) =>
        `<button data-f="${k}" class="${tokoState.filter === k ? CHIP_ON : CHIP_OFF}">${l} <span class="opacity-70">${n}</span></button>`).join('');

    const q = tokoState.q.trim().toLowerCase();
    const list = tokoData.filter(t =>
        (tokoState.filter === 'all' || (tokoState.filter === 'official') === !!t.official) &&
        (!q || t.name.toLowerCase().includes(q)));

    document.getElementById('toko-count').textContent = `${list.length} dari ${tokoData.length} toko`;
    document.getElementById('toko-empty').classList.toggle('hidden', list.length > 0);
    document.getElementById('toko-grid').innerHTML = list.map(t => `
        <div class="p-4 rounded-xl bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-3">
            <div class="flex items-start justify-between gap-3">
                <span class="text-[11px] font-mono font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">${escHTML(t.platform || 'Online')}</span>
                ${t.official ? '<span class="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">OFFICIAL</span>' : ''}
            </div>
            <h3 class="font-bold text-base leading-tight break-words">${escHTML(t.name)}</h3>
            <div class="mt-auto flex gap-2">
                <a href="${escHTML(t.url)}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">Kunjungi Toko</a>
                <button data-copy-url="${escHTML(t.url)}" class="px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Salin</button>
            </div>
        </div>`).join('');
}

function resetToko() {
    tokoState.q = ''; tokoState.filter = 'all';
    document.getElementById('toko-search').value = '';
    document.getElementById('toko-part').value = '';
    renderToko();
}

function searchPartShopee() {
    const kw = document.getElementById('toko-part').value.trim();
    if (!kw) return;
    window.open('https://shopee.co.id/search?keyword=' + encodeURIComponent(kw), '_blank', 'noopener');
}

document.getElementById('toko-search').addEventListener('input', e => { tokoState.q = e.target.value; renderToko(); });
document.getElementById('toko-chips').addEventListener('click', e => {
    const b = e.target.closest('button[data-f]'); if (!b) return;
    tokoState.filter = b.dataset.f; renderToko();
});
document.getElementById('toko-grid').addEventListener('click', e => {
    const b = e.target.closest('button[data-copy-url]'); if (!b) return;
    const old = b.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(b.dataset.copyUrl).then(() => { b.textContent = 'Tersalin ✓'; setTimeout(() => { b.textContent = old; }, 1100); }).catch(() => {});
    }
});
document.getElementById('toko-part-go').addEventListener('click', searchPartShopee);
document.getElementById('toko-part').addEventListener('keydown', e => { if (e.key === 'Enter') searchPartShopee(); });

registerModule('toko', {
    init() { renderToko(); },
    reset: resetToko
});
