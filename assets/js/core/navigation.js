// Navigasi: sidebar mobile, tema gelap/terang, pergantian modul, dan routing lewat hash (#/nama-modul).
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebar-overlay');

const NAV_ACTIVE = 'nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-all bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200/80 dark:border-cyan-800/70';
const NAV_IDLE   = 'nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-all text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 border border-transparent';

function toggleSidebar(open) {
    sidebar.classList.toggle('-translate-x-full', !open);
    overlay.classList.toggle('hidden', !open);
}

function toggleTheme() {
    document.documentElement.classList.toggle('dark');
}

function setActiveModule(key) {
    const meta = getModuleMeta(key);
    if (!meta) return;
    activeModule = key;

    document.querySelectorAll('.module-section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById('mod-' + key).classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        const isTarget = btn.dataset.module === key;
        btn.className = isTarget ? NAV_ACTIVE : NAV_IDLE;
        if (isTarget) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });

    toggleSidebar(false);
    applySeo(meta);

    const mod = ModuleRegistry[key];
    if (mod && mod.onEnter) mod.onEnter();
}

// ---- Routing hash: #/dtc, #/cvt, ... (bisa dibagikan / di-bookmark) ----
function moduleFromHash() {
    const m = location.hash.match(/^#\/([a-z0-9-]+)/);
    return m && getModuleMeta(m[1]) ? m[1] : null;
}

function navigateTo(key) {
    if (location.hash === '#/' + key) setActiveModule(key);   // sudah di hash ini: tetap tutup sidebar
    else location.hash = '#/' + key;                           // memicu 'hashchange'
}

window.addEventListener('hashchange', () => setActiveModule(moduleFromHash() || DEFAULT_MODULE));

document.getElementById('module-nav').addEventListener('click', e => {
    const link = e.target.closest('a[data-module]');
    if (!link) return;
    e.preventDefault();
    navigateTo(link.dataset.module);
});

document.getElementById('mobile-menu-btn').addEventListener('click', () => toggleSidebar(true));
document.getElementById('close-sidebar-btn').addEventListener('click', () => toggleSidebar(false));
overlay.addEventListener('click', () => toggleSidebar(false));
document.getElementById('theme-toggle-desktop').addEventListener('click', toggleTheme);
document.getElementById('theme-toggle-mobile').addEventListener('click', toggleTheme);
