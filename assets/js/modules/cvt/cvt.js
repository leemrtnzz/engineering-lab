// Modul — Tuning CVT: state, perhitungan, render canvas, dan registrasi ke core
const CVT_MODELS = {
    vario160: {
        name: 'Honda Vario 160',
        cc: 156.9,
        maxHP: 15.4,
        peakRPM: 8500,
        redline: 9800,
        stockRoller: 19.0, // OEM 22123-K2S-N00 / 22123-K0S-V00
        stockPulley: 15.0, // Standar Honda eSP+ 15 derajat
        finalGear: 9.59,   // (51/18) * (44/13) dari Katalog Blok E-17-10
        tireCirc: 1.65,    // Ban belakang 120/70-14 (diameter 523.6 mm)
        oemNote: '18/51 & 13/44T • 120/70-14',
        lowRatio: 2.50,
        highRatio: 0.82,
        baseShiftRPM: 5800,
        presets: {
            harian:     { roller: 15.5, pulley: 13.8, perCVT: 1200, perSentri: 1200 },
            akselerasi: { roller: 13.5, pulley: 13.5, perCVT: 1500, perSentri: 1500 },
            touring:    { roller: 17.0, pulley: 13.8, perCVT: 1200, perSentri: 1000 }
        }
    },
    pcx160: {
        name: 'Honda PCX 160',
        cc: 156.9,
        maxHP: 16.0,
        peakRPM: 8500,
        redline: 9800,
        stockRoller: 19.0,
        stockPulley: 15.0,
        finalGear: 9.59,
        tireCirc: 1.67,    // Ban belakang 130/70-13
        oemNote: 'eSP+ 160 • 130/70-13',
        lowRatio: 2.48,
        highRatio: 0.80,
        baseShiftRPM: 5600,
        presets: {
            harian:     { roller: 16.0, pulley: 13.8, perCVT: 1200, perSentri: 1200 },
            akselerasi: { roller: 14.0, pulley: 13.5, perCVT: 1500, perSentri: 1500 },
            touring:    { roller: 17.5, pulley: 13.8, perCVT: 1200, perSentri: 1000 }
        }
    },
    nmax155: {
        name: 'Yamaha NMAX 155',
        cc: 155.0,
        maxHP: 15.4,
        peakRPM: 8000,
        redline: 9600,
        stockRoller: 13.0,
        stockPulley: 14.0, // Standar Yamaha 14 derajat
        finalGear: 10.20,
        tireCirc: 1.67,    // Ban belakang 130/70-13
        oemNote: 'BlueCore VVA • 130/70-13',
        lowRatio: 2.45,
        highRatio: 0.81,
        baseShiftRPM: 5700,
        presets: {
            harian:     { roller: 11.5, pulley: 13.8, perCVT: 1200, perSentri: 1200 },
            akselerasi: { roller: 10.0, pulley: 13.5, perCVT: 1500, perSentri: 1500 },
            touring:    { roller: 12.5, pulley: 13.8, perCVT: 1200, perSentri: 1000 }
        }
    },
    aerox155: {
        name: 'Yamaha Aerox 155',
        cc: 155.0,
        maxHP: 15.4,
        peakRPM: 8000,
        redline: 9800,
        stockRoller: 13.0,
        stockPulley: 14.0,
        finalGear: 10.00,
        tireCirc: 1.78,    // Ban belakang 140/70-14
        oemNote: 'BlueCore VVA • 140/70-14',
        lowRatio: 2.45,
        highRatio: 0.81,
        baseShiftRPM: 5900,
        presets: {
            harian:     { roller: 11.0, pulley: 13.8, perCVT: 1200, perSentri: 1200 },
            akselerasi: { roller: 9.5,  pulley: 13.5, perCVT: 1500, perSentri: 1500 },
            touring:    { roller: 12.0, pulley: 13.8, perCVT: 1200, perSentri: 1000 }
        }
    },
    beat110: {
        name: 'Honda BeAT eSP K81',
        cc: 108.2,
        maxHP: 8.6,        // 8.68 PS (6.38 kW) @ 7.500 RPM
        peakRPM: 7500,
        redline: 9200,
        stockRoller: 15.0, // OEM 22123-K44-V00 / 22123-K81-N00 (Blok E-16)
        stockPulley: 15.0, // Standar Honda K44/K81 15 derajat
        finalGear: 10.625, // (51/18) * (45/12) dari Katalog Blok E-17-10
        tireCirc: 1.63,    // Ban belakang 90/90-14 M/C 46P (diameter 517.6 mm)
        oemNote: '18/51 & 12/45T • 90/90-14',
        lowRatio: 2.55,
        highRatio: 0.85,
        baseShiftRPM: 5400,
        presets: {
            harian:     { roller: 12.5, pulley: 13.8, perCVT: 1200, perSentri: 1000 },
            akselerasi: { roller: 11.0, pulley: 13.5, perCVT: 1500, perSentri: 1200 },
            touring:    { roller: 13.5, pulley: 13.8, perCVT: 1000, perSentri: 1000 }
        }
    }
};

const cvtState = {
    modelKey: 'vario160',
    roller: 19.0,
    pulleyAngle: 15.0,
    perCVT: 1000,
    perSentri: 1000,
    throttle: 0, // 0..100
    dynoMode: false,
    // Live simulation variables
    rpm: 1500,
    speedKmH: 0,
    currentRatio: 2.50,
    beltOffset: 0,
    frontAngle: 0,
    rearAngle: 0
};

function computeCVTMetrics() {
    const m = CVT_MODELS[cvtState.modelKey];
    const rollerRatio = cvtState.roller / m.stockRoller;
    const perFactor = cvtState.perCVT / 1000;
    const pulleyDelta = m.stockPulley - cvtState.pulleyAngle; // > 0 jika dibubut lebih kecil dari standar

    // 1. Engagement RPM (kampas ganda mulai gigit)
    const engageRPM = Math.round(2300 + (cvtState.perSentri - 1000) * 1.15);

    // 2. Shift RPM (F_sentrifugal = m * w^2 * r => w ~ sqrt(F_per / m))
    let shiftRPM = m.baseShiftRPM * Math.sqrt(perFactor / rollerRatio);
    // Pulley lebih lancip dari standar membuat akselerasi naik sedikit lebih sigap
    shiftRPM += pulleyDelta * 120;
    shiftRPM = Math.max(3800, Math.min(m.redline - 350, Math.round(shiftRPM)));

    // 3. Rentang Rasio Efektif
    // Sudut pulley lebih kecil dari standar (misal 15° -> 13.8° atau 13.5°) memberi ruang belt naik lebih tinggi
    const angleGain = Math.max(-0.04, pulleyDelta * 0.045);
    let effectiveHighRatio = Math.max(0.70, m.highRatio - angleGain);

    // Jika roller terlalu ringan vs kekerasan per CVT, gaya sentrifugal kurang kuat mendorong belt sampai puncak
    const clampingIndex = rollerRatio / Math.pow(perFactor, 0.65);
    let overdrivePenalty = 0;
    if (clampingIndex < 0.84) {
        overdrivePenalty = (0.84 - clampingIndex) * 0.44;
        effectiveHighRatio = Math.min(1.45, effectiveHighRatio + overdrivePenalty);
    }

    // Jika roller terlalu berat untuk tenaga mesin, mesin kesulitan mencapai puncak RPM di top speed
    let powerDragRPM = 0;
    if (clampingIndex > 1.18) {
        powerDragRPM = (clampingIndex - 1.18) * 1400;
    }

    // 4. Estimasi Top Speed (km/j)
    const maxReachableRPM = Math.min(m.redline - 200, Math.max(m.peakRPM - 900, m.peakRPM + 650 - powerDragRPM));
    const maxWheelRPM = maxReachableRPM / (effectiveHighRatio * m.finalGear);
    let estTopSpeed = (maxWheelRPM * m.tireCirc * 60) / 1000;
    // Batasi secara realistis oleh hambatan aerodinamika berdasarkan tenaga mesin (HP)
    const aeroLimit = 86 + Math.pow(m.maxHP, 0.85) * 3.4;
    estTopSpeed = Math.min(estTopSpeed, aeroLimit + Math.max(0, pulleyDelta) * 3.2);

    // 5. Estimasi Akselerasi 0-60 km/j (detik)
    const base060 = m.cc > 140 ? 5.2 : 7.4;
    const rpmMatchDelta = Math.abs(shiftRPM - (m.peakRPM - 1200)) / 3000;
    let accGain = 0;
    if (rollerRatio < 1.0) accGain += (1.0 - rollerRatio) * 1.45;
    else accGain -= (rollerRatio - 1.0) * 1.8;

    if (cvtState.perSentri > 1000) accGain += 0.22;
    if (pulleyDelta > 0) accGain += pulleyDelta * 0.24;
    // Penalti jika roller terlalu ekstrem ringan (over-rev tanpa dorongan efektif)
    if (rollerRatio < 0.62) accGain -= (0.62 - rollerRatio) * 2.0;

    const est060 = Math.max(3.4, Math.min(10.5, base060 - accGain + rpmMatchDelta * 0.4));

    // 6. Skor Efisiensi BBM (0-100)
    // Roller lebih ringan & per lebih keras menaikkan RPM kerja sehingga BBM lebih boros
    let ecoScore = 85;
    if (rollerRatio < 1.0) ecoScore -= (1.0 - rollerRatio) * 85;
    else ecoScore += Math.min(10, (rollerRatio - 1.0) * 30);
    ecoScore -= (perFactor - 1.0) * 20;
    ecoScore -= Math.max(0, (cvtState.perSentri - 1000) / 1000) * 8;
    ecoScore = Math.max(20, Math.min(98, Math.round(ecoScore)));

    return {
        m,
        engageRPM,
        shiftRPM,
        effectiveHighRatio,
        estTopSpeed,
        est060,
        ecoScore,
        pulleyDelta
    };
}

function getRollerMixRecommendation(roller) {
    const total = Math.round(roller * 6);
    if (Number.isInteger(roller)) {
        let html = `<span class="font-bold text-cyan-700 dark:text-cyan-400">Rekomendasi:</span> <strong>6× ${roller}g rata</strong> (Total ${total}g)`;
        if (roller >= 8 && roller <= 19) {
            html += `<br><span class="text-slate-500 dark:text-slate-400">Alternatif silang: 3× ${roller - 1}g + 3× ${roller + 1}g (selisih 2g, batas aman).</span>`;
        }
        return html;
    } else {
        const low = Math.floor(roller);
        const high = Math.ceil(roller);
        return `<span class="font-bold text-cyan-700 dark:text-cyan-400">Rekomendasi Silang (${roller.toFixed(1)}g):</span> <strong>3× ${low}g + 3× ${high}g</strong> (selisih 1g — ideal &amp; seimbang, Total ${total}g).<br><span class="text-slate-500 dark:text-slate-400">Pasang berselang-seling (simetris 120°) agar kruk as tidak getar.</span>`;
    }
}

function updateCVTAnalysis() {
    const d = computeCVTMetrics();
    const m = d.m;

    // Update Control Labels
    document.getElementById('val-cvt-roller').textContent = `${cvtState.roller.toFixed(1)} gram`;
    document.getElementById('lbl-cvt-std-roller').textContent = `Std: ${m.stockRoller}g`;
    document.getElementById('cvt-roller-mix-box').innerHTML = getRollerMixRecommendation(cvtState.roller);
    const pulleyTag = Math.abs(cvtState.pulleyAngle - m.stockPulley) < 0.05
        ? 'Standar'
        : (cvtState.pulleyAngle < m.stockPulley ? 'Bubut / Racing' : 'Lebih Landai');
    document.getElementById('val-cvt-pulley').textContent = `${cvtState.pulleyAngle.toFixed(1)}° (${pulleyTag})`;
    document.getElementById('lbl-cvt-std-pulley').textContent = `Std: ${m.stockPulley.toFixed(1)}°`;
    document.getElementById('val-cvt-per').textContent = `${cvtState.perCVT} RPM`;
    document.getElementById('val-cvt-sentri').textContent = `${cvtState.perSentri} RPM`;

    // Update Tech Spec Card
    document.getElementById('out-cvt-engage').textContent = `${d.engageRPM.toLocaleString('id-ID')} RPM`;
    document.getElementById('out-cvt-shift').textContent = `${d.shiftRPM.toLocaleString('id-ID')} RPM`;
    document.getElementById('out-cvt-range').textContent = `${m.lowRatio.toFixed(2)} → ${d.effectiveHighRatio.toFixed(2)}`;
    document.getElementById('out-cvt-spec').textContent = `${m.finalGear.toFixed(2)} • ${m.tireCirc.toFixed(2)} m`;
    document.getElementById('out-cvt-oem').textContent = m.oemNote;
    document.getElementById('out-cvt-top').textContent = `${Math.round(d.estTopSpeed)} km/j`;

    // Update Performance Bars
    document.getElementById('cvt-stat-acc').textContent = `${d.est060.toFixed(1)} dtk`;
    const accPct = Math.max(15, Math.min(100, ((9.5 - d.est060) / 6.0) * 100));
    document.getElementById('cvt-bar-acc').style.width = `${accPct}%`;

    document.getElementById('cvt-stat-top').textContent = `${Math.round(d.estTopSpeed)} km/j`;
    const topPct = Math.max(20, Math.min(100, ((d.estTopSpeed - 70) / 65) * 100));
    document.getElementById('cvt-bar-top').style.width = `${topPct}%`;

    const ecoLabel = d.ecoScore >= 75 ? 'Irit' : (d.ecoScore >= 52 ? 'Sedang' : 'Boros');
    document.getElementById('cvt-stat-eco').textContent = `${ecoLabel} (${d.ecoScore}%)`;
    document.getElementById('cvt-bar-eco').style.width = `${d.ecoScore}%`;

    // Generate Smart Engineering Notes & Warnings
    const notes = [];
    const warnEl = document.getElementById('cvt-warning-alert');
    const badgeEl = document.getElementById('cvt-verdict-badge');
    let warningMsg = '';

    const diffRoller = cvtState.roller - m.stockRoller;
    if (diffRoller <= -4.0) {
        warningMsg = `⚠️ <strong>Peringatan Roller Sangat Ringan (${cvtState.roller.toFixed(1)}g vs Standar ${m.stockRoller}g):</strong> Tarikan jarak pendek (0–60 km/j) sangat enteng & cepat naik, <strong>TETAPI mesin teriak di RPM tinggi (BBM lebih boros)</strong> dan <strong>tenaga terasa loyo/ngempos di jarak jauh (top speed turun)</strong> karena gaya sentrifugal roller kurang kuat mendorong V-belt naik maksimal.`;
        notes.push(`<strong>Jarak Pendek (Akselerasi):</strong> Sangat responsif untuk stop-and-go atau tanjakan curam.`);
        notes.push(`<strong>Jarak Jauh (Top Speed):</strong> Rasio tertahan di ${d.effectiveHighRatio.toFixed(2)} (belt tidak naik penuh), sehingga nafas atas pendek.`);
    } else if (diffRoller <= -1.5) {
        notes.push(`<strong>Roller Lebih Ringan (${cvtState.roller.toFixed(1)}g):</strong> Akselerasi bawah-menengah lebih enteng dibanding standar (${m.stockRoller}g), konsumsi BBM sedikit lebih boros karena RPM kerja naik.`);
    } else if (diffRoller >= 2.0) {
        notes.push(`<strong>Roller Lebih Berat (${cvtState.roller.toFixed(1)}g):</strong> Tarikan awal agak berat/kalem, namun RPM jelajah lebih rendah (irit BBM) dan nafas panjang di jalan lurus datar.`);
        if (diffRoller >= 3.5) {
            warningMsg = `⚠️ <strong>Roller Terlalu Berat (${cvtState.roller.toFixed(1)}g vs Standar ${m.stockRoller}g):</strong> Tarikan bawah & tanjakan akan terasa sangat berat/lemot dan berisiko membuat mesin kesulitan mencapai top speed.`;
        }
    } else {
        notes.push(`<strong>Berat Roller Ideal (${cvtState.roller.toFixed(1)}g):</strong> Keseimbangan optimal antara tarikan bawah, efisiensi BBM, dan top speed.`);
    }

    if (d.pulleyDelta >= 0.4) {
        notes.push(`<strong>Pulley Bubut ${cvtState.pulleyAngle.toFixed(1)}° (dari Std ${m.stockPulley.toFixed(1)}°):</strong> Jalur V-belt bisa naik lebih tinggi di ujung pulley (menambah top speed ±${Math.round(d.pulleyDelta * 4)} km/j). Pastikan kualitas V-belt bagus karena sudut jepit lebih tajam.`);
    }

    if (cvtState.perCVT >= 1500) {
        notes.push(`<strong>Per CVT ${cvtState.perCVT} RPM:</strong> Menahan rasio bawah lebih lama (akselerasi & tanjakan mantap). ${diffRoller <= -3 ? 'Kombinasi per keras + roller terlalu ringan akan membuat V-belt cepat panas/aus!' : 'Cocok diimbangi roller tidak terlalu ringan.'}`);
        if (m.cc < 125 && cvtState.perCVT >= 2000) {
            warningMsg = warningMsg || `⚠️ <strong>Per CVT 2000 RPM Terlalu Keras untuk Mesin ${m.cc} cc:</strong> Torsi mesin standar 110cc tidak cukup kuat melawan per 2000 RPM, mengakibatkan V-belt cepat aus/panas dan top speed drop drastis. Maksimal pakai 1200–1500 RPM.`;
        }
    }

    if (cvtState.perSentri >= 1200) {
        notes.push(`<strong>Per Sentri ${cvtState.perSentri} RPM:</strong> Kampas ganda baru menggigit di ${d.engageRPM.toLocaleString('id-ID')} RPM — efektif mengurangi gredeg awal & membuat start lebih sigap.`);
    }

    if (warningMsg) {
        warnEl.innerHTML = warningMsg;
        warnEl.classList.remove('hidden');
        badgeEl.textContent = 'Perlu Penyesuaian';
        badgeEl.className = 'text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400';
    } else {
        warnEl.classList.add('hidden');
        if (diffRoller <= -1.5 && cvtState.pulleyAngle <= 13.8) {
            badgeEl.textContent = 'Sport / Harian Kencang';
            badgeEl.className = 'text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400';
        } else if (diffRoller >= 1.5) {
            badgeEl.textContent = 'Touring / Irit';
            badgeEl.className = 'text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400';
        } else {
            badgeEl.textContent = 'Seimbang / Optimal';
            badgeEl.className = 'text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400';
        }
    }

    document.getElementById('cvt-notes-list').innerHTML = notes.map(n => `<li>${n}</li>`).join('');
}

function applyCVTPreset(preset) {
    const m = CVT_MODELS[cvtState.modelKey];
    if (preset === 'std' || !m.presets || !m.presets[preset]) {
        cvtState.roller = m.stockRoller;
        cvtState.pulleyAngle = m.stockPulley;
        cvtState.perCVT = 1000;
        cvtState.perSentri = 1000;
    } else {
        const p = m.presets[preset];
        cvtState.roller = p.roller;
        cvtState.pulleyAngle = p.pulley;
        cvtState.perCVT = p.perCVT;
        cvtState.perSentri = p.perSentri;
    }
    document.getElementById('slider-cvt-roller').value = cvtState.roller;
    document.getElementById('slider-cvt-pulley').value = cvtState.pulleyAngle;
    document.getElementById('select-cvt-per').value = cvtState.perCVT;
    document.getElementById('select-cvt-sentri').value = cvtState.perSentri;
    updateCVTAnalysis();
}

function initCVT() {
    document.getElementById('cvt-model').addEventListener('change', e => {
        cvtState.modelKey = e.target.value;
        applyCVTPreset('std');
    });

    document.getElementById('slider-cvt-roller').addEventListener('input', e => {
        cvtState.roller = parseFloat(e.target.value);
        updateCVTAnalysis();
    });

    document.getElementById('slider-cvt-pulley').addEventListener('input', e => {
        cvtState.pulleyAngle = parseFloat(e.target.value);
        updateCVTAnalysis();
    });

    document.getElementById('select-cvt-per').addEventListener('change', e => {
        cvtState.perCVT = parseInt(e.target.value, 10);
        updateCVTAnalysis();
    });

    document.getElementById('select-cvt-sentri').addEventListener('change', e => {
        cvtState.perSentri = parseInt(e.target.value, 10);
        updateCVTAnalysis();
    });

    document.getElementById('slider-cvt-throttle').addEventListener('input', e => {
        cvtState.dynoMode = false;
        cvtState.throttle = parseInt(e.target.value, 10);
        document.getElementById('val-cvt-throttle').textContent = cvtState.throttle === 0 ? '0% (Idle)' : `${cvtState.throttle}%`;
    });

    document.getElementById('cvt-dyno-btn').addEventListener('click', () => {
        cvtState.dynoMode = true;
        cvtState.throttle = 100;
        cvtState.speedKmH = 0;
        cvtState.rpm = 1500;
        document.getElementById('slider-cvt-throttle').value = 100;
        document.getElementById('val-cvt-throttle').textContent = '100% (Gas Pol / Dyno)';
    });

    document.getElementById('cvt-stop-btn').addEventListener('click', () => {
        cvtState.dynoMode = false;
        cvtState.throttle = 0;
        document.getElementById('slider-cvt-throttle').value = 0;
        document.getElementById('val-cvt-throttle').textContent = '0% (Idle)';
    });

    updateCVTAnalysis();
}

function renderCVT(dt) {
    const setup = setupCanvas('canvas-cvt');
    if (!setup) return;
    const { ctx, w, h } = setup;
    const c = getColors();
    const d = computeCVTMetrics();
    const m = d.m;

    // --- PHYSICS UPDATE FOR LIVE SIMULATION ---
    const idleRPM = 1500;
    const targetRPM = idleRPM + (cvtState.throttle / 100) * (m.redline - 200 - idleRPM);

    // Smooth RPM response
    const rpmResponse = cvtState.throttle > 0 ? (2.2 + (m.stockRoller / cvtState.roller) * 1.4) : 3.5;
    cvtState.rpm += (targetRPM - cvtState.rpm) * Math.min(1, dt * rpmResponse);

    // Calculate CVT Ratio based on current RPM vs Shift RPM
    let shiftProgress = 0;
    if (cvtState.rpm > d.shiftRPM) {
        const span = Math.max(800, (m.redline - 300) - d.shiftRPM);
        shiftProgress = Math.min(1, (cvtState.rpm - d.shiftRPM) / span);
    }
    const targetRatio = m.lowRatio - shiftProgress * (m.lowRatio - d.effectiveHighRatio);
    cvtState.currentRatio += (targetRatio - cvtState.currentRatio) * Math.min(1, dt * 4.5);

    // Calculate target speed based on clutch engagement
    let targetSpeed = 0;
    if (cvtState.rpm >= d.engageRPM && cvtState.throttle > 2) {
        const wheelRPM = cvtState.rpm / (cvtState.currentRatio * m.finalGear);
        const rawSpeed = (wheelRPM * m.tireCirc * 60) / 1000;
        // Cap realistically to estimated top speed
        targetSpeed = Math.min(d.estTopSpeed, rawSpeed);
    }

    // Smooth speed acceleration (faster 0-60 => higher acceleration rate)
    const accelRate = targetSpeed > cvtState.speedKmH ? (60 / d.est060) * 1.15 : 18;
    if (cvtState.speedKmH < targetSpeed) {
        cvtState.speedKmH = Math.min(targetSpeed, cvtState.speedKmH + accelRate * dt);
    } else {
        cvtState.speedKmH = Math.max(targetSpeed, cvtState.speedKmH - accelRate * dt);
    }

    // Update live DOM telemetry
    document.getElementById('out-cvt-speed').textContent = `${Math.round(cvtState.speedKmH)} km/j`;
    document.getElementById('out-cvt-rpm').textContent = `${Math.round(cvtState.rpm).toLocaleString('id-ID')} RPM`;
    document.getElementById('out-cvt-ratio').textContent = `${cvtState.currentRatio.toFixed(2)} : 1`;

    // Rotation angles for visual animation
    const omegaFront = (cvtState.rpm / 60) * 0.12; // Scaled visual speed
    const omegaRear = omegaFront / cvtState.currentRatio;
    cvtState.frontAngle += omegaFront * dt * 6;
    cvtState.rearAngle += omegaRear * dt * 6;
    cvtState.beltOffset = (cvtState.beltOffset + omegaFront * dt * 45) % 16;

    // --- CANVAS DRAWING ---
    ctx.clearRect(0, 0, w, h);

    // Layout: Left Pulley (Variator / Depan) & Right Pulley (Secondary / Belakang)
    const cy = h * 0.56;
    const maxPulleyR = Math.min(w * 0.16, h * 0.30);
    const minPulleyR = maxPulleyR * 0.42;
    const cxFront = w * 0.27;
    const cxRear = w * 0.73;

    // Belt pitch radii based on current shift progress (0 = low gear, 1 = overdrive)
    const ratioNorm = (m.lowRatio - cvtState.currentRatio) / Math.max(0.1, m.lowRatio - 0.70);
    const rBeltFront = minPulleyR + Math.min(1, Math.max(0, ratioNorm)) * (maxPulleyR - minPulleyR);
    const rBeltRear = maxPulleyR - Math.min(1, Math.max(0, ratioNorm)) * (maxPulleyR - minPulleyR);

    // Draw CVT Casing Outline
    ctx.save();
    ctx.beginPath();
    ctx.arc(cxFront, cy, maxPulleyR + 14, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(cxRear, cy, maxPulleyR + 14, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.fillStyle = isDark() ? 'rgba(30, 41, 59, 0.45)' : 'rgba(226, 232, 240, 0.55)';
    ctx.fill();
    ctx.strokeStyle = c.metalStroke;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Draw Front Pulley Outer Disc
    ctx.beginPath();
    ctx.arc(cxFront, cy, maxPulleyR, 0, Math.PI * 2);
    ctx.fillStyle = isDark() ? '#1e293b' : '#cbd5e1';
    ctx.fill();
    ctx.strokeStyle = c.cyan;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw Rear Pulley Outer Disc
    ctx.beginPath();
    ctx.arc(cxRear, cy, maxPulleyR, 0, Math.PI * 2);
    ctx.fillStyle = isDark() ? '#1e293b' : '#cbd5e1';
    ctx.fill();
    ctx.strokeStyle = c.emerald;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw V-Belt (tangent-like loop connecting rBeltFront & rBeltRear)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cxFront, cy - rBeltFront);
    ctx.lineTo(cxRear, cy - rBeltRear);
    ctx.arc(cxRear, cy, rBeltRear, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(cxFront, cy + rBeltFront);
    ctx.arc(cxFront, cy, rBeltFront, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();
    ctx.strokeStyle = c.amber;
    ctx.lineWidth = 5;
    ctx.stroke();

    // Animated Belt Teeth (dashed overlay)
    ctx.setLineDash([6, 10]);
    ctx.lineDashOffset = -cvtState.beltOffset;
    ctx.strokeStyle = isDark() ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Draw 6 Rollers inside Front Pulley moving outward with RPM!
    const rollerDist = minPulleyR * 0.52 + Math.min(1, Math.max(0, ratioNorm)) * (maxPulleyR * 0.36);
    ctx.save();
    ctx.translate(cxFront, cy);
    ctx.rotate(cvtState.frontAngle);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        const rx = Math.cos(a) * rollerDist;
        const ry = Math.sin(a) * rollerDist;
        ctx.beginPath();
        ctx.arc(rx, ry, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = c.cyan;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    ctx.restore();

    // Draw Clutch Shoes (Kampas Ganda) on Rear Pulley expanding when engaged
    const isEngaged = cvtState.rpm >= d.engageRPM && cvtState.throttle > 2;
    ctx.save();
    ctx.translate(cxRear, cy);
    ctx.rotate(cvtState.rearAngle);
    for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.arc(0, 0, isEngaged ? minPulleyR * 0.72 : minPulleyR * 0.56, a - 0.35, a + 0.35);
        ctx.strokeStyle = isEngaged ? c.rose : c.muted;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.stroke();
    }
    ctx.restore();

    // Top HUD: Speed & RPM Bar
    ctx.font = '700 13px "IBM Plex Mono"';
    ctx.textAlign = 'center';
    ctx.fillStyle = c.cyan;
    ctx.fillText(`PULLEY DEPAN (${cvtState.pulleyAngle.toFixed(1)}° • ${cvtState.roller.toFixed(1)}g)`, cxFront, 24);
    ctx.fillStyle = c.emerald;
    ctx.fillText(`PULLEY BELAKANG (Per ${cvtState.perCVT})`, cxRear, 24);

    // Center Speed Badge
    ctx.fillStyle = c.text;
    ctx.font = '700 20px "IBM Plex Mono"';
    ctx.fillText(`${Math.round(cvtState.speedKmH)} km/j`, w / 2, 44);
    ctx.font = '600 11px "IBM Plex Mono"';
    ctx.fillStyle = isEngaged ? c.emerald : c.muted;
    ctx.fillText(isEngaged ? 'KAMPAS GIGIT • MELAJU' : 'IDLE / KOPLING LEPAS', w / 2, h - 14);
}

registerModule('cvt', {
    init() { initCVT(); },
    render: renderCVT,
    reset() {
        cvtState.dynoMode = false;
        cvtState.throttle = 0;
        cvtState.speedKmH = 0;
        cvtState.rpm = 1500;
        document.getElementById('slider-cvt-throttle').value = 0;
        document.getElementById('val-cvt-throttle').textContent = '0% (Idle)';
        applyCVTPreset('std');
    }
});
