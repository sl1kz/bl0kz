// Holt die App-Version aus dem Rust-Teil und zeigt sie an.
(async () => {
  const el = document.getElementById('version');
  try {
    const invoke = window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke;
    el.textContent = invoke ? await invoke('app_version') : 'Browser-Vorschau';
  } catch (e) {
    el.textContent = 'unbekannt';
    console.error('Version konnte nicht gelesen werden:', e);
  }
})();
