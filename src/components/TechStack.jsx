import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { techSpheres } from '../data/portfolioData';

function createBadgeTexture(label, bg, fg, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // 2:1 equirectangular gradient sphere base
  const grad = ctx.createRadialGradient(420, 190, 40, 512, 256, 460);
  grad.addColorStop(0, '#322745');
  grad.addColorStop(0.55, bg);
  grad.addColorStop(1, '#09070c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle equirectangular accent ring centered around front face (u = 0.5 -> x = 512)
  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.ellipse(512, 256, 170, 145, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.fillStyle = fg;
  ctx.font = '700 44px "Geist", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 512, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function TechStack() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0, 22);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight('#e8ddff', 1.1);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight('#ffffff', 2.4);
    dirLight.position.set(6, 8, 12);
    scene.add(dirLight);

    const purpleRim = new THREE.PointLight('#c2a4ff', 28, 35);
    purpleRim.position.set(-7, -4, 8);
    scene.add(purpleRim);

    const sphereGeo = new THREE.SphereGeometry(1, 32, 32);
    const textures = [];
    const materials = [];
    const bodies = [];

    techSpheres.forEach((item, idx) => {
      const tex = createBadgeTexture(item.label, item.bg, item.fg, item.accent);
      textures.push(tex);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.35,
        metalness: 0.25,
      });
      materials.push(mat);

      const radius = 0.85 + (idx % 3) * 0.16;
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.scale.setScalar(radius);

      const angle = (idx / techSpheres.length) * Math.PI * 2;
      const dist = 3.2 + (idx % 3) * 1.4;
      mesh.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist * 0.65, (idx % 2 - 0.5) * 2.2);
      // Face text toward camera initially
      mesh.rotation.y = -Math.PI / 2;

      scene.add(mesh);
      bodies.push({
        mesh,
        radius,
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        vz: (Math.random() - 0.5) * 0.02,
      });
    });

    const pointer3D = new THREE.Vector3(999, 999, 0);
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      pointer3D.set(nx * 8.5, ny * 4.5, 0);
    };
    const onPointerLeave = () => pointer3D.set(999, 999, 0);

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const animate = () => {
      if (!reducedMotion) {
        // Spring pull to cluster center + pointer repulsion
        for (let i = 0; i < bodies.length; i += 1) {
          const b = bodies[i];
          const p = b.mesh.position;

          b.vx += -p.x * 0.0018;
          b.vy += -p.y * 0.0022;
          b.vz += -p.z * 0.003;

          const dx = p.x - pointer3D.x;
          const dy = p.y - pointer3D.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 11 && dSq > 0.01) {
            const d = Math.sqrt(dSq);
            const force = (3.3 - d) * 0.014;
            b.vx += (dx / d) * force;
            b.vy += (dy / d) * force;
          }

          b.vx *= 0.96;
          b.vy *= 0.96;
          b.vz *= 0.94;

          p.x += b.vx;
          p.y += b.vy;
          p.z += b.vz;

          b.mesh.rotation.y += (-Math.PI / 2 + Math.sin(Date.now() * 0.0007 + i) * 0.28 - b.mesh.rotation.y) * 0.05;
          b.mesh.rotation.x += (Math.cos(Date.now() * 0.0006 + i) * 0.16 - b.mesh.rotation.x) * 0.05;
        }

        // Elastic sphere-to-sphere separation
        for (let i = 0; i < bodies.length; i += 1) {
          for (let j = i + 1; j < bodies.length; j += 1) {
            const a = bodies[i];
            const b = bodies[j];
            const diff = new THREE.Vector3().subVectors(b.mesh.position, a.mesh.position);
            const dist = diff.length();
            const minDist = a.radius + b.radius + 0.14;
            if (dist > 0.0001 && dist < minDist) {
              diff.normalize();
              const overlap = (minDist - dist) * 0.5;
              a.mesh.position.addScaledVector(diff, -overlap);
              b.mesh.position.addScaledVector(diff, overlap);
              a.vx -= diff.x * 0.018;
              a.vy -= diff.y * 0.018;
              b.vx += diff.x * 0.018;
              b.vy += diff.y * 0.018;
            }
          }
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      sphereGeo.dispose();
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="techstack"
      className="relative flex min-h-[88svh] w-full flex-col items-center justify-center overflow-hidden py-16"
    >
      <h2 className="pointer-events-none z-0 px-4 text-center text-[42px] font-normal uppercase tracking-wide text-[#eae5ec] sm:text-[72px]">
        My <span className="text-[#c2a4ff]">Techstack</span>
      </h2>
      <p className="pointer-events-none mt-2 text-xs uppercase tracking-[0.22em] text-[#adacac]">
        Move your cursor through the 3D spheres
      </p>

      <div ref={containerRef} className="relative z-10 h-[62svh] w-full cursor-grab active:cursor-grabbing" />

      {/* Accessible badge fallback strip for quick scanning */}
      <div className="mx-auto mt-2 flex max-w-3xl flex-wrap justify-center gap-2 px-6 md:px-24">
        {techSpheres.map((t) => (
          <span
            key={t.label}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#eae5ec]/80"
          >
            {t.label}
          </span>
        ))}
      </div>
    </section>
  );
}
