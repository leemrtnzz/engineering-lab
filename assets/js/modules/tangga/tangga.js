// Modul — Tangga Satuan: state, perhitungan, render canvas, dan registrasi ke core
const STAIR_CATEGORIES = {
    panjang: {
        name: 'Panjang',
        factor: 10,
        expPerStep: 1,
        units: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'],
        defaultFrom: 0,
        defaultTo: 3,
        equiv: [
            '1 km = 1.000 m = 100.000 cm',
            '1 m = 1.000 mm (standar gambar teknik CAD)',
            '1 inci (inch) = 25.4 mm'
        ]
    },
    massa: {
        name: 'Massa / Berat',
        factor: 10,
        expPerStep: 1,
        units: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'],
        defaultFrom: 0,
        defaultTo: 3,
        equiv: [
            '1 ton = 1.000 kg (metrik ton)',
            '1 kuintal = 100 kg',
            '1 kg = 1.000 g = 1.000.000 mg'
        ]
    },
    luas: {
        name: 'Luas',
        factor: 100,
        expPerStep: 2,
        units: ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²'],
        defaultFrom: 3,
        defaultTo: 5,
        equiv: [
            '1 m² = 10.000 cm² = 1.000.000 mm²',
            '1 cm² = 100 mm² (luas penampang pipa/piston)',
            '1 hektar (ha) = 1 hm² = 10.000 m²'
        ]
    },
    volume_kubik: {
        name: 'Volume Kubik',
        factor: 1000,
        expPerStep: 3,
        units: ['km³', 'hm³', 'dam³', 'm³', 'dm³ (L)', 'cm³ (cc)', 'mm³'],
        defaultFrom: 4,
        defaultTo: 5,
        equiv: [
            '1 dm³ = 1 Liter (L)',
            '1 cm³ = 1 cc = 1 mL',
            '1 m³ = 1.000 dm³ = 1.000 Liter'
        ]
    },
    volume_liter: {
        name: 'Volume Liter',
        factor: 10,
        expPerStep: 1,
        units: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'],
        defaultFrom: 3,
        defaultTo: 6,
        equiv: [
            '1 L = 1 dm³ = 1.000 mL',
            '1 mL = 1 cm³ = 1 cc',
            '1 kL = 1.000 L = 1 m³'
        ]
    },
    si: {
        name: 'Prefiks SI Teknik',
        factor: 1000,
        expPerStep: 3,
        prefixes: ['G', 'M', 'k', '', 'm', 'µ', 'n'],
        prefixNames: ['Giga', 'Mega', 'kilo', 'Dasar', 'milli', 'mikro', 'nano'],
        defaultFrom: 2,
        defaultTo: 1,
        equiv: [
            '1 bar = 100 kPa = 0.1 MPa',
            '1 MPa = 1.000 kPa = 1 N/mm² (tegangan baja)',
            '1 kW = 1.000 W ≈ 1.34 HP (Horsepower)'
        ]
    }
};

const stairState = {
    cat: 'panjang',
    siBase: 'Pa',
    value: 2.5,
    fromIdx: 0,
    toIdx: 3,
    clickMode: 'to', // 'from' or 'to'
    animating: false,
    currentStepIdx: 0,
    hopProgress: 0,
    completedHops: [],
    stepRects: [] // Stored for canvas click hit-testing
};

function getStairUnits() {
    const cfg = STAIR_CATEGORIES[stairState.cat];
    if (stairState.cat === 'si') {
        return cfg.prefixes.map(p => p + stairState.siBase);
    }
    return cfg.units;
}

function formatEngineeringNumber(num) {
    if (!isFinite(num)) return '0';
    if (num === 0) return '0';
    const abs = Math.abs(num);
    if (abs >= 1e9 || (abs > 0 && abs < 1e-6)) {
        return num.toExponential(4).replace('e+', ' × 10^').replace('e-', ' × 10^-');
    }
    // Clean trailing zeros up to 6 decimals
    const fixed = Number(num.toPrecision(10));
    return fixed.toLocaleString('id-ID', { maximumFractionDigits: 6 });
}

function formatScientific(num) {
    if (!isFinite(num) || num === 0) return '0';
    const expStr = num.toExponential(3);
    const [mantissa, exp] = expStr.split('e');
    const cleanMantissa = parseFloat(mantissa);
    const expNum = parseInt(exp, 10);
    const supMap = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    const supExp = String(expNum).split('').map(ch => supMap[ch] || ch).join('');
    return `${cleanMantissa} × 10${supExp}`;
}

function populateStairDropdowns() {
    const units = getStairUnits();
    const fromSel = document.getElementById('stair-from');
    const toSel = document.getElementById('stair-to');
    fromSel.innerHTML = '';
    toSel.innerHTML = '';
    units.forEach((u, idx) => {
        const label = stairState.cat === 'si' ? `${u} (${STAIR_CATEGORIES.si.prefixNames[idx]})` : u;
        fromSel.add(new Option(label, idx));
        toSel.add(new Option(label, idx));
    });
    fromSel.value = stairState.fromIdx;
    toSel.value = stairState.toIdx;
}

function triggerStairAnimation() {
    stairState.currentStepIdx = stairState.fromIdx;
    stairState.hopProgress = 0;
    stairState.completedHops = [];
    stairState.animating = (stairState.fromIdx !== stairState.toIdx);
}

function updateStaircaseUI(runAnim = true) {
    const cfg = STAIR_CATEGORIES[stairState.cat];
    const units = getStairUnits();
    const fromU = units[stairState.fromIdx];
    const toU = units[stairState.toIdx];
    const diff = stairState.toIdx - stairState.fromIdx; // > 0 means going DOWN (multiply), < 0 means going UP (divide)
    const steps = Math.abs(diff);
    const totalExp = steps * cfg.expPerStep;
    const totalFactor = Math.pow(cfg.factor, steps);
    const val = isNaN(stairState.value) ? 0 : stairState.value;

    const result = diff >= 0 ? val * totalFactor : val / totalFactor;

    // Update Results
    document.getElementById('stair-res-main').textContent = `${formatEngineeringNumber(result)} ${toU}`;
    document.getElementById('stair-res-sci').textContent = `${formatScientific(result)} ${toU}`;

    // Update Direction & Factor
    const dirEl = document.getElementById('stair-step-dir');
    const facEl = document.getElementById('stair-step-factor');
    const formEl = document.getElementById('stair-step-formula');

    if (steps === 0) {
        dirEl.textContent = 'Tetap (0 tangga)';
        dirEl.className = 'font-bold text-slate-500';
        facEl.textContent = '× 1 (10⁰)';
        formEl.textContent = `${val} ${fromU} = ${formatEngineeringNumber(result)} ${toU}`;
    } else if (diff > 0) {
        dirEl.textContent = `Turun ${steps} tangga`;
        dirEl.className = 'font-bold text-emerald-600 dark:text-emerald-400';
        facEl.textContent = `× ${totalFactor.toLocaleString('id-ID')} (× 10^${totalExp})`;
        const chain = Array(steps).fill(`× ${cfg.factor}`).join(' ');
        formEl.textContent = `${val} ${fromU} ${chain} = ${formatEngineeringNumber(result)} ${toU}`;
    } else {
        dirEl.textContent = `Naik ${steps} tangga`;
        dirEl.className = 'font-bold text-amber-600 dark:text-amber-400';
        facEl.textContent = `÷ ${totalFactor.toLocaleString('id-ID')} (× 10^-${totalExp})`;
        const chain = Array(steps).fill(`÷ ${cfg.factor}`).join(' ');
        formEl.textContent = `${val} ${fromU} ${chain} = ${formatEngineeringNumber(result)} ${toU}`;
    }

    // Equivalency list
    const eqList = document.getElementById('stair-equiv-list');
    eqList.innerHTML = cfg.equiv.map(item => `<li>${item}</li>`).join('');

    // Show/hide SI Base selector
    const siWrap = document.getElementById('stair-si-base-wrap');
    if (stairState.cat === 'si') siWrap.classList.remove('hidden');
    else siWrap.classList.add('hidden');

    if (runAnim) triggerStairAnimation();
}

function initStaircase() {
    // Category tab clicks
    document.querySelectorAll('.stair-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            stairState.cat = btn.dataset.cat;
            const cfg = STAIR_CATEGORIES[stairState.cat];
            stairState.fromIdx = cfg.defaultFrom;
            stairState.toIdx = cfg.defaultTo;

            document.querySelectorAll('.stair-cat-btn').forEach(b => {
                if (b.dataset.cat === stairState.cat) {
                    b.className = 'stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-cyan-600 text-white';
                } else {
                    b.className = 'stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700';
                }
            });
            populateStairDropdowns();
            updateStaircaseUI(true);
        });
    });

    document.getElementById('stair-input').addEventListener('input', e => {
        stairState.value = parseFloat(e.target.value);
        updateStaircaseUI(false);
    });

    document.getElementById('stair-si-base').addEventListener('change', e => {
        stairState.siBase = e.target.value;
        populateStairDropdowns();
        updateStaircaseUI(false);
    });

    document.getElementById('stair-from').addEventListener('change', e => {
        stairState.fromIdx = parseInt(e.target.value, 10);
        updateStaircaseUI(true);
    });

    document.getElementById('stair-to').addEventListener('change', e => {
        stairState.toIdx = parseInt(e.target.value, 10);
        updateStaircaseUI(true);
    });

    document.getElementById('stair-swap-btn').addEventListener('click', () => {
        const tmp = stairState.fromIdx;
        stairState.fromIdx = stairState.toIdx;
        stairState.toIdx = tmp;
        document.getElementById('stair-from').value = stairState.fromIdx;
        document.getElementById('stair-to').value = stairState.toIdx;
        updateStaircaseUI(true);
    });

    document.getElementById('stair-replay-btn').addEventListener('click', () => {
        triggerStairAnimation();
    });

    // Toggle Click Mode on Canvas
    const modeBtn = document.getElementById('stair-click-mode-btn');
    modeBtn.addEventListener('click', () => {
        stairState.clickMode = stairState.clickMode === 'to' ? 'from' : 'to';
        if (stairState.clickMode === 'to') {
            modeBtn.textContent = 'Pilih Tujuan (Ke)';
            modeBtn.className = 'px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-300/70 dark:border-amber-800/60 transition-colors';
        } else {
            modeBtn.textContent = 'Pilih Asal (Dari)';
            modeBtn.className = 'px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 border border-cyan-300/70 dark:border-cyan-800/60 transition-colors';
        }
    });

    // Direct Click on Canvas Steps
    const canvas = document.getElementById('canvas-staircase');
    canvas.addEventListener('click', e => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        for (let i = 0; i < stairState.stepRects.length; i++) {
            const r = stairState.stepRects[i];
            if (mx >= r.x && mx <= r.x + r.w && my >= r.y - 18 && my <= r.y + r.h + 10) {
                if (stairState.clickMode === 'to') {
                    stairState.toIdx = i;
                    document.getElementById('stair-to').value = i;
                } else {
                    stairState.fromIdx = i;
                    document.getElementById('stair-from').value = i;
                }
                updateStaircaseUI(true);
                break;
            }
        }
    });

    populateStairDropdowns();
    updateStaircaseUI(true);
}

function renderStaircase(dt) {
    const setup = setupCanvas('canvas-staircase');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();
    const cfg = STAIR_CATEGORIES[stairState.cat];
    const units = getStairUnits();

    ctx.clearRect(0, 0, w, h);

    // Layout 7 steps from top-left to bottom-right
    const padX = Math.max(20, w * 0.06);
    const padTop = 44;
    const padBot = 36;
    const usableW = w - padX * 2;
    const usableH = h - padTop - padBot;
    const stepW = usableW / 7;
    const stepH = usableH / 7;

    stairState.stepRects = [];
    const centers = [];

    // Draw visual guide arrows: TURUN = KALI (top-right) & NAIK = BAGI (bottom-left)
    const downArrowX1 = padX + stepW * 3.4;
    const downArrowY1 = padTop + 4;
    const downArrowX2 = padX + stepW * 6.3;
    const downArrowY2 = padTop + stepH * 2.9;
    drawArrow(ctx, downArrowX1, downArrowY1, downArrowX2, downArrowY2, c.emerald, 2, 8);
    ctx.save();
    ctx.font = '700 11px "IBM Plex Mono"';
    ctx.fillStyle = c.emerald;
    ctx.textAlign = 'left';
    ctx.fillText(`TURUN = KALI (×${cfg.factor})`, downArrowX1 + 12, downArrowY1 - 6);
    ctx.restore();

    const upArrowX1 = padX + stepW * 3.2;
    const upArrowY1 = h - padBot - 6;
    const upArrowX2 = padX + stepW * 0.5;
    const upArrowY2 = h - padBot - stepH * 2.7;
    drawArrow(ctx, upArrowX1, upArrowY1, upArrowX2, upArrowY2, c.amber, 2, 8);
    ctx.save();
    ctx.font = '700 11px "IBM Plex Mono"';
    ctx.fillStyle = c.amber;
    ctx.textAlign = 'left';
    ctx.fillText(`NAIK = BAGI (÷${cfg.factor})`, upArrowX2, upArrowY1 + 16);
    ctx.restore();

    // Draw 7 steps
    for (let i = 0; i < 7; i++) {
        const x = padX + i * stepW;
        const y = padTop + i * stepH + 14;
        const rH = Math.max(24, stepH * 0.85);
        stairState.stepRects.push({ x, y, w: stepW, h: rH });
        centers.push({ x: x + stepW / 2, y: y });

        const isFrom = i === stairState.fromIdx;
        const isTo = i === stairState.toIdx;

        // Step body
        ctx.beginPath();
        ctx.roundRect(x + 2, y, stepW - 4, rH, 6);
        if (isFrom && isTo) {
            ctx.fillStyle = isDark() ? 'rgba(6, 182, 212, 0.35)' : 'rgba(2, 132, 199, 0.25)';
            ctx.strokeStyle = c.cyan;
        } else if (isFrom) {
            ctx.fillStyle = isDark() ? 'rgba(6, 182, 212, 0.28)' : 'rgba(2, 132, 199, 0.2)';
            ctx.strokeStyle = c.cyan;
        } else if (isTo) {
            ctx.fillStyle = isDark() ? 'rgba(245, 158, 11, 0.28)' : 'rgba(217, 119, 6, 0.2)';
            ctx.strokeStyle = c.amber;
        } else {
            ctx.fillStyle = isDark() ? '#1e293b' : '#e2e8f0';
            ctx.strokeStyle = c.metalStroke;
        }
        ctx.lineWidth = (isFrom || isTo) ? 2.2 : 1.2;
        ctx.fill();
        ctx.stroke();

        // Unit text
        ctx.fillStyle = (isFrom || isTo) ? c.text : c.muted;
        ctx.font = (isFrom || isTo) ? '700 12px "IBM Plex Mono"' : '600 11px "IBM Plex Mono"';
        ctx.textAlign = 'center';
        ctx.fillText(units[i], x + stepW / 2, y + rH / 2 + 4);

        // Small badge for Dari / Ke
        if (isFrom) {
            ctx.fillStyle = c.cyan;
            ctx.font = '700 9px "IBM Plex Mono"';
            ctx.fillText('DARI', x + stepW / 2, y - 5);
        } else if (isTo) {
            ctx.fillStyle = c.amber;
            ctx.font = '700 9px "IBM Plex Mono"';
            ctx.fillText('KE', x + stepW / 2, y - 5);
        }
    }

    // Update Hop Animation
    const goingDown = stairState.toIdx > stairState.fromIdx;
    const hopDir = goingDown ? 1 : -1;
    const hopSpeed = 2.6; // hops per second

    if (stairState.animating) {
        stairState.hopProgress += dt * hopSpeed;
        if (stairState.hopProgress >= 1) {
            const nextIdx = stairState.currentStepIdx + hopDir;
            stairState.completedHops.push({ from: stairState.currentStepIdx, to: nextIdx, down: goingDown });
            stairState.currentStepIdx = nextIdx;
            stairState.hopProgress = 0;
            if (stairState.currentStepIdx === stairState.toIdx) {
                stairState.animating = false;
            }
        }
    }

    // Draw completed hop arcs & floating operation labels
    stairState.completedHops.forEach(hop => {
        const p1 = centers[hop.from];
        const p2 = centers[hop.to];
        const midX = (p1.x + p2.x) / 2;
        const midY = Math.min(p1.y, p2.y) - 24;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y - 2);
        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y - 2);
        ctx.strokeStyle = hop.down ? c.emerald : c.amber;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = hop.down ? c.emerald : c.amber;
        ctx.font = '700 10px "IBM Plex Mono"';
        ctx.textAlign = 'center';
        ctx.fillText(hop.down ? `×${cfg.factor}` : `÷${cfg.factor}`, midX, midY - 2);
    });

    // Draw Glowing Indicator Ball
    let ballX = centers[stairState.currentStepIdx].x;
    let ballY = centers[stairState.currentStepIdx].y - 10;

    if (stairState.animating) {
        const p1 = centers[stairState.currentStepIdx];
        const p2 = centers[stairState.currentStepIdx + hopDir];
        const t = stairState.hopProgress;
        const arcHeight = 32;
        ballX = p1.x + (p2.x - p1.x) * t;
        ballY = p1.y + (p2.y - p1.y) * t - Math.sin(t * Math.PI) * arcHeight - 10;

        // Active floating label above ball
        ctx.fillStyle = goingDown ? c.emerald : c.amber;
        ctx.font = '700 11px "IBM Plex Mono"';
        ctx.textAlign = 'center';
        ctx.fillText(goingDown ? `×${cfg.factor}` : `÷${cfg.factor}`, ballX, ballY - 14);
    }

    // Glow + Ball
    ctx.save();
    ctx.beginPath();
    ctx.arc(ballX, ballY, 11, 0, Math.PI * 2);
    ctx.fillStyle = goingDown ? 'rgba(52, 211, 153, 0.28)' : 'rgba(251, 191, 36, 0.28)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(ballX, ballY, 6, 0, Math.PI * 2);
    ctx.fillStyle = goingDown ? c.emerald : c.amber;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
}

registerModule('tangga', {
    init() { initStaircase(); },
    render: renderStaircase,
    reset() {
        stairState.cat = 'panjang';
        stairState.siBase = 'Pa';
        stairState.value = 2.5;
        stairState.fromIdx = 0;
        stairState.toIdx = 3;
        document.getElementById('stair-input').value = 2.5;
        document.getElementById('stair-si-base').value = 'Pa';
        document.querySelectorAll('.stair-cat-btn').forEach(b => {
            if (b.dataset.cat === 'panjang') {
                b.className = 'stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-cyan-600 text-white';
            } else {
                b.className = 'stair-cat-btn px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300';
            }
        });
        populateStairDropdowns();
        updateStaircaseUI(true);
    }
});
