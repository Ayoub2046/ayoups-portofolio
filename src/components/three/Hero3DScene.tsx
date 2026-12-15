import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Hero3DSceneProps {
  className?: string;
  forceDark?: boolean;
}

function createSoftOrbTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.24, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.22)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({
  className = '',
  forceDark = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const impulseRef = useRef(0);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    moved: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 580;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.4);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const orbTexture = createSoftOrbTexture();
    const observatory = new THREE.Group();
    scene.add(observatory);

    // 1. Delicate architectural geodesic core (#6027ff + #eef0f4)
    const outerGeo = new THREE.IcosahedronGeometry(1.36, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x6027ff,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const outerCore = new THREE.Mesh(outerGeo, outerMat);
    observatory.add(outerCore);

    const innerGeo = new THREE.IcosahedronGeometry(0.84, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x9b7dff,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    observatory.add(innerCore);

    // Luminous center nucleus glow sprite
    const nucleusMat = new THREE.SpriteMaterial({
      map: orbTexture,
      color: 0x6027ff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nucleusSprite = new THREE.Sprite(nucleusMat);
    nucleusSprite.scale.set(3.2, 3.2, 1);
    observatory.add(nucleusSprite);

    // 2. Neural Constellation Nodes (Golden spiral + smooth glowing orbs)
    const NODE_COUNT = 115;
    const radius = 1.98;
    const nodePositions: THREE.Vector3[] = [];
    const nodeCoords = new Float32Array(NODE_COUNT * 3);
    const nodeColors = new Float32Array(NODE_COUNT * 3);

    const cBrand = new THREE.Color(0x6027ff);
    const cPearl = new THREE.Color(0xeef0f4);
    const cSoftViolet = new THREE.Color(0x9b7dff);
    const cDeepGlow = new THREE.Color(0x7c4dff);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const layerScale = 0.86 + ((i * 19) % 11) * 0.025;
      const vx = Math.cos(theta) * r * radius * layerScale;
      const vy = y * radius * layerScale;
      const vz = Math.sin(theta) * r * radius * layerScale;

      nodePositions.push(new THREE.Vector3(vx, vy, vz));
      nodeCoords[i * 3] = vx;
      nodeCoords[i * 3 + 1] = vy;
      nodeCoords[i * 3 + 2] = vz;

      const c = i % 6 === 0 ? cPearl : i % 3 === 0 ? cSoftViolet : i % 2 === 0 ? cDeepGlow : cBrand;
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;
    }

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodeCoords, 3));
    nodesGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodesMat = new THREE.PointsMaterial({
      size: 0.17,
      map: orbTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    observatory.add(new THREE.Points(nodesGeo, nodesMat));

    // Synaptic pathways between neighboring nodes
    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const edgePairs: Array<[THREE.Vector3, THREE.Vector3]> = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 0.96) {
          linePositions.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          const colA = i % 5 === 0 ? cPearl : cBrand;
          lineColors.push(colA.r, colA.g, colA.b, cSoftViolet.r, cSoftViolet.g, cSoftViolet.b);
          edgePairs.push([nodePositions[i], nodePositions[j]]);
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    linesGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));
    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    observatory.add(new THREE.LineSegments(linesGeo, linesMat));

    // 3. Traveling Crisp Pearl Neural Impulses
    const PULSE_COUNT = Math.min(34, edgePairs.length);
    const pulseCoords = new Float32Array(PULSE_COUNT * 3);
    const pulseMeta = Array.from({ length: PULSE_COUNT }, (_, idx) => ({
      edgeIdx: Math.floor((idx * edgePairs.length) / Math.max(1, PULSE_COUNT)),
      t: Math.random(),
      speed: 0.3 + Math.random() * 0.55,
    }));
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulseCoords, 3));
    const pulseMat = new THREE.PointsMaterial({
      color: 0xeef0f4,
      size: 0.22,
      map: orbTexture,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    observatory.add(new THREE.Points(pulseGeo, pulseMat));

    // 4. Harmonic Orbital Rings (CaawiyeAI Somali TTS Acoustic Waves)
    function createHarmonicRing(
      ringRadius: number,
      colorHex: number,
      tiltX: number,
      tiltY: number,
      amp: number,
      freq: number,
      opacity: number
    ) {
      const segments = 180;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const r = ringRadius + Math.sin(a * freq) * amp;
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(geo, mat);
      line.rotation.x = tiltX;
      line.rotation.y = tiltY;
      return line;
    }

    const ring1 = createHarmonicRing(2.48, 0x6027ff, Math.PI * 0.37, 0.22, 0.045, 14, 0.5);
    const ring2 = createHarmonicRing(2.82, 0xeef0f4, -Math.PI * 0.33, 0.48, 0.032, 10, 0.26);
    const ring3 = createHarmonicRing(3.12, 0x9b7dff, Math.PI * 0.47, -0.32, 0.025, 18, 0.28);
    observatory.add(ring1, ring2, ring3);

    // 5. Expanding Shockwave Ring on Click
    const waveGeo = new THREE.RingGeometry(0.95, 1.0, 64);
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0x6027ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    observatory.add(waveMesh);
    let waveScale = 1;

    // 6. Subtle Deep-Space Starlight Dust
    const STAR_COUNT = 220;
    const starCoords = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const dist = 3.5 + Math.random() * 5.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starCoords[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      starCoords[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      starCoords[i * 3 + 2] = dist * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xeef0f4,
      size: 0.075,
      map: orbTexture,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Sync 3D materials with Light / Dark mode toggle
    const applySceneTheme = () => {
      const isLight =
        !forceDark && document.documentElement.getAttribute('data-theme') === 'light';
      const blend = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;

      outerMat.color.setHex(isLight ? 0x130c2d : 0x6027ff);
      outerMat.opacity = isLight ? 0.14 : 0.2;

      innerMat.color.setHex(0x6027ff);
      innerMat.opacity = isLight ? 0.22 : 0.28;

      nucleusMat.blending = blend;
      nucleusMat.opacity = isLight ? 0.22 : 0.55;

      nodesMat.blending = blend;
      nodesMat.opacity = isLight ? 0.85 : 0.94;

      linesMat.blending = blend;
      linesMat.opacity = isLight ? 0.18 : 0.24;

      pulseMat.color.setHex(isLight ? 0x130c2d : 0xeef0f4);
      pulseMat.blending = blend;

      (ring1.material as THREE.LineBasicMaterial).blending = blend;
      (ring1.material as THREE.LineBasicMaterial).opacity = isLight ? 0.42 : 0.5;
      (ring2.material as THREE.LineBasicMaterial).color.setHex(isLight ? 0x130c2d : 0xeef0f4);
      (ring2.material as THREE.LineBasicMaterial).blending = blend;
      (ring3.material as THREE.LineBasicMaterial).blending = blend;

      starMat.color.setHex(isLight ? 0x6027ff : 0xeef0f4);
      starMat.blending = blend;
      starMat.opacity = isLight ? 0.28 : 0.42;
    };

    applySceneTheme();
    const themeObserver = new MutationObserver(applySceneTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // Pointer hover + drag-to-orbit listeners
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 2) dragRef.current.moved = true;
        dragRef.current.velY = dx * 0.0085;
        dragRef.current.velX = dy * 0.0065;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragRef.current.active = true;
      dragRef.current.moved = false;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    };

    const onPointerUp = () => {
      if (dragRef.current.active && !dragRef.current.moved) {
        impulseRef.current = 3.6;
        waveScale = 0.8;
        waveMat.opacity = 0.55;
      }
      dragRef.current.active = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      impulseRef.current *= 0.94;
      dragRef.current.velX *= 0.93;
      dragRef.current.velY *= 0.93;

      const speedMul = prefersReducedMotion ? 0.15 : 1 + impulseRef.current;

      observatory.rotation.y += delta * 0.14 * speedMul + dragRef.current.velY;
      observatory.rotation.x = THREE.MathUtils.lerp(
        observatory.rotation.x + dragRef.current.velX,
        pointer.y * 0.28,
        0.04
      );
      observatory.position.x = THREE.MathUtils.lerp(observatory.position.x, pointer.x * 0.2, 0.04);

      outerCore.rotation.y -= delta * 0.18 * speedMul;
      innerCore.rotation.y += delta * 0.28 * speedMul;
      innerCore.rotation.z -= delta * 0.15 * speedMul;

      const breathe = 1 + Math.sin(elapsed * 1.4) * 0.04 + impulseRef.current * 0.03;
      outerCore.scale.setScalar(breathe);
      nucleusSprite.scale.setScalar(2.7 + Math.sin(elapsed * 1.4) * 0.25 + impulseRef.current * 0.25);

      ring1.rotation.z += delta * 0.18 * speedMul;
      ring2.rotation.z -= delta * 0.13 * speedMul;
      ring3.rotation.z += delta * 0.09 * speedMul;
      stars.rotation.y -= delta * 0.018;

      if (waveMat.opacity > 0.005) {
        waveScale += delta * 4.5;
        waveMesh.scale.setScalar(waveScale);
        waveMesh.lookAt(camera.position);
        waveMat.opacity *= 0.92;
      }

      if (edgePairs.length > 0) {
        const posAttr = pulseGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < PULSE_COUNT; i++) {
          const m = pulseMeta[i];
          m.t += delta * m.speed * speedMul;
          if (m.t >= 1) {
            m.t = 0;
            m.edgeIdx = (m.edgeIdx + 11) % edgePairs.length;
          }
          const [a, b] = edgePairs[m.edgeIdx];
          posAttr.setXYZ(
            i,
            THREE.MathUtils.lerp(a.x, b.x, m.t),
            THREE.MathUtils.lerp(a.y, b.y, m.t),
            THREE.MathUtils.lerp(a.z, b.z, m.t)
          );
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      themeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      orbTexture.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nucleusMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      [ring1, ring2, ring3].forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[300px] select-none ${className}`}>
      {webglReady ? (
        <div
          ref={containerRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Neural Constellation"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-64 h-64 rounded-full border border-[#6027ff]/40 bg-gradient-to-tr from-[#6027ff]/25 via-[#130c2d]/40 to-[#eef0f4]/15 blur-xs animate-pulse" />
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#130c2d]/75 border border-[#eef0f4]/10 px-3.5 py-1 text-[11px] font-mono text-[#eef0f4]/70 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#6027ff]" />
          Drag to orbit · Click to fire synaptic pulse
        </span>
      </div>
    </div>
  );
};
