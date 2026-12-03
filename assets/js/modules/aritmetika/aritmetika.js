// Modul — Aritmetika (roda gigi & toleransi): state, perhitungan, render canvas, dan registrasi ke core
const gearState = { z1: 12, z2: 24, rpm: 60, angle1: 0, playing: true };

function updateGearUI() {
    const { z1, z2, rpm } = gearState;
    const ratio = z2 / z1;
    const rpm2 = rpm * (z1 / z2);
    document.getElementById('val-z1').textContent = `${z1} gigi`;
    document.getElementById('val-z2').textContent = `${z2} gigi`;
    document.getElementById('val-rpm').textContent = `${rpm} RPM`;
    document.getElementById('out-gear-ratio').textContent = `${ratio.toFixed(2)} : 1`;
    document.getElementById('out-gear-rpm').textContent = `${rpm2.toFixed(1)}`;
    document.getElementById('out-gear-torque').textContent = `${ratio.toFixed(2)}×`;
    document.getElementById('formula-gear').innerHTML = 
        `i = Z₂ / Z₁ = ${z2} / ${z1} = ${ratio.toFixed(2)}<br>` +
        `RPM₂ = ${rpm} × (${z1} / ${z2}) = ${rpm2.toFixed(1)} RPM`;
}

document.getElementById('slider-z1').addEventListener('input', e => { gearState.z1 = +e.target.value; updateGearUI(); });
document.getElementById('slider-z2').addEventListener('input', e => { gearState.z2 = +e.target.value; updateGearUI(); });
document.getElementById('slider-rpm').addEventListener('input', e => { gearState.rpm = +e.target.value; updateGearUI(); });
document.getElementById('gear-play-btn').addEventListener('click', () => {
    gearState.playing = !gearState.playing;
    const btn = document.getElementById('gear-play-btn');
    btn.innerHTML = gearState.playing 
        ? `<i data-lucide="pause" class="w-3.5 h-3.5"></i> <span>Pause</span>`
        : `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Play</span>`;
    lucide.createIcons();
});

function drawGearShape(ctx, cx, cy, teeth, pitchR, angle, fillColor, strokeColor) {
    const moduleSize = (2 * pitchR) / teeth;
    const addendum = moduleSize * 0.85;
    const dedendum = moduleSize * 1.05;
    const outerR = pitchR + addendum;
    const rootR = Math.max(8, pitchR - dedendum);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    ctx.beginPath();
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
        const a0 = i * step;
        const a1 = a0 + step * 0.18;
        const a2 = a0 + step * 0.32;
        const a3 = a0 + step * 0.68;
        const a4 = a0 + step * 0.82;

        if (i === 0) ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
        else ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);

        ctx.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
        ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
        ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
        ctx.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
    }
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = strokeColor;
    ctx.stroke();

    // Pitch circle dashed
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.arc(0, 0, pitchR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);

    // Center hub & reference spoke
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(12, rootR * 0.45), 0, Math.PI * 2);
    ctx.fillStyle = getColors().bg;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Reference indicator line
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(rootR * 0.8, 0);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.restore();
}

function renderGears(dt) {
    const setup = setupCanvas('canvas-gears');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();

    if (gearState.playing) {
        const radPerSec = (gearState.rpm / 60) * Math.PI * 2;
        gearState.angle1 += radPerSec * dt;
    }

    ctx.clearRect(0, 0, w, h);

    // Compute proportional pitch radii so both gears fit nicely
    const maxSpan = Math.min(w * 0.78, h * 1.15);
    const mod = Math.min(5.5, maxSpan / (gearState.z1 + gearState.z2 + 6));
    const r1 = (gearState.z1 * mod) / 2;
    const r2 = (gearState.z2 * mod) / 2;
    const totalW = r1 * 2 + r2 * 2;
    const startX = (w - totalW) / 2;
    const cx1 = startX + r1;
    const cx2 = cx1 + r1 + r2;
    const cy = h / 2;

    // Phase-locked driven gear angle
    const angle2 = -gearState.angle1 * (gearState.z1 / gearState.z2) + (Math.PI / gearState.z2);

    drawGearShape(ctx, cx1, cy, gearState.z1, r1, gearState.angle1, isDark() ? 'rgba(6, 182, 212, 0.2)' : 'rgba(2, 132, 199, 0.15)', c.cyan);
    drawGearShape(ctx, cx2, cy, gearState.z2, r2, angle2, isDark() ? 'rgba(245, 158, 11, 0.2)' : 'rgba(217, 119, 6, 0.15)', c.amber);

    // Labels
    ctx.font = '600 12px "IBM Plex Mono"';
    ctx.textAlign = 'center';
    ctx.fillStyle = c.cyan;
    ctx.fillText(`Z₁ = ${gearState.z1}`, cx1, cy + r1 + 26);
    ctx.fillStyle = c.amber;
    ctx.fillText(`Z₂ = ${gearState.z2}`, cx2, cy + r2 + 26);
}

// Tolerance Visualizer Logic
function updateTolerance() {
    const nom = +document.getElementById('slider-nominal').value;
    const pct = +document.getElementById('slider-tol').value;
    const delta = nom * (pct / 100);
    const minV = nom - delta;
    const maxV = nom + delta;

    document.getElementById('val-nominal').textContent = `${nom.toFixed(1)} mm`;
    document.getElementById('val-tol').textContent = `±${pct.toFixed(1)} % (±${delta.toFixed(2)} mm)`;
    document.getElementById('tol-badge').textContent = `Rentang Aman: ${minV.toFixed(2)} mm — ${maxV.toFixed(2)} mm`;
    document.getElementById('tol-min').textContent = `${minV.toFixed(2)} mm`;
    document.getElementById('tol-delta').textContent = `±${delta.toFixed(2)} mm`;
    document.getElementById('tol-max').textContent = `${maxV.toFixed(2)} mm`;

    // Scale spans ±15% of nominal
    const spanHalf = nom * 0.15;
    document.getElementById('tol-scale-left').textContent = `${(nom - spanHalf).toFixed(1)} mm`;
    document.getElementById('tol-scale-mid').textContent = `${nom.toFixed(1)} mm`;
    document.getElementById('tol-scale-right').textContent = `${(nom + spanHalf).toFixed(1)} mm`;

    const widthPct = Math.min(100, (pct / 15) * 100);
    const leftPct = 50 - widthPct / 2;
    const bar = document.getElementById('tol-zone-bar');
    bar.style.left = `${leftPct}%`;
    bar.style.width = `${widthPct}%`;
}
document.getElementById('slider-nominal').addEventListener('input', updateTolerance);
document.getElementById('slider-tol').addEventListener('input', updateTolerance);

registerModule('aritmetika', {
    init() { updateGearUI(); updateTolerance(); },
    render: renderGears,
    reset() {
        gearState.z1 = 12; gearState.z2 = 24; gearState.rpm = 60; gearState.playing = true;
        document.getElementById('slider-z1').value = 12;
        document.getElementById('slider-z2').value = 24;
        document.getElementById('slider-rpm').value = 60;
        document.getElementById('slider-nominal').value = 50;
        document.getElementById('slider-tol').value = 2;
        updateGearUI(); updateTolerance();
    }
});
