import * as THREE from 'three';

const damp = THREE.MathUtils.damp;

/** Resolves a preset or case-insensitive custom expression name registered on the VRM. */
export function buildExpressionResolver(vrm) {
  const manager = vrm?.expressionManager;
  const available = new Map();
  if (manager?.expressions) {
    for (const expr of manager.expressions) {
      if (expr?.expressionName) {
        available.set(expr.expressionName.toLowerCase(), expr.expressionName);
      }
    }
  }
  const has = (name) => available.has(String(name || '').toLowerCase());
  const resolve = (name) => available.get(String(name || '').toLowerCase()) || null;
  const set = (name, weight) => {
    if (!manager) return;
    const key = resolve(name);
    if (!key) return;
    manager.setValue(key, THREE.MathUtils.clamp(weight, 0, 1));
  };
  return { has, resolve, set };
}

/** Maps a 5-vowel viseme label (+ legacy 'a'/'o' and 'f') into co-articulated VRM mouth weights. */
export function getVrmLipSyncTargets(viseme, voiceLevel = 0, t = 0) {
  const flutter = 0.84 + 0.16 * Math.sin(t * 17.5);
  const boost = THREE.MathUtils.clamp(voiceLevel, 0, 1) * 0.25;
  const amp = THREE.MathUtils.clamp(flutter + boost, 0.55, 1.0);

  switch (viseme) {
    case 'aa':
    case 'a':
      return { aa: 0.90 * amp, ih: 0.10 * amp, ou: 0, ee: 0, oh: 0.08 * amp };
    case 'ih':
      return { aa: 0.08 * amp, ih: 0.82 * amp, ou: 0, ee: 0.18 * amp, oh: 0 };
    case 'ou':
      return { aa: 0, ih: 0, ou: 0.90 * amp, ee: 0, oh: 0.18 * amp };
    case 'ee':
      return { aa: 0.08 * amp, ih: 0.16 * amp, ou: 0, ee: 0.86 * amp, oh: 0 };
    case 'oh':
    case 'o':
      return { aa: 0.12 * amp, ih: 0, ou: 0.22 * amp, ee: 0, oh: 0.88 * amp };
    case 'f':
      return { aa: 0, ih: 0.28 * amp, ou: 0.24 * amp, ee: 0.08 * amp, oh: 0 };
    default:
      return { aa: 0, ih: 0, ou: 0, ee: 0, oh: 0 };
  }
}

/** Target VRM facial expression weights for all LearnMate Companion moods and gestures. */
export function getVrmEmotionTargets(mood, gesture, cameraSmile = 0) {
  const targets = {
    happy: cameraSmile * 0.45,
    sad: 0,
    angry: 0,
    relaxed: 0.12,
    surprised: 0,
    lidFloor: 0
  };

  if (mood === 'happy' || gesture === 'celebrating') {
    targets.happy = 0.56; // warm open-eyed smile without squeezing eyes fully shut
    targets.relaxed = 0.24;
  } else if (mood === 'excited') {
    targets.happy = 0.72;
    targets.surprised = 0.28;
  } else if (mood === 'surprised' || gesture === 'surprised') {
    targets.surprised = 0.85;
    targets.relaxed = 0;
  } else if (mood === 'calm') {
    targets.relaxed = 0.72;
    targets.happy = 0.24;
    targets.lidFloor = 0.10;
  } else if (mood === 'tired') {
    targets.relaxed = 0.50;
    targets.sad = 0.26;
    targets.lidFloor = 0.34;
  } else if (mood === 'stressed') {
    targets.sad = 0.52;
    targets.angry = 0.14;
    targets.relaxed = 0.04;
    targets.lidFloor = 0.10;
  } else if (mood === 'sad' || gesture === 'comforting') {
    targets.sad = 0.82;
    targets.relaxed = 0.05;
    targets.lidFloor = 0.14;
  } else if (mood === 'thinking' || gesture === 'thinking') {
    targets.relaxed = 0.10;
    targets.angry = 0.16;
  } else if (mood === 'encouraging' || gesture === 'encouraging') {
    targets.happy = 0.65;
    targets.relaxed = 0.28;
  } else if (mood === 'shy' || gesture === 'shy') {
    targets.happy = 0.45;
    targets.relaxed = 0.34;
  }

  return targets;
}

/** Creates a stateful procedural VRM animator (blinking, expressions, lip sync, full humanoid rig). */
export function createVrmAnimator(vrm) {
  const expr = buildExpressionResolver(vrm);
  const humanoid = vrm?.humanoid;
  const bone = (name) => humanoid?.getNormalizedBoneNode?.(name) || null;

  const bones = {
    hips: bone('hips'),
    spine: bone('spine'),
    chest: bone('chest'),
    upperChest: bone('upperChest'),
    neck: bone('neck'),
    head: bone('head'),
    leftShoulder: bone('leftShoulder'),
    rightShoulder: bone('rightShoulder'),
    leftUpperArm: bone('leftUpperArm'),
    rightUpperArm: bone('rightUpperArm'),
    leftLowerArm: bone('leftLowerArm'),
    rightLowerArm: bone('rightLowerArm'),
    leftHand: bone('leftHand'),
    rightHand: bone('rightHand'),
    leftThumbProximal: bone('leftThumbProximal'),
    rightThumbProximal: bone('rightThumbProximal'),
    leftIndexProximal: bone('leftIndexProximal'),
    leftMiddleProximal: bone('leftMiddleProximal'),
    leftRingProximal: bone('leftRingProximal'),
    leftLittleProximal: bone('leftLittleProximal'),
    rightIndexProximal: bone('rightIndexProximal'),
    rightMiddleProximal: bone('rightMiddleProximal'),
    rightRingProximal: bone('rightRingProximal'),
    rightLittleProximal: bone('rightLittleProximal')
  };

  const baseHipsY = bones.hips ? bones.hips.position.y : 0;

  let nextBlinkAt = 2.0;
  let blinkDuration = 0.15;
  let blinkAmount = 0;
  let nextSaccadeAt = 1.5;
  let saccadeX = 0;
  let saccadeY = 0;

  // Smoothed facial weights
  const curExpr = {
    happy: 0.15,
    sad: 0,
    angry: 0,
    relaxed: 0.14,
    surprised: 0,
    blink: 0,
    aa: 0,
    ih: 0,
    ou: 0,
    ee: 0,
    oh: 0
  };

  // Helper to smoothly damp a bone's XYZ euler rotation
  const dampRot = (node, x, y, z, lambda, dt) => {
    if (!node) return;
    node.rotation.x = damp(node.rotation.x, x, lambda, dt);
    node.rotation.y = damp(node.rotation.y, y, lambda, dt);
    node.rotation.z = damp(node.rotation.z, z, lambda, dt);
  };

  const relaxFingers = () => {
    const curl = 0.22;
    if (bones.leftIndexProximal) bones.leftIndexProximal.rotation.z = curl * 0.85;
    if (bones.leftMiddleProximal) bones.leftMiddleProximal.rotation.z = curl;
    if (bones.leftRingProximal) bones.leftRingProximal.rotation.z = curl * 1.1;
    if (bones.leftLittleProximal) bones.leftLittleProximal.rotation.z = curl * 1.2;
    if (bones.rightIndexProximal) bones.rightIndexProximal.rotation.z = -curl * 0.85;
    if (bones.rightMiddleProximal) bones.rightMiddleProximal.rotation.z = -curl;
    if (bones.rightRingProximal) bones.rightRingProximal.rotation.z = -curl * 1.1;
    if (bones.rightLittleProximal) bones.rightLittleProximal.rotation.z = -curl * 1.2;
    if (bones.leftThumbProximal) bones.leftThumbProximal.rotation.y = 0.16;
    if (bones.rightThumbProximal) bones.rightThumbProximal.rotation.y = -0.16;
  };
  relaxFingers();

  const update = (dt, t, nowMs, state, lookTarget) => {
    // 1. Natural auto-blinking (with occasional double-blink & slower drowsy blinks when tired)
    if (t >= nextBlinkAt) {
      const phase = (t - nextBlinkAt) / blinkDuration;
      if (phase >= 1) {
        const isDouble = Math.sin(t * 7.31) > 0.78;
        nextBlinkAt = t + (isDouble ? 0.22 : state.mood === 'tired' ? 2.0 : 2.5 + ((t * 1.37) % 2.1));
        blinkDuration = state.mood === 'tired' ? 0.28 : 0.15;
        blinkAmount = 0;
      } else {
        blinkAmount = Math.sin(phase * Math.PI);
      }
    }

    // 2. Micro-saccades for living eye gaze
    if (t >= nextSaccadeAt) {
      nextSaccadeAt = t + 1.35 + ((t * 3.19) % 1.95);
      saccadeX = Math.sin(t * 11.1) * 0.18;
      saccadeY = Math.cos(t * 8.4) * 0.10;
    }

    const cam = state.cameraMetrics;
    const camLookX = cam?.faceDetected ? (cam.facePosition === 'left' ? -0.35 : cam.facePosition === 'right' ? 0.35 : 0) : 0;
    const camSmile = cam?.faceDetected && cam.smiling ? 0.45 : 0;

    // 3. Facial expressions + smile-safe blinking + 5-vowel lip sync
    const emoTargets = getVrmEmotionTargets(state.mood, state.gesture, camSmile);
    if (state.isListening) {
      emoTargets.happy = Math.max(emoTargets.happy, 0.28 + THREE.MathUtils.clamp(state.voiceLevel, 0, 1) * 0.18);
      emoTargets.lidFloor *= 0.35;
    }

    curExpr.happy = damp(curExpr.happy, emoTargets.happy, 6.0, dt);
    curExpr.sad = damp(curExpr.sad, emoTargets.sad, 6.0, dt);
    curExpr.angry = damp(curExpr.angry, emoTargets.angry, 6.0, dt);
    curExpr.relaxed = damp(curExpr.relaxed, emoTargets.relaxed, 5.5, dt);
    curExpr.surprised = damp(curExpr.surprised, emoTargets.surprised, 7.0, dt);

    // Suppress heavy blink distortion during full happy smiles (VRoid eyes already close/squint on joy)
    const blinkScale = Math.max(0.22, 1 - curExpr.happy * 0.68);
    const targetBlink = Math.max(emoTargets.lidFloor, blinkAmount * blinkScale);
    curExpr.blink = damp(curExpr.blink, targetBlink, 22, dt);

    // Lip sync (5 standard VRM vowels + subtle ambient emotion mouth)
    let lipTargets;
    if (state.isSpeaking) {
      lipTargets = getVrmLipSyncTargets(state.viseme, state.voiceLevel, t);
    } else if (state.mood === 'surprised' || state.gesture === 'surprised') {
      lipTargets = { aa: 0.18, ih: 0, ou: 0, ee: 0, oh: 0.42 };
    } else if (state.mood === 'excited') {
      lipTargets = { aa: 0.16, ih: 0, ou: 0, ee: 0.08, oh: 0 };
    } else {
      lipTargets = { aa: 0, ih: 0, ou: 0, ee: 0, oh: 0 };
    }
    const lipLambda = state.isSpeaking ? 20 : 12;
    curExpr.aa = damp(curExpr.aa, lipTargets.aa, lipLambda, dt);
    curExpr.ih = damp(curExpr.ih, lipTargets.ih, lipLambda, dt);
    curExpr.ou = damp(curExpr.ou, lipTargets.ou, lipLambda, dt);
    curExpr.ee = damp(curExpr.ee, lipTargets.ee, lipLambda, dt);
    curExpr.oh = damp(curExpr.oh, lipTargets.oh, lipLambda, dt);

    expr.set('happy', curExpr.happy);
    expr.set('sad', curExpr.sad);
    expr.set('angry', curExpr.angry);
    expr.set('relaxed', curExpr.relaxed);
    expr.set('surprised', curExpr.surprised);
    expr.set('blink', curExpr.blink);
    expr.set('aa', curExpr.aa);
    expr.set('ih', curExpr.ih);
    expr.set('ou', curExpr.ou);
    expr.set('ee', curExpr.ee);
    expr.set('oh', curExpr.oh);

    // 4. Breathing & Posture
    const breathSpeed = state.mood === 'calm' || state.mood === 'tired' ? 1.15 : state.mood === 'excited' ? 2.15 : 1.55;
    const breath = Math.sin(t * breathSpeed);
    const sway = Math.sin(t * 0.68);
    const isWaving = nowMs < state.waveUntil || state.gesture === 'greeting';
    const isNodding = nowMs < state.nodUntil;
    const vLevel = THREE.MathUtils.clamp(state.voiceLevel || 0, 0, 1);

    let spinePitch = 0.025 + breath * 0.014;
    let spineRoll = sway * 0.016;
    let chestPitch = breath * 0.018;
    let headPitch = -state.pointerY * 0.14 + Math.sin(t * 0.85) * 0.018;
    let headYaw = state.pointerX * 0.24 + camLookX * 0.22 + saccadeX * 0.08;
    let headRoll = Math.sin(t * 0.55) * 0.028;

    // Natural relaxed arms (verified in @pixiv/three-vrm v3: +Z lowers LEFT arm, -Z lowers RIGHT arm)
    let lShoulderZ = -breath * 0.015;
    let rShoulderZ = breath * 0.015;
    let lUpperArmZ = 1.24 - breath * 0.02;
    let lUpperArmY = 0.10;
    let lUpperArmX = 0.04;
    let lLowerArmY = 0.26;
    let lLowerArmZ = 0.0;

    let rUpperArmZ = -1.24 + breath * 0.02;
    let rUpperArmY = -0.10;
    let rUpperArmX = 0.04;
    let rLowerArmY = -0.26;
    let rLowerArmZ = 0.0;

    // Mood-specific full-body posture
    if (state.mood === 'sad' || state.gesture === 'comforting') {
      spinePitch += 0.07;
      headPitch += 0.14;
      headRoll += 0.08;
      lShoulderZ += 0.04;
      rShoulderZ -= 0.04;
    } else if (state.mood === 'tired') {
      spinePitch += 0.08;
      headPitch += 0.14 + Math.sin(t * 0.6) * 0.025;
      headRoll += 0.06;
      lShoulderZ += 0.055;
      rShoulderZ -= 0.055;
    } else if (state.mood === 'stressed') {
      spinePitch += 0.055;
      headPitch += 0.07;
      headRoll -= 0.07;
    } else if (state.mood === 'calm') {
      headRoll += Math.sin(t * 0.48) * 0.032;
      lUpperArmZ = 1.28;
      rUpperArmZ = -1.28;
    } else if (state.mood === 'excited' || state.gesture === 'celebrating') {
      spinePitch -= 0.02;
      headPitch -= 0.05 + Math.abs(Math.sin(t * 4.2)) * 0.025;
      lUpperArmZ = 1.06 - Math.sin(t * 3.8) * 0.06;
      rUpperArmZ = -1.06 + Math.sin(t * 3.8) * 0.06;
      lLowerArmY = 0.48;
      rLowerArmY = -0.48;
    } else if (state.mood === 'thinking' || state.gesture === 'thinking') {
      headYaw += 0.16;
      headPitch -= 0.05;
      headRoll -= 0.09;
      // Right arm gently lifts forward in contemplative pose
      rUpperArmZ = -0.82;
      rUpperArmY = -0.58;
      rUpperArmX = 0.12;
      rLowerArmY = -1.18;
      rLowerArmZ = 0.42;
    } else if (state.mood === 'shy' || state.gesture === 'shy') {
      headRoll -= 0.09;
      headPitch += 0.09;
      lShoulderZ -= 0.03;
      rShoulderZ += 0.03;
    }

    if (state.isListening) {
      spinePitch += 0.055 + vLevel * 0.025;
      headRoll += 0.06;
      headPitch += Math.sin(t * (2.1 + vLevel * 1.2)) * (0.04 + vLevel * 0.03);
    }

    if (state.isSpeaking) {
      headPitch += Math.sin(t * 4.3) * 0.042 + Math.sin(t * 8.1) * 0.014;
      headYaw += Math.sin(t * 2.0) * 0.052;
      headRoll += Math.sin(t * 1.45) * 0.032;
      chestPitch += Math.sin(t * 3.4) * 0.018;
      // Conversational explaining forearm gestures
      if (!isWaving) {
        const talkSwing = Math.sin(t * 3.2);
        lUpperArmZ = 1.08 - talkSwing * 0.05;
        lUpperArmY = 0.22;
        lLowerArmY = 0.56 + Math.max(0, -talkSwing) * 0.24;
        rUpperArmZ = -1.04 - talkSwing * 0.05;
        rUpperArmY = -0.26;
        rLowerArmY = -0.60 - Math.max(0, talkSwing) * 0.26;
      }
    }

    if (isWaving) {
      const waveSwing = Math.sin(t * 8.8);
      // Friendly right-hand wave tucked cleanly beside shoulder/cheek so it stays in-frame on mobile
      rUpperArmZ = -0.82;
      rUpperArmY = -0.78;
      rUpperArmX = -0.22;
      rLowerArmY = -0.55;
      rLowerArmZ = 1.68 + waveSwing * 0.22;
      headRoll -= 0.05;
      headPitch -= 0.02;
    }

    if (isNodding) {
      const phase = Math.sin(((state.nodUntil - nowMs) / 720) * Math.PI * 2);
      headPitch += phase * 0.14;
    }

    // Subtle organic hip sway & height bob
    if (bones.hips) {
      bones.hips.position.y = damp(bones.hips.position.y, baseHipsY + breath * 0.004 + (state.mood === 'excited' ? Math.abs(Math.sin(t * 4.2)) * 0.008 : 0), 5, dt);
      dampRot(bones.hips, 0, sway * 0.026, sway * 0.014, 4, dt);
    }

    dampRot(bones.spine, spinePitch, sway * 0.012, spineRoll, 5, dt);
    dampRot(bones.chest, chestPitch, 0, -spineRoll * 0.5, 5, dt);
    dampRot(bones.upperChest, breath * 0.012, 0, 0, 5, dt);
    dampRot(bones.neck, headPitch * 0.35, headYaw * 0.35, headRoll * 0.35, 6, dt);
    dampRot(bones.head, headPitch * 0.65, headYaw * 0.65, headRoll * 0.65, 6.5, dt);

    dampRot(bones.leftShoulder, 0, 0, lShoulderZ, 5, dt);
    dampRot(bones.rightShoulder, 0, 0, rShoulderZ, 5, dt);
    dampRot(bones.leftUpperArm, lUpperArmX, lUpperArmY, lUpperArmZ, 6.5, dt);
    dampRot(bones.rightUpperArm, rUpperArmX, rUpperArmY, rUpperArmZ, isWaving ? 10 : 6.5, dt);
    dampRot(bones.leftLowerArm, 0, lLowerArmY, lLowerArmZ, 7, dt);
    dampRot(bones.rightLowerArm, 0, rLowerArmY, rLowerArmZ, isWaving ? 12 : 7, dt);
    dampRot(bones.leftHand, 0, 0, 0.05, 7, dt);
    dampRot(bones.rightHand, 0, 0, isWaving ? -0.10 + Math.sin(t * 8.8) * 0.16 : -0.05, 10, dt);

    // 5. Eye Look-At target tracks pointer, user face from camera, and micro-saccades
    if (lookTarget) {
      const targetX = state.mood === 'thinking' ? 0.85 : state.pointerX * 0.95 + camLookX * 0.85 + saccadeX;
      const targetY = (state.mood === 'thinking' ? 0.45 : state.mood === 'sad' || state.mood === 'tired' ? -0.35 : 0) + state.pointerY * 0.55 + saccadeY;
      lookTarget.position.x = damp(lookTarget.position.x, targetX, 7, dt);
      lookTarget.position.y = damp(lookTarget.position.y, lookTarget.userData.baseY + targetY, 7, dt);
    }

    // Advance VRM expressions, constraints, lookAt, and SpringBone hair/clothing physics
    vrm.update(dt);
  };

  return { update, hasExpression: expr.has };
}
