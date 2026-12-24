// Tablets and phones get the whole screen; on a computer the app keeps its window controls.
document.head.append(Object.assign(document.createElement('link'), { rel: 'manifest', href: /Android/.test(navigator.userAgent) ? 'app-tablet.webmanifest' : 'app.webmanifest' }));
// Your theme and its picture are there before the app itself has loaded, so nothing flashes at the start
try {
  const p = JSON.parse(localStorage.getItem('prefs') || '{}'), look = p.auto ? matchMedia('(prefers-color-scheme:dark)').matches ? p.moon || 'obsidian' : p.sun || 'light' : p.look || 'obsidian', id = localStorage.getItem('scene');
  document.documentElement.dataset.look = look; document.documentElement.toggleAttribute('data-dark', ['obsidian', 'midnight', 'black'].includes(look));
  if (id) self.scene0 = { id, pic: caches.open('notes-scenes').then(c => c.match('./' + id)).then(r => r && r.blob()).then(b => b && createImageBitmap(b)).catch(() => null) };
} catch {}
