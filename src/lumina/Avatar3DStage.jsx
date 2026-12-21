import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { AVATAR_FRAGMENT_SHADER, AVATAR_VERTEX_SHADER, CHARACTER_RIG_SPECS, createAvatarShaderUniforms } from './avatarShaderRig';
import { COMPANION_PROFILES } from './data/companions';

function detectSoftwareWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const Avatar3DStage = ({
  companionId,
  gesture,
  mood,
  isSpeaking,
  isListening = false,
  voiceLevel = 0,
  nodTrigger = 0,
  waveTrigger = 0,
  viseme = 'closed',
  cameraMetrics = null,
  onError
}) => {
  const mountRef = useRef(null);
  const uniformsRef = useRef(null);
  const texturesRef = useRef({});
  const stateRef = useRef({
    companionId,
    gesture,
    mood,
    isSpeaking,
    isListening,
    voiceLevel,
    viseme,
    cameraMetrics,
    waveUntil: 0,
    nodUntil: 0,
    pointerX: 0,
    pointerY: 0
  });

  useEffect(() => {
    stateRef.current.companionId = companionId;
    stateRef.current.gesture = gesture;
    stateRef.current.mood = mood;
    stateRef.current.isSpeaking = isSpeaking;
    stateRef.current.isListening = isListening;
    stateRef.current.voiceLevel = voiceLevel;
    stateRef.current.viseme = viseme;
    stateRef.current.cameraMetrics = cameraMetrics;
  }, [companionId, gesture, mood, isSpeaking, isListening, voiceLevel, viseme, cameraMetrics]);

  useEffect(() => {
    if (waveTrigger > 0) {
      stateRef.current.waveUntil = performance.now() + 2100;
    }
  }, [waveTrigger]);

  useEffect(() => {
    if (nodTrigger > 0) {
      stateRef.current.nodUntil = performance.now() + 720;
    }
  }, [nodTrigger]);

  // Swap landmark uniforms & preloaded character texture when switching Ananya <-> Arjun
  useEffect(() => {
    const uniforms = uniformsRef.current;
    if (!uniforms) return;
    const spec = CHARACTER_RIG_SPECS[companionId] || CHARACTER_RIG_SPECS.ananya;
    uniforms.uImageAspect.value = spec.imageAspect;
    uniforms.uFocusCenterY.value = spec.focusCenterY;
    uniforms.uFaceTilt.value = spec.faceTilt || 0;
    uniforms.uLeftEye.value.set(...spec.leftEye);
    uniforms.uRightEye.value.set(...spec.rightEye);
    uniforms.uEyeRadius.value.set(...spec.eyeRadius);
    uniforms.uLeftBrow.value.set(...spec.leftBrow);
    uniforms.uRightBrow.value.set(...spec.rightBrow);
    uniforms.uBrowRadius.value.set(...spec.browRadius);
    uniforms.uMouth.value.set(...spec.mouth);
    uniforms.uMouthRadius.value.set(...spec.mouthRadius);
    uniforms.uHeadPivot.value.set(...spec.headPivot);
    uniforms.uHeadCenter.value.set(...spec.headCenter);
    uniforms.uHeadRadius.value.set(...spec.headRadius);
    uniforms.uCheekLeft.value.set(...spec.cheekLeft);
    uniforms.uCheekRight.value.set(...spec.cheekRight);
    uniforms.uTorsoCenter.value.set(...spec.torsoCenter);
    uniforms.uTorsoRadius.value.set(...spec.torsoRadius);
    uniforms.uHandPivot.value.set(...spec.handPivot);
    uniforms.uHandCenter.value.set(...spec.handCenter);
    uniforms.uHandRadius.value.set(...spec.handRadius);
    uniforms.uHairLeft.value.set(...spec.hairLeft);
    uniforms.uHairRight.value.set(...spec.hairRight);
    uniforms.uHairRadius.value.set(...spec.hairRadius);
    const tex = texturesRef.current[companionId];
    if (tex) {
      uniforms.uTex.value = tex;
      uniforms.uTexReady.value = 1;
    }
  }, [companionId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance'
      });
    } catch {
      onError?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const initialSpec = CHARACTER_RIG_SPECS[stateRef.current.companionId] || CHARACTER_RIG_SPECS.ananya;
    const uniforms = createAvatarShaderUniforms(initialSpec);
    uniforms.uViewportAspect.value = width / height;
    uniformsRef.current = uniforms;

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const shaderMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: AVATAR_VERTEX_SHADER,
      fragmentShader: AVATAR_FRAGMENT_SHADER
    });
    const quadMesh = new THREE.Mesh(quadGeo, shaderMat);
    scene.add(quadMesh);

    let disposed = false;
    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    ['ananya', 'arjun'].forEach((id) => {
      const spec = CHARACTER_RIG_SPECS[id];
      loader.load(
        spec.imageUrl,
        (loadedTex) => {
          if (disposed) {
            loadedTex.dispose();
            return;
          }
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
          loadedTex.magFilter = THREE.LinearFilter;
          loadedTex.anisotropy = maxAniso;
          loadedTex.needsUpdate = true;
          texturesRef.current[id] = loadedTex;
          if (stateRef.current.companionId === id) {
            uniforms.uTex.value = loadedTex;
            uniforms.uTexReady.value = 1;
          }
        },
        undefined,
        () => {
          onError?.();
        }
      );
    });

    const clock = new THREE.Clock();
    let frameId = 0;
    let nextBlinkAt = 2.1;
    let blinkDuration = 0.16;
    let blinkAmount = 0;
    let nextSaccadeAt = 1.6;
    let saccadeX = 0;
    let saccadeY = 0;

    // Smoothed kinematic channels (exponential damping for lifelike muscular inertia)
    let curPointerX = 0;
    let curPointerY = 0;
    let curLean = 0;
    let curHeadYaw = 0;
    let curHeadPitch = 0;
    let curHeadRoll = 0;
    let curHandWave = 0;
    let curHandLift = 0;
    let curUpperDroop = 0;
    let curLowerSquint = 0;
    let curEyeOpen = 1;
    let curEyeLookX = 0;
    let curEyeLookY = 0;
    let curBrowLift = 0;
    let curBrowTiltL = 0;
    let curBrowTiltR = 0;
    let curSmile = 0.18;
    let curMouthClose = 0.35;
    let curJawOpen = 0;
    let curMouthWide = 1;
    let curCheekRaise = 0;
    let curWarmth = 0.2;
    let curCoolness = 0;

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();
      const nowMs = performance.now();
      const s = stateRef.current;

      // Natural blinking cadence + occasional double-blink + slower drowsy blinks when tired
      if (t >= nextBlinkAt) {
        const bPhase = (t - nextBlinkAt) / blinkDuration;
        if (bPhase >= 1) {
          const isDouble = Math.sin(t * 7.13) > 0.78;
          nextBlinkAt = t + (isDouble ? 0.22 : s.mood === 'tired' ? 2.1 : 2.6 + ((t * 1.43) % 1.8));
          blinkDuration = s.mood === 'tired' ? 0.26 : 0.15;
          blinkAmount = 0;
        } else {
          blinkAmount = Math.sin(bPhase * Math.PI);
        }
      }

      // Natural human eye micro-saccades (prevents static lifeless stare)
      if (t >= nextSaccadeAt) {
        nextSaccadeAt = t + 1.4 + ((t * 3.17) % 1.9);
        saccadeX = Math.sin(t * 11.3) * 0.22;
        saccadeY = Math.cos(t * 8.7) * 0.14;
      }

      // Camera user-face tracking & smile mirroring
      const cam = s.cameraMetrics;
      const camLookX = cam?.faceDetected ? (cam.facePosition === 'left' ? -0.35 : cam.facePosition === 'right' ? 0.35 : 0) : 0;
      const camMirrorSmile = cam?.faceDetected && cam.smiling ? 0.35 : 0;

      // Compute expression & emotional posture targets across all 7 moods + interactive states
      let tLean = 0;
      let tHeadYaw = s.pointerX * 0.42 + camLookX * 0.38;
      let tHeadPitch = -s.pointerY * 0.22 + Math.sin(t * 0.85) * 0.07;
      let tHeadRoll = Math.sin(t * 0.65) * 0.022;
      let tHandWave = Math.sin(t * 1.4) * 0.015;
      let tHandLift = 0;
      let tUpperDroop = 0;
      let tLowerSquint = 0.05;
      let tEyeOpen = 1;
      let tEyeLookX = s.pointerX * 0.55 + camLookX * 0.45 + saccadeX * 0.35;
      let tEyeLookY = s.pointerY * 0.45 + saccadeY * 0.35;
      let tBrowLift = 0;
      let tBrowTiltL = 0;
      let tBrowTiltR = 0;
      let tSmile = 0.2 + camMirrorSmile;
      let tMouthClose = s.isSpeaking ? 0 : 0.45;
      let tCheekRaise = camMirrorSmile * 0.4;
      let tWarmth = 0.2 + camMirrorSmile * 0.25;
      let tCoolness = 0;

      if (s.mood === 'happy' || s.gesture === 'celebrating') {
        tBrowLift = 0.0075; // cheerful warm eyebrow lift
        tSmile = 0.98;
        tMouthClose = 0.0;
        tLowerSquint = 0.30;
        tCheekRaise = 0.84;
        tEyeOpen = 1.04;
        tWarmth = 0.78;
      } else if (s.mood === 'excited' || s.mood === 'surprised' || s.gesture === 'surprised') {
        tBrowLift = 0.0110; // high arched delighted eyebrows
        tEyeOpen = 1.12;
        tSmile = s.mood === 'excited' ? 0.94 : 0.25;
        tMouthClose = 0.0;
        tLowerSquint = s.mood === 'excited' ? 0.24 : 0.0;
        tCheekRaise = s.mood === 'excited' ? 0.78 : 0.1;
        tHeadPitch -= 0.24;
        tHandLift = 0.68;
        tWarmth = 0.78;
      } else if (s.mood === 'calm') {
        tLean = 0.18;
        tHeadRoll = 0.018 + Math.sin(t * 0.45) * 0.016;
        tUpperDroop = 0.15;
        tLowerSquint = 0.12;
        tBrowLift = 0.0022;
        tSmile = 0.35;
        tMouthClose = 0.92;
        tCheekRaise = 0.25;
        tWarmth = 0.32;
      } else if (s.mood === 'tired') {
        tLean = 0.14;
        tHeadPitch += 0.24 + Math.sin(t * 0.55) * 0.08;
        tHeadRoll = 0.044;
        tUpperDroop = 0.44;
        tBrowLift = -0.0038; // relaxed lowered drowsy brows
        tBrowTiltL = 0.0045;
        tBrowTiltR = 0.0045;
        tSmile = -0.24;
        tMouthClose = 0.96;
        tEyeLookY += 0.22;
        tWarmth = 0.05;
        tCoolness = 0.30;
      } else if (s.mood === 'stressed') {
        tLean = 0.62;
        tHeadPitch += 0.20;
        tHeadRoll = -0.048;
        tUpperDroop = 0.16;
        tBrowLift = -0.0026; // caring furrowed brow + inner concern lift
        tBrowTiltL = 0.0115;
        tBrowTiltR = 0.0115;
        tSmile = -0.58;
        tMouthClose = 0.96;
        tEyeLookX *= 0.4;
        tWarmth = 0.08;
        tCoolness = 0.38;
      } else if (s.mood === 'sad' || s.gesture === 'comforting') {
        tLean = 0.76;
        tHeadPitch += 0.34;
        tHeadRoll = 0.068;
        tUpperDroop = 0.24;
        tBrowLift = -0.0012;
        tBrowTiltL = 0.0145; // unmistakable AU1+AU4 oblique empathetic inner brow arch
        tBrowTiltR = 0.0145;
        tSmile = -0.92;
        tMouthClose = 0.98;
        tEyeLookY += 0.26;
        tWarmth = 0.0;
        tCoolness = 0.55;
      } else if (s.mood === 'thinking' || s.gesture === 'thinking') {
        tHeadYaw += 0.40;
        tHeadPitch -= 0.18;
        tHeadRoll = -0.068;
        tBrowLift = 0.0025;
        tBrowTiltL = 0.0062; // asymmetric curious brow raise
        tBrowTiltR = -0.0052;
        tSmile = -0.08;
        tMouthClose = 0.95;
        tEyeLookX = 0.65;
        tEyeLookY = -0.45;
      } else if (s.mood === 'encouraging' || s.gesture === 'encouraging') {
        tLean = 0.42;
        tBrowLift = 0.0052;
        tSmile = 0.78;
        tMouthClose = 0.05;
        tLowerSquint = 0.20;
        tCheekRaise = 0.55;
        tHeadPitch += Math.sin(t * 2.4) * 0.20;
        tHandLift = 0.38 + Math.sin(t * 3.4) * 0.20;
        tWarmth = 0.65;
      } else if (s.mood === 'shy' || s.gesture === 'shy') {
        tHeadRoll = -0.072;
        tHeadPitch += 0.22;
        tBrowLift = 0.0032;
        tSmile = 0.62;
        tLowerSquint = 0.18;
        tEyeLookY = 0.35;
        tWarmth = 0.72;
      }

      if (s.isListening) {
        const vLevel = THREE.MathUtils.clamp(s.voiceLevel, 0, 1);
        tLean = Math.max(tLean, 0.32 + vLevel * 0.25);
        tHeadRoll += 0.055 + Math.sin(t * 1.15) * 0.025;
        tHeadPitch += Math.sin(t * (2 + vLevel * 1.4)) * (0.16 + vLevel * 0.16);
        tHeadYaw += Math.sin(t * 0.85) * 0.08;
        tEyeOpen = Math.max(tEyeOpen, 1.06 + vLevel * 0.04);
        tUpperDroop *= 0.4;
        tEyeLookX *= 0.3;
        tEyeLookY *= 0.3;
        tBrowLift += 0.0032 + vLevel * 0.0018;
        tSmile = Math.max(tSmile, 0.38 + vLevel * 0.12);
        tWarmth = Math.max(tWarmth, 0.42);
      }

      if (s.isSpeaking) {
        tHeadPitch += Math.sin(t * 4.2) * 0.22;
        tHeadYaw += Math.sin(t * 2.1) * 0.25;
        tBrowLift += Math.max(0, Math.sin(t * 3.4)) * 0.0022;
        tHandWave = Math.sin(t * 4.4) * 0.052;
        tHandLift = 0.32 + Math.sin(t * 3.4) * 0.20;
        tEyeLookX *= 0.4;
        tEyeLookY *= 0.4;
      }

      const isWavingNow = nowMs < s.waveUntil || s.gesture === 'greeting';
      if (isWavingNow) {
        tHandWave = Math.sin(t * 10.5) * 0.14;
        tHandLift = 0.85;
      }
      if (nowMs < s.nodUntil) {
        const nodPhase = Math.sin(((s.nodUntil - nowMs) / 720) * Math.PI);
        tHeadPitch += nodPhase * 0.55;
      }

      // Speech viseme mouth targets
      let tJawOpen = 0;
      let tMouthWide = 1;
      if (s.isSpeaking) {
        const flutter = 0.78 + 0.22 * Math.sin(t * 18);
        if (s.viseme === 'o' || s.viseme === 'oh' || s.viseme === 'ou') {
          tJawOpen = (s.viseme === 'ou' ? 0.72 : 0.90) * flutter;
          tMouthWide = s.viseme === 'ou' ? 0.76 : 0.82;
          tMouthClose = 0.0;
        } else if (s.viseme === 'a' || s.viseme === 'aa') {
          tJawOpen = 0.72 * flutter;
          tMouthWide = 1.03;
          tMouthClose = 0.0;
        } else if (s.viseme === 'ee' || s.viseme === 'ih') {
          tJawOpen = (s.viseme === 'ih' ? 0.30 : 0.38) * flutter;
          tMouthWide = s.viseme === 'ih' ? 1.09 : 1.13;
          tMouthClose = 0.0;
        } else if (s.viseme === 'f') {
          tJawOpen = 0.16;
          tMouthWide = 1.06;
          tMouthClose = 0.55;
        } else {
          tJawOpen = 0.0;
          tMouthWide = 0.98;
          tMouthClose = 0.92;
        }
      } else if (s.mood === 'surprised' || s.gesture === 'surprised') {
        tJawOpen = 0.55;
        tMouthWide = 0.86;
        tMouthClose = 0.0;
      }

      // Exponential smoothing for organic lifelike facial muscles
      curPointerX = THREE.MathUtils.damp(curPointerX, s.pointerX, 6, dt);
      curPointerY = THREE.MathUtils.damp(curPointerY, s.pointerY, 6, dt);
      curLean = THREE.MathUtils.damp(curLean, tLean, 4.5, dt);
      curHeadYaw = THREE.MathUtils.damp(curHeadYaw, tHeadYaw, 6.2, dt);
      curHeadPitch = THREE.MathUtils.damp(curHeadPitch, tHeadPitch, 6.8, dt);
      curHeadRoll = THREE.MathUtils.damp(curHeadRoll, tHeadRoll, 6.2, dt);
      curHandWave = THREE.MathUtils.damp(curHandWave, tHandWave, 10, dt);
      curHandLift = THREE.MathUtils.damp(curHandLift, tHandLift, 7, dt);
      curUpperDroop = THREE.MathUtils.damp(curUpperDroop, tUpperDroop, 6, dt);
      curLowerSquint = THREE.MathUtils.damp(curLowerSquint, tLowerSquint, 7, dt);
      curEyeOpen = THREE.MathUtils.damp(curEyeOpen, tEyeOpen, 8, dt);
      curEyeLookX = THREE.MathUtils.damp(curEyeLookX, tEyeLookX, 9, dt);
      curEyeLookY = THREE.MathUtils.damp(curEyeLookY, tEyeLookY, 9, dt);
      curBrowLift = THREE.MathUtils.damp(curBrowLift, tBrowLift, 8.5, dt);
      curBrowTiltL = THREE.MathUtils.damp(curBrowTiltL, tBrowTiltL, 8.5, dt);
      curBrowTiltR = THREE.MathUtils.damp(curBrowTiltR, tBrowTiltR, 8.5, dt);
      curSmile = THREE.MathUtils.damp(curSmile, tSmile, 7, dt);
      curMouthClose = THREE.MathUtils.damp(curMouthClose, tMouthClose, 14, dt);
      curJawOpen = THREE.MathUtils.damp(curJawOpen, tJawOpen, 18, dt);
      curMouthWide = THREE.MathUtils.damp(curMouthWide, tMouthWide, 14, dt);
      curCheekRaise = THREE.MathUtils.damp(curCheekRaise, tCheekRaise, 6.5, dt);
      curWarmth = THREE.MathUtils.damp(curWarmth, tWarmth, 4, dt);
      curCoolness = THREE.MathUtils.damp(curCoolness, tCoolness, 4, dt);

      const breathSpeed = s.mood === 'calm' || s.mood === 'tired' ? 1.05 : s.mood === 'excited' ? 2.1 : 1.5;

      uniforms.uTime.value = t;
      uniforms.uPointer.value.set(curPointerX, curPointerY);
      uniforms.uBreath.value = Math.sin(t * breathSpeed);
      uniforms.uLean.value = curLean;
      uniforms.uHeadYaw.value = curHeadYaw;
      uniforms.uHeadPitch.value = curHeadPitch;
      uniforms.uHeadRoll.value = curHeadRoll;
      uniforms.uHairSway.value = Math.sin(t * 1.25);
      uniforms.uHandWave.value = curHandWave;
      uniforms.uHandLift.value = curHandLift;
      uniforms.uBlink.value = blinkAmount;
      uniforms.uUpperLidDroop.value = curUpperDroop;
      uniforms.uLowerLidSquint.value = curLowerSquint;
      uniforms.uEyeOpen.value = curEyeOpen;
      uniforms.uEyeLook.value.set(curEyeLookX, curEyeLookY);
      uniforms.uBrowLift.value = curBrowLift;
      uniforms.uBrowTiltL.value = curBrowTiltL;
      uniforms.uBrowTiltR.value = curBrowTiltR;
      uniforms.uSmile.value = curSmile;
      uniforms.uMouthClose.value = curMouthClose;
      uniforms.uJawOpen.value = curJawOpen;
      uniforms.uMouthWide.value = curMouthWide;
      uniforms.uCheekRaise.value = curCheekRaise;
      uniforms.uMoodWarmth.value = curWarmth;
      uniforms.uMoodCoolness.value = curCoolness;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      uniforms.uViewportAspect.value = w / h;
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      quadGeo.dispose();
      shaderMat.dispose();
      Object.values(texturesRef.current).forEach((tex) => tex?.dispose());
      texturesRef.current = {};
      uniformsRef.current = null;
      renderer.dispose();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    stateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    stateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handlePointerLeave = () => {
    stateRef.current.pointerX = 0;
    stateRef.current.pointerY = 0;
  };

  const profileName = COMPANION_PROFILES[companionId]?.name || 'Companion';

  return (
    <div
      ref={mountRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="w-full h-full overflow-hidden bg-slate-900 touch-pan-y"
      role="img"
      aria-label={`${profileName}, animated AI companion`}
    />
  );
};
