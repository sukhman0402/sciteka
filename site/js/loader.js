/* Sciteka loading screen (approved 7 Dec 2026).
   Shown once per browser session, on whichever page is opened first (add ?loader=1 to the address to force it).
   - Centre: "If you can't open it, / you don't own it." — Mister Jalopy.
   - Behind it: the site's key field (12 px keys) heats under a virtual cursor that drags in one smooth curve from the
     bottom left to the top right, round the quote, in 2.4 s, leaving a stroke: blue → black → grey → white keys → white.
   - Bottom centre: a small grey line with a core-blue fill showing real loading progress (fonts, laptop data, page load).
   - Never shorter than 2.5 s; then the screen slides up and is removed. Safety cap: 9 s.
   Include right after <body>, so it covers the page before anything else is drawn. */
(function () {
  const force = /[?&]loader=1\b/.test(location.search);
  try { if (!force && sessionStorage.getItem('sciteka-loaded')) return; sessionStorage.setItem('sciteka-loaded', '1'); } catch (e) { /* storage blocked: show it */ }

  const W = window.innerWidth, H = window.innerHeight, phone = W <= 600;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN = 2500, HOLD = 300, EXIT = 700, CAP = 9000;

  /* the site's fonts, requested early so the quote does not flash in a fallback face */
  if (!document.querySelector('link[data-sc-fonts]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.scFonts = ''; l.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap'; document.head.appendChild(l); }

  /* overlay */
  const ld = document.createElement('div');
  ld.id = 'sc-loader'; ld.setAttribute('role', 'status'); ld.setAttribute('aria-live', 'polite'); ld.setAttribute('aria-label', 'Loading Sciteka');
  ld.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#FFFFFF;transform:translateY(0);transition:transform ' + EXIT + 'ms cubic-bezier(.6,0,.2,1)';
  const cv = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.cssText = 'position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px';
  const qb = document.createElement('div');
  qb.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;opacity:0;transition:opacity 400ms ease';
  qb.innerHTML = '<p style="margin:0;font-family:\'Inter Tight\',system-ui,sans-serif;font-weight:500;letter-spacing:-0.035em;line-height:1;color:#111111;font-size:' + (phone ? 36 : 72) + 'px">If you can’t open it,<br>you don’t own it.</p>'
    + '<div style="margin-top:' + (phone ? 16 : 24) + 'px;font-family:\'IBM Plex Mono\',monospace;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;color:#5C5C5C;font-size:' + (phone ? 11 : 12) + 'px;line-height:16px">Mister Jalopy</div>';
  const bw = phone ? 120 : 160;
  const bar = document.createElement('div');
  bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100');
  bar.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);bottom:' + (phone ? 40 : 48) + 'px;width:' + bw + 'px;height:2px;background:#D4D4D4';
  const fill = document.createElement('div'); fill.style.cssText = 'position:absolute;left:0;top:0;height:2px;width:0;background:#2D6BFF'; bar.appendChild(fill);
  ld.appendChild(cv); ld.appendChild(qb); ld.appendChild(bar);
  (document.body || document.documentElement).appendChild(ld);
  const rootOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';

  /* key field: the site's grid and heat rules (buildField / drawField) */
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const U = 12, KS = U - Math.max(1, Math.round(U * 0.14));
  const LEG = 'QWERTYUIOPASDFGHJKLZXCVBNM1234567890'.split('').concat(['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'Fn', '⌘', '⌥', '↑', '↓', '←', '→', '/', ';', '[', ']', '-', '=']);
  const cells = []; let n = 0;
  for (let y = 1; y < H; y += U) for (let x = 1; x < W; x += U) { cells.push({ x, y, l: LEG[(Math.imul(n + 7, 2654435761) >>> 0) % LEG.length], h: 0 }); n++; }
  const RAD = phone ? 27.5 : 55, STEP = 1000 / 60, WHITE_BAND = 0.035;
  const ST = [[235, 235, 235], [196, 196, 196], [17, 17, 17], [17, 17, 17], [45, 107, 255]];
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ramp = (v) => { const nS = ST.length - 1, tt = clamp((v - 0.15) / 0.85) * nS, j = Math.min(nS - 1, Math.floor(tt)), q = tt - j, a = ST[j], b = ST[j + 1]; const col = a.map((z, k) => Math.round(z + (b[k] - z) * q)); return { css: 'rgb(' + col.join(',') + ')', lum: 0.2126 * col[0] + 0.7152 * col[1] + 0.0722 * col[2] }; };

  /* path: designed at 1440 × 900 (desktop) and 390 × 797 (phone), scaled to this screen.
     Desktop low points raised 9 Dec 2026 so the heated keys keep ~80 px clear of the progress bar. */
  const BASE = phone ? [390, 797] : [1440, 900], sx = W / BASE[0], sy = H / BASE[1];
  const WP = (phone
    ? [[64, 650], [190, 700], [318, 628], [384, 500], [389, 375], [366, 262], [338, 150]]
    : [[300, 690], [520, 732], [790, 708], [1030, 640], [1150, 512], [1172, 372], [1222, 222]]).map((p) => [p[0] * sx, p[1] * sy]);
  const DUR = 2400, PAUSE = 900;
  const crc = (P0, P1, P2, P3, t) => {   /* centripetal Catmull-Rom: smooth, no cusps */
    const tj = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.5) || 1e-4;
    const t1 = tj(P0, P1), t2 = t1 + tj(P1, P2), t3 = t2 + tj(P2, P3), u = t1 + (t2 - t1) * t;
    const L = (a, b, ta, tb) => [0, 1].map((k) => ((tb - u) / (tb - ta)) * a[k] + ((u - ta) / (tb - ta)) * b[k]);
    const A1 = L(P0, P1, 0, t1), A2 = L(P1, P2, t1, t2), A3 = L(P2, P3, t2, t3), B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3);
    return L(B1, B2, t1, t2);
  };
  const ext = (a, b) => [2 * a[0] - b[0], 2 * a[1] - b[1]];
  const PTS = [];
  for (let s = 0; s < WP.length - 1; s++) { const a = s ? WP[s - 1] : ext(WP[0], WP[1]), d = s + 2 < WP.length ? WP[s + 2] : ext(WP[WP.length - 1], WP[WP.length - 2]); for (let k = 0; k < 60; k++) PTS.push(crc(a, WP[s], WP[s + 1], d, k / 60)); }
  PTS.push(WP[WP.length - 1]);
  const LEN = [0]; for (let k = 1; k < PTS.length; k++) LEN.push(LEN[k - 1] + Math.hypot(PTS[k][0] - PTS[k - 1][0], PTS[k][1] - PTS[k - 1][1]));
  const TOTAL = LEN[LEN.length - 1];
  const at = (ms) => {
    const t = ms % (DUR + PAUSE); if (t >= DUR) return null;
    const x = t / DUR, target = TOTAL * (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2) * 0.85 + TOTAL * x * 0.15;
    let lo = 0, hi = LEN.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (LEN[mid] <= target) lo = mid; else hi = mid; }
    const f = (target - LEN[lo]) / ((LEN[hi] - LEN[lo]) || 1), a = PTS[lo], b = PTS[hi], tr = phone ? 0.6 : 1;
    return [a[0] + (b[0] - a[0]) * f + tr * (Math.sin(t * 0.013) + 0.6 * Math.sin(t * 0.031 + 1.3)), a[1] + (b[1] - a[1]) * f + tr * (Math.sin(t * 0.017 + 0.7) + 0.6 * Math.sin(t * 0.029 + 2.1))];
  };
  let simT = 0, mx = null, my = null;
  const step = (t) => {
    const pos = at(t);
    if (pos) { if (mx === null) { mx = pos[0]; my = pos[1]; } mx += (pos[0] - mx) * 0.35; my += (pos[1] - my) * 0.35; } else { mx = my = null; }
    for (const k of cells) { if (mx !== null) { const dd = Math.hypot(mx - (k.x + KS / 2), my - (k.y + KS / 2)); if (dd < RAD) k.h = Math.min(1, k.h + (1 - dd / RAD) * 0.35); } k.h *= 0.9; }
  };
  const draw = () => {
    c.clearRect(0, 0, W, H);
    c.font = Math.max(6, Math.round(U * 0.55)) + 'px "IBM Plex Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 0.6;
    for (const k of cells) {
      if (k.h < WHITE_BAND) continue;
      const kcx = k.x + KS / 2, kcy = k.y + KS / 2;
      if (k.h > 0.15) { const r = ramp(k.h); c.fillStyle = r.css; c.fillRect(k.x, k.y, KS, KS); if (k.l.length <= 2) { c.fillStyle = r.lum < 150 ? '#FFFFFF' : '#2D6BFF'; c.fillText(k.l, kcx, kcy + 0.5); } }
      else { c.strokeStyle = '#D4D4D4'; c.strokeRect(k.x + 0.5, k.y + 0.5, KS - 1, KS - 1); if (k.l.length <= 2) { c.fillStyle = '#A3A3A3'; c.fillText(k.l, kcx, kcy + 0.5); } }
    }
  };

  /* real progress: fonts, laptop data (shared with the page, fetched once), and the page's own load */
  const parts = { fonts: 0, data: 0, page: 0 };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { parts.fonts = 1; qb.style.opacity = 1; });
  setTimeout(() => { qb.style.opacity = 1; }, 600);   /* never wait long for the quote */
  const tryData = () => { if (window.SC && SC.data) SC.data().then(() => { parts.data = 1; }, () => { parts.data = 1; }); else setTimeout(tryData, 50); };
  tryData();
  if (document.readyState === 'complete') parts.page = 1; else window.addEventListener('load', () => { parts.page = 1; });

  const t0 = performance.now(); let shown = 0, doneAt = 0, raf = 0;
  const finish = () => {
    cancelAnimationFrame(raf); ld.style.transform = 'translateY(-100%)';
    setTimeout(() => { ld.remove(); document.documentElement.style.overflow = rootOverflow; window.dispatchEvent(new Event('sciteka-loaded')); }, EXIT + 50);
  };
  const frame = (now) => {
    const t = now - t0;
    if (!reduce) { let g = 0; while (simT + STEP <= t && g++ < 120) { simT += STEP; step(simT); } draw(); }
    const real = t > CAP ? 1 : (parts.fonts + parts.data + parts.page) / 3;
    const target = Math.min(real, t / MIN);                     /* never ahead of the 2.5 s minimum */
    shown += (target - shown) * 0.18; if (target >= 1 && shown > 0.995) shown = 1;
    fill.style.width = (shown * 100).toFixed(2) + '%'; bar.setAttribute('aria-valuenow', String(Math.round(shown * 100)));
    if (shown >= 1) { if (!doneAt) doneAt = now; if (now - doneAt >= HOLD) return finish(); }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
})();
