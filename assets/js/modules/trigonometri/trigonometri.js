// Modul — Trigonometri (vektor gaya, sinus): state, perhitungan, render canvas, dan registrasi ke core
const trigState = { angleDeg: 45, force: 100, playing: false };

function updateTrigUI() {
    const rad = (trigState.angleDeg * Math.PI) / 180;
    const s = Math.sin(rad);
    const co = Math.cos(rad);
    const t = Math.abs(co) < 0.001 ? '∞' : Math.tan(rad).toFixed(3);

    document.getElementById('val-angle').textContent = `${Math.round(trigState.angleDeg)}°`;
    document.getElementById('val-trig-f').textContent = `${trigState.force} N`;
    document.getElementById('out-sin').textContent = s.toFixed(3);
    document.getElementById('out-cos').textContent = co.toFixed(3);
    document.getElementById('out-tan').textContent = t;
    document.getElementById('out-fx').textContent = `${(trigState.force * co).toFixed(1)} N`;
    document.getElementById('out-fy').textContent = `${(trigState.force * s).toFixed(1)} N`;
}
document.getElementById('slider-angle').addEventListener('input', e => { trigState.angleDeg = +e.target.value; updateTrigUI(); });
document.getElementById('slider-trig-f').addEventListener('input', e => { trigState.force = +e.target.value; updateTrigUI(); });
document.getElementById('trig-play-btn').addEventListener('click', () => {
    trigState.playing = !trigState.playing;
    const btn = document.getElementById('trig-play-btn');
    btn.innerHTML = trigState.playing
        ? `<i data-lucide="pause" class="w-3.5 h-3.5"></i> <span>Pause</span>`
        : `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Auto-Putar</span>`;
    lucide.createIcons();
});

function renderTrig(dt) {
    const setup = setupCanvas('canvas-trig');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();

    if (trigState.playing) {
        trigState.angleDeg = (trigState.angleDeg + dt * 50) % 360;
        document.getElementById('slider-angle').value = Math.round(trigState.angleDeg);
        updateTrigUI();
    }

    ctx.clearRect(0, 0, w, h);

    const rad = (trigState.angleDeg * Math.PI) / 180;
    const cy = h / 2;
    const radius = Math.min(w * 0.18, h * 0.34);
    const cx = radius + 38;

    // Unit circle axes
    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - radius - 15, cy);
    ctx.lineTo(w - 20, cy);
    ctx.moveTo(cx, cy - radius - 15);
    ctx.lineTo(cx, cy + radius + 15);
    ctx.stroke();

    // Circle outline
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const px = cx + Math.cos(rad) * radius;
    const py = cy - Math.sin(rad) * radius;

    // Cos (horizontal)
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.strokeStyle = c.blue;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Sin (vertical)
    ctx.beginPath();
    ctx.moveTo(px, cy);
    ctx.lineTo(px, py);
    ctx.strokeStyle = c.emerald;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Hypotenuse (Force Vector R)
    drawArrow(ctx, cx, cy, px, py, c.amber, 2.5);

    // --- RIGHT: SINE WAVE ---
    const waveStartX = cx + radius + 35;
    const waveW = w - waveStartX - 24;
    if (waveW > 60) {
        ctx.beginPath();
        for (let i = 0; i <= waveW; i++) {
            const a = (i / waveW) * Math.PI * 2;
            const wx = waveStartX + i;
            const wy = cy - Math.sin(a) * radius;
            if (i === 0) ctx.moveTo(wx, wy);
            else ctx.lineTo(wx, wy);
        }
        ctx.strokeStyle = c.emerald;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Active point on wave
        const activeWX = waveStartX + (trigState.angleDeg / 360) * waveW;
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = c.muted;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(activeWX, py);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(activeWX, py, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = c.emerald;
        ctx.fill();
    }
}

registerModule('trigonometri', {
    init() { updateTrigUI(); },
    render: renderTrig,
    reset() {
        trigState.angleDeg = 45; trigState.force = 100; trigState.playing = false;
        document.getElementById('slider-angle').value = 45;
        document.getElementById('slider-trig-f').value = 100;
        updateTrigUI();
    }
});
