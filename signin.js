// Google sends you back here. The result goes to the app's window, never to a server.
const q = new URLSearchParams(location.hash.slice(1)), state = q.get('state'), error = q.get('error'), p = document.getElementById('p'); history.replaceState(null, '', 'signin.html');
const ch = new BroadcastChannel('notes-signin'), m = { state, token: q.get('access_token'), seconds: +q.get('expires_in') || 3600, scope: q.get('scope') || '' };
let asked = []; try { asked = JSON.parse(localStorage.getItem('signin-asked') || '[]'); } catch {}
let heard = false; ch.onmessage = e => { if (e.data.ack && e.data.state === state) { heard = true; p.textContent = 'Signed in. You can close this window.'; close(); } };
if (!state || !asked.includes(state)) p.textContent = 'Nothing to do here.'; else ch.postMessage(error ? { state, error } : m);
if (state && asked.includes(state)) setTimeout(() => { if (heard || window !== top) return; if (m.token) sessionStorage.setItem('signed-in', JSON.stringify({ token: m.token, scope: m.scope, until: Date.now() + (m.seconds - 120) * 1000 })); location.replace('./'); }, 1500);   // the app itself was replaced by this page
