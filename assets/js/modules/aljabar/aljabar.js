// Modul — Aljabar (Hukum Hooke): state, perhitungan, render canvas, dan registrasi ke core
const hookeState = { f: 40, k: 20, currentX: 2.0 };

function updateHookeUI() {
    const { f, k } = hookeState;
    const x = f / k;
    document.getElementById('val-hooke-f').textContent = `${f} N`;
    document.getElementById('val-hooke-k').textContent = `${k} N/m`;
    document.getElementById('hooke-step-2').textContent = `2. ${f} = ${k} × x`;
    document.getElementById('hooke-step-3').textContent = `3. x = ${f} / ${k}`;
    document.getElementById('hooke-step-4').textContent = `x = ${x.toFixed(2)} meter`;
}
document.getElementById('slider-hooke-f').addEventListener('input', e => { hookeState.f = +e.target.value; updateHookeUI(); });
document.getElementById('slider-hooke-k').addEventListener('input', e => { hookeState.k = +e.target.value; updateHookeUI(); });

function renderHooke(dt) {
    const setup = setupCanvas('canvas-hooke');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();

    const targetX = hookeState.f / hookeState.k;
    hookeState.currentX += (targetX - hookeState.currentX) * Math.min(1, dt * 10);

    ctx.clearRect(0, 0, w, h);

    // Split panel: Left 40% Spring, Right 60% Cartesian Graph
    const splitX = w * 0.38;
    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.stroke();

    // --- LEFT: PHYSICAL SPRING ---
    const sx = splitX * 0.5;
    const topY = 30;
    const restLen = 65;
    const maxStretchPx = h - 165;
    const stretchPx = Math.min(maxStretchPx, (hookeState.currentX / 10) * maxStretchPx);
    const endY = topY + restLen + stretchPx;

    // Ceiling mount
    ctx.fillStyle = c.metal;
    ctx.fillRect(sx - 35, topY - 10, 70, 10);
    ctx.strokeStyle = c.metalStroke;
    ctx.strokeRect(sx - 35, topY - 10, 70, 10);

    // Spring coils
    const coils = 10;
    const coilW = 18;
    ctx.beginPath();
    ctx.moveTo(sx, topY);
    ctx.lineTo(sx, topY + 12);
    const springLen = endY - (topY + 24);
    for (let i = 0; i < coils; i++) {
        const yMid = topY + 12 + (i + 0.5) * (springLen / coils);
        const xOff = (i % 2 === 0 ? 1 : -1) * coilW;
        ctx.lineTo(sx + xOff, yMid);
    }
    ctx.lineTo(sx, endY - 12);
    ctx.lineTo(sx, endY);
    ctx.strokeStyle = c.cyan;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Mass block
    const boxSize = 36;
    ctx.fillStyle = isDark() ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 2;
    ctx.fillRect(sx - boxSize / 2, endY, boxSize, boxSize);
    ctx.strokeRect(sx - boxSize / 2, endY, boxSize, boxSize);

    // Force Vector F
    if (hookeState.f > 0) {
        const arrowLen = 18 + (hookeState.f / 100) * 35;
        drawArrow(ctx, sx, endY + boxSize, sx, endY + boxSize + arrowLen, c.rose, 2.5);
        ctx.font = '600 11px "IBM Plex Mono"';
        ctx.fillStyle = c.rose;
        ctx.textAlign = 'left';
        ctx.fillText(`F=${hookeState.f}N`, sx + 8, endY + boxSize + arrowLen - 4);
    }

    // Displacement ruler marker (x)
    const rx = sx - 42;
    ctx.strokeStyle = c.emerald;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(rx, topY + restLen);
    ctx.lineTo(sx - 12, topY + restLen);
    ctx.moveTo(rx, endY);
    ctx.lineTo(sx - boxSize / 2, endY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = c.emerald;
    ctx.font = '600 11px "IBM Plex Mono"';
    ctx.textAlign = 'right';
    ctx.fillText(`x=${hookeState.currentX.toFixed(2)}m`, rx - 4, (topY + restLen + endY) / 2 + 4);

    // --- RIGHT: CARTESIAN GRAPH (F vs x) ---
    const padL = splitX + 48;
    const padR = w - 24;
    const padT = 30;
    const padB = h - 40;
    const gw = padR - padL;
    const gh = padB - padT;

    // Axes
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padB);
    ctx.lineTo(padR, padB);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = c.muted;
    ctx.font = '500 11px "IBM Plex Mono"';
    ctx.textAlign = 'center';
    ctx.fillText('Simpangan x (m)', padL + gw / 2, h - 12);
    ctx.save();
    ctx.translate(splitX + 16, padT + gh / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Gaya F (N)', 0, 0);
    ctx.restore();

    // Max scale: x up to 10m, F up to 100N
    const maxX = 10;
    const maxF = 100;
    const mapX = val => padL + (Math.min(val, maxX) / maxX) * gw;
    const mapY = val => padB - (Math.min(val, maxF) / maxF) * gh;

    // Plot Linear Line F = k * x
    const lineEndX = Math.min(maxX, maxF / hookeState.k);
    const lineEndF = lineEndX * hookeState.k;
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(0));
    ctx.lineTo(mapX(lineEndX), mapY(lineEndF));
    ctx.strokeStyle = c.cyan;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Active Point
    const px = mapX(hookeState.currentX);
    const py = mapY(hookeState.f);

    // Dashed projections
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = c.emerald;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, padB);
    ctx.lineTo(px, py);
    ctx.lineTo(padL, py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Glowing dot
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = c.rose;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = c.text;
    ctx.font = '600 11px "IBM Plex Mono"';
    ctx.textAlign = 'left';
    ctx.fillText(`(${hookeState.currentX.toFixed(1)}m, ${hookeState.f}N)`, Math.min(px + 10, padR - 95), Math.max(py - 8, padT + 14));
}

registerModule('aljabar', {
    init() { updateHookeUI(); },
    render: renderHooke,
    reset() {
        hookeState.f = 40; hookeState.k = 20;
        document.getElementById('slider-hooke-f').value = 40;
        document.getElementById('slider-hooke-k').value = 20;
        updateHookeUI();
    }
});
