import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const ArtisticUniverse: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglReady(false);
        return;
      }
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const sculptureGroup = new THREE.Group();
    // Position slightly to the right on wider screens for asymmetrical editorial balance
    sculptureGroup.position.x = window.innerWidth >= 1024 ? 1.55 : 0;
    scene.add(sculptureGroup);

    // 1. Flowing Liquid-Metal & Iridescent Sculptural Form
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.34, 160, 28, 2, 3);
    const liquidMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x161922,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.95,
      iridescenceIOR: 1.35,
      sheen: 0.6,
      sheenColor: new THREE.Color(0xa78bfa),
    });
    const liquidSculpture = new THREE.Mesh(knotGeo, liquidMetalMat);
    sculptureGroup.add(liquidSculpture);

    // 2. Translucent Architectural Glass Shell
    const shellGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const architecturalShell = new THREE.Mesh(shellGeo, shellMat);
    sculptureGroup.add(architecturalShell);

    // 3. Floating Abstract Particles
    const particleCount = 90;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cBlue = new THREE.Color(0x60a5fa);
    const cLavender = new THREE.Color(0xa78bfa);
    const cIvory = new THREE.Color(0xf4f0e8);

    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const chosen = i % 3 === 0 ? cBlue : i % 3 === 1 ? cLavender : cIvory;
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sculptureGroup.add(particles);

    // Cinematic Lighting Setup
    const ambient = new THREE.AmbientLight(0xf4f0e8, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.8);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const electricRim = new THREE.PointLight(0x3b82f6, 9, 14);
    electricRim.position.set(-4, 2, 3);
    scene.add(electricRim);

    const lavenderFill = new THREE.PointLight(0xa78bfa, 7, 14);
    lavenderFill.position.set(4, -3, 2);
    scene.add(lavenderFill);

    const violetUnder = new THREE.PointLight(0x7c3aed, 5, 12);
    violetUnder.position.set(0, -4, -2);
    scene.add(violetUnder);

    // Pointer & Scroll State
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollProgress = 0;

    const onPointerMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };

    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / (window.innerHeight * 1.4), 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      sculptureGroup.position.x = window.innerWidth >= 1024 ? 1.55 : 0;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      frameId = requestAnimationFrame(renderLoop);
      const t = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;

      if (!prefersReducedMotion) {
        liquidSculpture.rotation.x = t * 0.14 - currentY + scrollProgress * 0.8;
        liquidSculpture.rotation.y = t * 0.18 + currentX + scrollProgress * 1.1;
        architecturalShell.rotation.y = -t * 0.06 + currentX * 0.5;
        architecturalShell.rotation.z = t * 0.04;
        particles.rotation.y = -t * 0.04;
      }

      // Subtle scroll depth evolution
      sculptureGroup.position.y = -scrollProgress * 0.7;
      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      knotGeo.dispose();
      liquidMetalMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-[12%] w-96 h-96 rounded-full bg-gradient-to-tr from-blue-500/15 via-violet-500/10 to-transparent blur-3xl animate-ribbon" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Diffused Volumetric Glows */}
      <div className="absolute top-[18%] right-[10%] w-[500px] h-[500px] rounded-full bg-blue-600/[0.11] blur-[150px]" />
      <div className="absolute bottom-[10%] right-[25%] w-[420px] h-[420px] rounded-full bg-violet-500/[0.09] blur-[140px]" />
      <div ref={containerRef} className="w-full h-full opacity-90" />
    </div>
  );
};
