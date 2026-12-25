import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createFramePacer, detectSoftwareGl } from '../lib/webgl';

interface ScultaModelViewerProps {
  modelUrl: string;
  label: string;
  accentHex?: string;
  cameraDistance?: number;
  className?: string;
  /** Optional subtle initial Y angle in radians for better architectural composition */
  initialYaw?: number;
}

/**
 * Reusable PBR Three.js viewer for watertight `.glb` CAD models built with `sculta-3d`.
 * - RoomEnvironment + PMREMGenerator ensures crisp metallic/glass reflections.
 * - Normalizes bounding box scale & rests the model flush on y = 0 with a soft contact shadow.
 * - Supports pointer drag/hover inspection with damped return, software-GL fenceSync pacing,
 *   and full resource disposal on unmount.
 */
export function ScultaModelViewer({
  modelUrl,
  label,
  accentHex = '#334155',
  cameraDistance = 4.6,
  className = '',
  initialYaw = -0.58,
}: ScultaModelViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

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
        powerPreference: 'default',
      });
    } catch {
      setStatus('error');
      return;
    }

    const gl = renderer.getContext();
    const isSoftwareGl = detectSoftwareGl(gl);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'grab';
    canvas.style.touchAction = 'pan-y';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `${label} interactive 3D architectural model`);
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    // Studio IBL environment so stainless steel, glass, and brass reflect realistically
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, cameraDistance * 0.44, cameraDistance);
    camera.lookAt(0, 0.85, 0);

    // Architectural studio three-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(4.5, 6.8, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 3.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.9);
    rimLight.position.set(-4.2, 3.6, -4.0);
    scene.add(rimLight);

    // Soft radial contact shadow disc grounded cleanly beneath the model
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 18, 128, 128, 120);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.24)');
      grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.08)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(4.2, 4.2);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.position.y = 0.002;
    scene.add(contactShadow);

    // Hairline architectural plinth ring echoing the accent color
    const ringGeo = new THREE.RingGeometry(1.52, 1.545, 72);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const baseRing = new THREE.Mesh(ringGeo, ringMat);
    baseRing.position.y = 0.004;
    scene.add(baseRing);

    const modelPivot = new THREE.Group();
    modelPivot.rotation.y = initialYaw;
    scene.add(modelPivot);

    // Pre-allocated framing helpers
    const box = new THREE.Box3();
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();

    let disposed = false;
    let isDragging = false;
    let lastPointerX = 0;
    let dragOffsetYaw = 0;
    let hoverTiltX = 0;
    let hoverTiltY = 0;
    let targetYaw = initialYaw;
    let targetPitch = 0;
    let isInView = true;
    let loadedRoot: THREE.Object3D | null = null;

    const resize = () => {
      if (disposed) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      canvas.style.cursor = 'grabbing';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture isn't supported
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        hoverTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.24;
        hoverTiltX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.09;
      }
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        dragOffsetYaw += dx * 0.012;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      canvas.style.cursor = 'grab';
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onPointerLeave = () => {
      hoverTiltX = 0;
      hoverTiltY = 0;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('webglcontextlost', onContextLost, false);

    const pacer = createFramePacer(gl, isSoftwareGl);

    const renderScene = (dt: number, elapsedSec: number) => {
      const spin = prefersReduced || isDragging ? 0 : elapsedSec * 0.22;
      targetYaw = initialYaw + spin + dragOffsetYaw + hoverTiltY;
      targetPitch = hoverTiltX;

      modelPivot.rotation.y = THREE.MathUtils.damp(modelPivot.rotation.y, targetYaw, 5.5, dt);
      modelPivot.rotation.x = THREE.MathUtils.damp(modelPivot.rotation.x, targetPitch, 5.5, dt);
      renderer.render(scene, camera);
    };

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;

        loadedRoot = gltf.scene;
        box.setFromObject(loadedRoot);
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const normScale = 2.65 / maxDim;
        loadedRoot.scale.setScalar(normScale);

        // Recompute bounds post-scale and ground flush at y = 0
        box.setFromObject(loadedRoot);
        box.getCenter(center);
        loadedRoot.position.x -= center.x;
        loadedRoot.position.z -= center.z;
        loadedRoot.position.y -= box.min.y;

        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            if (!isSoftwareGl) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const mat of mats) {
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.envMapIntensity = 1.05;
              }
            }
          }
        });

        modelPivot.add(loadedRoot);
        setStatus('ready');

        // Adjust look target to actual model vertical midpoint
        box.setFromObject(loadedRoot);
        box.getCenter(center);
        camera.lookAt(0, Math.max(center.y * 0.92, 0.55), 0);

        if (prefersReduced) {
          renderScene(1, 0);
        } else {
          let prev = performance.now();
          const start = prev;
          const tick = (now: number) => {
            if (disposed) return;
            const dt = Math.min((now - prev) * 0.001, 0.08);
            prev = now;
            if (isInView && !document.hidden) {
              renderScene(dt, (now - start) * 0.001);
            }
            pacer.schedule(tick);
          };
          renderScene(0.016, 0);
          pacer.schedule(tick);
        }
      },
      undefined,
      () => {
        if (!disposed) {
          setStatus('error');
        }
      },
    );

    return () => {
      disposed = true;
      pacer.cancel();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost, false);

      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) m.dispose();
          }
        });
      }

      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [accentHex, cameraDistance, initialYaw, label, modelUrl]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div
        ref={mountRef}
        data-testid="sculta-model-viewer"
        data-status={status}
        className="w-full h-full"
      />
      {status === 'loading' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <p className="font-tabular-mono text-[11px] tracking-[0.16em] text-[var(--color-text-secondary)] uppercase">
            Loading 3D Model…
          </p>
        </div>
      ) : null}
      {status === 'error' ? (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <p className="text-xs text-[var(--color-text-secondary)]">
            Interactive 3D view unavailable for {label}.
          </p>
        </div>
      ) : null}
    </div>
  );
}
