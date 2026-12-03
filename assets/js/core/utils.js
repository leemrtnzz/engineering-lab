// Helper global: state modul aktif, warna tema, canvas DPI-aware, panah, escape HTML
let activeModule = 'aritmetika';
let lastTime = performance.now();

const isDark = () => document.documentElement.classList.contains('dark');
const getColors = () => ({
    bg: isDark() ? '#0f172a' : '#f8fafc',
    grid: isDark() ? 'rgba(56, 189, 248, 0.08)' : 'rgba(15, 23, 42, 0.06)',
    text: isDark() ? '#e2e8f0' : '#1e293b',
    muted: isDark() ? '#94a3b8' : '#64748b',
    cyan: isDark() ? '#22d3ee' : '#0284c7',
    amber: isDark() ? '#fbbf24' : '#d97706',
    emerald: isDark() ? '#34d399' : '#059669',
    rose: isDark() ? '#fb7185' : '#e11d48',
    blue: isDark() ? '#60a5fa' : '#2563eb',
    metal: isDark() ? '#334155' : '#cbd5e1',
    metalStroke: isDark() ? '#64748b' : '#475569',
});

// DPI-Aware Canvas Helper
function setupCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(rect.width, 10);
    const h = Math.max(rect.height, 10);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
}

// Arrow Drawing Helper
function drawArrow(ctx, x1, y1, x2, y2, color, lineWidth = 2.5, headLen = 9) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const angle = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

// Escape teks sebelum disisipkan ke innerHTML (data katalog/DTC/toko)
const escHTML = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Kelas Tailwind chip filter (dipakai modul DTC, Katalog, Toko)
const CHIP_ON  = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono whitespace-nowrap transition-colors bg-cyan-600 text-white';
const CHIP_OFF = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono whitespace-nowrap transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700';
