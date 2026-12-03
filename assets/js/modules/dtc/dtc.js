// Modul — Daftar Kode DTC Motor (data: data/dtc-motor.js)
const DTC_PAGE = 40;
const dtcState = { q: '', cat: 'all', lang: 'id', shown: DTC_PAGE };
const dtcData = Array.isArray(window.DTC_DATA) ? window.DTC_DATA : [];

function dtcFiltered() {
    const q = dtcState.q.trim().toLowerCase();
    return dtcData.filter(r => {
        if (dtcState.cat !== 'all' && r.kategori_motor !== dtcState.cat) return false;
        if (!q) return true;
        return (r.code + ' ' + r.description + ' ' + r.description_id + ' ' + (r.location || '') + ' ' + r.kategori_motor)
            .toLowerCase().includes(q);
    });
}

function renderDTCChips() {
    const counts = {};
    dtcData.forEach(r => counts[r.kategori_motor] = (counts[r.kategori_motor] || 0) + 1);
    const cats = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const mk = (key, label, n) => `<button data-cat="${escHTML(key)}" class="${dtcState.cat === key ? CHIP_ON : CHIP_OFF}">${escHTML(label)} <span class="opacity-70">${n}</span></button>`;
    document.getElementById('dtc-chips').innerHTML = mk('all', 'Semua', dtcData.length) + cats.map(c => mk(c, c, counts[c])).join('');
}

function renderDTC() {
    const id = dtcState.lang === 'id';
    document.getElementById('dtc-lang-id').className = 'px-3.5 py-2.5 ' + (id ? 'bg-cyan-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300');
    document.getElementById('dtc-lang-en').className = 'px-3.5 py-2.5 ' + (!id ? 'bg-cyan-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300');
    renderDTCChips();

    const list = dtcFiltered();
    const slice = list.slice(0, dtcState.shown);
    document.getElementById('dtc-count').textContent = `${list.length} dari ${dtcData.length} kode` + (list.length > slice.length ? ` • menampilkan ${slice.length}` : '');
    document.getElementById('dtc-empty').classList.toggle('hidden', list.length > 0);
    document.getElementById('dtc-more').classList.toggle('hidden', list.length <= slice.length);

    document.getElementById('dtc-list').innerHTML = slice.map(r => {
        const main = id ? r.description_id : r.description;
        const alt  = id ? r.description : r.description_id;
        const type = id ? r.type_id : r.type;
        const loc  = id ? (r.location_id || r.location) : r.location;
        const note = id ? (r.notes_id || r.notes) : r.notes;
        return `
        <div class="p-4 rounded-xl bg-white dark:bg-cad-surface border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div class="flex items-start justify-between gap-3">
                <button data-copy="${escHTML(r.code)}" title="Klik untuk menyalin kode" class="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono font-bold text-sm text-cyan-700 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 transition-colors">${escHTML(r.code)}</button>
                <span class="text-[11px] font-mono text-right text-amber-600 dark:text-amber-400">${escHTML(r.kategori_motor)}</span>
            </div>
            <div class="text-sm font-semibold leading-snug">${escHTML(main)}</div>
            <div class="text-xs text-slate-500 dark:text-slate-400 leading-snug italic">${escHTML(alt)}</div>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>${escHTML(type)}</span>
                ${loc ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">${escHTML(loc)}</span>` : ''}
            </div>
            ${note ? `<details class="text-xs text-slate-600 dark:text-slate-300"><summary class="cursor-pointer text-cyan-700 dark:text-cyan-400 font-medium">Catatan</summary><p class="mt-1.5 leading-relaxed">${escHTML(note)}</p></details>` : ''}
        </div>`;
    }).join('');
}

function resetDTC() {
    dtcState.q = ''; dtcState.cat = 'all'; dtcState.lang = 'id'; dtcState.shown = DTC_PAGE;
    document.getElementById('dtc-search').value = '';
    renderDTC();
}

document.getElementById('dtc-search').addEventListener('input', e => { dtcState.q = e.target.value; dtcState.shown = DTC_PAGE; renderDTC(); });
document.getElementById('dtc-lang-id').addEventListener('click', () => { dtcState.lang = 'id'; renderDTC(); });
document.getElementById('dtc-lang-en').addEventListener('click', () => { dtcState.lang = 'en'; renderDTC(); });
document.getElementById('dtc-more').addEventListener('click', () => { dtcState.shown += DTC_PAGE; renderDTC(); });
document.getElementById('dtc-chips').addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]'); if (!b) return;
    dtcState.cat = b.dataset.cat; dtcState.shown = DTC_PAGE; renderDTC();
});
document.getElementById('dtc-list').addEventListener('click', e => {
    const b = e.target.closest('button[data-copy]'); if (!b) return;
    const code = b.dataset.copy, old = b.textContent;
    const done = () => { b.textContent = 'Tersalin ✓'; setTimeout(() => { b.textContent = old; }, 1100); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done).catch(() => {});
});

registerModule('dtc', {
    init() { renderDTC(); },
    reset: resetDTC
});
