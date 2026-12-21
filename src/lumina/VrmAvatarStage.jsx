import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { RotateCcw, Hand } from 'lucide-react';
import { createVrmAnimator } from './vrmAnimations';

function detectSoftwareWebGL() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /swiftshader|llvmpipe|software|warp/i.test(rendererStr);
  } catch {
    return true;
  }
}

function getMoodRimColor(mood) {
  if (mood === 'happy' || mood === 'excited' || mood === 'encouraging') return 0xffcf7d;
  if (mood === 'sad' || mood === 'stressed' || mood === 'tired') return 0x8bb6ff;
  if (mood === 'calm') return 0x7ce7d4;
  return 0xa5b4fc;
}

export function VrmAvatarStage({
  vrmUrl,
  customBuffer = null,
  customKey = '',
  gesture = 'idle',
  mood = 'neutral',
  isSpeaking = false,
  isListening = false,
  voiceLevel = 0,
  viseme = 'closed',
  cameraMetrics = null,
  waveTrigger = 0,
  nodTrigger = 0,
  backdropClass = 'from-indigo-900 via-slate-900 to-purple-950',
  onLoaded,
  onError
}) {
  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const defaultCamRef = useRef({ pos: new THREE.Vector3(0, 1.38, 1.32), target: new THREE.Vector3(0, 1.24, 0) });
  const [loadPct, setLoadPct] = useState(0);
  const [loading, setLoading] = useState(true);
  const [vrmMetaName, setVrmMetaName] = useState('');

  const stateRef = useRef({
    gesture,
    mood,
    isSpeaking,
    isListening,
    voiceLevel,
    viseme,
    cameraMetrics,
    pointerX: 0,
    pointerY: 0,
    waveUntil: 0,
    nodUntil: 0
  });

  useEffect(() => {
    stateRef.current.gesture = gesture;
    stateRef.current.mood = mood;
    stateRef.current.isSpeaking = isSpeaking;
    stateRef.current.isListening = isListening;
    stateRef.current.voiceLevel = voiceLevel;
    stateRef.current.viseme = viseme;
    stateRef.current.cameraMetrics = cameraMetrics;
  }, [gesture, mood, isSpeaking, isListening, voiceLevel, viseme, cameraMetrics]);

  useEffect(() => {
    if (waveTrigger > 0) stateRef.current.waveUntil = performance.now() + 2600;
  }, [waveTrigger]);

  useEffect(() => {
    if (nodTrigger > 0) stateRef.current.nodUntil = performance.now() + 720;
  }, [nodTrigger]);

  // Trigger a quick wave cleanly from the stage icon
  const triggerWave = () => {
    stateRef.current.waveUntil = performance.now() + 2600;
  };

  const resetCamera = () => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.copy(defaultCamRef.current.pos);
    controls.target.copy(defaultCamRef.current.target);
    controls.update();
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      onError?.(new Error('WebGL unavailable'));
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 20);
    camera.position.set(0, 1.38, 1.32);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.85;
    controls.maxDistance = 3.20;
    controls.minAzimuthAngle = -Math.PI * 0.34;
    controls.maxAzimuthAngle = Math.PI * 0.34;
    controls.minPolarAngle = Math.PI * 0.30;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.set(0, 1.24, 0);
    controls.update();
    controlsRef.current = controls;

    // Balanced studio lighting tuned for MToon cel-shaded VRM avatars (prevents pale over-exposure)
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x475569, 0.58);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 0.96);
    keyLight.position.set(1.2, 2.0, 2.4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc7d2fe, 0.28);
    fillLight.position.set(-1.6, 1.3, 1.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 0.62);
    rimLight.position.set(-0.6, 1.9, -2.0);
    scene.add(rimLight);

    const lookTarget = new THREE.Object3D();
    lookTarget.position.set(0, 1.4, 2.0);
    lookTarget.userData.baseY = 1.4;
    scene.add(lookTarget);

    let disposed = false;
    let activeVrm = null;
    let animator = null;

    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    setLoading(true);
    setLoadPct(0);

    const handleGltfLoaded = (gltf) => {
      if (disposed) {
        const unusedVrm = gltf?.userData?.vrm;
        if (unusedVrm) VRMUtils.deepDispose(unusedVrm.scene);
        return;
      }

      const vrm = gltf?.userData?.vrm;
      if (!vrm) {
        onError?.(new Error('Selected file is not a valid VRM model.'));
        return;
      }

      try {
        VRMUtils.removeUnnecessaryVertices(gltf.scene);
        VRMUtils.rotateVRM0(vrm);
      } catch {
        // non-fatal on some custom community VRMs
      }

      vrm.scene.traverse((obj) => {
        obj.frustumCulled = false;
      });

      scene.add(vrm.scene);
      vrm.scene.updateMatrixWorld(true);

      if (vrm.lookAt) {
        vrm.lookAt.target = lookTarget;
      }

      // Auto-frame upper-body conversational shot with headroom above hair & room below for live captions
      const headNode = vrm.humanoid?.getNormalizedBoneNode?.('head');
      const chestNode = vrm.humanoid?.getNormalizedBoneNode?.('upperChest') || vrm.humanoid?.getNormalizedBoneNode?.('chest');
      const headPos = new THREE.Vector3(0, 1.42, 0);
      const chestPos = new THREE.Vector3(0, 1.18, 0);

      if (headNode) headNode.getWorldPosition(headPos);
      if (chestNode) chestNode.getWorldPosition(chestPos);

      const spanY = Math.max(0.22, headPos.y - chestPos.y);
      const frameY = chestPos.y + spanY * 0.38;
      const dist = THREE.MathUtils.clamp(spanY * 6.8, 1.65, 2.25);

      camera.position.set(0, headPos.y + 0.04, dist);
      controls.target.set(0, frameY, 0);
      controls.update();

      defaultCamRef.current = {
        pos: camera.position.clone(),
        target: controls.target.clone()
      };

      lookTarget.position.set(0, headPos.y, 2.2);
      lookTarget.userData.baseY = headPos.y;

      activeVrm = vrm;
      animator = createVrmAnimator(vrm);
      // Replay greeting wave once the 3D model is actually visible
      if (stateRef.current.waveUntil > 0 || waveTrigger > 0) {
        stateRef.current.waveUntil = performance.now() + 2400;
      }
      setVrmMetaName(vrm.meta?.name || vrm.meta?.title || '');
      setLoadPct(100);
      setLoading(false);
      onLoaded?.(vrm);
    };

    const handleLoadError = (err) => {
      if (disposed) return;
      setLoading(false);
      onError?.(err || new Error('Failed to load VRM avatar'));
    };

    if (customBuffer instanceof ArrayBuffer && customBuffer.byteLength > 0) {
      try {
        loader.parse(customBuffer.slice(0), '', handleGltfLoaded, handleLoadError);
      } catch (err) {
        handleLoadError(err);
      }
    } else if (vrmUrl) {
      loader.load(
        vrmUrl,
        handleGltfLoaded,
        (progress) => {
          if (disposed || !progress?.total) return;
          setLoadPct(Math.min(99, Math.round((progress.loaded / progress.total) * 100)));
        },
        handleLoadError
      );
    } else {
      handleLoadError(new Error('No VRM source configured'));
    }

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      stateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      stateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const onPointerLeave = () => {
      stateRef.current.pointerX = 0;
      stateRef.current.pointerY = 0;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const onContextLost = (e) => {
      e.preventDefault();
      if (!disposed) onError?.(new Error('WebGL context lost'));
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const clock = new THREE.Clock();
    const targetRim = new THREE.Color();
    let frameId = 0;

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();
      const nowMs = performance.now();

      targetRim.setHex(getMoodRimColor(stateRef.current.mood));
      rimLight.color.lerp(targetRim, Math.min(1, dt * 3));

      if (animator && activeVrm) {
        animator.update(dt, t, nowMs, stateRef.current, lookTarget);
      }

      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      ro.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      controlsRef.current = null;
      if (activeVrm) {
        scene.remove(activeVrm.scene);
        VRMUtils.deepDispose(activeVrm.scene);
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [vrmUrl, customBuffer, customKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${backdropClass} overflow-hidden select-none`}>
      {/* Subtle studio halo behind the 3D avatar */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.22),transparent_62%)]"
      />

      {/* Interactive Three.js WebGL VRM Canvas */}
      <div
        ref={containerRef}
        className="relative w-full h-full touch-none cursor-grab active:cursor-grabbing"
        aria-label={vrmMetaName ? `Interactive 3D VRM avatar ${vrmMetaName}` : 'Interactive 3D VRM avatar'}
      />

      {/* Compact stage quick controls (Wave & Reset camera) */}
      {!loading && (
        <div className="absolute right-2.5 top-12 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={triggerWave}
            aria-label="Wave hello"
            title="Wave hello"
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/55 backdrop-blur text-white flex items-center justify-center transition-colors"
          >
            <Hand className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={resetCamera}
            aria-label="Reset 3D camera view"
            title="Reset view"
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/55 backdrop-blur text-white flex items-center justify-center transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Smooth progress loader while downloading/parsing .vrm */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/65 backdrop-blur-sm text-white z-20 pointer-events-none">
          <div className="w-10 h-10 rounded-full border-3 border-white/25 border-t-indigo-400 animate-spin" />
          <div className="text-center space-y-1 px-4">
            <p className="text-xs font-semibold">Loading 3D VRM Avatar...</p>
            <p className="text-[11px] text-white/75">
              {loadPct > 0 ? `${loadPct}% · Cached offline after first load` : 'Preparing skeleton & expressions'}
            </p>
          </div>
          {loadPct > 0 && (
            <div className="w-40 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-indigo-400 transition-all duration-200"
                style={{ width: `${loadPct}%` }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
