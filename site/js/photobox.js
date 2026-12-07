/* Laptop page · photo frame.
   Each photo is measured in the browser once it loads (same rules as prop/photos/bbox.py):
   - product shot = the 4 corner patches (6% each side) are together >= 90% white (min RGB >= 242) or transparent,
     or at least 3 of them are each;
   - its content box = rows/columns holding visible, non-white pixels.
   Product shots are fitted by that box 48 px inside the frame, centred, never enlarged past 1.25x (the rest of the photo,
   e.g. a soft shadow, stays visible; an off-white background is lifted to white with at most +5% brightness);
   anything else (a lifestyle photo) fills the frame. Results are cached per image URL. */
(function () {
  const CACHE = {};
  SC.measurePhoto = (img) => {
    const src = img.getAttribute('src') || img.src; if (CACHE[src]) return CACHE[src];
    const nw = img.naturalWidth, nh = img.naturalHeight; if (!nw || !nh) return null;
    const k = Math.min(1, 480 / Math.max(nw, nh)), w = Math.max(1, Math.round(nw * k)), h = Math.max(1, Math.round(nh * k));
    let d;
    try { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); d = x.getImageData(0, 0, w, h).data; }
    catch (e) { return (CACHE[src] = { prod: false, w: nw, ar: nw / nh }); }   // unreadable: treat as a lifestyle photo
    const ink = (i) => d[i + 3] > 24 && Math.min(d[i], d[i + 1], d[i + 2]) < 242;
    const m = Math.max(2, Math.round(Math.min(w, h) * 0.06)); let clear = 0, all = 0;
    for (const [x0, y0] of [[0, 0], [w - m, 0], [0, h - m], [w - m, h - m]]) {
      let blank = 0;
      for (let y = y0; y < y0 + m; y++) for (let x = x0; x < x0 + m; x++) if (!ink((y * w + x) * 4)) blank++;
      if (blank / (m * m) >= 0.9) clear++; all += blank;
    }
    // cut-out if the four corners together are >= 90% blank, or 3 of them are (the laptop may run into one corner)
    const prod = all / (4 * m * m) >= 0.9 || clear >= 3;
    // background brightness from the corners, so an off-white studio grey (e.g. #F6F6F6) can be lifted to the white panel
    let bgSum = 0, bgN = 0;
    for (const [x0, y0] of [[0, 0], [w - m, 0], [0, h - m], [w - m, h - m]])
      for (let y = y0; y < y0 + m; y++) for (let x = x0; x < x0 + m; x++) { const i = (y * w + x) * 4; if (d[i + 3] > 200) { bgSum += Math.min(d[i], d[i + 1], d[i + 2]); bgN++; } }
    const bg = bgN ? bgSum / bgN : 255;
    // the corners' average colour: the frame is painted with it so the photo runs edge to edge with no visible box
    let rs = 0, gs = 0, bs = 0, cn = 0;
    for (const [x0, y0] of [[0, 0], [w - m, 0], [0, h - m], [w - m, h - m]])
      for (let y = y0; y < y0 + m; y++) for (let x = x0; x < x0 + m; x++) { const i = (y * w + x) * 4, a = d[i + 3] / 255; rs += d[i] * a + 255 * (1 - a); gs += d[i + 1] * a + 255 * (1 - a); bs += d[i + 2] * a + 255 * (1 - a); cn++; }
    const rgb = cn ? [rs / cn, gs / cn, bs / cn].map(Math.round) : [255, 255, 255];
    let bb = null;
    if (prod) {
      const minPx = Math.max(1, Math.round(3 * k)), rows = new Uint32Array(h), cols = new Uint32Array(w);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (ink((y * w + x) * 4)) { rows[y]++; cols[x]++; }
      let y0 = 0, y1 = h - 1, x0 = 0, x1 = w - 1;
      while (y0 < h && rows[y0] < minPx) y0++; while (y1 > y0 && rows[y1] < minPx) y1--;
      while (x0 < w && cols[x0] < minPx) x0++; while (x1 > x0 && cols[x1] < minPx) x1--;
      if (x1 > x0 && y1 > y0) bb = [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h];
    }
    return (CACHE[src] = { prod: prod && !!bb, bb, w: nw, h: nh, ar: nw / nh, rgb, lift: bg < 254 && bg >= 242 ? Math.min(1.05, 255 / bg) : 1 });
  };
  SC.photoBox = (ph, img) => {   /* rev 3: the photo fills the whole panel (no inset, no padding); never enlarged past its own pixels */
    const M = img ? SC.measurePhoto(img) : (ph && CACHE[ph[2]]) || null, base = 'position: absolute; inset: 0; container-type: size; overflow: hidden; display: flex; align-items: center; justify-content: center;';
    if (!M) return { photoFrame: base, photoWrap: 'position: absolute; inset: 0', photoImg: 'width: 100%; height: 100%; object-fit: contain; opacity: 0' };
    const bgc = `background: rgb(${M.rgb.join(',')});`, mode = window.SC_PHOTO_MODE || 'B';   /* B approved: studio shots cropped to the laptop */
    if (mode === 'B' && M.prod) {   // product shot cropped to the laptop with an even 4% margin, then fitted to the panel
      const p = 0.04, bb = [Math.max(0, M.bb[0] - p), Math.max(0, M.bb[1] - p), Math.min(1, M.bb[2] + p), Math.min(1, M.bb[3] + p)], bw = bb[2] - bb[0], bh = bb[3] - bb[1], r = (bw * M.ar) / bh;
      return { photoFrame: base + bgc, photoWrap: `position: relative; overflow: hidden; width: min(100cqw, calc(100cqh * ${r.toFixed(4)}), ${Math.round(bw * M.w)}px); aspect-ratio: ${r.toFixed(4)}`,
        photoImg: `position: absolute; max-width: none; width: ${(100 / bw).toFixed(3)}%; height: ${(100 / bh).toFixed(3)}%; left: ${(-bb[0] / bw * 100).toFixed(3)}%; top: ${(-bb[1] / bh * 100).toFixed(3)}%` };
    }
    // whole photo, nothing cropped, as large as the panel allows
    return { photoFrame: base + bgc, photoWrap: `position: relative; width: min(100cqw, calc(100cqh * ${M.ar.toFixed(4)}), ${M.w}px); aspect-ratio: ${M.ar.toFixed(4)}`, photoImg: 'position: absolute; inset: 0; width: 100%; height: 100%' };
  };
  SC._photoCache = CACHE;
})();
