/* waleed.in hero globe — Concept G2, as an ES module.
   Real 3D (Three.js): dotted sphere with depth, emerald arcs
   Riyadh -> 7 cities, travelling pulses, scroll acceleration and
   pointer parallax. Pauses offscreen / hidden tab, DPR capped,
   reduced motion renders one static frame, and any WebGL failure
   leaves the existing fallback (e.g. #globe canvas) untouched.
   Mounts only when #globeWrap exists. */
import * as THREE from '/js/vendor/three.module.min.js';

function initGlobe() {
  const wrap = document.getElementById('globeWrap');
  if (!wrap) return false;
  const fallback = document.getElementById('globe');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const onDark = !!wrap.closest('.dark, .band-ink, .statement, .agent');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    if (!renderer.getContext()) return false;
  } catch (e) {
    return false; /* leave fallback in place */
  }

  const MIDNIGHT = 0x0a0f1e;
  const INK2 = 0x05080f;
  const EMERALD_LUX = 0xb98a2f;
  const EMERALD_LUX_LIGHT = 0xd9a94a;
  const EMERALD = 0x0e9f7a;
  const PORCELAIN = 0xf6f4ef;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.domElement.id = 'globe3d';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.55, 6.4);
  camera.lookAt(0, 0, 0);
  const globe = new THREE.Group();
  scene.add(globe);
  const R = 2.05;

  /* occluder: solid core hides back-side dots, gives real depth */
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.985, 48, 48),
    new THREE.MeshBasicMaterial({ color: onDark ? INK2 : PORCELAIN })
  );
  globe.add(core);
  /* rim */
  const rim = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.001, 48, 48),
    new THREE.MeshBasicMaterial({
      color: onDark ? PORCELAIN : MIDNIGHT,
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide,
    })
  );
  globe.add(rim);

  /* dotted sphere (fibonacci) */
  const N = 3400;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const cDot = new THREE.Color(onDark ? PORCELAIN : MIDNIGHT);
  const cCh = new THREE.Color(onDark ? EMERALD_LUX_LIGHT : EMERALD_LUX);
  const tmp = new THREE.Color();
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    pos[i * 3] = Math.cos(th) * rad * R;
    pos[i * 3 + 1] = y * R;
    pos[i * 3 + 2] = Math.sin(th) * rad * R;
    tmp.copy(Math.random() < 0.06 ? cCh : cDot);
    col[i * 3] = tmp.r;
    col[i * 3 + 1] = tmp.g;
    col[i * 3 + 2] = tmp.b;
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const dots = new THREE.Points(
    dg,
    new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      sizeAttenuation: true,
    })
  );
  globe.add(dots);

  function latLon(lat, lon, r) {
    const phi = ((90 - lat) * Math.PI) / 180;
    const theta = ((lon + 180) * Math.PI) / 180;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
  }

  const cities = [
    ['Dubai', 25.2, 55.27],
    ['London', 51.51, -0.13],
    ['Frankfurt', 50.11, 8.68],
    ['Cairo', 30.04, 31.24],
    ['Mumbai', 19.08, 72.88],
    ['Singapore', 1.35, 103.82],
    ['New York', 40.71, -74.01],
  ];
  const home = latLon(24.71, 46.68, R); /* Riyadh */
  /* orient Riyadh toward viewer-left */
  globe.rotation.y = -2.25;
  globe.rotation.x = 0.32;

  const pulses = [];
  cities.forEach(function (c, idx) {
    const end = latLon(c[1], c[2], R);
    const mid = home
      .clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(R * (1.18 + home.distanceTo(end) * 0.1));
    const curve = new THREE.QuadraticBezierCurve3(home, mid, end);
    const lg = new THREE.BufferGeometry().setFromPoints(curve.getPoints(72));
    const line = new THREE.Line(
      lg,
      new THREE.LineBasicMaterial({
        color: onDark ? EMERALD_LUX_LIGHT : EMERALD_LUX,
        transparent: true,
        opacity: 0.85,
      })
    );
    globe.add(line);
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 16, 16),
      new THREE.MeshBasicMaterial({ color: onDark ? EMERALD_LUX_LIGHT : EMERALD_LUX })
    );
    node.position.copy(end);
    globe.add(node);
    const pulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 16, 16),
      new THREE.MeshBasicMaterial({ color: onDark ? EMERALD_LUX_LIGHT : EMERALD_LUX })
    );
    globe.add(pulse);
    pulses.push({ curve: curve, mesh: pulse, off: idx / cities.length });
  });

  const homeNode = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 20, 20),
    new THREE.MeshBasicMaterial({ color: EMERALD })
  );
  homeNode.position.copy(home);
  globe.add(homeNode);
  const homeRing = new THREE.Mesh(
    new THREE.RingGeometry(0.062, 0.078, 40),
    new THREE.MeshBasicMaterial({
      color: EMERALD_LUX,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
    })
  );
  homeRing.position.copy(home.clone().multiplyScalar(1.01));
  homeRing.lookAt(home.clone().multiplyScalar(2));
  globe.add(homeRing);

  function resize() {
    const r = wrap.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return false;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    return true;
  }

  function placePulses(t) {
    pulses.forEach(function (p) {
      const u = (t * 0.14 + p.off) % 1;
      p.mesh.position.copy(p.curve.getPoint(u));
      const sc = 0.65 + Math.sin(u * Math.PI) * 0.65;
      p.mesh.scale.set(sc, sc, sc);
    });
  }

  function renderFrame(t) {
    const s = 1 + Math.sin(t * 1.6) * 0.16;
    homeRing.scale.set(s, s, 1);
    homeRing.material.opacity = 0.85 - Math.sin(t * 1.6) * 0.25;
    placePulses(t);
    renderer.render(scene, camera);
  }

  if (!resize()) {
    /* wrap not laid out yet: retry once on next frame, else keep fallback */
    requestAnimationFrame(function () {
      if (resize()) finishInit();
      else {
        renderer.domElement.remove();
        renderer.dispose();
      }
    });
    return true;
  }
  finishInit();
  return true;

  function finishInit() {
    /* first successful frame: only now retire the fallback */
    try {
      renderFrame(0.9);
    } catch (e) {
      renderer.domElement.remove();
      renderer.dispose();
      return;
    }
    if (fallback) fallback.style.display = 'none';

    if (reduced) {
      /* one static frame; re-render on resize only */
      window.addEventListener('resize', function () {
        if (resize()) renderFrame(0.9);
      });
      return;
    }

    let visible = true;
    let raf = null;
    let boost = 0;
    let lastY = window.scrollY || 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const clock = new THREE.Clock();

    function scrollProgress() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, (window.scrollY || 0) / max) : 0;
    }

    function loop() {
      raf = null;
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      boost *= 0.94;
      /* base spin + scroll-velocity boost + gentle scroll-progress lift */
      globe.rotation.y += 0.0016 + boost + scrollProgress() * 0.0012;
      cx += (tx - cx) * 0.045;
      cy += (ty - cy) * 0.045;
      globe.rotation.x = 0.32 + cy;
      globe.rotation.z = cx * 0.35;
      renderFrame(t);
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (raf === null && visible && !document.hidden) {
        clock.getDelta(); /* avoid a time jump after pausing */
        raf = requestAnimationFrame(loop);
      }
    }
    function stop() {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      }).observe(wrap);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });
    window.addEventListener(
      'scroll',
      function () {
        const y = window.scrollY || 0;
        boost = Math.min(0.05, boost + Math.abs(y - lastY) * 0.000012);
        lastY = y;
      },
      { passive: true }
    );
    window.addEventListener('resize', function () {
      if (resize() && !visible) renderFrame(clock.getElapsedTime());
    });
    if (fine) {
      window.addEventListener(
        'pointermove',
        function (e) {
          tx = (e.clientX / window.innerWidth - 0.5) * 0.35;
          ty = (e.clientY / window.innerHeight - 0.5) * 0.22;
        },
        { passive: true }
      );
    }
    start();
  }
}

try {
  initGlobe();
} catch (e) {
  /* WebGL unavailable: fallback stays, page unaffected */
}
