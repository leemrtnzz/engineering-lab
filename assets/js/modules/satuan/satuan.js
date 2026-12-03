// Modul — Satuan Teknik (luas, tekanan, torsi): state, perhitungan, render canvas, registrasi
let activeUnitSubtab = 'area';

const unitState = {
    sideMM: 20,
    bar: 2.2,
    particles: Array.from({ length: 28 }, () => ({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2
    })),
    tForce: 80,
    tArm: 0.5
};

// 5a. Area
function updateAreaUI() {
    const s = unitState.sideMM;
    document.getElementById('val-side').textContent = `${s} mm (${(s / 10).toFixed(1)} cm)`;
    document.getElementById('out-area-mm').textContent = `${(s * s).toLocaleString('id-ID')} mm²`;
    document.getElementById('out-area-cm').textContent = `${((s * s) / 100).toFixed(2)} cm²`;
}
document.getElementById('slider-side').addEventListener('input', e => { unitState.sideMM = +e.target.value; updateAreaUI(); });

function renderArea() {
    const setup = setupCanvas('canvas-area');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();
    ctx.clearRect(0, 0, w, h);

    const maxBox = Math.min(w, h) - 60;
    const cellMM = maxBox / 50; // 50mm max grid
    const startX = (w - maxBox) / 2;
    const startY = (h - maxBox) / 2;
    const sidePx = unitState.sideMM * cellMM;

    // Active filled area
    ctx.fillStyle = isDark() ? 'rgba(6, 182, 212, 0.25)' : 'rgba(2, 132, 199, 0.2)';
    ctx.fillRect(startX, startY, sidePx, sidePx);

    // 1mm sub-grid inside active area
    ctx.strokeStyle = isDark() ? 'rgba(34, 211, 238, 0.18)' : 'rgba(2, 132, 199, 0.18)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= unitState.sideMM; i++) {
        ctx.beginPath();
        ctx.moveTo(startX + i * cellMM, startY);
        ctx.lineTo(startX + i * cellMM, startY + sidePx);
        ctx.moveTo(startX, startY + i * cellMM);
        ctx.lineTo(startX + sidePx, startY + i * cellMM);
        ctx.stroke();
    }

    // 1cm (10mm) major grid
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const pos = i * 10 * cellMM;
        ctx.beginPath();
        ctx.moveTo(startX + pos, startY);
        ctx.lineTo(startX + pos, startY + maxBox);
        ctx.moveTo(startX, startY + pos);
        ctx.lineTo(startX + maxBox, startY + pos);
        ctx.stroke();
    }

    // Active border
    ctx.strokeStyle = c.cyan;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(startX, startY, sidePx, sidePx);
}

// 5b. Pressure
function updatePressureUI() {
    const b = unitState.bar;
    document.getElementById('val-bar').textContent = `${b.toFixed(1)} bar`;
    document.getElementById('out-p-bar').textContent = b.toFixed(1);
    document.getElementById('out-p-kpa').textContent = Math.round(b * 100);
    document.getElementById('out-p-psi').textContent = (b * 14.5038).toFixed(1);

    const tag = document.getElementById('pressure-ref-tag');
    if (b < 0.5) tag.textContent = 'Tekanan Rendah';
    else if (b < 1.5) tag.textContent = '~ Atmosfer (1 bar)';
    else if (b < 3.5) tag.textContent = '~ Ban Motor / Mobil';
    else if (b < 7.0) tag.textContent = '~ Sistem Pneumatik';
    else tag.textContent = '~ Kompresor Industri';
}
document.getElementById('slider-bar').addEventListener('input', e => { unitState.bar = +e.target.value; updatePressureUI(); });

function renderPressure(dt) {
    const setup = setupCanvas('canvas-pressure');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();
    ctx.clearRect(0, 0, w, h);

    // Left: Analog Manometer
    const gx = w * 0.3;
    const gy = h * 0.54;
    const gr = Math.min(w * 0.22, h * 0.36);

    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fillStyle = isDark() ? '#1e293b' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = c.metalStroke;
    ctx.stroke();

    // Ticks 0 to 10 bar (135 deg to 405 deg)
    const startA = Math.PI * 0.75;
    const endA = Math.PI * 2.25;
    for (let i = 0; i <= 10; i++) {
        const a = startA + (i / 10) * (endA - startA);
        ctx.beginPath();
        ctx.moveTo(gx + Math.cos(a) * (gr - 10), gy + Math.sin(a) * (gr - 10));
        ctx.lineTo(gx + Math.cos(a) * (gr - 2), gy + Math.sin(a) * (gr - 2));
        ctx.strokeStyle = i >= 8 ? c.rose : c.text;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // Needle
    const needleA = startA + (unitState.bar / 10) * (endA - startA);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(needleA) * (gr - 14), gy + Math.sin(needleA) * (gr - 14));
    ctx.strokeStyle = c.rose;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(gx, gy, 5, 0, Math.PI * 2);
    ctx.fillStyle = c.text;
    ctx.fill();

    ctx.font = '700 13px "IBM Plex Mono"';
    ctx.fillStyle = c.cyan;
    ctx.textAlign = 'center';
    ctx.fillText(`${unitState.bar.toFixed(1)} BAR`, gx, gy + gr * 0.55);

    // Right: Pressurized Chamber with Gas Particles
    const bx = w * 0.58;
    const bw = w * 0.34;
    const bh = h * 0.65;
    const by = (h - bh) / 2;

    ctx.strokeStyle = c.cyan;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, bw, bh);

    const speedMult = 0.25 + unitState.bar * 0.22;
    ctx.fillStyle = c.amber;
    unitState.particles.forEach(p => {
        p.x += p.vx * speedMult * dt;
        p.y += p.vy * speedMult * dt;
        if (p.x < 0.05 || p.x > 0.95) p.vx *= -1;
        if (p.y < 0.05 || p.y > 0.95) p.vy *= -1;
        p.x = Math.max(0.05, Math.min(0.95, p.x));
        p.y = Math.max(0.05, Math.min(0.95, p.y));

        ctx.beginPath();
        ctx.arc(bx + p.x * bw, by + p.y * bh, 3.5, 0, Math.PI * 2);
        ctx.fill();
    });
}

// 5c. Torque
function updateTorqueUI() {
    const tau = unitState.tForce * unitState.tArm;
    document.getElementById('val-tf').textContent = `${unitState.tForce} N`;
    document.getElementById('val-tr').textContent = `${unitState.tArm.toFixed(2)} m`;
    document.getElementById('out-torque-val').textContent = `${tau.toFixed(1)} Nm`;
    document.getElementById('torque-bar-fill').style.width = `${Math.min(100, (tau / 200) * 100)}%`;
}
document.getElementById('slider-tf').addEventListener('input', e => { unitState.tForce = +e.target.value; updateTorqueUI(); });
document.getElementById('slider-tr').addEventListener('input', e => { unitState.tArm = +e.target.value; updateTorqueUI(); });

function renderTorque() {
    const setup = setupCanvas('canvas-torque');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();
    ctx.clearRect(0, 0, w, h);

    const pivotX = w * 0.25;
    const pivotY = h * 0.55;
    const armPx = 45 + unitState.tArm * (w * 0.5);

    // Wrench handle
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.fillStyle = c.metal;
    ctx.strokeStyle = c.metalStroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(0, -10, armPx, 20, 6);
    ctx.fill();
    ctx.stroke();

    // Hex Bolt at pivot
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const bx = Math.cos(a) * 20;
        const by = Math.sin(a) * 20;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
    }
    ctx.closePath();
    ctx.fillStyle = c.amber;
    ctx.fill();
    ctx.strokeStyle = c.text;
    ctx.stroke();

    // Distance r dimension
    ctx.strokeStyle = c.cyan;
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.lineTo(armPx, 26);
    ctx.stroke();
    ctx.fillStyle = c.cyan;
    ctx.font = '600 12px "IBM Plex Mono"';
    ctx.textAlign = 'center';
    ctx.fillText(`r = ${unitState.tArm.toFixed(2)} m`, armPx / 2, 44);

    // Force arrow F at end of handle
    const fLen = 25 + (unitState.tForce / 200) * 55;
    drawArrow(ctx, armPx - 8, -12, armPx - 8, -12 - fLen, c.rose, 3);
    ctx.fillStyle = c.rose;
    ctx.fillText(`F = ${unitState.tForce} N`, armPx - 8, -20 - fLen);
    ctx.restore();
}

// Sub-tab Luas / Tekanan / Torsi
document.querySelectorAll('.unit-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activeUnitSubtab = btn.dataset.subtab;
        document.querySelectorAll('.unit-subtab').forEach(el => el.classList.add('hidden'));
        document.getElementById('subtab-' + activeUnitSubtab).classList.remove('hidden');

        document.querySelectorAll('.unit-tab-btn').forEach(b => {
            if (b.dataset.subtab === activeUnitSubtab) {
                b.className = 'unit-tab-btn px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-cyan-600 text-white';
            } else {
                b.className = 'unit-tab-btn px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700';
            }
        });
    });
});

function renderSatuan(dt) {
    if (activeUnitSubtab === 'area') renderArea();
    else if (activeUnitSubtab === 'pressure') renderPressure(dt);
    else if (activeUnitSubtab === 'torque') renderTorque();
}

registerModule('satuan', {
    init() { updateAreaUI(); updatePressureUI(); updateTorqueUI(); },
    render: renderSatuan,
    reset() {
        unitState.sideMM = 20; unitState.bar = 2.2; unitState.tForce = 80; unitState.tArm = 0.5;
        document.getElementById('slider-side').value = 20;
        document.getElementById('slider-bar').value = 2.2;
        document.getElementById('slider-tf').value = 80;
        document.getElementById('slider-tr').value = 0.5;
        updateAreaUI(); updatePressureUI(); updateTorqueUI();
    }
});
