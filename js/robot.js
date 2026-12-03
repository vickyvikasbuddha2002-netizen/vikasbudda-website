/* VIX v4, the production design in real millimetres, rendered with three.js. Hero and exploded views. */
window.RoamStage = (function () {
  var THREE = window.THREE;
  function unb64(s, T) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }
  function meshGeo(m) {
    var q = unb64(m.v, Int16Array), p = new Float32Array(q.length); for (var i = 0; i < q.length; i++) p[i] = q[i] * 0.005;
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(unb64(m.i, m.big ? Uint32Array : Uint16Array), 1));
    if (m.uv) { var u = unb64(m.uv, Uint16Array), uv = new Float32Array(u.length); for (i = 0; i < u.length; i++) uv[i] = (u[i] - 10000) / 20000; g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
    g.computeVertexNormals(); return g;
  }
  var GEO = null;
  function geos() { if (!GEO) { var M = window.ROAMB.mesh; GEO = { cover: meshGeo(M.cover), tub: meshGeo(M.tub), panel: meshGeo(M.panel) }; } return GEO; }
  function arc(cx, cy, r, a0, a1, n) { var o = []; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; o.push(new THREE.Vector2(cx + r * Math.cos(a), cy + r * Math.sin(a))); } return o; }

  function create(canvas, opts) {
    opts = opts || {};
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(opts.fov || 24, 1, 10, 6000);
    // studio environment: dark room, one big soft top light, a cool blue side panel
    (function () {
      var es = new THREE.Scene();
      es.add(new THREE.Mesh(new THREE.BoxGeometry(2000, 1400, 2000), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.04, 0.032, 0.027), side: THREE.BackSide })));
      function panel(w, h, x, y, z, c, rx, ry) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0); es.add(m); }
      panel(1000, 800, 0, 690, 100, new THREE.Color(6.6, 6.2, 5.8), Math.PI / 2, 0);
      panel(260, 1100, -990, 200, 260, new THREE.Color(7.4, 6.8, 6.2), 0, Math.PI / 2);
      panel(260, 1100, 990, 200, 260, new THREE.Color(4.6, 4.2, 3.9), 0, -Math.PI / 2);
      panel(500, 900, -700, 200, -900, new THREE.Color(5, 2.6, 1.2), 0, Math.PI / 4);
      panel(1400, 220, 0, 300, 990, new THREE.Color(2.4, 2.2, 2), 0, Math.PI);
      panel(2000, 2000, 0, -300, 0, new THREE.Color(0.03, 0.022, 0.018), -Math.PI / 2, 0);
      try { var pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.04).texture; pm.dispose(); } catch (e) {}
    })();
    scene.add(new THREE.HemisphereLight(0xfff0e4, 0x0a0605, 0.3));
    var key = new THREE.DirectionalLight(0xfff3e8, 0.9); key.position.set(-260, 520, 420); scene.add(key);
    var fill = new THREE.DirectionalLight(0xffe4d0, 0.32); fill.position.set(320, 200, 300); scene.add(fill);
    var rim = new THREE.PointLight(0xff9a5e, 2.6, 900, 1.5); rim.position.set(120, 140, -220); scene.add(rim);
    var rim2 = new THREE.PointLight(0xffc29a, 1.1, 700, 1.6); rim2.position.set(-200, 60, -160); scene.add(rim2);

    /* VIX v4, the production design, in real millimetres: ground at y 0, front towards +z.
       Sized around the real parts: Waveshare 2.8" capacitive LCD (73.06 x 50.54) behind a 74 x 66 black glass,
       Freenove ESP32-S3 CAM board, two MG90S servos, a 608ZZ turntable bearing, two N20 gearmotors,
       one 18650 cell, a Pololu 3/8" ball caster. Every outside edge is a crisp chamfer; seams are real part splits. */
    var PAL = { terracotta: 0xB04E26, sage: 0xA8B596 };
    var mShell = new THREE.MeshPhysicalMaterial({ color: PAL.terracotta, roughness: 0.64, metalness: 0, clearcoat: 0.08, clearcoatRoughness: 0.6, envMapIntensity: 0.26 });
    mShell.color.convertSRGBToLinear(); var mTub = mShell;
    var eye = document.createElement('canvas'); eye.width = 640; eye.height = 480; var FACE = window.RoamFace ? RoamFace.create(eye, 2) : null, eyeTex = new THREE.CanvasTexture(eye); eyeTex.encoding = THREE.sRGBEncoding;
    var mVisor = new THREE.MeshPhysicalMaterial({ color: 0x020202, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.15, emissive: 0xffffff, emissiveMap: eyeTex, emissiveIntensity: 1.0, toneMapped: false });
    function phys(c, r, o) { o = o || {}; o.color = c; o.roughness = r; return new THREE.MeshPhysicalMaterial(o); }
    function deco(m) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; }
    var mDark = phys(0x0d0c0c, 0.6, { clearcoat: 0.08, clearcoatRoughness: 0.5, envMapIntensity: 0.1 });
    var mSatin = phys(0x121110, 0.42, { clearcoat: 0.3, clearcoatRoughness: 0.32, envMapIntensity: 0.2 });
    var mHub = phys(0x1b1918, 0.46, { clearcoat: 0.2, clearcoatRoughness: 0.35, envMapIntensity: 0.2 });
    var mRubber = phys(0x0d0c0c, 0.88, { envMapIntensity: 0.07 });
    var mFace = phys(0x0d0c0c, 0.4, { clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 0.2 });
    var mGap = new THREE.MeshBasicMaterial({ color: 0x050403 });
    var mHole = deco(new THREE.MeshBasicMaterial({ color: 0x040303 }));
    var mGlow = deco(new THREE.MeshBasicMaterial({ color: 0xffffff }));
    var mTick = deco(new THREE.MeshBasicMaterial({ color: 0x7d7873 }));
    var mGold = phys(0xd8a650, 0.26, { metalness: 1, envMapIntensity: 1.1 });
    var mSteel = phys(0xc3c0bc, 0.3, { metalness: 1, envMapIntensity: 1 });
    var mNickel = phys(0x8d8b88, 0.35, { metalness: 1, envMapIntensity: 0.9 });
    var mMag = deco(phys(0x2b2a2a, 0.3, { metalness: 0.7, envMapIntensity: 0.6 }));
    var mLens = deco(phys(0x08080a, 0.05, { metalness: 0.4, clearcoat: 1, envMapIntensity: 1.2 }));
    var mLensRing = deco(phys(0x1e1e21, 0.25, { metalness: 0.6, envMapIntensity: 0.8 }));
    var mLed = deco(new THREE.MeshBasicMaterial({ color: 0x3a3530 }));
    /* the parts inside */
    var mPcbB = phys(0x14171b, 0.5), mPcbBlue = phys(0x1b467e, 0.45), mPcbRed = phys(0x9d2a2c, 0.45), mPcbPur = phys(0x4a2d78, 0.45), mPcbGrn = phys(0x1e5a3b, 0.45);
    var mServo = phys(0x17181b, 0.5), mHorn = phys(0xe7e4dc, 0.55), mLabel = phys(0xd9d6cf, 0.6), mCell = phys(0x2c62a6, 0.35, { clearcoat: 0.6 }), mWhite = phys(0xefece6, 0.5);
    var mPLA = phys(0x1a1918, 0.62), mCan = phys(0xb9bcbf, 0.28, { metalness: 1 }), mBrass = phys(0xc79a52, 0.3, { metalness: 1 }), mLcd = phys(0x25272a, 0.35, { metalness: 0.4 });

    var KEYS = ['base', 'mid', 'face', 'shell', 'glass', 'body'];
    var root = new THREE.Group(), GR = {}; KEYS.forEach(function (k) { GR[k] = new THREE.Group(); root.add(GR[k]); }); scene.add(root);
    function rrS(w, h, r) { var sh = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2); sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); sh.lineTo(x + w, y + h - r); sh.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false); sh.lineTo(x + r, y + h); sh.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false); sh.lineTo(x, y + r); sh.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return sh; }
    function octS(w, h, c) { var sh = new THREE.Shape(), x = w / 2, y = h / 2; sh.moveTo(-x + c, -y); sh.lineTo(x - c, -y); sh.lineTo(x, -y + c); sh.lineTo(x, y - c); sh.lineTo(x - c, y); sh.lineTo(-x + c, y); sh.lineTo(-x, y - c); sh.lineTo(-x, -y + c); sh.closePath(); return sh; }
    /* a convex solid from half-spaces n.p <= d, drawn flat-shaded */
    function facet(planes) {
      var P = planes.map(function (q) { var l = Math.hypot(q[0], q[1], q[2]); return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; }), V = [], N = P.length, i, j, k;
      function cr(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
      for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) for (k = j + 1; k < N; k++) {
        var a = P[i], b = P[j], c = P[k], bc = cr(b, c), det = a[0] * bc[0] + a[1] * bc[1] + a[2] * bc[2]; if (Math.abs(det) < 1e-9) continue;
        var ca = cr(c, a), ab = cr(a, b), p = [0, 1, 2].map(function (t) { return (a[3] * bc[t] + b[3] * ca[t] + c[3] * ab[t]) / det; });
        if (P.every(function (q) { return q[0] * p[0] + q[1] * p[1] + q[2] * p[2] <= q[3] + 1e-6; }) && !V.some(function (v) { return Math.hypot(v[0] - p[0], v[1] - p[1], v[2] - p[2]) < 1e-4; })) V.push(p);
      }
      var pos = [], nor = [];
      P.forEach(function (q) {
        var on = V.filter(function (v) { return Math.abs(q[0] * v[0] + q[1] * v[1] + q[2] * v[2] - q[3]) < 1e-4; }); if (on.length < 3) return;
        var c = [0, 1, 2].map(function (t) { return on.reduce(function (s, v) { return s + v[t]; }, 0) / on.length; });
        var u = [on[0][0] - c[0], on[0][1] - c[1], on[0][2] - c[2]], ul = Math.hypot(u[0], u[1], u[2]); u = u.map(function (x) { return x / ul; }); var w = cr(q, u);
        on.sort(function (A, B) { var da = [A[0] - c[0], A[1] - c[1], A[2] - c[2]], db = [B[0] - c[0], B[1] - c[1], B[2] - c[2]]; return Math.atan2(da[0] * w[0] + da[1] * w[1] + da[2] * w[2], da[0] * u[0] + da[1] * u[1] + da[2] * u[2]) - Math.atan2(db[0] * w[0] + db[1] * w[1] + db[2] * w[2], db[0] * u[0] + db[1] * u[1] + db[2] * u[2]); });
        for (var t = 1; t < on.length - 1; t++) [on[0], on[t], on[t + 1]].forEach(function (v) { pos.push(v[0], v[1], v[2]); nor.push(q[0], q[1], q[2]); });
      });
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
    }
    /* box from faces, every edge chamfered; ch(a, b) gives the chamfer between faces a and b (e.g. 'x+', 'z-') */
    function cbox(x0, x1, y0, y1, z0, z1, ch, extra) {
      var F = { 'x+': [1, 0, 0, x1], 'x-': [-1, 0, 0, -x0], 'y+': [0, 1, 0, y1], 'y-': [0, -1, 0, -y0], 'z+': [0, 0, 1, z1], 'z-': [0, 0, -1, -z0] }, K = Object.keys(F), pl = K.map(function (k) { return F[k]; });
      if (typeof ch === 'number') { var cv = ch; ch = function () { return cv; }; }
      for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) { var a = K[i], b = K[j]; if (a[0] === b[0]) continue; var c = ch(a, b); if (c > 0) pl.push([F[a][0] + F[b][0], F[a][1] + F[b][1], F[a][2] + F[b][2], F[a][3] + F[b][3] - c]); }
      return facet(pl.concat(extra || []));
    }
    function has(a, b, s) { return a === s || b === s; }
    function U(q) { var l = Math.hypot(q[0], q[1], q[2]); return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; }
    function chm(A, B, c) { return [A[0] + B[0], A[1] + B[1], A[2] + B[2], A[3] + B[3] - c]; }
    function neg(q) { return [-q[0], -q[1], -q[2], -q[3]]; }
    function add(par, geo, mat, x, y, z, rx, ry, rz, inner) { var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.rotation.set(rx || 0, ry || 0, rz || 0); if (inner) m.userData.inner = 1; par.add(m); return m; }
    function addI(par, geo, mat, x, y, z, rx, ry, rz) { return add(par, geo, mat, x, y, z, rx, ry, rz, true); }
    function ax(g, axis) { if (axis === 'x') g.rotateZ(-Math.PI / 2); else if (axis === 'z') g.rotateX(Math.PI / 2); return g; }
    function cylG(r, h, axis, seg, rTop) { return ax(new THREE.CylinderGeometry(rTop == null ? r : rTop, r, h, seg || 40), axis); }
    function latheG(pts, axis, seg) { return ax(new THREE.LatheGeometry(pts.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), seg || 72), axis); }
    function discG(r, h, c, axis, seg) { c = c || 0; return latheG([[0, -h / 2], [r - c, -h / 2], [r, -h / 2 + c], [r, h / 2 - c], [r - c, h / 2], [0, h / 2]], axis, seg); }
    function ringG(r0, r1, h, c, axis, seg) { c = c || 0; return latheG([[r0, -h / 2], [r1 - c, -h / 2], [r1, -h / 2 + c], [r1, h / 2 - c], [r1 - c, h / 2], [r0, h / 2], [r0, -h / 2]], axis, seg); }
    function plateG(shape, t, bev, seg) { if (!bev) return new THREE.ShapeGeometry(shape, seg || 6); var g = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: !!bev, bevelThickness: bev || 0, bevelSize: bev || 0, bevelSegments: 2, curveSegments: seg || 14 }); g.translate(0, 0, -t / 2); return g; }
    function boxG(w, h, d, c) { return c ? cbox(-w / 2, w / 2, -h / 2, h / 2, -d / 2, d / 2, c) : new THREE.BoxGeometry(w, h, d); }
    function circG(r, seg) { return new THREE.CircleGeometry(r, seg || 18); }
    /* flat details are made in XY facing +z, then turned onto a face whose outward normal is given */
    var ORI = { 'z+': [0, 0], 'z-': [0, Math.PI], 'x+': [0, Math.PI / 2], 'x-': [0, -Math.PI / 2], 'y+': [-Math.PI / 2, 0], 'y-': [Math.PI / 2, 0] };
    function onF(par, geo, mat, face, x, y, z, rz, inner) { var o = ORI[face], m = add(par, geo, mat, x, y, z, 0, 0, 0, inner); m.rotation.set(o[0], o[1], rz || 0, 'YXZ'); return m; }

    /* ---------------- body ---------------- */
    var A14 = 14 * Math.PI / 180, A8 = 8 * Math.PI / 180, S14 = Math.sin(A14), C14 = Math.cos(A14), S8 = Math.sin(A8), C8 = Math.cos(A8);
    var BW = 47, BY0 = 15, BY1 = 76;
    var FR = U([0, S14, C14, S14 * BY0 + C14 * 40]), BK = U([0, S8, -C8, S8 * BY0 + C8 * 52]);
    var LF = U([0, -3.51, 10, -3.51 * BY0 + 10 * 34]), LB = U([0, -2.157, -6, -2.157 * BY0 + 6 * 49]);
    var XP = [1, 0, 0, BW], XN = [-1, 0, 0, BW], TP = [0, 1, 0, BY1], BT = [0, -1, 0, -BY0];
    function frontZ(y) { return 40 - (y - BY0) * Math.tan(A14); }
    function rearZ(y) { return -52 + (y - BY0) * Math.tan(A8); }
    var BODY = [FR, BK, LF, LB, XP, XN, TP, BT, chm(TP, FR, 10), chm(TP, BK, 5), chm(TP, XP, 6), chm(TP, XN, 6), chm(XP, FR, 7), chm(XN, FR, 7), chm(XP, BK, 5), chm(XN, BK, 5), chm(XP, LF, 2), chm(XN, LF, 2), chm(BT, XP, 0.8), chm(BT, XN, 0.8), chm(BT, LF, 0.6), chm(BT, LB, 0.6)];
    /* wheel pockets: the wheel sits in a recess in each side, framed by a rear leg, a front pillar that follows the front face and a top band */
    /* the wheel sits in the middle of the side face; the pocket edges run parallel to the front and rear faces,
       with the same 6.45 mm margin to each corner chamfer; the top corners are cut so the opening
       follows the tyre with a 3 mm gap all round */
    var PX = 30, WHL = { r: 27.5, w: 15, x: 39.5, y: 27.5, z: -8 }, PTOP = 58, PCHF = 13, PCHR = 15, PM = 6.45;
    var PFin = [FR[0], FR[1], FR[2], FR[3] - (7 + PM) * C14], PBin = [BK[0], BK[1], BK[2], BK[3] - (5 + PM) * C8];
    function shellPiece(planes) { return add(GR.body, facet(planes), mShell); }
    shellPiece(BODY.concat([[1, 0, 0, PX], [-1, 0, 0, PX]]));
    function pz(y) { return frontZ(y) - 7 - PM; }
    function pr(y) { return rearZ(y) + 5 + PM; }
    function halfLine(y1, z1, y2, z2, yc, zc) { var a = z2 - z1, b = -(y2 - y1), c = a * y1 + b * z1; if (a * yc + b * zc < c) { a = -a; b = -b; c = -c; } return [0, -a, -b, -c]; }
    [1, -1].forEach(function (s) {
      var SX = [-s, 0, 0, -PX], BELOW = [0, 1, 0, PTOP];
      shellPiece(BODY.concat([SX, neg(PBin)]));
      shellPiece(BODY.concat([SX, neg(PFin)]));
      shellPiece(BODY.concat([SX, PBin, PFin, [0, -1, 0, -PTOP]]));
      shellPiece(BODY.concat([SX, PBin, PFin, BELOW, halfLine(PTOP - PCHR, pr(PTOP - PCHR), PTOP, pr(PTOP) + PCHR, PTOP, pr(PTOP))]));
      shellPiece(BODY.concat([SX, PBin, PFin, BELOW, halfLine(PTOP - PCHF, pz(PTOP - PCHF), PTOP, pz(PTOP) - PCHF, PTOP, pz(PTOP))]));
    });
    /* top cover: a raised plate that carries the neck, its own seam all round */
    add(GR.body, cbox(-36, 36, BY1 - 0.4, BY1 + 1.3, -32, 10, function (a, b) { return has(a, b, 'y+') ? 1.1 : (has(a, b, 'y-') ? 0 : 3); }), mShell);
    /* light bar, on the front face */
    function onFR(geo, mat, x, y, out) { var o = out || 0; return add(GR.body, geo, mat, x, y + o * S14, frontZ(y) + o * C14, -A14, 0, 0); }
    var barY = 38;
    onFR(plateG(rrS(32.4, 5.2, 2.6), 0.2), mHole, 0, barY, 0.12);
    onFR(plateG(rrS(30, 3.2, 1.6), 0.5, 0.2), mGlow, 0, barY, 0.35);
    var gc = document.createElement('canvas'); gc.width = 256; gc.height = 64; var gx = gc.getContext('2d'), gg = gx.createRadialGradient(128, 32, 4, 128, 32, 120);
    gg.addColorStop(0, 'rgba(255,248,240,0.55)'); gg.addColorStop(0.35, 'rgba(255,236,220,0.16)'); gg.addColorStop(1, 'rgba(255,230,210,0)'); gx.fillStyle = gg; gx.fillRect(0, 0, 256, 64);
    var barGlow = onFR(new THREE.PlaneGeometry(48, 12), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 0, barY, 0.9);
    barGlow.userData.keep = 1; var bar = barGlow;
    /* rear: speaker grille, USB-C charge port with its LED, power switch */
    function onBK(geo, mat, x, y, out, inner) { var o = out || 0.06, z = rearZ(y) - o * C8, m = add(GR.body, geo, mat, x, y + o * S8, z, 0, 0, 0, inner); m.rotation.set(-A8, Math.PI, 0, 'YXZ'); return m; }
    var spk = { x: 14, y: 59.5 };
    for (var gy = -5; gy <= 5; gy++) for (var gxn = -5; gxn <= 5; gxn++) { var hx = gxn * 2.5 + (gy & 1 ? 1.25 : 0), hy = gy * 2.17; if (hx * hx + hy * hy <= 8.2 * 8.2) onBK(circG(0.62, 10), mHole, spk.x + hx, spk.y + hy); }
    var usb = { x: -18, y: 51.4 };
    onBK(plateG(rrS(10.6, 4.4, 2.2), 0.2), mHole, usb.x, usb.y, 0.05);
    onBK(plateG(rrS(8.9, 3.2, 1.6), 0.2), mSteel, usb.x, usb.y, 0.09);
    onBK(plateG(rrS(7.0, 1.9, 0.9), 0.2), mHole, usb.x, usb.y, 0.13);
    onBK(plateG(rrS(5.4, 0.7, 0.3), 0.2), mDark, usb.x, usb.y, 0.17);
    onBK(circG(0.55, 12), mLed, usb.x + 8.6, usb.y);
    onBK(plateG(rrS(9, 3.6, 1), 0.2), mHole, -18, 29, 0.05);
    onBK(boxG(3.2, 2.4, 2.2, 0.3), mDark, -19.6, 29, 0.8);
    /* plinth: the black chassis, set back from the shell, with a shadow gap */
    var PL0 = 5, PL1 = BY0 - 0.45;
    function plch(a, b) { return has(a, b, 'y-') ? 1.6 : (has(a, b, 'y+') ? 0.3 : 3); }
    add(GR.base, cbox(-31.4, 31.4, PL0, PL1, -48.4, 33.5, plch), mDark);
    [1, -1].forEach(function (s) { add(GR.base, cbox(s > 0 ? 31.4 : -46.2, s > 0 ? 46.2 : -31.4, PL0, PL1, -48.4, -39, plch), mDark); });
    /* underside: ball caster sunk into the chassis, two gold dock contacts */
    var CZ = -40;
    add(GR.base, discG(7.2, 2.2, 0.6, 'y'), mDark, 0, PL0 - 1.0, CZ);
    add(GR.base, new THREE.SphereGeometry(4.76, 28, 18), mSteel, 0, 4.76, CZ);
    /* front caster, 0.5 mm higher: it only touches when VIX brakes or tips forward */
    var CZF = 24;
    add(GR.base, discG(7.2, 2.2, 0.6, 'y'), mDark, 0, PL0 - 0.5, CZF);
    add(GR.base, new THREE.SphereGeometry(4.76, 28, 18), mSteel, 0, 5.26, CZF);
    [-14, 14].forEach(function (x) { add(GR.base, discG(2.4, 0.5, 0.15, 'y', 24), mGold, x, PL0 - 0.15, -44); });
    /* wheels: rubber tyre with two tread grooves, satin hub, recessed face ring, two index marks */
    var wheels = [];
    [1, -1].forEach(function (s) {
      var g = new THREE.Group(); g.position.set(s * WHL.x, WHL.y, WHL.z); g.name = 'wheel'; GR.base.add(g); wheels.push(g);
      var R0 = WHL.r, HW = WHL.w / 2, tp = [[R0 - 6.2, -HW], [R0 - 2.3, -HW], [R0 - 1.0, -HW + 0.45], [R0 - 0.25, -HW + 1.4], [R0 - 0.02, -HW + 2.8], [R0, -2.9], [R0 - 0.45, -2.6], [R0 - 0.45, -1.9], [R0, -1.6], [R0, 1.6], [R0 - 0.45, 1.9], [R0 - 0.45, 2.6], [R0, 2.9], [R0 - 0.02, HW - 2.8], [R0 - 0.25, HW - 1.4], [R0 - 1.0, HW - 0.45], [R0 - 2.3, HW], [R0 - 6.2, HW]];
      add(g, latheG(tp, 'x', 84), mRubber);
      add(g, discG(R0 - 6, WHL.w - 2, 0.6, 'x', 72), mHub);
      add(g, discG(R0 - 7.5, 0.6, 0.25, 'x', 72), mSatin, s * (HW - 0.8));
      onF(g, ringG(R0 - 9.1, R0 - 8.6, 0.05, 0, 'z', 72), mHole, s > 0 ? 'x+' : 'x-', s * (HW - 0.48), 0, 0);
      [0, Math.PI].forEach(function (a) { onF(g, plateG(rrS(3.6, 0.8, 0.4), 0.05), mTick, s > 0 ? 'x+' : 'x-', s * (HW - 0.44), (R0 - 12) * Math.sin(a), (R0 - 12) * Math.cos(a)); });
      addI(g, cylG(5, 4, 'x', 24), mDark, -s * (HW + 0.5));
    });
    /* ---------------- neck: collar in the top cover, turntable that turns with the head ---------------- */
    var NZ = -10, TT0 = BY1 + 1.3, HY0 = TT0 + 2.7 + 8.2 + 1.0, PIVY = HY0 + 24;
    add(GR.mid, ringG(24, 31.6, 2.6, 0.4, 'y', 96), mDark, 0, TT0 + 1.3, NZ);
    var tt = new THREE.Group(); tt.name = 'tt'; tt.position.set(0, 0, NZ); GR.mid.add(tt);
    /* two tiers: the head can nod 10 degrees either way without touching them */
    add(tt, discG(31.2, 3.2, 0.6, 'y', 96), mSatin, 0, TT0 + 2.7 + 1.6, 0);
    add(tt, discG(17, 3.0, 0.5, 'y', 72), mSatin, 0, TT0 + 2.7 + 3.2 + 1.5, 0);
    add(tt, discG(15.8, 0.2, 0, 'y', 72), mDark, 0, TT0 + 2.7 + 6.2 + 0.08, 0);
        [1, -1].forEach(function (s) { addI(tt, cbox(s > 0 ? 28.3 : -32.3, s > 0 ? 32.3 : -28.3, TT0 + 5.9, PIVY + 7.5, -7, 7, 0.6), mPLA); addI(tt, cylG(7, 4, 'x', 32), mPLA, s * 30.3, PIVY, 0); });
    addI(tt, cylG(4, TT0 + 2.6 - 66.3, 'y', 32), mPLA, 0, (TT0 + 2.6 + 66.3) / 2, 0);
    addI(GR.mid, ringG(4, 11, 7, 0.4, 'y', 48), mSteel, 0, BY1 - 5.7, NZ);
    addI(GR.mid, ringG(5.2, 9.8, 7.06, 0, 'y', 48), mDark, 0, BY1 - 5.7, NZ);
    addI(tt, discG(9.5, 3, 0.5, 'y', 40), mPLA, 0, 64.8, 0);

    /* ---------------- head ---------------- */
    var HX = 42, HY1 = HY0 + 74, HZF = 27, HZB = -47, HC = (HY0 + HY1) / 2, ZS = 17.5;
    var PIV = new THREE.Vector3(0, PIVY, NZ);
    function pivot(grp) { var hp = new THREE.Group(); hp.name = 'hp'; hp.position.copy(PIV); grp.add(hp); var o = new THREE.Group(); o.position.set(-PIV.x, -PIV.y, -PIV.z); hp.add(o); hp.off = o; return hp; }
    var hpS = pivot(GR.shell), hpG = pivot(GR.glass), hpF = pivot(GR.face), HS = hpS.off, HG = hpG.off, HF = hpF.off;
    function hch(zp, zm) { return function (a, b) { var k = a[0] + b[0]; if (k === 'xy') return 10; return has(a, b, 'z+') ? zp : zm; }; }
    add(HS, cbox(-HX, HX, HY0, HY1, ZS + 0.25, HZF, hch(2.5, 0.35)), mShell);
    add(HS, cbox(-HX, HX, HY0, HY1, HZB, ZS - 0.25, hch(0.35, 4)), mShell);
    add(HS, cbox(-HX + 0.9, HX - 0.9, HY0 + 0.9, HY1 - 0.9, ZS - 0.7, ZS + 0.7, function (a, b) { return a[0] + b[0] === 'xy' ? 9.6 : 0; }), mGap);
    /* black glass: dead-front cover over the LCD and the camera; eyes come through the lit area */
    add(HG, plateG(octS(75.8, 65.8, 9.7), 0.3), mHole, 0, HC, HZF + 0.06);
    var vg = new THREE.ExtrudeGeometry(octS(74, 64, 9), { depth: 0.9, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.35, bevelSegments: 3, curveSegments: 4 });
    var DCY = -3.5, uv = vg.attributes.uv, vp = vg.attributes.position; for (var i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + vp.getX(i) / 57.6, 0.5 + (vp.getY(i) - DCY) / 43.2);
    var vis = new THREE.Mesh(vg, [mVisor, mFace]); vis.position.set(0, HC, HZF - 0.25); vis.userData.keep = 1; HG.add(vis);
    var GZ = HZF + 1.0 + 0.04;
    add(HG, ringG(1.5, 2.25, 0.02, 0, 'z', 40), mLensRing, 0, HC + 27, GZ);
    add(HG, circG(1.45, 32), mLens, 0, HC + 27, GZ + 0.005);
    add(HG, circG(0.42, 14), mLed, 4.2, HC + 27, GZ);
    /* side button with its light line, mic holes, magnetic pogo pad on top, VIX and vents on the back */
    var BTY = HC + 4, BTZ = -2;
    onF(HF, plateG(rrS(17, 17, 3.9), 0.2), mHole, 'x-', -HX - 0.05, BTY, BTZ);
    onF(HF, plateG(rrS(15, 15, 3.3), 1.7, 0.55), mSatin, 'x-', -HX - 1.2, BTY, BTZ);
    onF(HF, plateG(rrS(7.2, 1.05, 0.52), 0.12), mGlow, 'x-', -HX - 2.68, BTY - 4.7, BTZ);
    [-2.6, 0, 2.6].forEach(function (d) { onF(HF, circG(0.62, 12), mHole, 'x+', HX + 0.05, BTY + d, BTZ); });
    [-1.3, 1.3].forEach(function (d) { onF(HF, circG(0.62, 12), mHole, 'x-', -HX - 0.05, HC - 12.5 + d, BTZ); });
    onF(HS, plateG(rrS(35.6, 15.6, 3.8), 0.2), mHole, 'y+', 0, HY1 + 0.05, NZ);
    onF(HS, plateG(rrS(34, 14, 3), 0.3, 0.12), mSatin, 'y+', 0, HY1 + 0.2, NZ);
    onF(HS, circG(1.7, 20), mHole, 'y+', 0, HY1 + 0.99, NZ + 7.05);
    [-5.25, -1.75, 1.75, 5.25].forEach(function (x) { add(HS, discG(0.95, 0.7, 0.2, 'y', 20), mGold, x, HY1 + 0.95, NZ); });
    [-12.4, 12.4].forEach(function (x) { onF(HS, circG(3, 28), mMag, 'y+', x, HY1 + 0.99, NZ); });
    function letter(bars, x0) { bars.forEach(function (b) { onF(HS, plateG(rrS(1.05, b[2], 0.5), 0.12), mHole, 'z-', x0 + b[0], HC + 15.5 + b[1], HZB - 0.05, b[3]); }); }
    letter([[1.25, 0, 7.4, 0.33], [-1.25, 0, 7.4, -0.33]], 6.2);
    letter([[0, 0, 7.0, 0]], 0);
    letter([[0, 0, 7.8, 0.55], [0, 0, 7.8, -0.55]], -6);
    for (var vi = 0; vi < 5; vi++) onF(HS, plateG(rrS(28, 1.3, 0.65), 0.12), mHole, 'z-', 0, HY0 + 12.5 + vi * 2.7, HZB - 0.05);

    /* ---------------- inside the head ---------------- */
    var DC = HC + DCY, DZ = HZF - 1.1;
    addI(HF, boxG(73.06, 50.54, 1.1), mFace, 0, DC, DZ - 0.55);
    addI(HF, boxG(70.2, 48.6, 2.7), mLcd, 0, DC, DZ - 2.45);
    addI(HF, boxG(73.06, 50.54, 1.6), mPcbBlue, 0, DC, DZ - 4.6);
    addI(HF, boxG(9.2, 4.2, 3), mWhite, 26, DC - 18, DZ - 6.9);
    var EB = { y: HC + 1, z: DZ - 9.2 };
    addI(HF, boxG(63.5, 25.4, 1.6), mPcbB, 0, EB.y, EB.z);
    addI(HF, boxG(18, 25.5, 3.1), mSteel, -14, EB.y, EB.z + 2.35);
    addI(HF, boxG(18, 6.4, 0.9), mPcbB, -14, EB.y + 9.5, EB.z + 4.3);
    addI(HF, boxG(9, 3.3, 7.4), mSteel, 31.5, EB.y, EB.z + 0.9);
    for (var pi2 = 0; pi2 < 20; pi2++) [-1, 1].forEach(function (s) { var px = -24.13 + pi2 * 2.54; addI(HF, boxG(2.5, 2.5, 2.5), mDark, px, EB.y + s * 11.43, EB.z - 2.05); addI(HF, boxG(0.64, 0.64, 8.5), mGold, px, EB.y + s * 11.43, EB.z - 4.4); });
    addI(HF, boxG(8.5, 8.5, 1), mPcbB, 0, HC + 27, HZF - 6.8);
    addI(HF, cylG(3.3, 4.6, 'z', 28), mDark, 0, HC + 27, HZF - 3.95);
    addI(HF, boxG(8, 10, 0.3), mBrass, 0, HC + 21, HZF - 7.6);
    /* tilt servo: shaft on the left arm, body towards the back */
    function servo(par, place) {
      var g = new THREE.Group(); par.add(g); place(g);
      addI(g, boxG(22.8, 22.5, 12.2, 0.6), mServo, 0, 11.25, 0);
      addI(g, boxG(32.2, 2.5, 12.2, 0.4), mServo, 0, 16.85, 0);
      addI(g, cylG(5.9, 3, 'y', 32), mServo, -5.5, 24, 0);
      addI(g, cylG(2.6, 3, 'y', 20), mServo, 0.4, 24, 0);
      addI(g, cylG(2.4, 3, 'y', 18), mWhite, -5.5, 27, 0);
      addI(g, discG(9, 1.8, 0.4, 'y', 32), mHorn, -5.5, 29.4, 0);
      addI(g, boxG(14, 9, 0.2), mLabel, 0.8, 9, 6.2);
      return g;
    }
    servo(HF, function (g) { g.position.set(1.8, PIV.y + 5.5, PIV.z); g.rotation.set(0, 0, Math.PI / 2); });
    addI(HF, cylG(4, 6.5, 'x', 24), mPLA, 36.4, PIV.y, PIV.z);
    addI(HF, boxG(1.6, 14, 14), mPcbPur, 38.6, BTY, BTZ); addI(HF, boxG(1.6, 14, 14), mPcbPur, -38.6, HC - 12.5, BTZ);
    addI(HF, boxG(3.5, 6, 6), mDark, -HX + 3.9, BTY, BTZ);
    addI(HF, boxG(30, 1.2, 12), mPcbGrn, 0, HY1 - 3.6, NZ);
    [-12.4, 12.4].forEach(function (x) { addI(HF, cylG(3, 2, 'y', 24), mNickel, x, HY1 - 2.1, NZ); });

    /* ---------------- inside the body ---------------- */
    /* chassis tub: floor 5 to 7.4, the caster sits in a pocket so the chassis underside there is 10.16 up */
    var FL = 7.4;
    [1, -1].forEach(function (s) {
      addI(GR.base, boxG(9, 10, 12), mSteel, s * 23.3, WHL.y, WHL.z);
      addI(GR.base, cylG(6, 15, 'x', 32), mCan, s * 11.3, WHL.y, WHL.z).scale.y = 10 / 12;
      addI(GR.base, boxG(2, 10, 12), mDark, s * 2.8, WHL.y, WHL.z);
      [-2.6, 2.6].forEach(function (d) { addI(GR.base, boxG(0.4, 3, 1.4), mBrass, s * 1.6, WHL.y + d, WHL.z); });
      addI(GR.base, cylG(1.5, 11, 'x', 16), mSteel, s * 33.3, WHL.y, WHL.z);
      addI(GR.base, cylG(2, 0.8, 'x', 16), mBrass, s * 28.2, WHL.y, WHL.z);
      [-4.5, 4.5].forEach(function (d) { addI(GR.base, cylG(0.8, 4, 'x', 10), mSteel, s * 28.6, WHL.y, WHL.z + d); });
    });
    /* flat 1500 mAh LiPo (803450) on the floor, running under the motors */
    addI(GR.base, cbox(-26, 24, FL, FL + 8, -25, 9, 1.2), mLabel);
    addI(GR.base, boxG(3.6, 1.6, 10), mPcbGrn, 25.8, FL + 4, -8);
    /* mid deck: carries the pan servo by its tabs and the boards; four posts to the floor */
    var DK0 = 46.6, DK1 = 48.6;
    addI(GR.base, cbox(-26.6, 26.6, DK0, DK1, -33, -27.6, 0.4), mPLA);
    addI(GR.base, cbox(-26.6, 26.6, DK0, DK1, -3.9, 30, 0.4), mPLA);
    [-1, 1].forEach(function (s) { addI(GR.base, cbox(s > 0 ? 6.3 : -26.6, s > 0 ? 26.6 : -6.3, DK0, DK1, -27.6, -4.3, 0.4), mPLA); });
    [-1, 1].forEach(function (s) { addI(GR.base, cbox(s > 0 ? 6.3 : -26.6, s > 0 ? 26.6 : -9, DK0, DK1, -45.5, -33, 0.4), mPLA); });
    [[-24, -30], [24, -30], [-16, 15], [16, 15]].forEach(function (p) { addI(GR.base, cylG(1.8, DK0 - FL, 'y', 16), mPLA, p[0], (FL + DK0) / 2, p[1]); });
    /* pan servo hangs from the deck, long side front to back, shaft on the turntable axis */
    servo(GR.base, function (g) { g.position.set(0, DK1 - 15.6, NZ - 5.5); g.rotation.set(0, Math.PI / 2, 0); });
    /* charger on the rear tongue, USB-C through the back */
    addI(GR.base, boxG(17.3, 1.2, 28), mPcbBlue, usb.x, DK1 + 0.6, -31.5);
    addI(GR.base, boxG(8.9, 3.2, 7.4), mSteel, usb.x, usb.y, -43.2);
    addI(GR.base, boxG(8.6, 3.5, 3.6), mDark, -18, 29, rearZ(29) + 4);
    /* front boards on the deck: motor driver and body controller */
    addI(GR.base, boxG(18.5, 1.2, 16.5), mPcbRed, -13, DK1 + 0.6, 18);
    addI(GR.base, boxG(5, 1, 5), mDark, -13, DK1 + 1.6, 18);
    addI(GR.base, boxG(17.8, 1, 21), mPcbBlue, 13, DK1 + 0.5, 18);
    addI(GR.base, boxG(12.5, 2.4, 10.4), mSteel, 13, DK1 + 2.2, 17);
    addI(GR.base, boxG(9, 3.2, 7.4), mSteel, 13, DK1 + 2.6, 28.2);
    /* light bar LEDs behind the front face */
    addI(GR.base, boxG(30, 4, 1.2), mPcbB, 0, barY, frontZ(barY) - 3.4);
    /* speaker on the rear wall behind its grille, amplifier on the right wall */
    var sg = new THREE.Group(); sg.position.set(spk.x, spk.y, rearZ(spk.y) + 4.3); sg.rotation.set(-A8, 0, 0); GR.base.add(sg);
    addI(sg, discG(10, 4, 0.5, 'z', 40), mDark); addI(sg, ringG(7, 9.7, 4.2, 0, 'z', 40), mNickel);
    addI(GR.base, boxG(19.4, 1.2, 17.6), mPcbPur, 16.5, DK1 + 0.6, -37.5);
    /* ball caster housing and its mounting ears */
    addI(GR.base, boxG(21, 1.6, 7), mDark, 0, 9.4, CZ);
    addI(GR.base, boxG(21, 1.6, 7), mDark, 0, 9.9, CZF);
    /* merge each group by material so the detail costs few draw calls */
    function merge(group) {
      var buckets = {};
      group.children.slice().forEach(function (m) {
        if (!m.isMesh || m.userData.keep || Array.isArray(m.material)) return;
        m.updateMatrix(); var g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); g.applyMatrix4(m.matrix);
        if (!g.attributes.normal) g.computeVertexNormals();
        var k = m.material.uuid + (m.userData.inner ? 'i' : 'o'); (buckets[k] = buckets[k] || { mat: m.material, inner: m.userData.inner, list: [] }).list.push(g); group.remove(m);
      });
      Object.keys(buckets).forEach(function (k) {
        var b = buckets[k], n = 0, o = 0; b.list.forEach(function (g) { n += g.attributes.position.count; });
        var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
        b.list.forEach(function (g) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; });
        var mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); mg.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
        var mesh = new THREE.Mesh(mg, b.mat); if (b.inner) mesh.userData.inner = 1; group.add(mesh);
      });
      group.children.forEach(function (c) { if (c.isGroup) merge(c); });
    }
    KEYS.forEach(function (k) { merge(GR[k]); });

    var G_SCALE = 99 / HY1;
    root.position.y = -53; KEYS.forEach(function (k) { GR[k].scale.setScalar(G_SCALE); });
    var HP = [hpS, hpG, hpF];
    var sc = document.createElement('canvas'); sc.width = sc.height = 128; var sx = sc.getContext('2d'), sgr = sx.createRadialGradient(64, 64, 4, 64, 64, 64);
    sgr.addColorStop(0, 'rgba(0,0,0,0.75)'); sgr.addColorStop(0.45, 'rgba(0,0,0,0.42)'); sgr.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sgr; sx.fillRect(0, 0, 128, 128);
    var shadow = new THREE.Mesh(new THREE.PlaneGeometry(190, 170), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, opacity: 0.9 }));
    shadow.rotation.x = -Math.PI / 2; shadow.renderOrder = 2; scene.add(shadow);
    var mirror = null, mirGR = null, mirWheels = [], mirTT = null;
    if (opts.mirror !== false) {
      mirror = root.clone(true);
      mirror.traverse(function (o) { if (o.isMesh) { if (o.userData.inner) { o.visible = false; return; } var fade = function (m0) { var m = m0.clone(); m.transparent = true; m.opacity = 0.22; m.depthWrite = false; m.side = THREE.DoubleSide; if (m.emissiveIntensity) m.emissiveIntensity *= 0.7; return m; }; o.material = Array.isArray(o.material) ? o.material.map(fade) : fade(o.material); o.renderOrder = -1; } });
      mirror.scale.y = -1; scene.add(mirror);
      mirGR = {}; KEYS.forEach(function (k, i) { mirGR[k] = mirror.children[i]; });
      mirror.traverse(function (o) { if (o.name === 'wheel') mirWheels.push(o); if (o.name === 'tt') mirTT = o; });
    }
    /* internals show only in the exploded view */
    var inner = []; root.traverse(function (o) { if (o.isMesh && o.userData.inner) inner.push(o); });
    var EXP = { body: [0, 66, 0], mid: [0, 104, 0], face: [0, 168, 26], shell: [0, 236, 0], glass: [0, 182, 128] };

    // face: the shared engine in js/face.js, eye animations plus full-screen colour scenes
    var look = { x: 0, y: 0, tx: 0, ty: 0 }, MOOD = { m: 'calm', t: 0 };
    /* site moods and gestures, mapped to animations in the library; any library name also works */
    var MOODS = { happy: 'Happy', love: 'Love eyes', sleepy: 'Drowsy', surprised: 'Surprised', angry: 'Angry', sad: 'Sad', wink: 'Cheerful wink', dizzy: 'Dizzy', scared: 'Scared', listen: 'Listening', proud: 'Proud', excited: 'Excited', amazed: 'Amazed', laughing: 'Laugh', curious: 'Curious', cheeky: 'Cheeky wink', tired: 'Yawn', bored: 'Unimpressed', focused: 'Deep focus', sick: 'Sniffle', overheated: 'Steaming', embarrassed: 'Embarrassed', grateful: 'Thank you', heartbroken: 'Heartbroken', oops: 'Oh no', scanning: 'Scanner', attention: 'Alert', celebration: 'Fireworks', thinking: 'Thinking', processing: 'Processing', loading: 'Loading spinner', charging: 'Charging', lowbattery: 'Battery low', connected: 'Connected' };
    var GEST = { victory: 'Proud', fistpump: 'High energy', hug: 'Hug me', dthumbs: 'Yes', wave: 'Hello', clap: 'Balloons', peek: 'Curious', facepalm: 'Facepalm', thumbs: 'OK', heart: 'Spinning hearts', shrug: 'Maybe', think: 'Pondering', rub: 'Mischievous', pointL: 'Glance left', pointR: 'Glance right', cheer: 'Joy bounce', yawn: 'Yawn', cover: 'Hiding', laugh: 'Laugh', dance: 'Dance' };
    var IDLE = ['Calm breathing', 'Idle look-around', 'Slow blink', 'Glance left', 'Double blink', 'Glance right', 'Attentive', 'Look at you', 'Daydream', 'Half blink'];
    var SCENES = FACE ? FACE.list.filter(function (a) { return a.scene; }) : [];
    var cur = null, G = null, idleN = 0, calmT = 0;
    function pick(n) { return FACE ? FACE.get(n) : null; }
    function nextIdle() {
      idleN++;
      if (api.scenes !== false && calmT > 14 && idleN % 5 === 0 && SCENES.length) return SCENES[Math.floor(Math.random() * SCENES.length)];
      return pick(IDLE[Math.floor(Math.random() * IDLE.length)]);
    }
    function drawEyes(t, dt) {
      dt = dt || 0;
      look.x += (look.tx - look.x) * 0.08; look.y += (look.ty - look.y) * 0.08;
      if (!FACE) return;
      var it, tt;
      if (G) { G.t += dt; if (G.t >= G.d) G = null; }
      if (G) { it = G.it; tt = G.t; }
      else {
        if (!cur || cur.mood !== MOOD.m || cur.k !== MOOD.k) cur = { mood: MOOD.m, k: MOOD.k, it: MOOD.it || (MOOD.m === 'calm' ? nextIdle() : (pick(MOODS[MOOD.m] || MOOD.m) || nextIdle())), t: 0 };
        cur.t += dt;
        if (MOOD.m === 'calm') { calmT += dt; if (cur.t >= cur.it.d * (cur.it.scene ? 1 : 1 + Math.floor(Math.random() * 2))) { cur.it = nextIdle(); cur.t = 0; } } else calmT = 0;
        it = cur.it; tt = cur.t;
      }
      FACE.draw(it, tt, it.scene ? 0 : look.x * 15, it.scene ? 0 : look.y * 9);
      var c2 = eye.getContext('2d'); c2.setTransform(1, 0, 0, 1, 0, 0); c2.strokeStyle = '#000'; c2.lineWidth = 6; c2.strokeRect(0, 0, eye.width, eye.height);
      eyeTex.needsUpdate = true;
    }

    var api0 = { setColor: function (n) { if (PAL[n]) { mShell.color.setHex(PAL[n]); mShell.color.convertSRGBToLinear(); } } };
    var api = { setColor: api0.setColor, setMood: function (m) { MOOD.m = m; MOOD.t = 0; MOOD.it = null; }, play: function (n) { var it = typeof n === 'number' ? (FACE && FACE.list[n]) : pick(n); if (it) { G = null; MOOD.it = it; MOOD.m = it.n; MOOD.k = (MOOD.k || 0) + 1; } return it; }, gesture: function (n) { var it = pick(GEST[n] || n); if (it) G = { it: it, t: 0, d: Math.max(1.6, Math.min(8, it.d)) }; }, talk: function () { }, gesturing: function () { return !!G; }, mood: function () { return MOOD.m; }, playing: function () { return G ? G.it.n : (cur && cur.it ? cur.it.n : ''); }, faces: FACE ? FACE.list : [], scene: scene, camera: camera, root: root, GR: GR, look: look, wheels: wheels, explode: 0, inside: true, renderer: renderer, visible: true, t: 0 };
    function resize() {
      var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize); resize();
    var last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      if (!api.visible) { last = now; return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now; api.t += dt;
      var e = api.explode;
      Object.keys(EXP).forEach(function (k) { var v = EXP[k]; GR[k].position.set(v[0] * G_SCALE * e, v[1] * G_SCALE * e, v[2] * G_SCALE * e); });
      var showIn = e > 0.002; if (showIn !== api.inside) { api.inside = showIn; inner.forEach(function (o) { o.visible = showIn; }); }
      if (api.update) api.update(dt, api.t);
      var yawT = (api.headYaw != null ? api.headYaw : look.x * 0.45), pitT = (api.headTilt != null ? api.headTilt : -look.y * 0.22);
      HP.forEach(function (h) { h.rotation.y += (yawT - h.rotation.y) * 0.08; h.rotation.x += (pitT - h.rotation.x) * 0.08; });
      tt.rotation.y = HP[0].rotation.y; if (mirTT) mirTT.rotation.y = tt.rotation.y;
      if (mirror) mirror.traverse(function (o) { if (o.name === 'hp') { o.rotation.y = HP[0].rotation.y; o.rotation.x = HP[0].rotation.x; } });
      var lift = Math.max(0, root.position.y + 53); shadow.position.set(root.position.x, -52.8, root.position.z); shadow.material.opacity = 0.9 * Math.max(0.15, 1 - lift / 70); shadow.scale.setScalar(1 + lift / 160);
      if (mirror) {
        mirror.position.set(root.position.x, -106 - root.position.y, root.position.z);
        mirror.rotation.set(-root.rotation.x, root.rotation.y, -root.rotation.z);
        Object.keys(GR).forEach(function (k) { mirGR[k].position.copy(GR[k].position); });
        mirWheels.forEach(function (w, i) { if (wheels[i]) w.rotation.x = wheels[i].rotation.x; });
      }
      drawEyes(api.t, dt);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { api.visible = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(canvas);
    api.resize = resize;
    api.exportGLB = function (cb) {
      if (!THREE.GLTFExporter) return cb(null);
      if (FACE) { FACE.draw(pick('Calm breathing') || FACE.list[0], 0, 0, 0); var c3 = eye.getContext('2d'); c3.setTransform(1, 0, 0, 1, 0, 0); c3.strokeStyle = '#000'; c3.lineWidth = 6; c3.strokeRect(0, 0, eye.width, eye.height); eyeTex.needsUpdate = true; }
      var c = root.clone(true), g = {}; KEYS.forEach(function (k, i) { g[k] = c.children[i]; g[k].position.set(0, 0, 0); });
      c.traverse(function (o) { if (o.isMesh && ((o.material && o.material.blending === THREE.AdditiveBlending) || o.userData.inner)) o.visible = false; }); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0);
      var dead = []; c.traverse(function (o) { if (!o.visible) dead.push(o); }); dead.forEach(function (o) { if (o.parent) o.parent.remove(o); });
      var w = new THREE.Group(); c.scale.setScalar(0.001 / G_SCALE); /* real size: head 84 mm wide */ w.add(c); w.updateMatrixWorld(true);
      var bb = new THREE.Box3().setFromObject(c); c.position.y = -bb.min.y;
      try {
        new THREE.GLTFExporter().parse(w, function (r) { cb(new Blob([r], { type: 'model/gltf-binary' })); }, { binary: true });
      } catch (e) { cb(null); }
    };
    return api;
  }
  /* always-on small talk: VIX keeps watching you, asking things and telling bad jokes */
  var JOKES = [
    [['listen', 'Why did the robot go on holiday?', ['bi', 'oo', 'ki']], ['proud', 'It needed to recharge.', ['zip', 'nya']]],
    [['proud', 'I tried to eat a clock once.', ['oo', 'nya', 'bi']], ['wink', 'Very time consuming.', ['ki', 'tok', 'tok']]],
    [['listen', 'Guess my favourite music.', ['dwee', 'ki']], ['proud', 'Heavy metal. Obviously.', ['vrr', 'bi']]],
    [['listen', 'Why was the robot tired after the road trip?', ['bi', 'oo', 'dwee']], ['wink', 'It had a hard drive.', ['zip', 'ki']]],
    [['happy', 'I told my wheels a joke.', ['bi', 'nya']], ['proud', 'They are still rolling.', ['ki', 'bi', 'ki']]],
    [['love', 'I asked the desk lamp out.', ['mii', 'dwee']], ['sad', 'It turned me down. Then it turned off.', ['oo', 'doo']]],
    [['listen', 'Why did the CAD model break up with the sketch?', ['bi', 'oo', 'ki', 'nya']], ['wink', 'It felt too constrained.', ['zip', 'ki']]],
    [['listen', 'Why do robots never panic?', ['dwee', 'ki']], ['proud', 'Nerves of steel.', ['bi', 'tok']]],
    [['sleepy', 'My battery and I have a lot in common.', ['oo', 'wub']], ['sleepy', 'We both need a nap at four percent.', ['oo', 'doo']]],
    [['listen', 'Parallel lines have so much in common.', ['bi', 'oo']], ['sad', 'Shame they will never meet.', ['doo', 'oo']]],
    [['proud', 'I would tell you a UDP joke.', ['oo', 'ki', 'nya']], ['wink', 'But you might not get it.', ['zip', 'ki']]],
    [['listen', 'What do you call a robot that takes the long way?', ['bi', 'dwee', 'ki']], ['happy', 'R2 detour.', ['ki', 'bi']]]
  ];
  var LAUGH = [['laughing', 'Ha ha ha!', ['ki', 'bi', 'ki', 'bi'], 'laugh'], ['cheeky', 'Get it?', ['zip', 'ki'], 'thumbs'], ['proud', 'I am here all week.', ['bi', 'nya', 'bi'], 'victory'], ['excited', 'Heh. Good one, me.', ['ki', 'ki'], 'clap'], ['sad', 'Nobody laughed. Tough crowd.', ['oo', 'doo'], 'facepalm']];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function joke() { var j = pick(JOKES); return [['thinking'].concat(j[0].slice(1, 3), ['think']), j[1].slice(0, 3).concat([pick(['shrug', 'pointR', 'thumbs'])]), pick(LAUGH)]; }
  function dur(L) { return 1500 + L[1].length * 48; }
  function chat(o) {
    var i = Math.floor(Math.random() * o.lines.length), seq = [], timer = 0, alive = 0, n = 0;
    function play(items) {
      clearTimeout(timer); seq = items.slice(); var id = ++alive;
      (function step() {
        if (id !== alive) return;
        var L = seq.shift(); if (!L) { o.api.setMood('calm'); schedule(); return; }
        o.say(L); if (o.api.talk) o.api.talk(0.5 + L[1].length * 0.045); if (L[3] && o.api.gesture) o.api.gesture(L[3]);
        timer = setTimeout(step, dur(L) + (seq.length ? 500 : 0));
      })();
    }
    function next() {
      if (!o.api.visible || document.hidden || (o.busy && o.busy())) return schedule();
      n++; play(o.jokes !== false && n % 2 === 0 ? joke() : [o.lines[i++ % o.lines.length]]);
    }
    function schedule(f) { clearTimeout(timer); timer = setTimeout(next, f || (o.gap || 3200) + Math.random() * 2400); }
    schedule(o.first || 1200);
    return { play: play, joke: function () { play(joke()); }, stop: function () { alive++; clearTimeout(timer); schedule(); }, talking: function () { return seq.length > 0; } };
  }
  function bubble(el) {
    var t = 0;
    return function (L) {
      el.querySelector('.rm').textContent = (L[2] || ['bi', 'dwee']).join('-');
      el.querySelector('.en').textContent = L[1]; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
      clearTimeout(t); t = setTimeout(function () { el.classList.remove('on'); }, dur(L) + 300);
    };
  }
  return { create: create, chat: chat, bubble: bubble, joke: joke };
})();
