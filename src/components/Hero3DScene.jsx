import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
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

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Studio violet + magenta lighting
    const ambient = new THREE.AmbientLight('#2b1d42', 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#c2a4ff', 3.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#fb8dff', 18, 16);
    rimLight.position.set(-3.2, -1.5, 2.5);
    scene.add(rimLight);

    const cyanFill = new THREE.PointLight('#38bdf8', 10, 14);
    cyanFill.position.set(3.4, 2.2, 1.5);
    scene.add(cyanFill);

    // Main sculpted rig
    const rig = new THREE.Group();
    scene.add(rig);

    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#1b1228',
      emissive: '#3b1578',
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.18,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#c2a4ff',
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rig.add(wireMesh);

    const ringGeo1 = new THREE.TorusGeometry(1.95, 0.022, 16, 120);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: '#dec5ff',
      emissive: '#7f40ff',
      emissiveIntensity: 0.9,
      metalness: 0.6,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.6, 0.3, 0);
    rig.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.35, 0.015, 16, 120);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: '#7dd3fc',
      emissive: '#38bdf8',
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.75,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.1, -0.45, 0);
    rig.add(ring2);

    // Floating orbital micro-nodes
    const nodeGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#c2a4ff',
      emissiveIntensity: 1.2,
    });
    const nodes = [];
    for (let i = 0; i < 8; i += 1) {
      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / 8) * Math.PI * 2;
      const radius = 2.0 + (i % 2) * 0.38;
      mesh.userData = { angle, radius, speed: 0.4 + (i % 3) * 0.14, yOff: (i % 3 - 1) * 0.45 };
      nodeGroup.add(mesh);
      nodes.push(mesh);
    }
    rig.add(nodeGroup);

    // Starfield dust
    const starCount = 180;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#d8c2ff',
      size: 0.035,
      transparent: true,
      opacity: 0.6,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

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
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        coreMesh.rotation.y = t * 0.28;
        coreMesh.rotation.x = Math.sin(t * 0.35) * 0.18;
        wireMesh.rotation.y = -t * 0.18;
        wireMesh.rotation.z = t * 0.12;
        ring1.rotation.z = t * 0.35;
        ring2.rotation.z = -t * 0.25;
        stars.rotation.y = t * 0.03;

        nodes.forEach((node) => {
          const { angle, radius, speed, yOff } = node.userData;
          const a = angle + t * speed;
          node.position.set(
            Math.cos(a) * radius,
            Math.sin(t * 1.1 + angle) * 0.32 + yOff,
            Math.sin(a) * radius
          );
          node.rotation.x += 0.02;
          node.rotation.y += 0.02;
        });

        rig.rotation.y += (pointer.x * 0.45 - rig.rotation.y) * 0.05;
        rig.rotation.x += (-pointer.y * 0.28 - rig.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
