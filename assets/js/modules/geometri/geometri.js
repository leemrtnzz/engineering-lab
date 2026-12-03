// Modul — Geometri (bore, stroke, volume): state, perhitungan, render canvas, dan registrasi ke core
const cylState = { bore: 60, stroke: 55, phase: 0, playing: true };

function updateCylUI() {
    const d = cylState.bore;
    const h = cylState.stroke;
    const r = d / 2;
    const circ = Math.PI * d;
    const areaMM = 0.25 * Math.PI * d * d;
    const areaCM = areaMM / 100;
    const volMM = areaMM * h;
    const volCC = volMM / 1000;

    document.getElementById('val-bore').textContent = `${d} mm`;
    document.getElementById('val-stroke').textContent = `${h} mm`;
    document.getElementById('out-cyl-r').textContent = `${r.toFixed(1)} mm`;
    document.getElementById('out-cyl-c').textContent = `${circ.toFixed(1)} mm`;
    document.getElementById('out-cyl-a-mm').textContent = `${Math.round(areaMM).toLocaleString('id-ID')} mm²`;
    document.getElementById('out-cyl-a-cm').textContent = `${areaCM.toFixed(2)} cm²`;
    document.getElementById('out-cyl-v-cc').textContent = `${volCC.toFixed(1)} cc`;
    document.getElementById('out-cyl-v-mm').textContent = `${Math.round(volMM).toLocaleString('id-ID')} mm³`;
}
document.getElementById('slider-bore').addEventListener('input', e => { cylState.bore = +e.target.value; updateCylUI(); });
document.getElementById('slider-stroke').addEventListener('input', e => { cylState.stroke = +e.target.value; updateCylUI(); });
document.getElementById('piston-play-btn').addEventListener('click', () => {
    cylState.playing = !cylState.playing;
    const btn = document.getElementById('piston-play-btn');
    btn.innerHTML = cylState.playing
        ? `<i data-lucide="pause" class="w-3.5 h-3.5"></i> <span>Pause Piston</span>`
        : `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Play Piston</span>`;
    lucide.createIcons();
});

function renderCylinder(dt) {
    const setup = setupCanvas('canvas-cylinder');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();

    if (cylState.playing) cylState.phase += dt * 3.5;

    ctx.clearRect(0, 0, w, h);

    const scale = Math.min(w, h) / 170;
    const borePx = cylState.bore * scale;
    const strokePx = cylState.stroke * scale;
    const pistonH = 26;
    const cx = w / 2;
    const tdcY = (h - strokePx - pistonH) / 2 - 5;
    const bdcY = tdcY + strokePx;

    // Current piston top Y (sinusoidal crank motion)
    const normPos = (1 - Math.cos(cylState.phase)) / 2; // 0 at TDC, 1 at BDC
    const pistonY = tdcY + normPos * strokePx;

    // Combustion / Swept Volume fill
    ctx.fillStyle = isDark() ? 'rgba(6, 182, 212, 0.18)' : 'rgba(2, 132, 199, 0.14)';
    ctx.fillRect(cx - borePx / 2, tdcY, borePx, pistonY - tdcY);

    // Cylinder walls (cutaway)
    const wallT = 10;
    ctx.fillStyle = c.metal;
    ctx.strokeStyle = c.metalStroke;
    ctx.lineWidth = 1.5;
    // Left wall
    ctx.fillRect(cx - borePx / 2 - wallT, tdcY - 12, wallT, strokePx + pistonH + 28);
    ctx.strokeRect(cx - borePx / 2 - wallT, tdcY - 12, wallT, strokePx + pistonH + 28);
    // Right wall
    ctx.fillRect(cx + borePx / 2, tdcY - 12, wallT, strokePx + pistonH + 28);
    ctx.strokeRect(cx + borePx / 2, tdcY - 12, wallT, strokePx + pistonH + 28);
    // Cylinder Head
    ctx.fillRect(cx - borePx / 2 - wallT, tdcY - 22, borePx + wallT * 2, 12);
    ctx.strokeRect(cx - borePx / 2 - wallT, tdcY - 22, borePx + wallT * 2, 12);

    // Connecting rod
    ctx.beginPath();
    ctx.moveTo(cx, pistonY + pistonH / 2);
    ctx.lineTo(cx, bdcY + pistonH + 25);
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Piston body
    ctx.fillStyle = isDark() ? '#475569' : '#94a3b8';
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 1.8;
    ctx.fillRect(cx - borePx / 2 + 2, pistonY, borePx - 4, pistonH);
    ctx.strokeRect(cx - borePx / 2 + 2, pistonY, borePx - 4, pistonH);

    // Dimension Line: Bore (d)
    const dimTopY = tdcY - 38;
    ctx.strokeStyle = c.cyan;
    ctx.fillStyle = c.cyan;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - borePx / 2, dimTopY);
    ctx.lineTo(cx + borePx / 2, dimTopY);
    ctx.stroke();
    ctx.font = '600 12px "IBM Plex Mono"';
    ctx.textAlign = 'center';
    ctx.fillText(`d = ${cylState.bore} mm`, cx, dimTopY - 8);

    // Dimension Line: Stroke (h)
    const dimRightX = cx + borePx / 2 + wallT + 24;
    ctx.strokeStyle = c.amber;
    ctx.fillStyle = c.amber;
    ctx.beginPath();
    ctx.moveTo(dimRightX, tdcY);
    ctx.lineTo(dimRightX, bdcY);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${cylState.stroke} mm`, dimRightX + 8, (tdcY + bdcY) / 2 + 4);
}

registerModule('geometri', {
    init() { updateCylUI(); },
    render: renderCylinder,
    reset() {
        cylState.bore = 60; cylState.stroke = 55; cylState.playing = true;
        document.getElementById('slider-bore').value = 60;
        document.getElementById('slider-stroke').value = 55;
        updateCylUI();
    }
});
