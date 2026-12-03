// Modul 9–11 — pemuatan malas (lazy-load) iframe simulasi 3D + tombol layar penuh
function loadSim3D(key, force) {
    const frame = document.getElementById('sim3d-' + key);
    if (!frame) return;
    if (force || !frame.getAttribute('src')) {
        const loader = document.getElementById('sim3d-loading-' + key);
        if (loader) loader.classList.remove('hidden');
        frame.onload = () => { if (loader) loader.classList.add('hidden'); };
        frame.setAttribute('src', frame.dataset.src);
    } else {
        // Tampil kembali setelah disembunyikan: paksa canvas 3D menyesuaikan ukuran
        try { frame.contentWindow.dispatchEvent(new Event('resize')); } catch (e) {}
    }
}

function sim3dFullscreen(key) {
    const frame = document.getElementById('sim3d-' + key);
    if (frame && frame.requestFullscreen) frame.requestFullscreen();
}

SIM3D_CONFIG.forEach(({ key }) => registerModule(key, {
    // iframe baru dimuat saat modulnya pertama kali dibuka
    onEnter() { requestAnimationFrame(() => loadSim3D(key, false)); },
    reset() { loadSim3D(key, true); }
}));
