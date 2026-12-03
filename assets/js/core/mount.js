// Merakit halaman: membangun menu sidebar dari MODULE_META dan mengisi tiap <section> dengan template modulnya.
// Harus dijalankan SEBELUM skrip logika modul (mereka mencari elemen lewat getElementById saat dimuat).
(function mountModules() {
    const NAV_BASE = 'nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-all';

    const nav = document.getElementById('module-nav');
    nav.innerHTML = MODULE_GROUPS.map((g, gi) => {
        const items = MODULE_META.filter(m => m.group === g.id);
        const head = gi === 0
            ? 'px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold'
            : 'px-3 pt-4 pb-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold border-t border-slate-200 dark:border-slate-800 mt-3';
        return `<div class="${head}">${g.label} (${items.length})</div>` + items.map(m => `
            <a href="#/${m.key}" data-module="${m.key}" class="${NAV_BASE}">
                <i data-lucide="${m.icon}" class="w-4 h-4 shrink-0"></i>
                <div class="truncate">
                    <div class="leading-tight">${m.number}. ${m.label}</div>
                    <div class="text-[11px] opacity-70 font-normal truncate">${m.subtitle}</div>
                </div>
            </a>`).join('');
    }).join('');

    MODULE_META.forEach(m => {
        const section = document.getElementById('mod-' + m.key);
        if (section && ModuleTemplates[m.key]) section.innerHTML = ModuleTemplates[m.key];
    });

    lucide.createIcons();
})();
