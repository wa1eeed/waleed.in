'use strict';
/* waleed.in — Concept G2 motion + behaviour, site-wide.
   GSAP + ScrollTrigger + SplitText + Lenis (vendored, all optional),
   Three.js globe imported only when #globe exists, living simulations
   paused offscreen. Every element access is guarded so all pages share
   this one file; reduced motion gets complete final states. */
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;
  var lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- mobile menu ---------- */
  var menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
  if (menuBtn && mobileMenu) {
    var setMenu = function (open) {
      mobileMenu.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    menuBtn.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('open'));
    });
    $$('a', mobileMenu).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('click', function (e) {
      if (mobileMenu.classList.contains('open') &&
          !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    addEventListener('resize', function () { if (innerWidth > 900) setMenu(false); });
  }

  /* ---------- door switcher (home + partner) ---------- */
  $$('[data-door-list]').forEach(function (list) {
    var btns = $$('.path-btn', list);
    var scope = list.closest('section') || document;
    var panels = $$('[data-door-panel]', scope);
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-door');
        btns.forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        panels.forEach(function (p) {
          var on = p.getAttribute('data-door-panel') === id;
          p.classList.toggle('active', on);
          if (on && innerWidth < 900) {
            setTimeout(function () {
              p.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
            }, 60);
          }
          if (on && !reduced && window.gsap) {
            gsap.fromTo(p, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: 'power3.out' });
          }
        });
      });
    });
  });

  /* ---------- blog filter ---------- */
  var chips = $$('[data-filter]');
  if (chips.length) {
    var cards = $$('#articleGrid .article-card');
    var emptyMsg = $('#filterEmpty');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        var shown = 0;
        cards.forEach(function (card) {
          var on = f === 'all' || card.getAttribute('data-category') === f;
          card.hidden = !on;
          if (on) shown++;
        });
        if (emptyMsg) emptyMsg.classList.toggle('show', shown === 0);
      });
    });
  }

  /* ---------- word spans for scroll-fill headlines ---------- */
  function wordify(el) {
    if (!el) return [];
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) frag.appendChild(document.createTextNode(' '));
            else {
              var s = document.createElement('span');
              s.className = 'w'; s.textContent = t; frag.appendChild(s);
            }
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          walk(n);
          if (n.classList.contains('acc')) {
            $$('.w', n).forEach(function (w) { w.classList.add('acc'); });
          }
        }
      });
    };
    walk(el);
    return $$('.w', el);
  }
  var subWords = wordify($('#heroSub'));
  var stmtWords = wordify($('#statementText'));
  var fillWords = function (words, progress) {
    var n = Math.round(progress * words.length);
    words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
  };

  /* ---------- island + nav glass (works with or without GSAP) ---------- */
  var nav = $('#nav'), island = $('#island');
  var islandShown = false;
  var islandSuppressed = 0; // sections the island must not cover (capability index, footer)
  function showIsland(on) {
    if (on && islandSuppressed > 0) on = false;
    if (!island || on === islandShown) return;
    islandShown = on;
    island.style.pointerEvents = on ? 'auto' : 'none';
    if (window.gsap && !reduced) {
      gsap.to(island, { y: on ? 0 : 90, xPercent: -50, opacity: on ? 1 : 0,
        duration: .7, ease: on ? 'back.out(1.4)' : 'power2.in' });
    } else {
      island.style.opacity = on ? '1' : '0';
      island.style.transform = 'translate(-50%,' + (on ? '0' : '90px') + ')';
    }
  }
  if (island && window.gsap && !reduced) gsap.set(island, { xPercent: -50, y: 90, opacity: 0 });
  var darkSections = $$('.statement, .agent, .now-strip, .dark-hero, section.dark');
  function onScrollChrome() {
    showIsland(scrollY > innerHeight * 0.55);
    if (nav && darkSections.length) {
      var dark = darkSections.some(function (sec) {
        var r = sec.getBoundingClientRect();
        return r.top <= 70 && r.bottom >= 70;
      });
      nav.classList.toggle('dark', dark);
    }
  }
  addEventListener('scroll', onScrollChrome, { passive: true });
  onScrollChrome();
  if (island && 'IntersectionObserver' in window) {
    $$('.footer, #capabilityGroups').forEach(function (el) {
      var inside = false;
      new IntersectionObserver(function (es) {
        var now = es[0].isIntersecting;
        if (now === inside) return;
        inside = now;
        islandSuppressed += now ? 1 : -1;
        if (islandSuppressed < 0) islandSuppressed = 0;
        if (now) showIsland(false); else onScrollChrome();
      }, { threshold: 0.04 }).observe(el);
    });
  }

  /* ---------- globe: 2D dotted fallback, Three.js upgrade ---------- */
  var globeWrap = $('#globeWrap'), globeCanvas = $('#globe');
  var globeState = { mode: 'none', visible: true, arcP: 0 };
  if (globeWrap && globeCanvas) {
    new IntersectionObserver(function (e) { globeState.visible = e[0].isIntersecting; })
      .observe(globeWrap);
    initGlobe2D();
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!reduced && innerWidth >= 760 && !saveData) {
      import('/js/vendor/three.module.min.js')
        .then(function (THREE) { initGlobe3D(THREE); })
        .catch(function () { /* 2D fallback keeps running */ });
    }
  }

  function initGlobe2D() {
    var ctx = globeCanvas.getContext('2d');
    if (!ctx) return;
    var cities = [[24.71, 46.68], [25.20, 55.27], [51.51, -0.13], [50.11, 8.68],
      [30.04, 31.24], [19.08, 72.88], [1.35, 103.82], [40.71, -74.01]];
    var dots = [];
    for (var lat = -72; lat <= 78; lat += 3.1) {
      var n = Math.max(6, Math.round(84 * Math.cos(lat * Math.PI / 180)));
      for (var i = 0; i < n; i++) dots.push([lat, (i / n) * 360 - 180]);
    }
    var rot = -46.68, rotTarget = rot, W = 0, H = 0;
    function size() {
      var dpr = Math.min(devicePixelRatio || 1, 1.6);
      var r = globeCanvas.getBoundingClientRect();
      W = r.width; H = r.height;
      globeCanvas.width = W * dpr; globeCanvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function proj(la, lo, R, cx, cy) {
      var phi = la * Math.PI / 180, lam = (lo + rot) * Math.PI / 180;
      var x = Math.cos(phi) * Math.sin(lam), y = Math.sin(phi), z = Math.cos(phi) * Math.cos(lam);
      var tilt = 0.32, y2 = y * Math.cos(tilt) - z * Math.sin(tilt),
          z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return [cx + x * R, cy - y2 * R, z2];
    }
    function draw() {
      if (!W) size();
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      var R = Math.min(W, H) * 0.47, cx = W / 2, cy = H / 2, d, p, c, q;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7);
      ctx.strokeStyle = 'rgba(10,15,30,.16)'; ctx.lineWidth = 1; ctx.stroke();
      for (d = 0; d < dots.length; d++) {
        p = proj(dots[d][0], dots[d][1], R, cx, cy);
        if (p[2] <= 0.02) continue;
        ctx.beginPath(); ctx.arc(p[0], p[1], 1.5, 0, 7);
        ctx.fillStyle = 'rgba(10,15,30,' + (0.10 + p[2] * 0.34).toFixed(3) + ')';
        ctx.fill();
      }
      var home = proj(cities[0][0], cities[0][1], R, cx, cy);
      for (c = 1; c < cities.length; c++) {
        q = proj(cities[c][0], cities[c][1], R, cx, cy);
        if (q[2] < -0.25) continue;
        var mx = (home[0] + q[0]) / 2, my = (home[1] + q[1]) / 2;
        var dx = mx - cx, dy = my - cy, dl = Math.hypot(dx, dy) || 1;
        var lift = 1 + 0.52 * Math.hypot(q[0] - home[0], q[1] - home[1]) / R;
        ctx.beginPath(); ctx.moveTo(home[0], home[1]);
        ctx.quadraticCurveTo(cx + dx / dl * dl * lift, cy + dy / dl * dl * lift, q[0], q[1]);
        ctx.strokeStyle = 'rgba(185,138,47,' + (0.75 * globeState.arcP).toFixed(3) + ')';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([600]); ctx.lineDashOffset = 600 * (1 - globeState.arcP);
        ctx.stroke(); ctx.setLineDash([]);
        if (globeState.arcP > 0.85) {
          ctx.beginPath(); ctx.arc(q[0], q[1], 3, 0, 7);
          ctx.fillStyle = 'rgba(185,138,47,' + ((globeState.arcP - 0.85) / 0.15).toFixed(3) + ')';
          ctx.fill();
        }
      }
      ctx.beginPath(); ctx.arc(home[0], home[1], 5, 0, 7);
      ctx.fillStyle = '#064E3B'; ctx.fill();
      ctx.beginPath(); ctx.arc(home[0], home[1], 11, 0, 7);
      ctx.strokeStyle = 'rgba(185,138,47,.45)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    globeState.mode = '2d';
    size(); draw();
    addEventListener('resize', function () { size(); if (globeState.mode === '2d') draw(); });
    if (reduced) { globeState.arcP = 1; draw(); return; }
    var t0 = performance.now();
    (function loop(now) {
      requestAnimationFrame(loop);
      if (globeState.mode !== '2d' || !globeState.visible) return;
      globeState.arcP = Math.min(1, (now - t0) / 1900);
      rotTarget += 0.018;
      rot += (rotTarget - rot) * 0.06;
      draw();
    })(t0);
  }

  function initGlobe3D(THREE) {
    if (!globeWrap || reduced) return false;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { return false; }
    if (!renderer || !renderer.getContext()) return false;
    var MIDNIGHT = 0x0A0F1E, EMERALD_LUX = 0x064E3B, EMERALD = 0x065F46, PORCELAIN = 0xF6F4EF;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
    renderer.domElement.id = 'globe3d';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    globeWrap.appendChild(renderer.domElement);
    globeState.mode = '3d';
    if (globeCanvas) globeCanvas.style.display = 'none';

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.55, 6.4); camera.lookAt(0, 0, 0);
    var globe = new THREE.Group(); scene.add(globe);
    var R = 2.05;
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 48),
      new THREE.MeshBasicMaterial({ color: PORCELAIN })));
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.001, 48, 48),
      new THREE.MeshBasicMaterial({ color: MIDNIGHT, transparent: true, opacity: 0.05, side: THREE.BackSide })));

    var N = 3400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    var cMid = new THREE.Color(MIDNIGHT), cCh = new THREE.Color(EMERALD_LUX), tmp = new THREE.Color();
    var golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(Math.max(0, 1 - y * y)), th = golden * i;
      pos[i * 3] = Math.cos(th) * rad * R;
      pos[i * 3 + 1] = y * R;
      pos[i * 3 + 2] = Math.sin(th) * rad * R;
      tmp.copy(Math.random() < 0.06 ? cCh : cMid);
      col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
    }
    var dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    dg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    globe.add(new THREE.Points(dg, new THREE.PointsMaterial({
      size: 0.032, vertexColors: true, transparent: true, opacity: 0.62, sizeAttenuation: true })));

    function latLon(lat, lon, r) {
      var phi = (90 - lat) * Math.PI / 180, theta = (lon + 180) * Math.PI / 180;
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
    }
    var cities = [[25.20, 55.27], [51.51, -0.13], [50.11, 8.68], [30.04, 31.24],
      [19.08, 72.88], [1.35, 103.82], [40.71, -74.01]];
    var home = latLon(24.71, 46.68, R);
    globe.rotation.y = -2.25; globe.rotation.x = 0.32;
    var pulses = [];
    cities.forEach(function (c, idx) {
      var end = latLon(c[0], c[1], R);
      var mid = home.clone().add(end).multiplyScalar(0.5)
        .normalize().multiplyScalar(R * (1.18 + home.distanceTo(end) * 0.10));
      var curve = new THREE.QuadraticBezierCurve3(home, mid, end);
      var lg = new THREE.BufferGeometry().setFromPoints(curve.getPoints(72));
      globe.add(new THREE.Line(lg, new THREE.LineBasicMaterial({
        color: EMERALD_LUX, transparent: true, opacity: 0.85 })));
      var node = new THREE.Mesh(new THREE.SphereGeometry(0.020, 16, 16),
        new THREE.MeshBasicMaterial({ color: EMERALD_LUX }));
      node.position.copy(end); globe.add(node);
      var pulse = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 16),
        new THREE.MeshBasicMaterial({ color: EMERALD_LUX }));
      globe.add(pulse);
      pulses.push({ curve: curve, mesh: pulse, off: idx / cities.length });
    });
    var homeNode = new THREE.Mesh(new THREE.SphereGeometry(0.038, 20, 20),
      new THREE.MeshBasicMaterial({ color: EMERALD }));
    homeNode.position.copy(home); globe.add(homeNode);
    var homeRing = new THREE.Mesh(new THREE.RingGeometry(0.062, 0.078, 40),
      new THREE.MeshBasicMaterial({ color: EMERALD_LUX, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    homeRing.position.copy(home.clone().multiplyScalar(1.01));
    homeRing.lookAt(home.clone().multiplyScalar(2)); globe.add(homeRing);

    function resize() {
      var r = globeWrap.getBoundingClientRect();
      if (r.width < 10) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
    }
    resize(); addEventListener('resize', resize);

    var boost = 0, lastY = scrollY, tx = 0, ty = 0, cx = 0, cy = 0;
    addEventListener('scroll', function () {
      boost = Math.min(0.05, boost + Math.abs(scrollY - lastY) * 0.000012);
      lastY = scrollY;
    }, { passive: true });
    if (fine) addEventListener('pointermove', function (e) {
      tx = (e.clientX / innerWidth - .5) * 0.35;
      ty = (e.clientY / innerHeight - .5) * 0.22;
    }, { passive: true });
    var clock = new THREE.Clock();
    (function loop() {
      requestAnimationFrame(loop);
      if (!globeState.visible) return;
      var t = clock.getElapsedTime();
      boost *= 0.94;
      globe.rotation.y += 0.0016 + boost;
      cx += (tx - cx) * 0.045; cy += (ty - cy) * 0.045;
      globe.rotation.x = 0.32 + cy;
      globe.rotation.z = cx * 0.35;
      var s = 1 + Math.sin(t * 1.6) * 0.16;
      homeRing.scale.set(s, s, 1);
      homeRing.material.opacity = 0.85 - Math.sin(t * 1.6) * 0.25;
      pulses.forEach(function (p) {
        var u = (t * 0.14 + p.off) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
        var sc = 0.65 + Math.sin(u * Math.PI) * 0.65;
        p.mesh.scale.set(sc, sc, sc);
      });
      renderer.render(scene, camera);
    })();
    return true;
  }

  /* ---------- GSAP / Lenis motion ---------- */
  if (reduced || !window.gsap) {
    fillWords(subWords, 1);
    fillWords(stmtWords, 1);
    showIsland(true);
  } else {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    var lenis = null;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (!href || href.length < 2) return;
        var target = null;
        try { target = $(href); } catch (err) { target = null; }
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.4 });
        else target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    if ($('#hero')) {
      var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.from('#nav', { y: -70, opacity: 0, duration: .9 }, 0.1)
        .from('#heroName', { y: 70, opacity: 0, duration: 1.15, ease: 'power4.out' }, 0.35)
        .from('#hero .hero-meta, #hero .hero-cta', { y: 34, opacity: 0, duration: .9, stagger: .12 }, 0.75)
        .from('#globeWrap', { opacity: 0, scale: .94, duration: 1.6, ease: 'power2.out' }, 0.4);
      ScrollTrigger.create({
        trigger: '#hero', start: 'top top', end: '+=55%', scrub: .4,
        onUpdate: function (self) { fillWords(subWords, Math.max(self.progress, 0.001)); }
      });
      fillWords(subWords, 0.001);
      gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=110%', scrub: .5 } })
        .to('#heroInner', { y: -70, scale: .965, opacity: .25, ease: 'none' }, 0)
        .to('#globeWrap', { scale: 1.14, xPercent: lang === 'ar' ? 7 : -7, ease: 'none' }, 0)
        .to('.scroll-cue', { opacity: 0, ease: 'none' }, 0);
    }
    if ($('#statementText')) {
      ScrollTrigger.create({
        trigger: '#statement', start: 'top 78%', end: 'bottom 55%', scrub: .4,
        onUpdate: function (self) { fillWords(stmtWords, self.progress); }
      });
    }
    $$('.split').forEach(function (h) {
      var targets;
      if (window.SplitText) {
        targets = new SplitText(h, { type: 'words', wordsClass: 'sw' }).words;
        gsap.set(targets, { display: 'inline-block' });
      } else targets = wordify(h);
      if (!targets.length) return;
      gsap.from(targets, { yPercent: 110, opacity: 0, duration: .95, stagger: .07, ease: 'power4.out',
        scrollTrigger: { trigger: h, start: 'top 86%' } });
    });
    gsap.utils.toArray('.reveal').forEach(function (el) {
      if (el.closest('#hero')) return;
      gsap.from(el, { y: 44, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    var cards = gsap.utils.toArray('#stack .card');
    cards.forEach(function (card, i) {
      if (i === cards.length - 1) return;
      gsap.to(card, { scale: .93, opacity: .55, filter: 'brightness(.82)', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom-=120', end: 'top top+=130', scrub: .4 } });
    });
    if (window.CSS && !CSS.supports('animation-timeline: scroll()') && $('#progress')) {
      gsap.to('#progress', { scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
    }
    if (fine) $$('.magnetic').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .22,
          y: (e.clientY - r.top - r.height / 2) * .32, duration: .4, ease: 'power3.out' });
      });
      b.addEventListener('pointerleave', function () {
        gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.45)' });
      });
    });
  }

  /* ---------- living simulations (pause offscreen) ---------- */
  var visible = new Set();
  var simIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
      e.target.classList.toggle('sim-paused', !e.isIntersecting);
    });
  }, { threshold: .12 });
  $$('[data-sim], .v-sim, #termLines').forEach(function (el) { simIO.observe(el); });
  function simOn(sim) { return sim && visible.has(sim); }

  if (!reduced && fine) {
    $$('.sim.tilt').forEach(function (sim) {
      var host = sim.closest('.tile, .card, .detail-grid, .proof-card') || sim;
      host.addEventListener('pointermove', function (e) {
        var r = host.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5;
        var py = (e.clientY - r.top) / r.height - .5;
        var dirSign = lang === 'ar' ? -1 : 1;
        sim.style.transform = 'rotateX(' + (5 - py * 9).toFixed(2) + 'deg) rotateY(' +
          (dirSign * (-7 + px * 13)).toFixed(2) + 'deg) translateZ(10px)';
      });
      host.addEventListener('pointerleave', function () { sim.style.transform = ''; });
    });
  }

  var simState = new WeakMap();
  function stateFor(sim, init) {
    if (!simState.has(sim)) simState.set(sim, init);
    return simState.get(sim);
  }
  function tickTrust(sim) {
    var st = stateFor(sim, { step: 0 });
    var checks = $$('.check', sim);
    st.step++;
    if (st.step > checks.length + 2) st.step = 0;
    checks.forEach(function (c, i) { c.classList.toggle('on', i < st.step); });
  }
  var hashes = ['0x7f3a…c21e', '0x9b04…77aa', '0x51de…0f3c', '0xc8a1…92b7', '0x2e6f…d540'];
  function tickMoney(sim) {
    var st = stateFor(sim, { step: 1, hash: 0 });
    st.step = (st.step + 1) % 5;
    $$('[data-steps] .step', sim).forEach(function (s, i) {
      s.className = 'step' + (i < st.step ? ' done' : i === st.step ? ' on' : '');
    });
    $$('.cyc', sim).forEach(function (r, i) {
      r.classList.toggle('active', i === st.step % 3);
    });
    var h = $('[data-hash]', sim);
    if (h) { st.hash = (st.hash + 1) % hashes.length; h.textContent = hashes[st.hash]; }
    var bars = $$('.split-bar i', sim);
    if (bars.length === 3) {
      var flexes = [[95, 3, 2], [90, 6, 4], [93, 4, 3], [88, 8, 4]][st.step % 4];
      bars.forEach(function (b, i) { b.style.flex = flexes[i]; });
    }
  }
  function tickPlatforms(sim) {
    var st = stateFor(sim, { step: 0, truckP: 0.08 });
    st.step = (st.step + 1) % 4;
    $$('.mini', sim).forEach(function (m, i) { m.classList.toggle('active', i === st.step); });
  }
  function tickPlatformsFast(sim) {
    var st = stateFor(sim, { step: 0, truckP: 0.08 });
    var route = $('.fleet-route', sim), truck = $('.truck-dot', sim);
    if (!route || !truck || !route.getTotalLength) return;
    st.truckP += 0.006;
    if (st.truckP > 0.98) st.truckP = 0.02;
    var pt = route.getPointAtLength(route.getTotalLength() * st.truckP);
    truck.setAttribute('transform', 'translate(' + pt.x + ',' + pt.y + ')');
    var eta = $('[data-eta]', sim);
    if (eta) {
      var mins = Math.max(4, Math.round(42 * (1 - st.truckP)));
      eta.textContent = lang === 'ar' ? 'الوصول خلال ' + mins + ' دقيقة' : 'ETA ' + mins + ' min';
    }
  }
  function tickAgenticFast(sim) {
    var st = stateFor(sim, { t: 0 });
    st.t += 0.55;
    $$('.run-meter', sim).forEach(function (m, i) {
      m.style.width = (46 + Math.sin(st.t + i * 1.7) * 30) + '%';
    });
  }
  function tickProject(sim) {
    var rows = $$('.cyc', sim);
    if (!rows.length) return;
    var cur = -1;
    rows.forEach(function (r, i) { if (r.classList.contains('active')) cur = i; });
    rows.forEach(function (r, i) { r.classList.toggle('active', i === (cur + 1) % rows.length); });
  }
  var slowTicks = { trust: tickTrust, money: tickMoney, platforms: tickPlatforms, project: tickProject };
  var fastTicks = { platforms: tickPlatformsFast, agentic: tickAgenticFast };

  if (reduced) {
    $$('[data-sim="trust"] .check').forEach(function (c) { c.classList.add('on'); });
    $$('[data-sim="money"] [data-steps] .step').forEach(function (s) { s.className = 'step done'; });
    $$('[data-sim="platforms"]').forEach(function (sim) {
      var st = stateFor(sim, { step: 0, truckP: 0.72 });
      st.truckP = 0.72; tickPlatformsFast(sim);
    });
  } else {
    setInterval(function () {
      $$('[data-sim]').forEach(function (sim) {
        if (!simOn(sim)) return;
        var fn = slowTicks[sim.getAttribute('data-sim')];
        if (fn) fn(sim);
      });
    }, 1150);
    setInterval(function () {
      $$('[data-sim]').forEach(function (sim) {
        if (!simOn(sim)) return;
        var fn = fastTicks[sim.getAttribute('data-sim')];
        if (fn) fn(sim);
      });
    }, 90);
  }

  /* ---------- agent terminal typing (home teaser) ---------- */
  var termEl = $('#termLines');
  if (termEl && !reduced) {
    var lines = $$('.term-line', termEl).map(function (d) { return d.textContent; });
    var termIdx = 0;
    var typeTerm = function () {
      if (!visible.has(termEl)) { setTimeout(typeTerm, 700); return; }
      if (termIdx >= lines.length) {
        setTimeout(function () { termIdx = 0; termEl.innerHTML = ''; typeTerm(); }, 5200);
        return;
      }
      var div = document.createElement('div');
      div.className = 'term-line';
      termEl.appendChild(div);
      var full = lines[termIdx], i = 0;
      (function typeChar() {
        i += 2;
        if (i >= full.length) {
          div.textContent = full; termIdx++;
          setTimeout(typeTerm, 620); return;
        }
        div.textContent = full.slice(0, i);
        setTimeout(typeChar, 26);
      })();
    };
    termEl.innerHTML = '';
    typeTerm();
  }

  /* ---------- QR card 3D tilt ---------- */
  var qrCard = $('#qrCard');
  if (qrCard && !reduced && fine) {
    qrCard.addEventListener('pointermove', function (e) {
      var r = qrCard.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5;
      var py = (e.clientY - r.top) / r.height - .5;
      qrCard.style.transform = 'rotateX(' + (-py * 10).toFixed(2) + 'deg) rotateY(' +
        (px * 12).toFixed(2) + 'deg) translateZ(8px)';
    });
    qrCard.addEventListener('pointerleave', function () { qrCard.style.transform = ''; });
  }

  /* ---------- shared fetch helper ---------- */
  function postJSON(url, payload) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) {
          var err = new Error((data && (data.error || data.message)) || ('HTTP ' + res.status));
          err.data = data;
          throw err;
        }
        return data || {};
      });
    });
  }
  function setStatus(el, kind, text) {
    if (!el) return;
    el.className = 'form-status show ' + kind;
    el.textContent = text;
  }
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- fit checker (partner) ---------- */
  var fitForm = $('#fitForm');
  if (fitForm) {
    var fitBox = $('#fitBox'), fitText = $('#fitText'), fitBtn = $('#fitBtn');
    var fitStatus = $('#fitStatus'), fitResult = $('#fitResult');
    fitForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (fitText.value || '').trim();
      if (text.length < 20) { fitText.focus(); return; }
      fitBtn.disabled = true;
      setStatus(fitStatus, 'ok', fitBox.getAttribute('data-checking'));
      fitResult.className = 'fit-result';
      fitResult.innerHTML = '';
      postJSON('/api/fit', { text: text, lang: lang }).then(function (data) {
        fitBtn.disabled = false;
        fitStatus.className = 'form-status';
        var matches = Array.isArray(data.matches) ? data.matches : [];
        var profile = data.tailoredProfile || data.profile || data.summary || data.answer || '';
        var intent = data.intent || data.door || 'collaboration';
        var html = '';
        if (matches.length) {
          html += '<h4>' + escHtml(fitBox.getAttribute('data-matches')) + '</h4><ul class="match-list">' +
            matches.map(function (m) {
              if (typeof m === 'string') return '<li><span>' + escHtml(m) + '</span></li>';
              var name = m.name || m.title || m.capability || m.project || '';
              var reason = m.reason || m.why || m.description || '';
              var score = (m.score != null) ? '<span class="score">' + escHtml(m.score) + '</span>' : '';
              return '<li>' + score + '<span><b>' + escHtml(name) + '</b>' +
                (reason ? ': ' + escHtml(reason) : '') + '</span></li>';
            }).join('') + '</ul>';
        }
        if (profile) {
          html += '<h4 style="margin-top:26px">' + escHtml(fitBox.getAttribute('data-profile')) + '</h4>';
          if (typeof profile === 'object') {
            html += '<div class="fit-profile"><p><b>' + escHtml(profile.headline || '') + '</b></p><ul>' +
              (profile.points || []).map(function (p) { return '<li>' + escHtml(p) + '</li>'; }).join('') + '</ul></div>';
          } else html += '<p class="fit-profile">' + escHtml(profile) + '</p>';
        }
        if (Array.isArray(data.openQuestions) && data.openQuestions.length) {
          html += '<h4 style="margin-top:26px">' + escHtml(fitBox.getAttribute('data-questions') || '') + '</h4><ul class="match-list">' +
            data.openQuestions.map(function (q) { return '<li><span>' + escHtml(q) + '</span></li>'; }).join('') + '</ul>';
        }
        if (data.summary) html += '<p class="fit-profile">' + escHtml(data.summary) + '</p>';
        if (!html) html = '<p class="fit-profile">' + escHtml(fitBox.getAttribute('data-error')) + '</p>';
        html += '<a class="btn btn-tint magnetic" href="/' + lang + '/contact/?intent=' +
          encodeURIComponent(intent) + '">' + escHtml(fitBox.getAttribute('data-cta')) + '</a>';
        fitResult.innerHTML = html;
        fitResult.className = 'fit-result show';
      }).catch(function () {
        fitBtn.disabled = false;
        setStatus(fitStatus, 'err', fitBox.getAttribute('data-error'));
      });
    });
  }

  /* ---------- agent chat: full-window overlay ---------- */
  var agentForm = $('#agentForm');
  if (agentForm) {
    var chatShell = $('#chatShell'), chatLog = $('#chatLog'), agentInput = $('#agentInput');
    var agentBtn = $('#agentBtn'), suggestRow = $('#suggestRow');
    var handoffRow = $('#handoffRow'), handoffBtn = $('#handoffBtn');
    var openBtn = $('#openChatBtn'), closeBtn = $('#closeChatBtn');
    var asked = {};
    var scrollChat = function () {
      requestAnimationFrame(function () {
        chatLog.scrollTo({ top: chatLog.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
      });
    };
    var openChat = function () {
      chatShell.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        chatShell.classList.add('open');
        document.body.classList.add('chat-open');
        scrollChat();
        if (matchMedia('(min-width: 761px)').matches) agentInput.focus();
        else closeBtn.focus();
      }); });
    };
    var closeChat = function () {
      chatShell.classList.remove('open');
      document.body.classList.remove('chat-open');
      setTimeout(function () { chatShell.hidden = true; }, reduced ? 0 : 340);
      if (openBtn) openBtn.focus();
    };
    if (openBtn) openBtn.addEventListener('click', openChat);
    if (closeBtn) closeBtn.addEventListener('click', closeChat);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !chatShell.hidden) closeChat();
    });
    if (window.visualViewport) {
      var fitViewport = function () {
        if (chatShell.hidden) return;
        var vv = window.visualViewport;
        if (vv.height < window.innerHeight * 0.85) {
          chatShell.style.height = vv.height + 'px';
          chatShell.style.top = vv.offsetTop + 'px';
        } else { chatShell.style.height = ''; chatShell.style.top = ''; }
      };
      window.visualViewport.addEventListener('resize', fitViewport);
      window.visualViewport.addEventListener('scroll', fitViewport);
    }
    var addMsg = function (kind, text) {
      var div = document.createElement('div');
      div.className = 'msg ' + kind;
      if (kind.indexOf('thinking') > -1) {
        div.setAttribute('aria-label', text);
        div.innerHTML = '<span class="tdot"></span><span class="tdot"></span><span class="tdot"></span>';
      } else div.textContent = text;
      chatLog.appendChild(div);
      scrollChat();
      return div;
    };
    var bindChip = function (b) {
      b.addEventListener('click', function () {
        var q = b.getAttribute('data-suggest');
        b.classList.add('leaving');
        setTimeout(function () { b.remove(); }, reduced ? 0 : 260);
        ask(q);
      });
    };
    var ask = function (message) {
      if (!message) return;
      asked[message] = true;
      addMsg('user-msg', message);
      agentInput.value = '';
      agentBtn.disabled = true;
      var thinking = addMsg('agent-msg thinking', chatShell.getAttribute('data-thinking'));
      postJSON('/api/agent', { message: message, lang: lang }).then(function (data) {
        thinking.remove();
        agentBtn.disabled = false;
        addMsg('agent-msg', data.answer || data.reply || data.message || chatShell.getAttribute('data-error'));
        if (Array.isArray(data.suggestions) && suggestRow) {
          suggestRow.innerHTML = '';
          data.suggestions.filter(function (q) { return !asked[q]; }).slice(0, 4).forEach(function (q) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'suggest-chip';
            b.setAttribute('data-suggest', q); b.textContent = q;
            bindChip(b);
            suggestRow.appendChild(b);
          });
        }
        if (data.intent && handoffRow && handoffBtn) {
          handoffBtn.href = '/' + lang + '/contact/?intent=' + encodeURIComponent(data.intent);
          handoffRow.classList.add('show');
        }
        scrollChat();
      }).catch(function () {
        thinking.remove();
        agentBtn.disabled = false;
        addMsg('agent-msg', chatShell.getAttribute('data-error'));
      });
    };
    agentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      ask((agentInput.value || '').trim());
    });
    if (suggestRow) $$('[data-suggest]', suggestRow).forEach(bindChip);
  }


  /* ---------- auto-tracked share links ----------
     Clicking any share button asks the server for the tracked short
     link for this page + channel, then shares that. Copy puts the
     short link on the clipboard. UTM hrefs remain the fallback. */
  $$('[data-share-row]').forEach(function (row) {
    var path = row.getAttribute('data-share-path') || location.pathname;
    var title = row.getAttribute('data-share-title') || document.title;
    $$('[data-share-channel]', row).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var channel = btn.getAttribute('data-share-channel');
        e.preventDefault();
        postJSON('/api/share', { path: path, channel: channel }).then(function (r) {
          var url = r.url;
          if (channel === 'copy') {
            var done = function () { var old = btn.textContent; btn.textContent = row.getAttribute('data-copied') || 'Copied'; setTimeout(function () { btn.textContent = old; }, 1800); };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done);
            else done();
            return;
          }
          var target = channel === 'x' ? 'https://x.com/intent/post?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url)
            : channel === 'linkedin' ? 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)
            : 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
          window.open(target, '_blank', 'noopener');
        }).catch(function () {
          if (btn.href) window.open(btn.href, '_blank', 'noopener');
        });
      });
    });
  });

  /* ---------- classified contact form ---------- */
  var contactForm = $('#contactForm');
  if (contactForm) {
    var contactBox = $('#contactBox'), contactBtn = $('#contactBtn');
    var contactStatus = $('#contactStatus');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(contactForm);
      var payload = {
        intent: fd.get('intent') || 'collaboration',
        name: (fd.get('name') || '').toString().trim(),
        org: (fd.get('org') || '').toString().trim(),
        email: (fd.get('email') || '').toString().trim(),
        phone: (fd.get('phone') || '').toString().trim(),
        message: (fd.get('message') || '').toString().trim(),
        lang: lang,
        website: (fd.get('website') || '').toString(),
        utm: Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_term','utm_content']
          .map(k => [k, new URLSearchParams(location.search).get(k) || '']).filter(([, v]) => v)),
        referrerHost: document.referrer ? new URL(document.referrer).hostname : '',
        pagePath: location.pathname
      };
      if (!payload.name || !payload.email || payload.message.length < 10) {
        setStatus(contactStatus, 'err', contactBox.getAttribute('data-error'));
        return;
      }
      contactBtn.disabled = true;
      setStatus(contactStatus, 'ok', contactBox.getAttribute('data-sending'));
      postJSON('/api/contact', payload).then(function (data) {
        contactBtn.disabled = false;
        var ref = data.ref || data.reference || data.id || '';
        setStatus(contactStatus, 'ok',
          contactBox.getAttribute('data-success') + (ref ? ' ' + ref : ''));
        contactForm.reset();
      }).catch(function (err) {
        contactBtn.disabled = false;
        var msg = contactBox.getAttribute('data-error');
        if (err && err.data && Array.isArray(err.data.errors) && err.data.errors.length) {
          msg = err.data.errors.join(' ');
        } else if (err && err.message && !/^HTTP/.test(err.message)) {
          msg = err.message;
        }
        setStatus(contactStatus, 'err', msg);
      });
    });
  }
})();
