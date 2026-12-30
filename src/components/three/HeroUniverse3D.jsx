import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lazy-loaded Three.js WebGL central developer core & orbital ring system.
 * Features crystalline geodesic core, counter-rotating wireframe cage,
 * glowing neon torus rings, ambient star cloud, mouse-follow parallax,
 * automatic viewport/tab pause, and complete WebGL resource disposal.
 */
export const HeroUniverse3D = ({ onWebGLError, pointerRef }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLError?.();
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 8.6);

    // Lighting
    const ambient = new THREE.AmbientLight(0x9fb8ff, 0.7);
    scene.add(ambient);

    const cyanLight = new THREE.PointLight(0x38bdf8, 4.2, 24);
    cyanLight.position.set(5, 4, 5);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 4.0, 24);
    purpleLight.position.set(-5, -3.5, 4);
    scene.add(purpleLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 2.2, 18);
    emeraldLight.position.set(0, -5, -3);
    scene.add(emeraldLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central faceted crystalline core
    const innerGeo = new THREE.IcosahedronGeometry(1.02, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x162447,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.78,
      flatShading: true,
      transparent: true,
      opacity: 0.9,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerCore);

    // Bright plasma nucleus inside core
    const nucleusGeo = new THREE.SphereGeometry(0.46, 20, 20);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.88,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    rootGroup.add(nucleus);

    // Outer counter-rotating wireframe geodesic shell
    const wireGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const wireShell = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireShell);

    // Second fine purple octahedron shell
    const octGeo = new THREE.OctahedronGeometry(1.78, 0);
    const octEdges = new THREE.EdgesGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0.38,
    });
    const octShell = new THREE.LineSegments(octEdges, octMat);
    rootGroup.add(octShell);

    // 3 tilted neon orbital torus rings
    const ringConfigs = [
      { radius: 2.38, tube: 0.022, color: 0x38bdf8, rotX: Math.PI * 0.42, rotY: 0.22, opacity: 0.75 },
      { radius: 2.75, tube: 0.018, color: 0x818cf8, rotX: Math.PI * 0.52, rotY: -0.52, opacity: 0.62 },
      { radius: 3.12, tube: 0.015, color: 0xa855f7, rotX: Math.PI * 0.33, rotY: 0.66, opacity: 0.52 },
    ];

    const ringMeshes = [];
    const ringGeos = [];
    const ringMats = [];

    ringConfigs.forEach((cfg) => {
      const group = new THREE.Group();
      group.rotation.x = cfg.rotX;
      group.rotation.y = cfg.rotY;

      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 120);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(geo, mat);
      group.add(ring);

      // Glowing tracer bead orbiting along each torus ring
      const beadGeo = new THREE.SphereGeometry(0.075, 12, 12);
      const beadMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const bead = new THREE.Mesh(beadGeo, beadMat);
      bead.position.set(cfg.radius, 0, 0);
      group.add(bead);

      const beadHaloGeo = new THREE.SphereGeometry(0.15, 12, 12);
      const beadHaloMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.45,
      });
      const beadHalo = new THREE.Mesh(beadHaloGeo, beadHaloMat);
      bead.add(beadHalo);

      rootGroup.add(group);
      ringMeshes.push({ group, ring, bead, radius: cfg.radius, baseRotX: cfg.rotX, baseRotY: cfg.rotY });
      ringGeos.push(geo, beadGeo, beadHaloGeo);
      ringMats.push(mat, beadMat, beadHaloMat);
    });

    // Ambient cosmic starfield particles around core
    const starCount = 220;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const cPalette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x818cf8),
      new THREE.Color(0xa855f7),
      new THREE.Color(0x34d399),
    ];

    for (let i = 0; i < starCount; i++) {
      const r = 2.6 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);

      const c = cPalette[i % cPalette.length];
      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    rootGroup.add(stars);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Pause animation when scrolled out of viewport
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = null;
    let smoothX = 0;
    let smoothY = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      // Pointer parallax damping
      const px = pointerRef?.current?.x ?? 0;
      const py = pointerRef?.current?.y ?? 0;
      smoothX += (px - smoothX) * 0.05;
      smoothY += (py - smoothY) * 0.05;

      rootGroup.rotation.y = t * 0.14 + smoothX * 0.45;
      rootGroup.rotation.x = Math.sin(t * 0.35) * 0.08 + smoothY * 0.3;

      innerCore.rotation.y = -t * 0.32;
      innerCore.rotation.x = t * 0.22;
      const pulse = 1 + Math.sin(t * 2.2) * 0.055;
      nucleus.scale.set(pulse, pulse, pulse);

      wireShell.rotation.y = t * 0.24;
      wireShell.rotation.z = -t * 0.15;

      octShell.rotation.x = -t * 0.18;
      octShell.rotation.y = t * 0.21;

      ringMeshes.forEach((rm, idx) => {
        const speed = (idx === 0 ? 0.65 : idx === 1 ? -0.52 : 0.4);
        const angle = t * speed + idx * 2.1;
        rm.bead.position.set(Math.cos(angle) * rm.radius, Math.sin(angle) * rm.radius, 0);
        rm.group.rotation.z = t * (idx % 2 === 0 ? 0.08 : -0.07);
      });

      stars.rotation.y = -t * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();

      innerGeo.dispose();
      innerMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      octGeo.dispose();
      octEdges.dispose();
      octMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError, pointerRef]);

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};

export default HeroUniverse3D;
