// Modul — Fisika Dasar (Newton II, gesekan, daya): state, perhitungan, render canvas, dan registrasi ke core
const physState = {
    fPush: 50, mass: 10, mu: 0.2,
    posM: 0, vel: 0, time: 0, running: false
};

function computePhysics() {
    const g = 9.8;
    const weight = physState.mass * g;
    const fMax = physState.mu * weight;
    const fNet = Math.max(0, physState.fPush - fMax);
    const acc = fNet / physState.mass;
    return { weight, fMax, fNet, acc };
}

function updatePhysUI() {
    const { weight, fMax, fNet, acc } = computePhysics();
    document.getElementById('val-pf').textContent = `${physState.fPush} N`;
    document.getElementById('val-pm').textContent = `${physState.mass} kg`;
    document.getElementById('val-pmu').textContent = physState.mu.toFixed(2);
    document.getElementById('out-phys-weight').textContent = `${weight.toFixed(1)} N`;
    document.getElementById('out-phys-fric').textContent = `${fMax.toFixed(1)} N`;
    document.getElementById('out-phys-fnet').textContent = `${fNet.toFixed(1)} N`;
    document.getElementById('out-phys-a').textContent = `${acc.toFixed(2)} m/s²`;
    document.getElementById('out-phys-v').textContent = `${physState.vel.toFixed(2)} m/s`;
    document.getElementById('out-phys-s').textContent = `${physState.posM.toFixed(2)} m`;

    const work = fNet * physState.posM;
    const power = physState.time > 0.05 ? work / physState.time : 0;
    document.getElementById('out-phys-w').textContent = `${work.toFixed(1)} J`;
    document.getElementById('out-phys-p').textContent = `${power.toFixed(1)} W`;

    const statusEl = document.getElementById('phys-status');
    if (!physState.running) {
        statusEl.textContent = 'Siap — Tekan "Mulai Dorong"';
    } else if (fNet <= 0 && physState.vel <= 0.001) {
        statusEl.textContent = 'DIAM — Gaya dorong ≤ Gaya gesek!';
    } else {
        statusEl.textContent = `BERGERAK — Percepatan a = ${acc.toFixed(2)} m/s²`;
    }
}

document.getElementById('slider-pf').addEventListener('input', e => { physState.fPush = +e.target.value; updatePhysUI(); });
document.getElementById('slider-pm').addEventListener('input', e => { physState.mass = +e.target.value; updatePhysUI(); });
document.getElementById('slider-pmu').addEventListener('input', e => { physState.mu = +e.target.value; updatePhysUI(); });

document.getElementById('phys-play-btn').addEventListener('click', () => {
    physState.running = !physState.running;
    const btn = document.getElementById('phys-play-btn');
    btn.innerHTML = physState.running
        ? `<i data-lucide="pause" class="w-3.5 h-3.5"></i> <span>Pause</span>`
        : `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Mulai Dorong</span>`;
    lucide.createIcons();
    updatePhysUI();
});

document.getElementById('phys-reset-pos-btn').addEventListener('click', () => {
    physState.posM = 0;
    physState.vel = 0;
    physState.time = 0;
    physState.running = false;
    document.getElementById('phys-play-btn').innerHTML = `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Mulai Dorong</span>`;
    lucide.createIcons();
    updatePhysUI();
});

function renderPhysics(dt) {
    const setup = setupCanvas('canvas-physics');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();

    const { fMax, fNet, acc } = computePhysics();
    if (physState.running) {
        if (acc > 0 || physState.vel > 0) {
            physState.vel += acc * dt;
            physState.posM += physState.vel * dt;
            physState.time += dt;
            if (physState.posM > 20) { // Loop smoothly at 20m track
                physState.posM = 0;
            }
        }
        updatePhysUI();
    }

    ctx.clearRect(0, 0, w, h);

    const floorY = h * 0.68;
    // Floor
    ctx.strokeStyle = c.metalStroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(w, floorY);
    ctx.stroke();

    // Distance markers (0m to 20m)
    const trackStart = 60;
    const trackLen = w - 120;
    ctx.font = '500 10px "IBM Plex Mono"';
    ctx.fillStyle = c.muted;
    ctx.textAlign = 'center';
    for (let m = 0; m <= 20; m += 5) {
        const mx = trackStart + (m / 20) * trackLen;
        ctx.beginPath();
        ctx.moveTo(mx, floorY);
        ctx.lineTo(mx, floorY + 6);
        ctx.stroke();
        ctx.fillText(`${m}m`, mx, floorY + 18);
    }

    // Block position
    const boxW = 54;
    const boxH = 44;
    const bx = trackStart + (physState.posM / 20) * trackLen;
    const by = floorY - boxH;
    const bcx = bx + boxW / 2;
    const bcy = by + boxH / 2;

    // Block
    ctx.fillStyle = isDark() ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 2;
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeRect(bx, by, boxW, boxH);
    ctx.fillStyle = c.text;
    ctx.font = '700 12px "IBM Plex Mono"';
    ctx.fillText(`${physState.mass}kg`, bcx, bcy + 4);

    // Free Body Diagram Vectors
    // 1. Push Force (Cyan)
    if (physState.fPush > 0) {
        const len = 20 + (physState.fPush / 100) * 55;
        drawArrow(ctx, bx + boxW, bcy, bx + boxW + len, bcy, c.cyan, 2.5);
        ctx.fillStyle = c.cyan;
        ctx.font = '600 11px "IBM Plex Mono"';
        ctx.fillText(`F=${physState.fPush}N`, bx + boxW + len / 2, bcy - 8);
    }
    // 2. Friction Force (Rose)
    const appliedFric = Math.min(physState.fPush, fMax);
    if (appliedFric > 0.5) {
        const len = 18 + (appliedFric / 100) * 55;
        drawArrow(ctx, bx, floorY - 8, bx - len, floorY - 8, c.rose, 2.5);
        ctx.fillStyle = c.rose;
        ctx.fillText(`f=${appliedFric.toFixed(0)}N`, bx - len / 2, floorY - 16);
    }
    // 3. Normal Force N (Emerald) & Weight W (Amber)
    drawArrow(ctx, bcx, by, bcx, by - 36, c.emerald, 2);
    ctx.fillStyle = c.emerald;
    ctx.fillText('N', bcx + 10, by - 26);

    drawArrow(ctx, bcx, floorY, bcx, floorY + 36, c.amber, 2);
    ctx.fillStyle = c.amber;
    ctx.fillText('W', bcx + 12, floorY + 32);
}

registerModule('fisika', {
    init() { updatePhysUI(); },
    render: renderPhysics,
    reset() {
        physState.fPush = 50; physState.mass = 10; physState.mu = 0.2;
        physState.posM = 0; physState.vel = 0; physState.time = 0; physState.running = false;
        document.getElementById('slider-pf').value = 50;
        document.getElementById('slider-pm').value = 10;
        document.getElementById('slider-pmu').value = 0.2;
        document.getElementById('phys-play-btn').innerHTML = `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span>Mulai Dorong</span>`;
        lucide.createIcons();
        updatePhysUI();
    }
});
