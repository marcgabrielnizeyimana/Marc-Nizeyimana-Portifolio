'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BarChart3, Code2 } from 'lucide-react';
import {
  detectSoftwareGl,
  disposeSceneResources,
  hasWebGLSupport,
  prefersReducedMotion,
  scheduleAfterDraw,
  setupStudioEnvironment,
} from './webgl-utils';

interface DivisionPortalCanvasProps {
  mode: 'web' | 'data';
  hovered?: boolean;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createLightCodeScreenTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  // Clean light editorial IDE surface
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 512, 320);

  // Top bar
  ctx.fillStyle = '#ECF0F3';
  ctx.fillRect(0, 0, 512, 34);
  ctx.fillStyle = '#FF014F';
  ctx.fillRect(16, 13, 44, 7);
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(72, 13, 42, 7);
  ctx.fillRect(124, 13, 42, 7);

  // Sidebar file tree
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 34, 108, 286);
  const treeColors = ['#FF014F', '#94A3B8', '#94A3B8', '#1E2125', '#94A3B8', '#CBD5E1'];
  treeColors.forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.fillRect(16, 54 + idx * 24, 58 - (idx % 2) * 14, 6);
  });

  // Clean code lines
  const lines = [
    { indent: 128, w: 138, color: '#FF014F' },
    { indent: 144, w: 185, color: '#334155' },
    { indent: 144, w: 122, color: '#64748B' },
    { indent: 160, w: 165, color: '#FF014F' },
    { indent: 160, w: 128, color: '#1E2125' },
    { indent: 144, w: 82, color: '#64748B' },
    { indent: 128, w: 46, color: '#FF014F' },
    { indent: 128, w: 156, color: '#1E2125' },
    { indent: 144, w: 196, color: '#475569' },
    { indent: 144, w: 112, color: '#FF014F' },
  ];

  lines.forEach((line, i) => {
    ctx.fillStyle = line.color;
    ctx.fillRect(line.indent, 54 + i * 22, line.w, 7);
  });

  // UI preview card on right side of screen
  ctx.fillStyle = '#F4F7FA';
  ctx.fillRect(368, 48, 124, 152);
  ctx.strokeStyle = '#DCE1E4';
  ctx.lineWidth = 2;
  ctx.strokeRect(368, 48, 124, 152);
  ctx.fillStyle = '#FF014F';
  ctx.fillRect(382, 66, 96, 36);
  ctx.fillStyle = '#1E2125';
  ctx.fillRect(382, 114, 68, 8);
  ctx.fillStyle = '#94A3B8';
  ctx.fillRect(382, 132, 88, 6);
  ctx.fillRect(382, 146, 70, 6);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  return texture;
}

function createLightRadarGridTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(30, 33, 37, 0.22)';
  ctx.lineWidth = 2;

  [80, 140, 200, 245].forEach((radius) => {
    ctx.beginPath();
    ctx.arc(256, 256, radius, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.strokeStyle = 'rgba(255, 1, 79, 0.24)';
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(angle) * 245, 256 + Math.sin(angle) * 245);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  return texture;
}

export default function DivisionPortalCanvas({
  mode,
  hovered = false,
}: DivisionPortalCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef(hovered);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!hasWebGLSupport()) {
      const rafId = requestAnimationFrame(() => setFallbackActive(true));
      return () => cancelAnimationFrame(rafId);
    }

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    let width = container.clientWidth || 480;
    let height = container.clientHeight || 260;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      const rafId = requestAnimationFrame(() => setFallbackActive(true));
      return () => cancelAnimationFrame(rafId);
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = setupStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.9, 5.2);
    camera.lookAt(0, 0.05, 0);

    // Bright studio 3-point lighting with warm key + cool platinum fill + crimson rim
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.55);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff014f, 0.95);
    rimLight.position.set(-4, 2.5, -4);
    scene.add(rimLight);

    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Soft studio contact grounding disc
    const contactMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    const contactDisc = new THREE.Mesh(new THREE.CircleGeometry(1.75, 36), contactMat);
    contactDisc.rotation.x = -Math.PI / 2;
    contactDisc.position.y = -1.18;
    heroGroup.add(contactDisc);

    let secondaryOrbit: THREE.Object3D | null = null;
    let barMesh: THREE.InstancedMesh | null = null;
    let nodeMesh: THREE.InstancedMesh | null = null;
    const barBaseHeights: number[] = [];

    if (mode === 'web') {
      const aluminumMat = new THREE.MeshStandardMaterial({
        color: 0xdbe2ea,
        metalness: 0.72,
        roughness: 0.28,
      });
      const charcoalMat = new THREE.MeshStandardMaterial({
        color: 0x1e2125,
        metalness: 0.55,
        roughness: 0.35,
      });
      const roseTrimMat = new THREE.MeshStandardMaterial({
        color: 0xff014f,
        metalness: 0.35,
        roughness: 0.25,
      });

      // 1. Brushed aluminum desk plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.12, 1.45), aluminumMat);
      plinth.position.set(0, -0.78, 0.15);
      heroGroup.add(plinth);

      // 2. Charcoal keyboard deck
      const keyboard = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.04, 0.8), charcoalMat);
      keyboard.position.set(0, -0.7, 0.36);
      heroGroup.add(keyboard);

      // 3. Aluminum stand neck
      const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.62, 0.12), aluminumMat);
      standNeck.position.set(0, -0.45, -0.42);
      heroGroup.add(standNeck);

      // 4. Display bezel chassis
      const displayChassis = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.46, 0.09), charcoalMat);
      displayChassis.position.set(0, 0.22, -0.35);
      displayChassis.rotation.x = -0.06;
      heroGroup.add(displayChassis);

      // 5. Light editorial code-editor screen
      const screenTex = createLightCodeScreenTexture(maxAniso);
      const screenMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: screenTex,
        roughness: 0.22,
        metalness: 0.04,
      });
      const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 1.3), screenMat);
      screenPlane.position.set(0, 0.22, -0.295);
      screenPlane.rotation.x = -0.06;
      heroGroup.add(screenPlane);

      // 6. Floating crimson-rose accent card
      const floatMatA = new THREE.MeshStandardMaterial({
        color: 0xff014f,
        metalness: 0.25,
        roughness: 0.25,
        transparent: true,
        opacity: 0.9,
      });
      const floatCardA = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.46, 0.04), floatMatA);
      floatCardA.position.set(-1.35, 0.46, 0.35);
      floatCardA.rotation.y = 0.32;
      heroGroup.add(floatCardA);

      // 7. Floating ceramic white UI card
      const floatMatB = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.15,
        roughness: 0.2,
      });
      const floatCardB = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 0.04), floatMatB);
      floatCardB.position.set(1.32, -0.08, 0.42);
      floatCardB.rotation.y = -0.36;
      heroGroup.add(floatCardB);

      // 8. Crimson-rose orbital ring
      const orbitRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.72, 0.018, 12, 64),
        roseTrimMat
      );
      orbitRing.rotation.x = Math.PI / 2.4;
      orbitRing.rotation.y = 0.22;
      orbitRing.position.y = 0.05;
      heroGroup.add(orbitRing);
      secondaryOrbit = orbitRing;
    } else {
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x1e2125,
        metalness: 0.78,
        roughness: 0.26,
      });
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xff014f,
        wireframe: true,
        transparent: true,
        opacity: 0.52,
      });
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xff014f,
        metalness: 0.45,
        roughness: 0.24,
      });
      const silverRingMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.68,
        roughness: 0.25,
      });

      // 1. Charcoal metallic geodesic core
      const coreSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 1), coreMat);
      coreSphere.position.y = 0.18;
      heroGroup.add(coreSphere);

      // 2. Crimson wireframe lattice shell
      const wireShell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), wireMat);
      wireShell.position.y = 0.18;
      heroGroup.add(wireShell);

      // 3. Crimson equatorial ring
      const eqRing = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.02, 12, 64), ringMat);
      eqRing.position.y = 0.18;
      eqRing.rotation.x = Math.PI / 2.2;
      heroGroup.add(eqRing);
      secondaryOrbit = eqRing;

      // 4. Slate-silver meridian ring
      const meridianRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.015, 12, 64),
        silverRingMat
      );
      meridianRing.position.y = 0.18;
      meridianRing.rotation.y = Math.PI / 4;
      meridianRing.rotation.x = 0.45;
      heroGroup.add(meridianRing);

      // 5. Procedural radial chart grid disc
      const radarTex = createLightRadarGridTexture(maxAniso);
      const radarDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 3.2),
        new THREE.MeshBasicMaterial({
          map: radarTex,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        })
      );
      radarDisc.rotation.x = -Math.PI / 2;
      radarDisc.position.y = -0.98;
      heroGroup.add(radarDisc);

      // 6. Instanced vertical analytics bar columns (crimson-rose + charcoal)
      const barCount = 16;
      const barGeo = new THREE.BoxGeometry(0.11, 1, 0.11);
      const barMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.25,
        roughness: 0.3,
      });
      barMesh = new THREE.InstancedMesh(barGeo, barMat, barCount);
      for (let i = 0; i < barCount; i++) {
        const angle = (i / barCount) * Math.PI * 2;
        const radius = 1.38;
        const h = 0.28 + ((Math.sin(i * 1.4) + 1) * 0.5) * 0.58;
        barBaseHeights.push(h);
        _dummy.position.set(
          Math.cos(angle) * radius,
          -0.96 + h * 0.5,
          Math.sin(angle) * radius
        );
        _dummy.scale.set(1, h, 1);
        _dummy.rotation.set(0, -angle, 0);
        _dummy.updateMatrix();
        barMesh.setMatrixAt(i, _dummy.matrix);
        _color.setHex(i % 2 === 0 ? 0xff014f : 0x334155);
        barMesh.setColorAt(i, _color);
      }
      barMesh.instanceMatrix.needsUpdate = true;
      if (barMesh.instanceColor) barMesh.instanceColor.needsUpdate = true;
      barMesh.computeBoundingSphere();
      heroGroup.add(barMesh);

      // 7. Instanced orbiting data nodes
      const nodeCount = 24;
      const nodeGeo = new THREE.SphereGeometry(0.036, 10, 10);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xff014f,
        roughness: 0.2,
        metalness: 0.3,
      });
      nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
      for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 1.15 + (i % 3) * 0.12;
        _dummy.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          0.18 + r * Math.cos(phi) * 0.72,
          r * Math.sin(phi) * Math.sin(theta)
        );
        _dummy.scale.set(1, 1, 1);
        _dummy.rotation.set(0, 0, 0);
        _dummy.updateMatrix();
        nodeMesh.setMatrixAt(i, _dummy.matrix);
      }
      nodeMesh.instanceMatrix.needsUpdate = true;
      nodeMesh.computeBoundingSphere();
      heroGroup.add(nodeMesh);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || width;
      const nextH = container.clientHeight || height;
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let isDisposed = false;
    let contextLost = false;
    const startTime = performance.now();
    let lastTime = startTime;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
      tick();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const renderFrame = (dt: number, elapsed: number) => {
      const targetRotY = pointerRef.current.x * 0.28 + Math.sin(elapsed * 0.45) * 0.14;
      const targetRotX = pointerRef.current.y * 0.12 + (hoveredRef.current ? -0.05 : 0.03);
      const targetScale = hoveredRef.current ? 1.05 : 1.0;

      heroGroup.rotation.y = THREE.MathUtils.damp(heroGroup.rotation.y, targetRotY, 4.5, dt);
      heroGroup.rotation.x = THREE.MathUtils.damp(heroGroup.rotation.x, targetRotX, 4.5, dt);
      heroGroup.position.y = Math.sin(elapsed * 1.1) * 0.05;
      const s = THREE.MathUtils.damp(heroGroup.scale.x, targetScale, 5, dt);
      heroGroup.scale.set(s, s, s);

      if (secondaryOrbit) {
        secondaryOrbit.rotation.z += dt * (hoveredRef.current ? 0.55 : 0.25);
      }

      if (barMesh && barBaseHeights.length > 0) {
        for (let i = 0; i < barBaseHeights.length; i++) {
          const angle = (i / barBaseHeights.length) * Math.PI * 2;
          const radius = 1.38;
          const pulse = Math.sin(elapsed * 1.8 + i * 0.5) * 0.1;
          const h = Math.max(0.18, barBaseHeights[i] + pulse);
          _dummy.position.set(
            Math.cos(angle) * radius,
            -0.96 + h * 0.5,
            Math.sin(angle) * radius
          );
          _dummy.scale.set(1, h, 1);
          _dummy.rotation.set(0, -angle, 0);
          _dummy.updateMatrix();
          barMesh.setMatrixAt(i, _dummy.matrix);
        }
        barMesh.instanceMatrix.needsUpdate = true;
      }

      if (nodeMesh) {
        nodeMesh.rotation.y += dt * 0.22;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (isDisposed || contextLost) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      renderFrame(dt, elapsed);

      if (reducedMotion) return;

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      disposeSceneResources(scene, envTexture);
      renderer.dispose();
    };
  }, [mode]);

  if (fallbackActive) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center rounded-xl border border-[#DCE1E4] bg-[#E8EDF2]"
        data-testid={`portal-3d-fallback-${mode}`}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          {mode === 'web' ? (
            <Code2 className="h-12 w-12 text-[#FF014F]" strokeWidth={1.35} />
          ) : (
            <BarChart3 className="h-12 w-12 text-[#FF014F]" strokeWidth={1.35} />
          )}
          <span className="font-mono text-xs text-[#3C3E41]">
            {mode === 'web' ? 'Interactive Web Architecture' : 'Interactive Analytics Model'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid={`portal-3d-${mode}`}
      className="h-full w-full select-none"
      aria-hidden="true"
    />
  );
}
