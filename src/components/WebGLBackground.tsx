import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createFramePacer, detectSoftwareGl } from '../lib/webgl';

/**
 * Subtle, architectural WebGL background layer suited to OSM Group's light neutral
 * editorial palette. Renders a luminous flowing topographic lattice and restrained
 * horizon nodes that respond gently to pointer movement and vertical scroll depth.
 */
export function WebGLBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const gl = renderer.getContext();
    const isSoftwareGl = detectSoftwareGl(gl);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
    camera.position.set(0, 4.4, 11.5);
    camera.lookAt(0, -0.4, 0);

    // Architectural topographic lattice (clean slate hairline waves)
    const segX = isSoftwareGl ? 28 : 42;
    const segZ = isSoftwareGl ? 18 : 26;
    const planeGeo = new THREE.PlaneGeometry(34, 22, segX, segZ);
    planeGeo.rotateX(-Math.PI / 2);

    const basePositions = new Float32Array(
      (planeGeo.attributes.position as THREE.BufferAttribute).array,
    );

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x334155,
      wireframe: true,
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
    });
    const lattice = new THREE.Mesh(planeGeo, wireMat);
    lattice.position.set(0, -1.8, -1.5);
    scene.add(lattice);

    // Delicate elevated structural nodes matching OSM's 54-company network
    const nodeCount = 54;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeBaseY = new Float32Array(nodeCount);
    const nodePhases = new Float32Array(nodeCount);
    const nodeColors = new Float32Array(nodeCount * 3);

    const paletteSlate = new THREE.Color(0x334155);
    const paletteCobalt = new THREE.Color(0x1d4ed8);
    const paletteBrass = new THREE.Color(0x9a7b4f);

    for (let i = 0; i < nodeCount; i++) {
      // Deterministic golden-angle spread so the field looks curated, not noisy
      const angle = i * 2.3999632;
      const radius = 1.6 + Math.sqrt(i / nodeCount) * 11.2;
      const x = Math.cos(angle) * radius * 1.25;
      const z = Math.sin(angle) * radius * 0.78 - 1.5;
      const y = (Math.sin(i * 1.7) * 0.8 + 0.55) * (0.65 + (i % 5) * 0.14);

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;
      nodeBaseY[i] = y;
      nodePhases[i] = i * 0.43;

      const c = i % 9 === 0 ? paletteBrass : i % 3 === 0 ? paletteCobalt : paletteSlate;
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: isSoftwareGl ? 0.16 : 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const nodeCloud = new THREE.Points(pointsGeo, pointsMat);
    scene.add(nodeCloud);

    // Subtle geometric meridian lines connecting nearby nodes into an understated web
    const lineCoords: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodePositions[i * 3] - nodePositions[j * 3];
        const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1];
        const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 11.5) {
          lineCoords.push(
            nodePositions[i * 3],
            nodePositions[i * 3 + 1],
            nodePositions[i * 3 + 2],
            nodePositions[j * 3],
            nodePositions[j * 3 + 1],
            nodePositions[j * 3 + 2],
          );
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
    });
    const meshLines = new THREE.LineSegments(linesGeo, linesMat);
    scene.add(meshLines);

    // Pre-allocated state (zero GC inside animation loop)
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollNorm = 0;
    let smoothScroll = 0;
    let isVisible = true;
    let disposed = false;

    const resize = () => {
      if (disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollNorm = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };

    resize();
    handleScroll();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
    const nodePosAttr = pointsGeo.attributes.position as THREE.BufferAttribute;

    const renderFrame = (timeSec: number) => {
      smoothX = THREE.MathUtils.lerp(smoothX, pointerX, 0.045);
      smoothY = THREE.MathUtils.lerp(smoothY, pointerY, 0.045);
      smoothScroll = THREE.MathUtils.lerp(smoothScroll, scrollNorm, 0.06);

      // Gentle topographic wave undulation on the architectural grid
      const arr = posAttr.array as Float32Array;
      const count = posAttr.count;
      for (let i = 0; i < count; i++) {
        const bx = basePositions[i * 3];
        const bz = basePositions[i * 3 + 2];
        arr[i * 3 + 1] =
          Math.sin(bx * 0.24 + timeSec * 0.42) * 0.42 +
          Math.cos(bz * 0.31 - timeSec * 0.34) * 0.36;
      }
      posAttr.needsUpdate = true;

      // Subtle vertical breath on the 54 corporate nodes
      const nArr = nodePosAttr.array as Float32Array;
      for (let i = 0; i < nodeCount; i++) {
        nArr[i * 3 + 1] = nodeBaseY[i] + Math.sin(timeSec * 0.55 + nodePhases[i]) * 0.14;
      }
      nodePosAttr.needsUpdate = true;

      const driftAngle = timeSec * 0.032 + smoothScroll * 0.48;
      nodeCloud.rotation.y = driftAngle;
      meshLines.rotation.y = driftAngle;
      lattice.rotation.z = smoothX * 0.03;

      camera.position.x = smoothX * 1.15;
      camera.position.y = 4.4 - smoothY * 0.55 - smoothScroll * 1.1;
      camera.position.z = 11.5 - smoothScroll * 1.6;
      camera.lookAt(0, -0.35 - smoothScroll * 0.5, -1.0);

      renderer.render(scene, camera);
    };

    const pacer = createFramePacer(gl, isSoftwareGl);

    if (prefersReduced) {
      renderFrame(0.8);
    } else {
      const startTime = performance.now();
      const tick = (now: number) => {
        if (disposed) return;
        if (isVisible) {
          renderFrame((now - startTime) * 0.001);
        }
        pacer.schedule(tick);
      };
      renderFrame(0);
      pacer.schedule(tick);
    }

    return () => {
      disposed = true;
      pacer.cancel();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);

      planeGeo.dispose();
      wireMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="webgl-background"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
