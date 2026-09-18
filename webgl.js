/* ============================================================
   THE TIMELINE — a scroll-driven 3D corridor of real work
   Raw WebGL. No Three.js, no CDN, no build step, no npm.

   WHY RAW: Three.js is ~600KB over a CDN, and both the CDN and the
   build step are ruled out by the project's architecture. Hand-written
   WebGL1 costs about 14KB, runs on WebGL1 hardware (this machine has
   Intel UHD 630 and no discrete GPU), and gives exact control over the
   fragment cost — which is the whole ballgame on integrated graphics.

   THE IDEA: an editor's timeline, made spatial. Frames from real films
   hang above and below a thin marigold playhead line and recede into
   depth. Scrolling flies the camera along the track. The page's
   typography sits on top, untouched.

   IT NEVER BREAKS THE PAGE. The canvas is decorative and additive:
     - no WebGL            -> nothing renders, site is exactly as before
     - prefers-reduced-motion -> never starts
     - tab hidden / scrolled past -> render loop parks
     - sustained low frame rate -> sheds video textures, then bails out
   Every one of those paths leaves a fully working site behind.
   ============================================================ */
(function () {
'use strict';

var host = document.querySelector('[data-gl]');
if (!host) return;

/* ------------------------------------------------------------
   GATES — decided once, before anything is allocated
   ------------------------------------------------------------ */
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) return;

/* Not on phones. This is a judgement, not a capability check: below
   900px the headline already owns the full width, so there is nowhere
   for the corridor to sit except behind the type — which is the one
   thing it must never do. It would also spend battery and GPU on the
   hardware that has least of both. The layer earns its place on a wide
   screen, where there is room beside the type. Nowhere else. */
if (window.matchMedia('(max-width: 900px)').matches) return;

/* A pointer that cannot hover is a strong signal for a touch device
   with a mobile GPU, even at tablet width. */
if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

var canvas = document.createElement('canvas');
canvas.className = 'gl__canvas';
var gl = null;
try {
  var opts = { alpha: true, antialias: false, depth: true, premultipliedAlpha: false,
               powerPreference: 'low-power', failIfMajorPerformanceCaveat: false };
  gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
} catch (e) { gl = null; }
if (!gl) return;

host.appendChild(canvas);
host.classList.add('is-live');

/* ------------------------------------------------------------
   THE TRACK — real work only. No stock, no renders.
   lane: -1 sits below the playhead, +1 above.
   ------------------------------------------------------------ */
var BASE = host.dataset.glBase || 'assets/';
var CARDS = [
  { src: 'img/caritas-hand-by-hand.jpg', lane:  1, ar: 16 / 9 },
  { src: 'img/techlink-laiben.jpg',      lane: -1, ar: 9 / 16 },
  { src: 'img/sunosi-1.jpg',             lane:  1, ar: 9 / 16 },
  { vid: 'video/parachute-ba',           lane: -1, ar: 1 },
  { src: 'img/aljdamy-film.jpg',         lane:  1, ar: 9 / 16 },
  { src: 'img/savola-campaign.jpg',      lane: -1, ar: 16 / 9 },
  { src: 'img/v1rl-poster.jpg',          lane:  1, ar: 9 / 16 },
  { vid: 'video/salvest-ba',             lane: -1, ar: 1 },
  { src: 'img/morocco-vlog.jpg',         lane:  1, ar: 16 / 9 },
  { src: 'img/ahmed-sabri-cover.jpg',    lane: -1, ar: 9 / 16 },
  { src: 'img/tajoj-meroe.jpg',          lane:  1, ar: 16 / 9 },
  { vid: 'video/vatika-ba',              lane: -1, ar: 1 },
  { src: 'img/smart-school-sudan.jpg',   lane:  1, ar: 16 / 9 },
  { src: 'img/red-1.jpg',                lane: -1, ar: 9 / 16 }
];

var GAP = 3.4;                              /* z-spacing between cards */
var DEPTH = CARDS.length * GAP;
var CARD_H = 1.30;                          /* world height of a card  */

/* The headline is left-aligned and owns roughly the left half of the
   screen. So the corridor is pushed to the right of it rather than
   sitting behind it — the type never competes with a moving image,
   which is the whole point of the 40% negative-space rule.
   On a portrait screen there is no room to the side, so the corridor
   pulls back toward centre and the scrim carries the separation. */
var BIAS = 1.62;
function layoutBias() { return aspect > 1.15 ? BIAS : 0.30; }

/* ------------------------------------------------------------
   SHADERS  (GLSL ES 1.00)
   The fragment stage is kept deliberately cheap: one texture read,
   a vignette, a distance fade and a hairline edge. That is what
   keeps it playable on integrated graphics.
   ------------------------------------------------------------ */
var VS = [
  'attribute vec2 a_quad;',
  'uniform vec3  u_pos;',       /* card centre in world space */
  'uniform vec2  u_size;',      /* half width, half height    */
  'uniform float u_camZ;',
  'uniform float u_aspect;',
  'uniform float u_tilt;',
  'varying vec2  v_uv;',
  'varying float v_depth;',
  'void main(){',
  '  v_uv = a_quad * 0.5 + 0.5;',
  '  vec3 p = vec3(a_quad * u_size, 0.0);',
  /* tilt each card slightly toward the corridor centre */
  '  float c = cos(u_tilt), s = sin(u_tilt);',
  '  p = vec3(p.x * c, p.y, -p.x * s);',
  '  p += u_pos;',
  '  p.z -= u_camZ;',
  '  float f = 1.0 / tan(0.62);',            /* ~71deg vertical fov */
  '  v_depth = -p.z;',
  '  gl_Position = vec4(p.x * f / u_aspect, p.y * f, -p.z * 0.02 - 1.0, -p.z);',
  '}'
].join('\n');

var FS = [
  'precision mediump float;',
  'uniform sampler2D u_tex;',
  'uniform float u_alpha;',
  'uniform float u_near;',
  'uniform float u_far;',
  'uniform vec3  u_accent;',
  'uniform float u_edge;',
  'varying vec2  v_uv;',
  'varying float v_depth;',
  'void main(){',
  '  vec2 uv = clamp(v_uv, 0.001, 0.999);',
  '  vec3 col = texture2D(u_tex, vec2(uv.x, 1.0 - uv.y)).rgb;',
  /* Distance fade: cards resolve out of the dark and dissolve back.
     Written as 1.0 - smoothstep rather than a reversed-edge smoothstep,
     because GLSL leaves edge0 >= edge1 undefined and ANGLE returns 0. */
  '  float far  = 1.0 - smoothstep(u_far * 0.55, u_far, v_depth);',
  '  float near = smoothstep(u_near, u_near + 2.2, v_depth);',
  '  float fade = far * near;',
  /* vignette keeps the frame reading as a frame, not a sticker */
  '  vec2 d = abs(v_uv - 0.5) * 2.0;',
  '  float vig = 1.0 - smoothstep(0.75, 1.0, max(d.x, d.y)) * 0.55;',
  '  col *= vig;',
  /* a hairline edge in the interaction accent, strongest up close */
  '  float border = max(d.x, d.y);',
  '  float line = smoothstep(0.985, 1.0, border) * u_edge;',
  '  col = mix(col, u_accent, line);',
  '  gl_FragColor = vec4(col, u_alpha * fade);',
  '}'
].join('\n');

/* playhead: one thin marigold line running the length of the corridor */
var LINE_VS = [
  'attribute vec2 a_quad;',
  'uniform float u_camZ;',
  'uniform float u_aspect;',
  'uniform float u_depth;',
  'uniform float u_bias;',
  'varying float v_z;',
  'void main(){',
  '  float z = -(a_quad.x * 0.5 + 0.5) * u_depth;',
  '  vec3 p = vec3(u_bias, a_quad.y * 0.004, z);',
  '  p.z -= u_camZ;',
  '  float f = 1.0 / tan(0.62);',
  '  v_z = -p.z;',
  '  gl_Position = vec4(p.x * f / u_aspect, p.y * f, -p.z * 0.02 - 1.0, -p.z);',
  '}'
].join('\n');

var LINE_FS = [
  'precision mediump float;',
  'uniform vec3  u_accent;',
  'uniform float u_far;',
  'varying float v_z;',
  'void main(){',
  '  float fade = 1.0 - smoothstep(u_far * 0.2, u_far, v_z);',
  '  gl_FragColor = vec4(u_accent, fade * 0.5);',
  '}'
].join('\n');

function compile(type, src) {
  var s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s); return null;
  }
  return s;
}
function program(vsrc, fsrc) {
  var vs = compile(gl.VERTEX_SHADER, vsrc), fs = compile(gl.FRAGMENT_SHADER, fsrc);
  if (!vs || !fs) return null;
  var p = gl.createProgram();
  gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  return p;
}

var progCard = program(VS, FS);
var progLine = program(LINE_VS, LINE_FS);
if (!progCard || !progLine) { host.classList.remove('is-live'); return; }

function uniforms(p, names) {
  var u = {}; for (var i = 0; i < names.length; i++) u[names[i]] = gl.getUniformLocation(p, names[i]);
  return u;
}
var uCard = uniforms(progCard, ['u_pos','u_size','u_camZ','u_aspect','u_tilt','u_tex','u_alpha','u_near','u_far','u_accent','u_edge']);
var uLine = uniforms(progLine, ['u_camZ','u_aspect','u_depth','u_accent','u_far','u_bias']);
var aCard = gl.getAttribLocation(progCard, 'a_quad');
var aLine = gl.getAttribLocation(progLine, 'a_quad');

/* one unit quad, reused by every card and by the playhead */
var quad = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, quad);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);

/* ------------------------------------------------------------
   TEXTURES
   Every card starts on a 1x1 ink-coloured texture, so the corridor
   is correct from the first frame and fills in as media arrives.
   ------------------------------------------------------------ */
function blankTex() {
  var t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([14,17,22,255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return t;
}

var items = [];
var videoCount = 0;

CARDS.forEach(function (c, i) {
  var item = {
    tex: blankTex(),
    ar: c.ar,
    lane: c.lane,
    z: -(i + 1) * GAP,
    /* spread across the corridor's own width; the bias is applied at
       draw time so it can respond to orientation */
    ox: (i % 3 - 1) * 0.46,
    y: c.lane * (CARD_H * 0.5 + 0.30) + (i % 2 ? 0.04 : -0.04),
    tilt: (i % 3 - 1) * 0.20,
    video: null,
    ready: false,
    lastUp: -1e9
  };

  if (c.src) {
    var img = new Image();
    img.decoding = 'async';
    img.onload = function () {
      /* Downscale before upload. The source frames run up to 1080x1920,
         but a card never covers more than a fraction of the screen, so
         the extra pixels buy nothing and cost video memory — which on
         integrated graphics is system memory. Capping the long edge at
         768 cuts the texture footprint roughly fourfold. */
      var src = img, LONG = 768;
      var big = Math.max(img.naturalWidth, img.naturalHeight);
      if (big > LONG) {
        var k = LONG / big;
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(img.naturalWidth * k));
        cv.height = Math.max(1, Math.round(img.naturalHeight * k));
        var ctx = cv.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, cv.width, cv.height);
        src = cv;
      }
      gl.bindTexture(gl.TEXTURE_2D, item.tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
        item.ready = true;
      } catch (e) { /* leave the blank texture in place */ }
    };
    img.src = BASE + c.src;
  } else if (c.vid) {
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    v.preload = 'auto';
    v.crossOrigin = 'anonymous';
    var canH264 = v.canPlayType('video/mp4; codecs="avc1.4D401E"');
    v.src = BASE + c.vid + (canH264 ? '.mp4' : '.webm');
    v.addEventListener('loadeddata', function () { item.ready = true; });
    item.video = v;
    videoCount++;
  }
  items.push(item);
});

/* ------------------------------------------------------------
   SIZE — device pixel ratio is capped. On integrated graphics the
   fragment count, not the geometry, is what costs.
   ------------------------------------------------------------ */
var dprCap = 1.5;
var W = 0, H = 0, aspect = 1;
function resize() {
  var r = host.getBoundingClientRect();
  var dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  var w = Math.max(1, Math.round(r.width * dpr));
  var h = Math.max(1, Math.round(r.height * dpr));
  if (w === W && h === H) return;
  W = w; H = h;
  canvas.width = W; canvas.height = H;
  canvas.style.width = r.width + 'px';
  canvas.style.height = r.height + 'px';
  aspect = r.width / Math.max(1, r.height);
  gl.viewport(0, 0, W, H);
}

/* ------------------------------------------------------------
   SCROLL -> CAMERA
   The camera travels the corridor across the scroll range of the
   host's parent section. Eased so it settles rather than snaps.
   ------------------------------------------------------------ */
var camZ = 0, camTarget = 0;
var track = host.closest('[data-gl-track]') || host.parentElement;

function readScroll() {
  var r = track.getBoundingClientRect();
  var total = r.height + window.innerHeight;
  var p = (window.innerHeight - r.top) / Math.max(1, total);
  p = Math.min(1, Math.max(0, p));
  camTarget = -p * (DEPTH - GAP * 2.2);

  /* the layer belongs to the track. Past it, it fades out rather than
     following the reader down the page. */
  var on = r.bottom > 0 && r.top < window.innerHeight;
  host.classList.toggle('is-visible', on);
  return r.bottom > -200 && r.top < window.innerHeight + 200;
}

/* ------------------------------------------------------------
   RENDER
   ------------------------------------------------------------ */
var accent = [240 / 255, 163 / 255, 46 / 255];
var NEAR = 2.3, FAR = DEPTH * 0.62;
var running = false, visible = true, inView = true, rafId = 0;

/* frame-rate watchdog: shed work rather than stutter */
var slowFrames = 0, degraded = 0, lastT = 0;

function degrade() {
  degraded++;
  if (degraded === 1) {
    /* step 1 — stop uploading video frames, keep the corridor */
    items.forEach(function (it) { if (it.video) { try { it.video.pause(); } catch (e) {} } });
    dprCap = 1.0; W = H = 0; resize();
  } else {
    /* step 2 — give up cleanly and leave the page exactly as it was */
    stop();
    host.classList.remove('is-live');
    host.classList.add('is-off');
  }
}

function draw(t) {
  rafId = 0;
  if (!running) return;

  var dt = lastT ? Math.min(64, t - lastT) : 16;
  lastT = t;
  fpsAcc += dt; fpsN++;
  if (fpsN >= 20) { fps = 1000 / (fpsAcc / fpsN); fpsAcc = 0; fpsN = 0; }
  if (dt > 34) { if (++slowFrames > 45 && degraded < 2) { slowFrames = 0; degrade(); } }
  else if (slowFrames > 0) slowFrames--;

  camZ += (camTarget - camZ) * Math.min(1, dt / 190);

  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.DEPTH_TEST);

  /* playhead first, so cards read as sitting on the track */
  gl.useProgram(progLine);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.enableVertexAttribArray(aLine);
  gl.vertexAttribPointer(aLine, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1f(uLine.u_camZ, camZ);
  gl.uniform1f(uLine.u_aspect, aspect);
  gl.uniform1f(uLine.u_depth, DEPTH);
  gl.uniform1f(uLine.u_far, FAR);
  gl.uniform1f(uLine.u_bias, layoutBias());
  gl.uniform3fv(uLine.u_accent, accent);
  gl.drawArrays(gl.TRIANGLES, 0, 6);

  /* cards, far to near, so alpha layers correctly without depth sort */
  gl.useProgram(progCard);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.enableVertexAttribArray(aCard);
  gl.vertexAttribPointer(aCard, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1f(uCard.u_camZ, camZ);
  gl.uniform1f(uCard.u_aspect, aspect);
  gl.uniform1f(uCard.u_near, NEAR);
  gl.uniform1f(uCard.u_far, FAR);
  gl.uniform3fv(uCard.u_accent, accent);
  gl.uniform1i(uCard.u_tex, 0);
  gl.activeTexture(gl.TEXTURE0);

  var order = items.slice().sort(function (a, b) { return a.z - b.z; });
  for (var i = 0; i < order.length; i++) {
    var it = order[i];
    var depth = -(it.z - camZ);
    if (depth < NEAR || depth > FAR) continue;

    gl.bindTexture(gl.TEXTURE_2D, it.tex);

    /* Video frames are re-uploaded, which is the single most expensive
       thing this file does. Two gates keep it honest:
         - the source runs at 30fps, so uploading at 60 is pure waste
         - a card past the middle of the range is nearly faded out, and
           nobody can see which frame it is holding
       Together these cut texture traffic by roughly three quarters. */
    if (it.video && degraded === 0 && it.ready && it.video.readyState >= 2 &&
        depth < FAR * 0.6 && t - it.lastUp > 33) {
      it.lastUp = t;
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, it.video); } catch (e) {}
    }

    var hh = CARD_H * 0.5;
    gl.uniform3f(uCard.u_pos, layoutBias() + it.ox, it.y, it.z);
    gl.uniform2f(uCard.u_size, hh * it.ar, hh);
    gl.uniform1f(uCard.u_tilt, it.tilt);
    gl.uniform1f(uCard.u_alpha, 1.0);
    gl.uniform1f(uCard.u_edge, Math.max(0, 1 - depth / (FAR * 0.4)) * 0.5);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  rafId = requestAnimationFrame(draw);
}

function start() {
  if (running) return;
  running = true; lastT = 0;
  items.forEach(function (it) {
    if (it.video && degraded === 0) { var p = it.video.play(); if (p && p.catch) p.catch(function () {}); }
  });
  if (!rafId) rafId = requestAnimationFrame(draw);
}
function stop() {
  running = false;
  if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  items.forEach(function (it) { if (it.video) { try { it.video.pause(); } catch (e) {} } });
}
function sync() { (visible && inView && degraded < 2) ? start() : stop(); }

/* ------------------------------------------------------------
   STATUS — reported on the host element rather than on window, so
   it can be inspected without a global and read by a test without
   reaching into the closure.
   ------------------------------------------------------------ */
function report() {
  var imgs = 0, vids = 0;
  for (var i = 0; i < items.length; i++) {
    if (items[i].video) { if (items[i].ready && items[i].video.readyState >= 2) vids++; }
    else if (items[i].ready) imgs++;
  }
  host.dataset.glState = degraded >= 2 ? 'off' : (degraded ? 'degraded' : (running ? 'running' : 'idle'));
  host.dataset.glImages = imgs + '/' + (items.length - videoCount);
  host.dataset.glVideos = vids + '/' + videoCount;
  host.dataset.glFps = fps ? Math.round(fps) : '';
}
var fps = 0, fpsAcc = 0, fpsN = 0;
setInterval(report, 500);

/* ------------------------------------------------------------
   WIRING
   ------------------------------------------------------------ */
resize();
inView = readScroll();

window.addEventListener('scroll', function () { inView = readScroll(); sync(); }, { passive: true });
/* Watch the element, not the window. A window resize event is not
   guaranteed for every layout change that matters here — a scrollbar
   appearing, a mobile address bar collapsing, or a programmatic
   viewport change can all resize this box without one, which leaves
   the canvas stretched at the wrong resolution. ResizeObserver sees
   the box itself. The window listener stays as a fallback. */
function onBoxChange() {
  clearTimeout(window._glr);
  window._glr = setTimeout(function () { resize(); inView = readScroll(); sync(); }, 120);
}
if (typeof ResizeObserver === 'function') {
  try { new ResizeObserver(onBoxChange).observe(host); } catch (e) {}
}
window.addEventListener('resize', onBoxChange);
window.addEventListener('orientationchange', onBoxChange);
document.addEventListener('visibilitychange', function () { visible = !document.hidden; sync(); });

/* free the GPU if the canvas is torn out or the context is lost */
canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); }, false);
canvas.addEventListener('webglcontextrestored', function () { sync(); }, false);

sync();

})();
