/*
 * Pixel loader: a full-screen "one moment" cover shown while a page finishes loading (#15), so visitors never see
 * the half-laid-out page. A pixel-art sprite stands under a speech bubble. It lifts itself once the page's scripts
 * have run and its fonts are in (at most 1.5 s of waiting for fonts, and never more than 8 s in all). Without
 * JavaScript it never shows, and it lifts at once when you come back with the Back button.
 *
 * Ported from the Deovandski site's PixelLoader.astro (Deovandski/Deovandski#337). There the sprite is drawn when the
 * site builds; this site has no build step for its pages, so this script draws it as the page starts, with the same
 * rules: the same 32 x 32 shapes PixelPet takes, PixelPet's black outline, one <rect> per run of same-coloured
 * pixels, cropped to what's drawn. No image file, no canvas.
 *
 * Usage: once, first thing in <body>, then the sprites file and this script, both plain (not defer or async), so the
 * cover is up before anything else is drawn:
 *
 *   <div class="pixel-loader" role="status" aria-label="Loading" data-pixel-loader data-sprite="peeta">
 *     <div class="pixel-loader__stage">
 *       <p class="pixel-loader__bubble">Please wait a sec<span class="pixel-loader__dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></p>
 *       <svg class="pixel-loader__sprite" aria-hidden="true"></svg>
 *       <span class="pixel-loader__shadow" aria-hidden="true"></span>
 *     </div>
 *   </div>
 *   <script src="pixel-sprites.js"></script>
 *   <script src="pixel-loader.js"></script>
 *
 * Options (data attributes on [data-pixel-loader]):
 *   data-sprite    a name in window.PIXEL_SPRITES (pixel-sprites.js), or
 *   data-shapes    the drawing itself, as JSON: ellipse { cx, cy, rx, ry }, rect { x, y, w, h }, poly { pts },
 *                  px { pts }, each with a colour `c` and `t` for its type; later shapes paint over earlier ones.
 *                  Coordinates 0-31.
 *   data-outline   outline colour, or "none". Default #111.
 * The bubble's words and the aria-label are in the page, so the site's translations reach them.
 *
 * Theming (CSS custom properties, in pixel-loader.css): --loader-bg (the cover, default #0b1230), --loader-bubble
 * (#f4f4f4), --loader-ink (#111), --loader-px (one pixel's size, default 5px).
 *
 * Accessible: role="status" with the label while it shows, then the cover is removed. The sprite bobs and the dots
 * blink only without prefers-reduced-motion; it never flashes.
 */
(function () {
  var el = document.querySelector('[data-pixel-loader]');
  if (!el) return;

  // Draw the sprite.
  var shapes = null;
  try {
    shapes = el.dataset.shapes ? JSON.parse(el.dataset.shapes) : (window.PIXEL_SPRITES || {})[el.dataset.sprite];
  } catch (e) { /* a broken drawing just means no sprite */ }
  var svg = el.querySelector('.pixel-loader__sprite');
  if (shapes && svg) draw(svg, shapes, el.dataset.outline || '#111');

  // Show the cover (it stays hidden without JavaScript), then lift it once the page is ready.
  el.classList.add('is-on');
  var done = false;
  function lift() {
    if (done) return;
    done = true;
    el.classList.add('is-done');
    el.removeAttribute('role');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 400);
  }
  function ready() {
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise(function (r) { setTimeout(r, 1500); })]).then(function () {
      // Two frames: the page's own scripts have laid it out and it has painted once.
      requestAnimationFrame(function () { requestAnimationFrame(lift); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  setTimeout(lift, 8000);
  // Coming back with the Back button: nothing to wait for.
  addEventListener('pageshow', function (e) { if (e.persisted) lift(); });

  // The same rasterizing as PixelPet.astro.
  function draw(svg, shapes, outline) {
    var N = 32, x, y, i, j;
    var g = [];
    for (y = 0; y < N; y++) { g.push([]); for (x = 0; x < N; x++) g[y].push(null); }
    function set(x, y, c) { if (x >= 0 && y >= 0 && x < N && y < N) g[y][x] = c; }
    function inPoly(x, y, pts) {
      var inside = false;
      for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        var xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }
    shapes.forEach(function (s) {
      if (s.t === 'rect') for (y = s.y; y < s.y + s.h; y++) for (x = s.x; x < s.x + s.w; x++) set(x, y, s.c);
      if (s.t === 'px') s.pts.forEach(function (p) { set(p[0], p[1], s.c); });
      if (s.t === 'ellipse')
        for (y = 0; y < N; y++) for (x = 0; x < N; x++)
          if (Math.pow((x - s.cx) / (s.rx + 0.5), 2) + Math.pow((y - s.cy) / (s.ry + 0.5), 2) <= 1) set(x, y, s.c);
      if (s.t === 'poly') for (y = 0; y < N; y++) for (x = 0; x < N; x++) if (inPoly(x + 0.5, y + 0.5, s.pts)) set(x, y, s.c);
    });
    var grid = g.map(function (row) { return row.slice(); });
    if (outline !== 'none')
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
        if (g[y][x]) continue;
        if ((g[y - 1] && g[y - 1][x]) || (g[y + 1] && g[y + 1][x]) || g[y][x - 1] || g[y][x + 1]) grid[y][x] = outline;
      }
    // One <rect> per run of same-coloured pixels in a row, and the sprite cropped to what's drawn.
    var NS = 'http://www.w3.org/2000/svg';
    var minX = N, maxX = 0, minY = N, maxY = 0;
    for (y = 0; y < N; y++) {
      for (x = 0; x < N; ) {
        var c = grid[y][x];
        if (!c) { x++; continue; }
        var w = 1;
        while (grid[y][x + w] === c) w++;
        var r = document.createElementNS(NS, 'rect');
        r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', 1);
        r.setAttribute('fill', c);
        svg.appendChild(r);
        minX = Math.min(minX, x); maxX = Math.max(maxX, x + w); minY = Math.min(minY, y); maxY = Math.max(maxY, y + 1);
        x += w;
      }
    }
    var vw = Math.max(1, maxX - minX), vh = Math.max(1, maxY - minY);
    svg.setAttribute('viewBox', minX + ' ' + minY + ' ' + vw + ' ' + vh);
    svg.setAttribute('width', vw);
    svg.setAttribute('height', vh);
    svg.setAttribute('shape-rendering', 'crispEdges');
  }
})();
