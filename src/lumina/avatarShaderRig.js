import * as THREE from 'three';
const ananyaPixarImg = '/lumina/ananya.webp';
const arjunPixarImg = '/lumina/arjun.webp';

export const CHARACTER_RIG_SPECS                                        = {
  ananya: {
    id: 'ananya',
    imageUrl: ananyaPixarImg,
    imageAspect: 896 / 1200,
    focusCenterY: 0.455,
    leftEye: [0.455, 0.335],
    rightEye: [0.556, 0.335],
    eyeRadius: [0.031, 0.020],
    leftBrow: [0.453, 0.305],
    rightBrow: [0.558, 0.305],
    browRadius: [0.036, 0.015],
    mouth: [0.505, 0.404],
    mouthRadius: [0.044, 0.018],
    headPivot: [0.505, 0.468],
    headCenter: [0.505, 0.340],
    headRadius: [0.165, 0.168],
    torsoCenter: [0.500, 0.595],
    torsoRadius: [0.240, 0.165],
    handPivot: [0.785, 0.625],
    handCenter: [0.805, 0.560],
    handRadius: [0.095, 0.095],
    hairLeft: [0.375, 0.480],
    hairRight: [0.625, 0.480],
    hairRadius: [0.085, 0.155],
  },
  arjun: {
    id: 'arjun',
    imageUrl: arjunPixarImg,
    imageAspect: 896 / 1200,
    focusCenterY: 0.545,
    leftEye: [0.496, 0.402],
    rightEye: [0.584, 0.408],
    eyeRadius: [0.029, 0.018],
    leftBrow: [0.495, 0.375],
    rightBrow: [0.588, 0.382],
    browRadius: [0.034, 0.014],
    mouth: [0.533, 0.474],
    mouthRadius: [0.038, 0.016],
    headPivot: [0.550, 0.530],
    headCenter: [0.542, 0.405],
    headRadius: [0.145, 0.152],
    torsoCenter: [0.560, 0.655],
    torsoRadius: [0.255, 0.180],
    handPivot: [0.695, 0.700],
    handCenter: [0.595, 0.635],
    handRadius: [0.115, 0.105],
    hairLeft: [0.455, 0.340],
    hairRight: [0.620, 0.350],
    hairRadius: [0.055, 0.065],
  },
};

export const AVATAR_VERTEX_SHADER = /* glsl */ `
  varying vec2 vQuadUv;
  void main() {
    vQuadUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const AVATAR_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vQuadUv;

  uniform sampler2D uTex;
  uniform float uTexReady;
  uniform float uTime;
  uniform float uViewportAspect;
  uniform float uImageAspect;
  uniform float uFocusCenterY;

  uniform vec2 uLeftEye;
  uniform vec2 uRightEye;
  uniform vec2 uEyeRadius;
  uniform vec2 uLeftBrow;
  uniform vec2 uRightBrow;
  uniform vec2 uBrowRadius;
  uniform vec2 uMouth;
  uniform vec2 uMouthRadius;
  uniform vec2 uHeadPivot;
  uniform vec2 uHeadCenter;
  uniform vec2 uHeadRadius;
  uniform vec2 uTorsoCenter;
  uniform vec2 uTorsoRadius;
  uniform vec2 uHandPivot;
  uniform vec2 uHandCenter;
  uniform vec2 uHandRadius;
  uniform vec2 uHairLeft;
  uniform vec2 uHairRight;
  uniform vec2 uHairRadius;

  // Real-time animated channels
  uniform vec2 uPointer;
  uniform float uBreath;
  uniform float uLean;
  uniform float uHeadYaw;
  uniform float uHeadPitch;
  uniform float uHeadRoll;
  uniform float uHairSway;
  uniform float uHandWave;
  uniform float uHandLift;
  uniform float uBlink;
  uniform float uEyeOpen;
  uniform vec2 uEyeLook;
  uniform float uBrowLift;
  uniform float uBrowTiltL;
  uniform float uBrowTiltR;
  uniform float uSmile;
  uniform float uJawOpen;
  uniform float uMouthWide;
  uniform float uMoodWarmth;

  vec2 toTopDownCoverUV(vec2 quadUv) {
    // quadUv: x 0..1 left-right, y 0..1 bottom-top
    // Return top-down image uv: x 0..1 left-right, y 0..1 top-bottom
    float qx = quadUv.x;
    float qy = 1.0 - quadUv.y;

    float ux = qx;
    float uy = qy;

    if (uViewportAspect > uImageAspect) {
      float visibleH = uImageAspect / uViewportAspect;
      float minY = clamp(uFocusCenterY - visibleH * 0.5, 0.0, 1.0 - visibleH);
      uy = minY + qy * visibleH;
    } else {
      float visibleW = uViewportAspect / uImageAspect;
      float minX = 0.5 - visibleW * 0.5;
      ux = minX + qx * visibleW;
    }

    return vec2(ux, uy);
  }

  vec4 sampleImg(vec2 p) {
    vec2 c = clamp(p, vec2(0.002), vec2(0.998));
    return texture2D(uTex, vec2(c.x, 1.0 - c.y));
  }

  float gaussEll(vec2 p, vec2 center, vec2 radius) {
    vec2 d = (p - center) / radius;
    return exp(-dot(d, d) * 1.45);
  }

  vec2 rot2(vec2 v, float a) {
    float s = sin(a);
    float c = cos(a);
    return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
  }

  void main() {
    if (uTexReady < 0.5) {
      gl_FragColor = vec4(0.918, 0.855, 0.780, 1.0);
      return;
    }

    vec2 p = toTopDownCoverUV(vQuadUv);

    // Subtle 3D portrait parallax + living breathing camera micro-drift
    vec2 parallax = uPointer * vec2(0.005, -0.004) + vec2(sin(uTime * 0.55), cos(uTime * 0.42)) * 0.0014;
    float bgDepth = clamp((p.y - 0.15) * 0.7, 0.1, 1.0);
    p += parallax * (0.45 + 0.55 * bgDepth);

    // 1. Torso gentle breathing & empathetic lean
    float torsoW = gaussEll(p, uTorsoCenter, uTorsoRadius);
    p.y -= torsoW * (uBreath * 0.0045 + uLean * 0.005);
    p = uTorsoCenter + (p - uTorsoCenter) * (1.0 - torsoW * uLean * 0.022);

    // 2. Hand & forearm gesture warp around wrist pivot
    float handW = gaussEll(p, uHandCenter, uHandRadius);
    if (handW > 0.01) {
      vec2 relH = p - uHandPivot;
      vec2 rotH = rot2(relH, -uHandWave * handW);
      p = uHandPivot + rotH;
      p.y += uHandLift * handW * 0.012;
    }

    // 3. Flowing long hair breeze sway (gentle outside face center)
    float hairLW = gaussEll(p, uHairLeft, uHairRadius);
    float hairRW = gaussEll(p, uHairRight, uHairRadius);
    p.x -= (hairLW * 0.9 + hairRW * 0.7) * uHairSway * 0.0065;

    // 4. Cohesive Head & Neck articulation around headPivot
    float headW = smoothstep(0.06, 0.62, gaussEll(p, uHeadCenter, uHeadRadius));
    if (headW > 0.005) {
      vec2 rel = p - uHeadPivot;
      // Roll around neck pivot
      vec2 rotated = rot2(rel, -uHeadRoll * headW);
      p = uHeadPivot + rotated;
      // Pitch nod + 2.5D yaw center shift (stronger near nose/face center)
      float faceCenterW = gaussEll(p, uHeadCenter + vec2(0.0, 0.02), uHeadRadius * 0.68);
      p.y -= uHeadPitch * faceCenterW * 0.018;
      p.x -= uHeadYaw * faceCenterW * 0.016;
    }

    // Transform landmark centers consistently with head motion so facial shader tracks head!
    vec2 hOff = vec2(uHeadYaw * 0.014, uHeadPitch * 0.015);
    vec2 lEye = uHeadPivot + rot2(uLeftEye - uHeadPivot, uHeadRoll) + hOff;
    vec2 rEye = uHeadPivot + rot2(uRightEye - uHeadPivot, uHeadRoll) + hOff;
    vec2 lBrow = uHeadPivot + rot2(uLeftBrow - uHeadPivot, uHeadRoll) + hOff;
    vec2 rBrow = uHeadPivot + rot2(uRightBrow - uHeadPivot, uHeadRoll) + hOff;
    vec2 mouthC = uHeadPivot + rot2(uMouth - uHeadPivot, uHeadRoll) + hOff;

    // 5. Eyebrow expressions (happy/surprised lift, sad inner tilt, thinking asymmetry)
    float lBrowW = gaussEll(p, lBrow, uBrowRadius);
    float rBrowW = gaussEll(p, rBrow, uBrowRadius);
    float lInnerX = clamp((p.x - lBrow.x) / uBrowRadius.x, -1.0, 1.0); // +1 toward nose
    float rInnerX = clamp((rBrow.x - p.x) / uBrowRadius.x, -1.0, 1.0); // +1 toward nose
    p.y += lBrowW * (uBrowLift + lInnerX * uBrowTiltL);
    p.y += rBrowW * (uBrowLift + rInnerX * uBrowTiltR);

    // 6. Mouth Smile & Jaw Lip-Sync deformation
    vec2 mRel = (p - mouthC) / uMouthRadius;
    float mEll = dot(mRel, mRel);
    float mouthZone = exp(-mEll * 1.15);

    // Horizontal lip stretch ('ee' wide vs 'o' narrow)
    float wideFactor = mix(1.0, uMouthWide, mouthZone * smoothstep(-0.3, 0.4, mRel.y + 0.6));
    p.x = mouthC.x + (p.x - mouthC.x) / wideFactor;

    // Smile corner curvature (positive lifts corners up, negative gently softens/dips)
    float cornerWeight = smoothstep(0.25, 0.95, abs(mRel.x)) * exp(-mRel.y * mRel.y * 1.6) * exp(-mRel.x * mRel.x * 0.45);
    p.y += cornerWeight * uSmile * 0.0052;

    // Lower jaw & lower lip drop during speech visemes
    float lowerMouthMask = smoothstep(-0.15, 0.45, mRel.y) * smoothstep(2.4, 0.2, mRel.y) * exp(-mRel.x * mRel.x * 0.85);
    float jawDrop = uJawOpen * 0.0175;
    p.y -= lowerMouthMask * jawDrop;

    // 7. Expressive Eye Widening & Pupil Gaze Micro-Saccades
    vec2 lEyeRel = (p - lEye) / uEyeRadius;
    vec2 rEyeRel = (p - rEye) / uEyeRadius;
    float lEyeDist = length(lEyeRel);
    float rEyeDist = length(rEyeRel);

    // Eye widen on surprised / attentive listening
    float lWiden = exp(-lEyeDist * lEyeDist * 1.1) * (uEyeOpen - 1.0);
    float rWiden = exp(-rEyeDist * rEyeDist * 1.1) * (uEyeOpen - 1.0);
    p -= (p - lEye) * lWiden * 0.35;
    p -= (p - rEye) * rWiden * 0.35;

    // Subtle iris gaze shift inside sclera opening
    float lIrisMask = smoothstep(0.68, 0.22, lEyeDist);
    float rIrisMask = smoothstep(0.68, 0.22, rEyeDist);
    p -= uEyeLook * vec2(0.0038, 0.0028) * (lIrisMask + rIrisMask);

    // Sample base Pixar 3D character render
    vec4 col = sampleImg(p);

    // 8. Seamless Photorealistic Blinking & Upper Eyelash Crease
    for (int i = 0; i < 2; i++) {
      vec2 ec = i == 0 ? lEye : rEye;
      vec2 er = (p - ec) / uEyeRadius;
      float ed = length(er);

      if (ed < 1.15 && uBlink > 0.01) {
        float topY = -0.82;
        float botY = 0.78;
        float lidPos = mix(topY, botY, uBlink);

        // Soft upper eyelid cover sampling real skin just above the upper lid crease
        float insideLid = smoothstep(lidPos + 0.12, lidPos - 0.08, er.y) * smoothstep(1.08, 0.68, ed);
        if (insideLid > 0.005) {
          vec2 skinSampleUV = vec2(p.x, ec.y - uEyeRadius.y * (1.12 - (lidPos - er.y) * 0.25));
          vec3 lidSkin = sampleImg(skinSampleUV).rgb;
          // Natural subtle eyelid shading gradient toward lash edge
          float lidShade = mix(0.96, 0.78, smoothstep(topY, lidPos, er.y));
          col.rgb = mix(col.rgb, lidSkin * lidShade, insideLid);
        }

        // Crisp dark upper eyelash curve moving down with the blink
        float lashLine = exp(-pow((er.y - lidPos) * 5.2, 2.0)) * smoothstep(1.05, 0.45, abs(er.x)) * smoothstep(0.02, 0.22, uBlink);
        col.rgb = mix(col.rgb, vec3(0.06, 0.04, 0.04), lashLine * 0.78);
      }

      // Subtle happy Duchenne lower-lid warmth
      if (ed < 1.1 && uSmile > 0.25) {
        float lowerSquint = smoothstep(0.45, 0.85, er.y) * smoothstep(1.05, 0.55, ed) * clamp((uSmile - 0.25) * 0.65, 0.0, 0.45);
        vec2 cheekSkinUV = vec2(p.x, ec.y + uEyeRadius.y * 1.25);
        col.rgb = mix(col.rgb, sampleImg(cheekSkinUV).rgb, lowerSquint);
      }
    }

    // 9. Darkened Oral Cavity Shadow inside Open Mouth during Speech Visemes
    if (uJawOpen > 0.06) {
      vec2 cavRel = (p - mouthC) / vec2(uMouthRadius.x * 0.56 * uMouthWide, max(0.002, jawDrop * 0.68));
      // Cavity sits right beneath upper teeth line
      cavRel.y = (p.y - (mouthC.y + 0.0025)) / max(0.002, jawDrop * 0.55);
      float cavDist = length(cavRel);
      float cavMask = smoothstep(1.05, 0.28, cavDist) * smoothstep(0.06, 0.35, uJawOpen);
      vec3 oralShadow = vec3(0.13, 0.032, 0.042);
      col.rgb = mix(col.rgb, oralShadow, cavMask * 0.82);
    }

    // 10. Subtle Study-Room Golden-Hour Lighting & Mood Polish
    float fairyGlow = 0.018 * sin(uTime * 1.9 + p.x * 9.0) * smoothstep(0.55, 0.92, p.x) * smoothstep(0.55, 0.15, p.y);
    col.rgb += vec3(0.024, 0.017, 0.007) * (fairyGlow + uMoodWarmth * 0.35);

    gl_FragColor = vec4(col.rgb, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createAvatarShaderUniforms(spec                  ) {
  return {
    uTex: { value: null                         },
    uTexReady: { value: 0 },
    uTime: { value: 0 },
    uViewportAspect: { value: 1 },
    uImageAspect: { value: spec.imageAspect },
    uFocusCenterY: { value: spec.focusCenterY },
    uLeftEye: { value: new THREE.Vector2(...spec.leftEye) },
    uRightEye: { value: new THREE.Vector2(...spec.rightEye) },
    uEyeRadius: { value: new THREE.Vector2(...spec.eyeRadius) },
    uLeftBrow: { value: new THREE.Vector2(...spec.leftBrow) },
    uRightBrow: { value: new THREE.Vector2(...spec.rightBrow) },
    uBrowRadius: { value: new THREE.Vector2(...spec.browRadius) },
    uMouth: { value: new THREE.Vector2(...spec.mouth) },
    uMouthRadius: { value: new THREE.Vector2(...spec.mouthRadius) },
    uHeadPivot: { value: new THREE.Vector2(...spec.headPivot) },
    uHeadCenter: { value: new THREE.Vector2(...spec.headCenter) },
    uHeadRadius: { value: new THREE.Vector2(...spec.headRadius) },
    uTorsoCenter: { value: new THREE.Vector2(...spec.torsoCenter) },
    uTorsoRadius: { value: new THREE.Vector2(...spec.torsoRadius) },
    uHandPivot: { value: new THREE.Vector2(...spec.handPivot) },
    uHandCenter: { value: new THREE.Vector2(...spec.handCenter) },
    uHandRadius: { value: new THREE.Vector2(...spec.handRadius) },
    uHairLeft: { value: new THREE.Vector2(...spec.hairLeft) },
    uHairRight: { value: new THREE.Vector2(...spec.hairRight) },
    uHairRadius: { value: new THREE.Vector2(...spec.hairRadius) },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uBreath: { value: 0 },
    uLean: { value: 0 },
    uHeadYaw: { value: 0 },
    uHeadPitch: { value: 0 },
    uHeadRoll: { value: 0 },
    uHairSway: { value: 0 },
    uHandWave: { value: 0 },
    uHandLift: { value: 0 },
    uBlink: { value: 0 },
    uEyeOpen: { value: 1 },
    uEyeLook: { value: new THREE.Vector2(0, 0) },
    uBrowLift: { value: 0 },
    uBrowTiltL: { value: 0 },
    uBrowTiltR: { value: 0 },
    uSmile: { value: 0.2 },
    uJawOpen: { value: 0 },
    uMouthWide: { value: 1 },
    uMoodWarmth: { value: 0.2 },
  };
}
