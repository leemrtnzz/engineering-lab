// Titik masuk aplikasi: inisialisasi semua modul, buka modul dari URL, lalu jalankan loop animasi.
function animate(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Hanya modul aktif yang dirender (hemat CPU)
    const mod = ModuleRegistry[activeModule];
    if (mod && mod.render) mod.render(dt);

    requestAnimationFrame(animate);
}

window.addEventListener('load', () => {
    setActiveModule(moduleFromHash() || DEFAULT_MODULE);
    Object.values(ModuleRegistry).forEach(mod => { if (mod.init) mod.init(); });
    requestAnimationFrame(animate);
});
