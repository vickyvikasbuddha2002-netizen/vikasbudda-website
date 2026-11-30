/* Hydration Puck viewer. Loaded only when needed (near view on desktop, on tap on phones).
   Splits the NX model into its separate solids so the page can explode it as you scroll,
   and cuts a section through it with a clipping plane; cut faces show in terracotta.
   Reads its state from the canvas: data-orbit="θdeg φdeg", data-explode="0..1", data-cut="0..1". */
window.Puck3D = function (cv) {
  if (!cv || !window.THREE || !THREE.GLTFLoader) return null;
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: !!cv.dataset.capture }); } catch (e) { return null; }
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.5;
  renderer.setClearColor(0x000000, 0); renderer.localClippingEnabled = true;
  var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 5, 5000);
  (function () {
    var es = new THREE.Scene();
    es.add(new THREE.Mesh(new THREE.BoxGeometry(2000, 1400, 2000), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.03, 0.03, 0.035), side: THREE.BackSide })));
    function panel(w, h, x, y, z, c, rx, ry) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0); es.add(m); }
    panel(1000, 800, 0, 690, 100, new THREE.Color(9, 9, 9.3), Math.PI / 2, 0);
    panel(260, 1100, -990, 200, 260, new THREE.Color(7, 7, 7.2), 0, Math.PI / 2);
    panel(260, 1100, 990, 200, 260, new THREE.Color(5, 5, 5.2), 0, -Math.PI / 2);
    panel(500, 900, -700, 200, -900, new THREE.Color(2.6, 1.4, 0.7), 0, Math.PI / 4);
    panel(1400, 220, 0, 300, 990, new THREE.Color(2.2, 2.2, 2.3), 0, Math.PI);
    try { var pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.04).texture; pm.dispose(); } catch (e) {}
  })();
  scene.add(new THREE.HemisphereLight(0xfff1e6, 0x070504, 0.55));
  var key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(-240, 520, 420); scene.add(key);
  var rim = new THREE.PointLight(0xff8a50, 2.2, 900, 1.5); rim.position.set(120, 140, -220); scene.add(rim);

  var plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e5);
  var capMat = new THREE.MeshBasicMaterial({ color: 0xc0582a, side: THREE.BackSide, clippingPlanes: [plane] });
  var parts = [], mats = [], model = null, mirror = null, R = 70, H = 0, zMin = 0, zMax = 0;
  var cur = { th: 45, ph: 62, e: 0, c: 0 }, userTh = 0, drag = null, ready = false;

  /* split one geometry into its connected solids (welded by position) */
  function split(geo) {
    var pos = geo.attributes.position, idx = geo.index.array, n = pos.count, map = new Map(), weld = new Int32Array(n);
    for (var i = 0; i < n; i++) { var k = Math.round(pos.getX(i) * 1000) + ',' + Math.round(pos.getY(i) * 1000) + ',' + Math.round(pos.getZ(i) * 1000); if (!map.has(k)) map.set(k, map.size); weld[i] = map.get(k); }
    var par = new Int32Array(map.size); for (i = 0; i < par.length; i++) par[i] = i;
    function f(x) { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }
    for (var t = 0; t < idx.length; t += 3) { var a = f(weld[idx[t]]), b = f(weld[idx[t + 1]]), c = f(weld[idx[t + 2]]); par[b] = a; par[f(c)] = a; }
    var groups = new Map();
    for (t = 0; t < idx.length; t += 3) { var r = f(weld[idx[t]]); if (!groups.has(r)) groups.set(r, []); var gl = groups.get(r); gl.push(idx[t], idx[t + 1], idx[t + 2]); }
    var out = [];
    groups.forEach(function (list) {
      var g = new THREE.BufferGeometry(); for (var name in geo.attributes) g.setAttribute(name, geo.attributes[name]); g.setIndex(list);
      var bb = new THREE.Box3(), v = new THREE.Vector3(); for (var j = 0; j < list.length; j++) bb.expandByPoint(v.fromBufferAttribute(pos, list[j]));
      g.boundingBox = bb; g.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); out.push(g);
    });
    return out;
  }

  new THREE.GLTFLoader().load(cv.getAttribute('data-src'), function (g) {
    var root = g.scene; root.updateMatrixWorld(true);
    var group = new THREE.Group(), meshes = [];
    root.traverse(function (o) { if (o.isMesh) meshes.push(o); });
    meshes.forEach(function (m) {
      if (mats.indexOf(m.material) < 0) { mats.push(m.material); m.material.envMapIntensity = 2; m.material.clippingPlanes = [plane]; }
      var geos = m.geometry.index && m.geometry.attributes.position.count > 2000 ? split(m.geometry) : [m.geometry];
      geos.forEach(function (gg) {
        if (!gg.boundingBox) gg.computeBoundingBox();
        var mesh = new THREE.Mesh(gg, m.material); mesh.applyMatrix4(m.matrixWorld);
        var tris = (gg.index ? gg.index.count : gg.attributes.position.count) / 3;
        if (tris > 20) { var cap = new THREE.Mesh(gg, capMat); cap.visible = false; mesh.add(cap); }
        parts.push({ mesh: mesh, tris: tris, base: mesh.position.clone(), idx: group.children.length }); group.add(mesh);
      });
    });
    var b = new THREE.Box3().setFromObject(group), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    group.position.set(-c.x, -b.min.y, -c.z); group.updateMatrixWorld(true);
    R = Math.max(s.x, s.z) / 2; H = s.y;
    /* explode directions: lid up, front parts forward, side parts out */
    parts.sort(function (p, q) { return q.tris - p.tris; });
    var body = new THREE.Box3().setFromObject(parts[0].mesh);
    parts.forEach(function (p, i) {
      var pb = new THREE.Box3().setFromObject(p.mesh), pc = pb.getCenter(new THREE.Vector3()), d = new THREE.Vector3();
      if (i === 0) d.set(0, 0, 0);
      else if (pb.max.y > body.max.y + 1) d.set(0, 34 * Math.min(1, (pb.max.y - body.max.y) / Math.max(1, b.max.y - body.max.y)) + 4, 0);
      else if (pc.x > body.max.x - 5) d.set(12 + (pb.max.x - body.max.x) * 3, 0, 0);
      else if (pc.x < body.min.x + 5) d.set(-(12 + (body.min.x - pb.min.x) * 3) - (i % 3) * 3, 0, 0);
      p.dir = d;
    });
    zMin = b.min.z - c.z; zMax = b.max.z - c.z;
    model = new THREE.Group(); model.add(group); scene.add(model);
    mirror = model.clone(true);
    mirror.traverse(function (o) { if (o.isMesh) { if (o.material === capMat) { o.visible = false; return; } var m = o.material.clone(); m.transparent = true; m.opacity = 0.18; m.depthWrite = false; m.side = THREE.DoubleSide; m.clippingPlanes = []; o.material = m; o.renderOrder = -1; } });
    mirror.scale.y = -1; scene.add(mirror);
    ready = true; cv.classList.add('ready'); cv.dispatchEvent(new CustomEvent('puckready'));
  });

  cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, th: userTh, id: e.pointerId }; });
  cv.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 6 && !drag.cap) { drag.cap = true; try { cv.setPointerCapture(drag.id); } catch (er) {} } if (drag.cap) userTh = drag.th - dx * 0.45; });
  ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drag = null; }); });

  var vis = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { rootMargin: '200px' }).observe(cv);
  var w0 = 0, h0 = 0;
  function num(v, d) { v = parseFloat(v); return isNaN(v) ? d : v; }
  function frame() {
    requestAnimationFrame(frame);
    if (!vis || !ready) return;
    var w = cv.clientWidth, h = cv.clientHeight;
    if (w !== w0 || h !== h0) { w0 = w; h0 = h; renderer.setSize(w, h, false); camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix(); }
    var o = (cv.dataset.orbit || '').match(/(-?[\d.]+)deg\s+(-?[\d.]+)deg/), tTh = o ? +o[1] : 45, tPh = o ? +o[2] : 62;
    var tC = num(cv.dataset.cut, 0), tE = tC > 0 ? 0 : num(cv.dataset.explode, 0);
    if (tC > 0) { tTh = 22; tPh = 58; }
    var k = RM ? 1 : 0.16;
    cur.th += (tTh + userTh - cur.th) * (RM ? 1 : 0.08); cur.ph += (tPh - cur.ph) * (RM ? 1 : 0.08);
    cur.e += (tE - cur.e) * k; cur.c += (tC - cur.c) * k;
    parts.forEach(function (p) { p.mesh.position.copy(p.base).addScaledVector(p.dir, cur.e); });
    var cutting = cur.c > 0.004;
    plane.constant = cutting ? zMax - cur.c * (zMax - zMin) * 0.8 : 1e5;
    mats.forEach(function (m) { var s = cutting ? THREE.FrontSide : THREE.DoubleSide; if (m.side !== s) { m.side = s; m.needsUpdate = true; } });
    parts.forEach(function (p) { if (p.mesh.children[0]) p.mesh.children[0].visible = cutting; });
    if (mirror) mirror.visible = !cutting;
    if (mirror && !cutting) { var mg = mirror.children[0]; parts.forEach(function (p) { var mm = mg.children[p.idx]; if (mm) mm.position.copy(p.mesh.position); }); }
    var th = cur.th * Math.PI / 180, ph = Math.min(84, Math.max(30, cur.ph)) * Math.PI / 180;
    var d = (R * 1.7 + cur.e * 26) / Math.tan(13 * Math.PI / 180) / Math.min(1, camera.aspect * 1.25), cy = H * 0.05 + cur.e * 12;
    camera.position.set(Math.sin(th) * Math.sin(ph) * d, cy + Math.cos(ph) * d, Math.cos(th) * Math.sin(ph) * d);
    camera.lookAt(0, cy, 0);
    renderer.render(scene, camera);
  }
  frame();
  return { renderer: renderer };
};
