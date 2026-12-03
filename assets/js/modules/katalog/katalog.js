// Modul — Katalog Suku Cadang Honda (data: data/katalog-honda.js)
const katState = { q: '', cat: 'all' };
const katData = Array.isArray(window.HONDA_CATALOG) ? window.HONDA_CATALOG : [];
const isUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);

function renderKatalog() {
    const counts = { all: katData.length };
    katData.forEach(m => counts[m.cat] = (counts[m.cat] || 0) + 1);
    const cats = ['all', ...Object.keys(counts).filter(k => k !== 'all')];
    document.getElementById('kat-chips').innerHTML = cats.map(c =>
        `<button data-cat="${escHTML(c)}" class="${katState.cat === c ? CHIP_ON : CHIP_OFF}">${c === 'all' ? 'Semua' : escHTML(c)} <span class="opacity-70">${counts[c]}</span></button>`).join('');

    const q = katState.q.trim().toLowerCase();
    const list = katData.filter(m =>
        (katState.cat === 'all' || m.cat === katState.cat) &&
        (!q || (m.name || '').toLowerCase().includes(q) || (m.code || '').toLowerCase().includes(q)));

    document.getElementById('kat-count').textContent = `${list.length} dari ${katData.length} model`;
    document.getElementById('kat-empty').classList.toggle('hidden', list.length > 0);

    const linkCls = 'flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors';
    const on  = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
    const off = 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed';
    document.getElementById('kat-grid').innerHTML = list.map(m => {
        const code = (m.code && m.code !== '-') ? m.code : '';
        const search = code ? `https://www.hondacengkareng.com/search-results/?q=${encodeURIComponent(code.toLowerCase())}&tab=products` : '';
        const online = isUrl(m.online) ? `<a href="${escHTML(m.online)}" target="_blank" rel="noopener noreferrer" class="${linkCls} ${on}">Online</a>` : `<span class="${linkCls} ${off}">Online</span>`;
        const pdf = isUrl(m.pdf) ? `<a href="${escHTML(m.pdf)}" target="_blank" rel="noopener noreferrer" class="${linkCls} ${on}">PDF</a>` : `<span class="${linkCls} ${off}" title="Tautan PDF tidak tersedia">PDF</span>`;
        return `
        <div class="p-4 rounded-xl bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-3">
            <div class="flex items-start justify-between gap-3">
                <span class="text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">${escHTML(m.cat)}</span>
                <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-400">${escHTML(code || '-')}</span>
            </div>
            <div>
                <h3 class="font-bold text-base leading-tight">${escHTML(m.name)}</h3>
                <p class="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">${escHTML(m.year || 'Tahun tidak tersedia')}</p>
            </div>
            <div class="mt-auto space-y-2">
                ${search ? `<a href="${search}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-700 text-white transition-colors">Cari Part</a>` : ''}
                <div class="flex gap-2">${online}${pdf}</div>
            </div>
        </div>`;
    }).join('');
}

function resetKatalog() {
    katState.q = ''; katState.cat = 'all';
    document.getElementById('kat-search').value = '';
    renderKatalog();
}

document.getElementById('kat-search').addEventListener('input', e => { katState.q = e.target.value; renderKatalog(); });
document.getElementById('kat-chips').addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]'); if (!b) return;
    katState.cat = b.dataset.cat; renderKatalog();
});

registerModule('katalog', {
    init() { renderKatalog(); },
    reset: resetKatalog
});
