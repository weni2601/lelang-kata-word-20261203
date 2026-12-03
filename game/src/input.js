// LELANG KATA — input mouse + keyboard (1 tugas: semua masukan pemain).
// handlers: { onHit(id), onKey(key) } — main.js yang memutuskan aksinya.
export function attachInput(canvas, handlers) {
  canvas.addEventListener('click', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * (canvas.width / rect.width);
    const y = (ev.clientY - rect.top) * (canvas.height / rect.height);
    for (const hit of handlers.hits) {
      if (x >= hit.x && x <= hit.x + hit.w && y >= hit.y && y <= hit.y + hit.h) {
        handlers.onHit(hit.id);
        return;
      }
    }
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.repeat) return;
    const key = ev.key.toLowerCase();
    handlers.onKey(key);
  });
}
