import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PALETTE = ['#00f0ff', '#ff2bd6', '#8b5cff', '#ffd84d', '#39ff88'];

function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.25, 'rgba(255,255,255,.8)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** Interactive neon 3D background: wireframe core, orbit rings and a particle galaxy that follow the pointer. */
export default function Hero3D() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    const mobile = window.innerWidth < 768;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05040a, 0.045);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 0, 14);

    const world = new THREE.Group();
    scene.add(world);

    // Core: glowing wireframe icosahedron with a darker solid inside
    const core = new THREE.Group();
    const ico = new THREE.IcosahedronGeometry(2.6, 1);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(ico), new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.9 }));
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(2.3, 0), new THREE.MeshBasicMaterial({ color: 0x8b5cff, wireframe: true, transparent: true, opacity: 0.35 }));
    const solid = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), new THREE.MeshBasicMaterial({ color: 0x0b0716, transparent: true, opacity: 0.85 }));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: 0x8b5cff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.set(13, 13, 1);
    core.add(halo, solid, inner, edges);
    world.add(core);

    // Orbit rings
    const rings = [
      [3.9, 0x00f0ff, 1.1, 0.2], [4.6, 0xff2bd6, -0.6, 1.2], [5.4, 0xffd84d, 0.4, -0.7],
    ].map(([r, c, rx, ry]) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 8, 160), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.7 }));
      m.rotation.set(rx, ry, 0);
      world.add(m);
      return m;
    });

    // Satellites riding the rings
    const sats = rings.map((ring, i) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: ring.material.color, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.scale.set(0.9, 0.9, 1);
      ring.add(s);
      return { s, r: ring.geometry.parameters.radius, speed: 0.5 + i * 0.25, off: i * 2 };
    });

    // Particle galaxy
    const N = mobile ? 700 : 1800;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const rad = 6 + Math.random() * 22;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th) * 0.6;
      pos[i * 3 + 2] = rad * Math.cos(ph) - 6;
      c.set(PALETTE[i % PALETTE.length]);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const stars = new THREE.Points(pg, new THREE.PointsMaterial({ size: mobile ? 0.16 : 0.13, map: dotTexture(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(stars);

    // Layout: core sits right of the headline on desktop, centred behind content on phones
    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const wide = w >= 1024;
      // On phones the avatar sits near the top (~240px), so lift the core behind it.
      const half = 14 * Math.tan((55 / 2) * Math.PI / 180);
      world.position.set(wide ? 5.2 : 0, wide ? 0 : ((h / 2 - 240) / (h / 2)) * half, 0);
      world.scale.setScalar(wide ? 1 : w < 500 ? 0.62 : 0.8);
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      const p = e.touches ? e.touches[0] : e;
      mouse.tx = (p.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (p.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true, raf = 0, t0 = performance.now();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }, { threshold: 0 });
    io.observe(el);

    const edgeCol = new THREE.Color();
    function frame(t) {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const s = window.scrollY / window.innerHeight;
      core.rotation.x = t * 0.18 + mouse.y * 0.5;
      core.rotation.y = t * 0.25 + mouse.x * 0.7;
      inner.rotation.y = -t * 0.4;
      edgeCol.setHSL((0.5 + Math.sin(t * 0.25) * 0.18 + 1) % 1, 1, 0.55);
      edges.material.color.copy(edgeCol);
      halo.material.opacity = 0.45 + Math.sin(t * 1.6) * 0.12;
      rings.forEach((r, i) => { r.rotation.z = t * (0.15 + i * 0.07) * (i % 2 ? -1 : 1); });
      sats.forEach(({ s: sp, r, speed, off }) => { const a = t * speed + off; sp.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); });
      stars.rotation.y = t * 0.02 + mouse.x * 0.08;
      stars.rotation.x = mouse.y * 0.05;
      camera.position.x += (mouse.x * 1.4 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.9 - camera.position.y) * 0.04;
      camera.position.z = 14 + s * 6;
      camera.lookAt(0, 0, 0);
      world.rotation.x = s * 0.6;
      renderer.render(scene, camera);
    }
    function loop() {
      raf = 0;
      if (!visible || document.hidden) return;
      frame((performance.now() - t0) / 1000);
      if (!still) raf = requestAnimationFrame(loop);
    }
    const onVis = () => { if (!document.hidden && !raf) loop(); };
    document.addEventListener('visibilitychange', onVis);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={host} className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" aria-hidden="true" />;
}
