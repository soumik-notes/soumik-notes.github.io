// Tablets and phones get the whole screen; on a computer the app keeps its window controls.
document.head.append(Object.assign(document.createElement('link'), { rel: 'manifest', href: /Android/.test(navigator.userAgent) ? 'app-tablet.webmanifest' : 'app.webmanifest' }));
