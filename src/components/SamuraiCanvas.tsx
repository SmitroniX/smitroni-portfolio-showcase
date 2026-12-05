import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createSamuraiParticleData } from '../three/samuraiGeometry';
import {
  SAMURAI_VERTEX_SHADER,
  SAMURAI_FRAGMENT_SHADER,
  EMBER_FIELD_VERTEX,
  EMBER_FIELD_FRAGMENT,
} from '../three/samuraiShaders';

export type SculptureMode = 'samurai' | 'name' | 'crest';

interface SamuraiCanvasProps {
  mode: SculptureMode;
  slashToken: number;
}

export const SamuraiCanvas: React.FC<SamuraiCanvasProps> = ({ mode, slashToken }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SculptureMode>(mode);
  const slashTriggerRef = useRef<number>(slashToken);
  const slashStartRef = useRef<number>(-10);
  const burstStartRef = useRef<number>(-10);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (modeRef.current !== mode) {
      modeRef.current = mode;
      burstStartRef.current = performance.now() * 0.001;
    }
  }, [mode]);

  useEffect(() => {
    if (slashToken > slashTriggerRef.current) {
      slashTriggerRef.current = slashToken;
      const now = performance.now() * 0.001;
      slashStartRef.current = now;
      burstStartRef.current = now;
    }
  }, [slashToken]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0.05, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ------------------------------------------------------------------
    // 1. High-Density 50,000-Particle 3D Samurai / Name / Crest Sculpture
    // ------------------------------------------------------------------
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 30000 : 50000;
    const data = createSamuraiParticleData(particleCount);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(data.samuraiPos, 3));
    geometry.setAttribute('aSamuraiNorm', new THREE.BufferAttribute(data.samuraiNorm, 3));
    geometry.setAttribute('aSamuraiAccent', new THREE.BufferAttribute(data.samuraiAccent, 1));

    geometry.setAttribute('aNamePos', new THREE.BufferAttribute(data.namePos, 3));
    geometry.setAttribute('aNameNorm', new THREE.BufferAttribute(data.nameNorm, 3));
    geometry.setAttribute('aNameAccent', new THREE.BufferAttribute(data.nameAccent, 1));

    geometry.setAttribute('aCrestPos', new THREE.BufferAttribute(data.crestPos, 3));
    geometry.setAttribute('aCrestNorm', new THREE.BufferAttribute(data.crestNorm, 3));
    geometry.setAttribute('aCrestAccent', new THREE.BufferAttribute(data.crestAccent, 1));

    geometry.setAttribute('aSeed', new THREE.BufferAttribute(data.seeds, 3));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uMorphName: { value: mode === 'name' ? 1 : 0 },
      uMorphCrest: { value: mode === 'crest' ? 1 : 0 },
      uBurst: { value: 0 },
      uSlash: { value: 0 },
      uMouse3D: { value: new THREE.Vector3(0, 0, 0) },
      uMouseActive: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: SAMURAI_VERTEX_SHADER,
      fragmentShader: SAMURAI_FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    rootGroup.add(points);

    // ------------------------------------------------------------------
    // 2. Ambient Rising Sakura-Ember Sparks Field
    // ------------------------------------------------------------------
    const sparkCount = isMobile ? 140 : 240;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkScale = new Float32Array(sparkCount);
    const sparkSpeed = new Float32Array(sparkCount);
    const sparkPhase = new Float32Array(sparkCount);

    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 8.5;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      sparkPos[i * 3 + 2] = (Math.random() - 0.5) * 4.0 - 0.5;
      sparkScale[i] = 1.4 + Math.random() * 2.6;
      sparkSpeed[i] = 0.5 + Math.random() * 1.4;
      sparkPhase[i] = Math.random();
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    sparkGeo.setAttribute('aScale', new THREE.BufferAttribute(sparkScale, 1));
    sparkGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sparkSpeed, 1));
    sparkGeo.setAttribute('aPhase', new THREE.BufferAttribute(sparkPhase, 1));

    const sparkUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
    };

    const sparkMat = new THREE.ShaderMaterial({
      vertexShader: EMBER_FIELD_VERTEX,
      fragmentShader: EMBER_FIELD_FRAGMENT,
      uniforms: sparkUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const sparks = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparks);

    // ------------------------------------------------------------------
    // 3. Interactive Pointer Parallax, Drag-to-Orbit & 3D Ember Repulsion
    // ------------------------------------------------------------------
    let targetRotX = 0;
    let targetRotY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let mouseActiveTarget = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitPoint = new THREE.Vector3();

    const updateMouse3D = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      if (raycaster.ray.intersectPlane(hitPlane, hitPoint)) {
        rootGroup.worldToLocal(hitPoint);
        uniforms.uMouse3D.value.copy(hitPoint);
      }
      targetRotY = pointerNDC.x * 0.24;
      targetRotX = -pointerNDC.y * 0.14;
      mouseActiveTarget = 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      updateMouse3D(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        dragRotY += dx * 0.0075;
        dragRotX = THREE.MathUtils.clamp(dragRotX + dy * 0.005, -0.45, 0.45);
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      mouseActiveTarget = 0;
      targetRotX = 0;
      targetRotY = 0;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 8.2 : w < 1024 ? 6.8 : 6.15;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // ------------------------------------------------------------------
    // 4. Frame-Rate Independent (dt-based) Render Loop
    // ------------------------------------------------------------------
    let rafId = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startTime = performance.now() * 0.001;
    let lastTime = startTime;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const now = performance.now() * 0.001;
      const dt = Math.min(0.15, Math.max(0.001, now - lastTime));
      lastTime = now;
      const elapsed = reducedMotion ? 0 : now - startTime;

      uniforms.uTime.value = elapsed;
      sparkUniforms.uTime.value = elapsed;

      // Delta-time normalized exponential smoothing (consistent on 10Hz, 60Hz, 240Hz!)
      const goalName = modeRef.current === 'name' ? 1 : 0;
      const goalCrest = modeRef.current === 'crest' ? 1 : 0;
      const morphAlpha = 1 - Math.exp(-(reducedMotion ? 16.0 : 4.8) * dt);

      uniforms.uMorphName.value += (goalName - uniforms.uMorphName.value) * morphAlpha;
      uniforms.uMorphCrest.value += (goalCrest - uniforms.uMorphCrest.value) * morphAlpha;

      // Snap cleanly when near target so letters stay razor-sharp
      if (Math.abs(goalName - uniforms.uMorphName.value) < 0.002) {
        uniforms.uMorphName.value = goalName;
      }
      if (Math.abs(goalCrest - uniforms.uMorphCrest.value) < 0.002) {
        uniforms.uMorphCrest.value = goalCrest;
      }

      // Katana slash wave (0.65s sweep)
      const slashAge = now - slashStartRef.current;
      uniforms.uSlash.value = slashAge >= 0 && slashAge < 0.65 ? slashAge / 0.65 : 0;

      // Explosive ember vortex burst peaking mid-transition (0.95s envelope)
      const burstAge = now - burstStartRef.current;
      if (!reducedMotion && burstAge >= 0 && burstAge < 0.95) {
        const t = burstAge / 0.95;
        uniforms.uBurst.value = Math.sin(t * Math.PI) * (1 - t * 0.35);
      } else {
        uniforms.uBurst.value = 0;
      }

      const damp = 1 - Math.exp(-5.0 * dt);
      uniforms.uMouseActive.value += (mouseActiveTarget - uniforms.uMouseActive.value) * damp;

      if (!isDragging) {
        const spring = Math.exp(-3.2 * dt);
        dragRotY *= spring;
        dragRotX *= spring;
      }

      const idleY = reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.08;
      rootGroup.rotation.y += (targetRotY + dragRotY + idleY - rootGroup.rotation.y) * damp;
      rootGroup.rotation.x += (targetRotX + dragRotX - rootGroup.rotation.x) * damp;

      const samuraiWeight = Math.max(0, 1 - uniforms.uMorphName.value - uniforms.uMorphCrest.value);
      const targetPosY = -0.22 * samuraiWeight + 0.10 * (1 - samuraiWeight);
      rootGroup.position.y += (targetPosY - rootGroup.position.y) * damp;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="font-jp text-8xl text-[#FF4D00] drop-shadow-[0_0_40px_rgba(255,77,0,0.65)]">
            侍
          </div>
          <p className="mt-3 font-mono text-xs tracking-widest text-slate-400 uppercase">
            3D WebGL Preview Unavailable — Static Emblem Mode
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Samurai particle sculpture — drag to rotate"
      className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing touch-pan-y"
    />
  );
};
