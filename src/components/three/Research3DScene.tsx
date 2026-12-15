import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type LabMode = 'tts' | 'climate' | 'neuro';

const MODE_META: Record<
  LabMode,
  {
    label: string;
    subtitle: string;
    metric: string;
    tag: string;
  }
> = {
  tts: {
    label: 'Somali TTS Acoustics',
    subtitle: 'CaawiyeAI · Maay & Maxaatiri Neural Formant Wavefield',
    metric: '24 kHz Mel-Spectrum Simulation',
    tag: 'Speech AI & NLP',
  },
  climate: {
    label: 'Climate Risk Surface',
    subtitle: 'Extreme Heat, Drought & Rainfall Anomaly Topology (Open-Meteo + XGBoost)',
    metric: 'Ensemble Forecasting Horizon',
    tag: 'AI for Climate',
  },
  neuro: {
    label: 'Cortical Lattice',
    subtitle: 'Computational Neuroscience & Layered Synaptic Dynamics',
    metric: 'Multi-Layer Neural Propagation',
    tag: 'Comp. Neuroscience',
  },
};

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const h = size / 2;
    const g = ctx.createRadialGradient(h, h, 0, h, h, h);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const Research3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<LabMode>('tts');
  const modeRef = useRef<LabMode>('tts');
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglOk(false);
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 3.0, 6.6);
    camera.lookAt(0, 0, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const particleTex = createSoftParticleTexture();

    // 40 x 40 = 1,600 luminous circular particles
    const COLS = 40;
    const ROWS = 40;
    const COUNT = COLS * ROWS;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const baseGrid: Array<{ x: number; z: number; u: number; v: number }> = [];

    let ptr = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const u = c / (COLS - 1) - 0.5;
        const v = r / (ROWS - 1) - 0.5;
        const x = u * 9.0;
        const z = v * 9.0;
        baseGrid.push({ x, z, u, v });
        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = 0;
        positions[ptr * 3 + 2] = z;
        colors[ptr * 3] = 0.22;
        colors[ptr * 3 + 1] = 0.74;
        colors[ptr * 3 + 2] = 0.97;
        ptr++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.145,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const field = new THREE.Points(geo, mat);
    scene.add(field);

    // Subtle hairline reference grid
    const wireGeo = new THREE.PlaneGeometry(9.0, 9.0, 18, 18);
    wireGeo.rotateX(-Math.PI / 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x6027ff,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const wirePlane = new THREE.Mesh(wireGeo, wireMat);
    wirePlane.position.y = -1.25;
    scene.add(wirePlane);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 360;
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

    const cMidnight = new THREE.Color(0x281663);
    const cBrand = new THREE.Color(0x6027ff);
    const cSoft = new THREE.Color(0x9b7dff);
    const cPearl = new THREE.Color(0xeef0f4);
    const tmp = new THREE.Color();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const activeMode = modeRef.current;

      const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
      const colAttr = geo.getAttribute('color') as THREE.BufferAttribute;

      for (let i = 0; i < COUNT; i++) {
        const { x, z, u, v } = baseGrid[i];
        const dist = Math.sqrt(x * x + z * z);
        let y = 0;

        if (activeMode === 'tts') {
          const carrier = Math.sin(x * 1.25 - t * 2.1) * Math.cos(z * 0.85 + t * 0.9);
          const env = Math.exp(-Math.abs(z) * 0.34);
          const ripple = Math.sin(dist * 1.9 - t * 2.6) * 0.22;
          y = (carrier * 1.1 * env + ripple) * 1.05;
          const n = THREE.MathUtils.clamp((y + 1.0) / 2.0, 0, 1);
          if (n > 0.62) {
            tmp.copy(cBrand).lerp(cPearl, (n - 0.62) / 0.38);
          } else {
            tmp.copy(cMidnight).lerp(cBrand, n / 0.62);
          }
        } else if (activeMode === 'climate') {
          const peak1 =
            Math.exp(-((x - 1.7) ** 2 + (z - 0.7) ** 2) * 0.22) * (1.35 + 0.25 * Math.sin(t * 1.3));
          const peak2 =
            Math.exp(-((x + 1.8) ** 2 + (z + 1.1) ** 2) * 0.24) * (1.05 + 0.22 * Math.cos(t * 1.1));
          const wave = Math.sin(x * 0.6 + t * 0.8) * Math.cos(z * 0.6 - t * 0.6) * 0.35;
          y = peak1 + peak2 + wave - 0.52;
          const heat = THREE.MathUtils.clamp((y + 0.75) / 2.0, 0, 1);
          if (heat > 0.58) {
            tmp.copy(cSoft).lerp(cPearl, (heat - 0.58) / 0.42);
          } else {
            tmp.copy(cMidnight).lerp(cBrand, heat / 0.58);
          }
        } else {
          const angle = Math.atan2(z, x);
          const layer = ((Math.round((u + 0.5) * 3) % 3) - 1) * 0.62;
          const spike = Math.sin(dist * 2.3 - t * 3.0 + angle * 3) * 0.42;
          y = layer + spike * Math.cos(v * Math.PI);
          const act = THREE.MathUtils.clamp((spike + 0.45) / 0.9, 0, 1);
          tmp.copy(cBrand).lerp(cPearl, act);
        }

        posAttr.setXYZ(i, x, y, z);
        colAttr.setXYZ(i, tmp.r, tmp.g, tmp.b);
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      field.rotation.y = Math.sin(t * 0.2) * 0.35;
      wirePlane.rotation.y = field.rotation.y;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      particleTex.dispose();
      geo.dispose();
      mat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, []);

  const current = MODE_META[mode];

  return (
    <div className="studio-spotlight rounded-3xl overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-6 py-5 border-b border-[#eef0f4]/10 bg-black/40">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#9b7dff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6027ff]" />
              {current.tag}
            </span>
            <span className="text-[#eef0f4]/25">/</span>
            <span className="text-[#eef0f4]/60">{current.metric}</span>
          </div>
          <p className="text-sm sm:text-base font-medium text-[#eef0f4] mt-1">{current.subtitle}</p>
        </div>

        {/* Sleek Segmented Control */}
        <div
          className="inline-flex flex-wrap p-1 rounded-xl bg-black/50 border border-[#eef0f4]/10 gap-1"
          role="tablist"
          aria-label="3D Research Visualizer Modes"
        >
          {(Object.keys(MODE_META) as LabMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                mode === m
                  ? 'bg-[#6027ff] text-[#eef0f4] shadow-[0_0_20px_rgba(96,39,255,0.45)]'
                  : 'text-[#eef0f4]/60 hover:text-[#eef0f4]'
              }`}
            >
              {MODE_META[m].label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[320px] sm:h-[380px] w-full bg-gradient-to-b from-[#080416] via-[#130c2d]/60 to-[#000000]">
        {webglOk ? (
          <div ref={containerRef} className="w-full h-full" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
            Interactive 3D Research Simulation
          </div>
        )}
        <div className="pointer-events-none absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>WEBGL SIMULATION · 1,600 REAL-TIME PARTICLES</span>
          <span className="hidden sm:inline">INTERACTIVE MODE SWITCHING</span>
        </div>
      </div>
    </div>
  );
};
