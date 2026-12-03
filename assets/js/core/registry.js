// Registry modul: tiap modul mendaftarkan template HTML dan hook-nya sendiri.
//   ModuleTemplates[key]  -> string HTML (diisi oleh modules/<key>/template.js)
//   ModuleRegistry[key]   -> { init, render(dt), reset, onEnter }  (diisi lewat registerModule)
const ModuleTemplates = {};
const ModuleRegistry = {};

function registerModule(key, hooks) {
    ModuleRegistry[key] = hooks;
}

// Dipanggil tombol "Reset" di setiap modul (onclick="resetModule('key')")
function resetModule(key) {
    const mod = ModuleRegistry[key];
    if (mod && mod.reset) mod.reset();
}
