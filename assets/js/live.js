// Keeps the guidelines page light enough for a phone without stopping anything that moves (2026-12-04).
// The page has ~250 live flyers and ~90 videos; a phone gives up when they all load and stay in memory. So:
//   videos     carry their poster and load only once they sit on screen for a moment (data-src, no autoplay); they play while visible, at most
//              MAX at once (phones 4), pause when they leave, and are unloaded (decoder freed) once far away.
//   flyers     board(el) after a preview is drawn: its animations pause off screen and resume in view; once it is far
//              away (FAR px) it is taken down (height kept, so the page doesn't jump) and site.js / sections.js draw it
//              again when it comes back near (they redraw any element whose _w is 0).
// Effect canvases do the same in hydrate.js (their source video pauses while the canvas is off screen).
const IO = typeof IntersectionObserver !== 'undefined' ? IntersectionObserver : null;
const phone = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const MAX = phone ? 4 : 10, FAR = phone ? 1800 : 2600;
const vis = new Set();

const load = v => { if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; };
export function unload(v) {
  vis.delete(v); v.pause?.();
  const s = v.getAttribute('src'); if (!s) return;
  v.dataset.src ||= s; v.removeAttribute('src'); v.load();   // back to the poster, the decoder is let go
}
// play the visible videos in page order, up to MAX
function update() {
  const list = [...vis].filter(v => v.isConnected).sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
  list.forEach((v, i) => { if (i < MAX) { load(v); v.muted = true; if (v.paused) v.play?.().catch(() => { }); } else v.pause?.(); });
}
// a short wait, so videos flicked past on a fast scroll never start downloading
let uq = 0; const later = () => { clearTimeout(uq); uq = setTimeout(update, 260); };
const inView = IO && new IO(es => { es.forEach(e => { if (e.isIntersecting) vis.add(e.target); else { vis.delete(e.target); e.target.pause?.(); } }); later(); }, { rootMargin: '120px 0px' });
const away = IO && new IO(es => es.forEach(e => { if (!e.isIntersecting) unload(e.target); }), { rootMargin: `${FAR}px 0px` });

// take a <video> under the page's control (safe to call twice)
export function watchVideo(v) {
  if (v._lv || !IO) return; v._lv = 1;
  v.muted = true; v.removeAttribute('autoplay'); v.autoplay = false; v.preload = 'none';
  if (v.getAttribute('src') && v.readyState === 0 && !v.closest('[data-keep]')) { v.dataset.src = v.getAttribute('src'); v.removeAttribute('src'); v.load(); }
  inView.observe(v); away.observe(v);
}
export const watchVideos = root => root.querySelectorAll('video').forEach(watchVideo);

// flyer previews
const run = (el, on) => el.getAnimations?.({ subtree: true }).forEach(a => { try { on ? a.play() : a.pause(); } catch (e) { } });
const boardVis = IO && new IO(es => es.forEach(e => { e.target._in = e.isIntersecting; run(e.target, e.isIntersecting); }), { rootMargin: '150px 0px' });
const boardAway = IO && new IO(es => es.forEach(e => { if (!e.isIntersecting && e.target._drawn) release(e.target); }), { rootMargin: `${FAR}px 0px` });
export function board(el) {
  if (!IO) return;
  el._drawn = 1; el.style.minHeight = '';
  watchVideos(el);
  if (el._in === false) run(el, false);   // drawn just off screen: hold still until it is seen
  boardVis.unobserve(el); boardAway.unobserve(el); boardVis.observe(el); boardAway.observe(el);
}
function release(el) {
  el.querySelectorAll('video').forEach(v => { unload(v); inView.unobserve(v); away.unobserve(v); });
  el.style.minHeight = el.offsetHeight + 'px';
  el.innerHTML = ''; el._drawn = 0; el._w = 0;
}
