import * as THREE from 'three';

const ananyaPixarImg = '/lumina/ananya.webp';
const arjunPixarImg = '/lumina/arjun.webp';

// Pixel-verified UV landmarks against 896x1200 Ananya & Arjun portrait renders
export const CHARACTER_RIG_SPECS = {
  ananya: {
    id: 'ananya',
    imageUrl: ananyaPixarImg,
    imageAspect: 896 / 1200,
    focusCenterY: 0.445,
    faceTilt: 0.0,
    leftEye: [0.456, 0.340],
    rightEye: [0.562, 0.338],
    eyeRadius: [0.032, 0.017],
    leftBrow: [0.456, 0.308],
    rightBrow: [0.562, 0.306],
    browRadius: [0.039, 0.015],
    mouth: [0.512, 0.402],
    mouthRadius: [0.047, 0.019],
    headPivot: [0.510, 0.468],
    headCenter: [0.510, 0.348],
    headRadius: [0.155, 0.160],
    cheekLeft: [0.442, 0.376],
    cheekRight: [0.580, 0.374],
    torsoCenter: [0.505, 0.595],
    torsoRadius: [0.230, 0.160],
    handPivot: [0.785, 0.625],
    handCenter: [0.805, 0.560],
    handRadius: [0.095, 0.095],
    hairLeft: [0.375, 0.475],
    hairRight: [0.635, 0.475],
    hairRadius: [0.080, 0.150]
  },
  arjun: {
    id: 'arjun',
    imageUrl: arjunPixarImg,
    imageAspect: 896 / 1200,
    focusCenterY: 0.485,
    faceTilt: -0.188,
    leftEye: [0.455, 0.419],
    rightEye: [0.544, 0.408],
    eyeRadius: [0.029, 0.013],
    leftBrow: [0.453, 0.397],
    rightBrow: [0.544, 0.383],
    browRadius: [0.036, 0.014],
    mouth: [0.515, 0.483],
    mouthRadius: [0.044, 0.017],
    headPivot: [0.525, 0.530],
    headCenter: [0.498, 0.416],
    headRadius: [0.145, 0.152],
    cheekLeft: [0.445, 0.458],
    cheekRight: [0.566, 0.442],
    torsoCenter: [0.545, 0.655],
    torsoRadius: [0.245, 0.175],
    handPivot: [0.695, 0.700],
    handCenter: [0.595, 0.635],
    handRadius: [0.112, 0.102],
    hairLeft: [0.415, 0.340],
    hairRight: [0.585, 0.335],
    hairRadius: [0.055, 0.065]
  }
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
  uniform float uFaceTilt;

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
  uniform vec2 uCheekLeft;
  uniform vec2 uCheekRight;
  uniform vec2 uTorsoCenter;
  uniform vec2 uTorsoRadius;
  uniform vec2 uHandPivot;
  uniform vec2 uHandCenter;
  uniform vec2 uHandRadius;
  uniform vec2 uHairLeft;
  uniform vec2 uHairRight;
  uniform vec2 uHairRadius;

  // Real-time animated channels (in visual screen-upwards convention: +browLift = eyebrows UP, +smile = corners UP)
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
  uniform float uUpperLidDroop;
  uniform float uLowerLidSquint;
  uniform float uEyeOpen;
  uniform vec2 uEyeLook;
  uniform float uBrowLift;
  uniform float uBrowTiltL;
  uniform float uBrowTiltR;
  uniform float uSmile;
  uniform float uMouthClose;
  uniform float uJawOpen;
  uniform float uMouthWide;
  uniform float uCheekRaise;
  uniform float uMoodWarmth;
  uniform float uMoodCoolness;

  vec2 toTopDownCoverUV(vec2 quadUv) {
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
    return exp(-dot(d, d) * 1.65);
  }

  vec2 rot2(vec2 v, float a) {
    float s = sin(a);
    float c = cos(a);
    return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
  }

  vec2 toLocalTilt(vec2 p, vec2 center, float tilt) {
    vec2 d = p - center;
    d.y /= uImageAspect;
    d = rot2(d, -tilt);
    d.y *= uImageAspect;
    return d;
  }

  vec2 fromLocalTilt(vec2 localOffset, float tilt) {
    vec2 d = localOffset;
    d.y /= uImageAspect;
    d = rot2(d, tilt);
    d.y *= uImageAspect;
    return d;
  }

  void main() {
    if (uTexReady < 0.5) {
      gl_FragColor = vec4(0.10, 0.12, 0.20, 1.0);
      return;
    }

    vec2 p = toTopDownCoverUV(vQuadUv);

    // Subtle foreground-weighted parallax
    vec2 parallax = uPointer * vec2(0.0032, -0.0024) + vec2(sin(uTime * 0.52), cos(uTime * 0.40)) * 0.0009;
    float fgMask = smoothstep(0.08, 0.55, gaussEll(p, uHeadCenter + vec2(0.0, 0.14), vec2(0.28, 0.34)));
    p += parallax * (0.20 + 0.80 * fgMask);

    // 1. Torso gentle breathing & empathetic lean
    float torsoW = smoothstep(0.12, 0.78, gaussEll(p, uTorsoCenter, uTorsoRadius));
    p.y -= torsoW * (uBreath * 0.0040 + uLean * 0.0045);
    p = uTorsoCenter + (p - uTorsoCenter) * (1.0 - torsoW * uLean * 0.018);

    // 2. Hand & forearm gesture warp around wrist pivot
    float handW = smoothstep(0.15, 0.75, gaussEll(p, uHandCenter, uHandRadius));
    if (handW > 0.005) {
      vec2 relH = p - uHandPivot;
      vec2 rotH = rot2(relH, -uHandWave * handW);
      p = uHandPivot + rotH;
      p.y += uHandLift * handW * 0.011;
    }

    // 3. Soft hair micro-sway
    float hairLW = smoothstep(0.15, 0.80, gaussEll(p, uHairLeft, uHairRadius));
    float hairRW = smoothstep(0.15, 0.80, gaussEll(p, uHairRight, uHairRadius));
    p.x -= (hairLW * 0.85 + hairRW * 0.65) * uHairSway * 0.0040;

    // 4. Cohesive Head articulation strictly clamped inside head silhouette
    float headEll = gaussEll(p, uHeadCenter, uHeadRadius);
    float headW = smoothstep(0.22, 0.76, headEll);
    if (headW > 0.002) {
      vec2 rel = p - uHeadPivot;
      vec2 rotated = rot2(rel, -uHeadRoll * headW);
      p = uHeadPivot + rotated;
      float faceInterior = smoothstep(0.28, 0.85, gaussEll(p, uHeadCenter + vec2(0.0, 0.015), uHeadRadius * 0.72));
      p.y -= uHeadPitch * faceInterior * 0.013;
      p.x -= uHeadYaw * faceInterior * 0.012;
    }

    // Step 4 already inverted uHeadRoll/uHeadYaw/uHeadPitch in sample-space p back to rest pose!
    // Keeping landmarks in rest-pose UV locks every facial rig pixel to the eyes, brows, and mouth through any head motion.
    float activeTilt = uFaceTilt;
    vec2 lEye = uLeftEye;
    vec2 rEye = uRightEye;
    vec2 lBrow = uLeftBrow;
    vec2 rBrow = uRightBrow;
    vec2 mouthC = uMouth;
    vec2 lCheek = uCheekLeft;
    vec2 rCheek = uCheekRight;

    // 5. Tilted-space Eyebrow Rig (+uBrowLift / +uBrowTilt shifts eyebrows VISUALLY UPWARD!)
    vec2 lBrowLoc = toLocalTilt(p, lBrow, activeTilt) / uBrowRadius;
    vec2 rBrowLoc = toLocalTilt(p, rBrow, activeTilt) / uBrowRadius;
    float lBrowW = smoothstep(1.38, 0.20, length(vec2(lBrowLoc.x * 0.85, lBrowLoc.y))) * exp(-dot(lBrowLoc, vec2(lBrowLoc.x * 0.72, lBrowLoc.y * 1.15)) * 0.65);
    float rBrowW = smoothstep(1.38, 0.20, length(vec2(rBrowLoc.x * 0.85, rBrowLoc.y))) * exp(-dot(rBrowLoc, vec2(rBrowLoc.x * 0.72, rBrowLoc.y * 1.15)) * 0.65);
    float lInnerX = clamp(lBrowLoc.x, -1.0, 1.0);   // +1 toward nose bridge
    float rInnerX = clamp(-rBrowLoc.x, -1.0, 1.0);  // +1 toward nose bridge
    // In top-down sample space: +y samples lower skin, lifting visual eyebrow upward!
    vec2 browShiftL = fromLocalTilt(vec2(0.0, lBrowW * (uBrowLift + lInnerX * uBrowTiltL)), activeTilt);
    vec2 browShiftR = fromLocalTilt(vec2(0.0, rBrowW * (uBrowLift + rInnerX * uBrowTiltR)), activeTilt);
    p += browShiftL + browShiftR;

    // 6. Subtle Cheek Lift on Duchenne smiles
    if (abs(uCheekRaise) > 0.01) {
      float lChW = smoothstep(0.15, 0.85, gaussEll(p, lCheek, vec2(0.042, 0.032)));
      float rChW = smoothstep(0.15, 0.85, gaussEll(p, rCheek, vec2(0.042, 0.032)));
      p += fromLocalTilt(vec2(0.0, (lChW + rChW) * uCheekRaise * 0.0052), activeTilt);
    }

    // 7. Anatomical Tilted Mouth Rig: Corner Curvature + Lower Jaw Articulation
    vec2 mLocal = toLocalTilt(p, mouthC, activeTilt);
    vec2 mr = mLocal / uMouthRadius;
    float mDist = length(mr);
    float mouthMask = smoothstep(1.32, 0.35, mDist);

    float wideScale = mix(1.0, uMouthWide, mouthMask * exp(-mr.y * mr.y * 0.85));
    vec2 mAdjusted = mLocal;
    mAdjusted.x /= wideScale;

    // Mouth corner vertical lift (+uSmile lifts corners UP; -uSmile lowers corners cleanly)
    float cornerFactor = smoothstep(0.28, 0.90, abs(mr.x)) * smoothstep(1.38, 0.70, abs(mr.x)) * exp(-mr.y * mr.y * 0.95);
    float cornerPull = uSmile < 0.0 ? 0.0092 : 0.0070;
    mAdjusted.y += cornerFactor * uSmile * cornerPull;

    // Lower jaw & chin drop strictly below upper teeth when speaking/surprised
    float jawRegion = smoothstep(0.02, 0.36, mr.y) * smoothstep(2.55, 0.45, mr.y) * exp(-mr.x * mr.x * 0.78);
    float jawDrop = uJawOpen * 0.0165;
    mAdjusted.y -= jawRegion * jawDrop;

    p = mouthC + fromLocalTilt(mAdjusted, activeTilt);

    // 8. Pure Iris-Only Subtle Gaze + Gentle Eye Widening
    vec2 lEyeLocal = toLocalTilt(p, lEye, activeTilt);
    vec2 rEyeLocal = toLocalTilt(p, rEye, activeTilt);
    vec2 ler = lEyeLocal / uEyeRadius;
    vec2 rer = rEyeLocal / uEyeRadius;
    float lEyeDist = length(ler);
    float rEyeDist = length(rer);

    float lWiden = exp(-lEyeDist * lEyeDist * 1.5) * (uEyeOpen - 1.0);
    float rWiden = exp(-rEyeDist * rEyeDist * 1.5) * (uEyeOpen - 1.0);
    p -= fromLocalTilt(lEyeLocal * lWiden * 0.22 + rEyeLocal * rWiden * 0.22, activeTilt);

    // Clamp gaze shift strictly within small natural range so white sclera never covers pupil!
    vec2 clampedLook = clamp(uEyeLook, vec2(-0.85, -0.55), vec2(0.85, 0.45));
    vec2 lCirc = vec2(ler.x * 1.65, ler.y);
    vec2 rCirc = vec2(rer.x * 1.65, rer.y);
    float lIrisOnly = smoothstep(0.76, 0.38, length(lCirc)) * smoothstep(0.88, 0.55, lEyeDist);
    float rIrisOnly = smoothstep(0.76, 0.38, length(rCirc)) * smoothstep(0.88, 0.55, rEyeDist);
    vec2 gazeShift = fromLocalTilt(clampedLook * vec2(0.0024, 0.0014), activeTilt);
    p -= gazeShift * (lIrisOnly + rIrisOnly);

    // Sample base rendered portrait
    vec4 col = sampleImg(p);

    // 9. Realistic Textured Lip Reconstruction for Closed / Sad / Calm / Tired / M-B-P Mouth States
    float closeStrength = clamp(uMouthClose * (1.0 - smoothstep(0.06, 0.30, uJawOpen)), 0.0, 1.0);
    if (closeStrength > 0.03) {
      float xSpan = smoothstep(1.12, 0.78, abs(mr.x));
      // Asymmetric anatomical bounds cover 100% of upper/lower teeth & dark cavity WITHOUT creeping up onto nose/philtrum!
      float envTop = mix(0.46, 0.24, smoothstep(0.18, 1.02, abs(mr.x)));
      float envBot = mix(0.62, 0.30, smoothstep(0.18, 1.02, abs(mr.x)));
      // +uSmile lifts outer corners (-mr.y) & lowers center (+mr.y); -uSmile droops corners DOWN (+mr.y)
      float seamOffset = uSmile * (0.08 - 0.28 * mr.x * mr.x);
      float seamY = clamp(0.04 + seamOffset, -0.14, 0.22);
      float upperMask = smoothstep(seamY - envTop - 0.12, seamY - envTop * 0.45, mr.y);
      float lowerMask = smoothstep(seamY + envBot + 0.14, seamY + envBot * 0.48, mr.y);
      float insideLips = xSpan * upperMask * lowerMask;

      if (insideLips > 0.005) {
        // Compress sample x proportionally (* 0.76) to preserve smooth L-to-R shading without clamping seams
        float sampleX = mLocal.x * 0.76;
        vec2 upperLipUV = mouthC + fromLocalTilt(vec2(sampleX, -uMouthRadius.y * 0.50), activeTilt);
        vec2 lowerLipUV = mouthC + fromLocalTilt(vec2(sampleX, uMouthRadius.y * 0.62), activeTilt);
        vec3 uLipCol = mix(sampleImg(upperLipUV).rgb, sampleImg(upperLipUV + vec2(0.0025, 0.0)).rgb, 0.5);
        vec3 lLipCol = mix(sampleImg(lowerLipUV).rgb, sampleImg(lowerLipUV - vec2(0.0025, 0.0)).rgb, 0.5);
        uLipCol = mix(uLipCol, lLipCol * 0.90, 0.38);

        float isLower = smoothstep(seamY - 0.12, seamY + 0.14, mr.y);
        vec3 closedLipCol = mix(uLipCol * 0.95, lLipCol * 1.02, isLower);

        float lipCrease = exp(-pow((mr.y - seamY) * 16.0, 2.0)) * smoothstep(0.98, 0.24, abs(mr.x));
        closedLipCol = mix(closedLipCol, closedLipCol * vec3(0.68, 0.55, 0.54), lipCrease * 0.56);
        float cornerShade = smoothstep(0.55, 1.02, abs(mr.x)) * exp(-pow((mr.y - seamY) * 7.5, 2.0));
        closedLipCol *= mix(1.0, 0.86, cornerShade);

        col.rgb = mix(col.rgb, closedLipCol, insideLips * closeStrength);
      }

      // Gently relax the portrait's original upturned smile corners and add subtle empathetic corner drop
      if (uSmile < -0.10) {
        float calmStrength = clamp((-uSmile - 0.10) * 0.85, 0.0, 0.75);
        float dimpleW = smoothstep(0.56, 0.86, abs(mr.x)) * smoothstep(1.26, 0.88, abs(mr.x)) * smoothstep(0.22, -0.35, mr.y) * smoothstep(-0.75, -0.20, mr.y);
        vec2 cheekSkinUV = mouthC + fromLocalTilt(vec2(sign(mLocal.x) * min(abs(mLocal.x) * 1.02, uMouthRadius.x * 1.08), uMouthRadius.y * 1.38), activeTilt);
        vec3 calmSkin = sampleImg(cheekSkinUV).rgb;
        col.rgb = mix(col.rgb, calmSkin, dimpleW * calmStrength * closeStrength);
        float sadCorner = smoothstep(0.64, 0.96, abs(mr.x)) * smoothstep(1.20, 0.96, abs(mr.x)) * exp(-pow((mr.y - (seamY + 0.08)) * 5.0, 2.0));
        col.rgb *= mix(1.0, 0.84, sadCorner * calmStrength * closeStrength);
      }
    }

    // 10. Crisp Interior Oral Cavity ONLY inside opened jaw gap (below upper teeth, above lowered lower lip)
    if (uJawOpen > 0.08) {
      float cavTop = 0.14;
      float cavBot = 0.22 + uJawOpen * 0.82;
      float cavCenterY = (cavTop + cavBot) * 0.5;
      float cavHalfH = max(0.05, (cavBot - cavTop) * 0.5);
      vec2 cavRel = vec2(mr.x / (0.56 * uMouthWide), (mr.y - cavCenterY) / cavHalfH);
      float cavMask = smoothstep(0.98, 0.64, length(cavRel)) * smoothstep(0.08, 0.28, uJawOpen);
      // Deep interior shadow fading into warm subtle tongue highlight at lower interior
      vec3 oralCavity = mix(vec3(0.09, 0.02, 0.025), vec3(0.36, 0.13, 0.14), smoothstep(0.05, 0.72, cavRel.y) * 0.55);
      col.rgb = mix(col.rgb, oralCavity, cavMask * 0.90);
    }

    // 11. Realistic Eyelid Blink / Tired Droop / Duchenne Smile Squint
    // Sample strictly hair-free, brow-free under-eye cheek + inner bridge lid skin so NO hair or dark brows ever stain eyelids!
    for (int i = 0; i < 2; i++) {
      vec2 ec = i == 0 ? lEye : rEye;
      vec2 er = toLocalTilt(p, ec, activeTilt) / uEyeRadius;
      float ed = length(er);

      if (ed < 1.15) {
        float effectiveUpper = clamp(max(uBlink, uUpperLidDroop), 0.0, 1.0);
        float upperY = mix(-0.92, 0.78, effectiveUpper);
        float lowerY = mix(0.94, 0.44, clamp(uLowerLidSquint * (1.0 - uBlink * 0.8), 0.0, 1.0));

        float safeErX = clamp(er.x, -0.58, 0.58);
        vec2 cheekUV = ec + fromLocalTilt(vec2(safeErX * uEyeRadius.x * 0.62, uEyeRadius.y * 1.48), activeTilt);
        vec3 cheekSkin = mix(sampleImg(cheekUV).rgb, sampleImg(cheekUV + vec2(0.004, 0.0)).rgb, 0.5);
        float bridgeSign = (i == 0) ? 0.34 : -0.34;
        vec2 innerLidUV = ec + fromLocalTilt(vec2((bridgeSign + er.x * 0.24) * uEyeRadius.x, -uEyeRadius.y * 0.74), activeTilt);
        vec3 innerLidSkin = sampleImg(innerLidUV).rgb;
        vec3 cleanLidTone = mix(cheekSkin, innerLidSkin, 0.20) * vec3(0.95, 0.90, 0.87);

        float horizMask = smoothstep(1.18, 0.90, abs(er.x));
        float upperCover = smoothstep(upperY + 0.09, upperY - 0.08, er.y) * smoothstep(-1.32, -1.02, er.y) * horizMask;
        if (effectiveUpper > 0.03 && upperCover > 0.005) {
          float domeCurve = clamp((er.y + 0.85) / max(upperY + 0.85, 0.15), 0.0, 1.0);
          float lidShade = mix(0.86, 0.99, sin(domeCurve * 2.2)) * mix(1.0, 0.90, smoothstep(0.35, 0.95, abs(er.x)));
          col.rgb = mix(col.rgb, cleanLidTone * lidShade, upperCover * 0.985);

          // Soft natural cast shadow under upper eyelid onto eyeball
          float lidAO = smoothstep(upperY + 0.28, upperY, er.y) * step(upperY - 0.02, er.y) * horizMask;
          col.rgb *= (1.0 - lidAO * 0.26 * effectiveUpper * (1.0 - uBlink * 0.88));

          // Crisp curved upper eyelash border matched to character lighting
          float lashCurveY = upperY - 0.04 * (1.0 - er.x * er.x);
          float lashMask = exp(-pow((er.y - lashCurveY) * 9.5, 2.0)) * horizMask * smoothstep(0.04, 0.18, effectiveUpper);
          vec3 lashCol = cleanLidTone * vec3(0.18, 0.12, 0.10);
          col.rgb = mix(col.rgb, lashCol, lashMask * 0.84);
        }

        // Warm Duchenne lower-lid smile lift
        float lowerCover = smoothstep(lowerY - 0.10, lowerY + 0.09, er.y) * smoothstep(1.12, 0.80, er.y) * horizMask;
        if (uLowerLidSquint > 0.03 && lowerCover > 0.005) {
          col.rgb = mix(col.rgb, cheekSkin * 0.97, lowerCover * 0.92);
        }

        // Delicate specular eye glint inside open pupil (kept small & crisp so it never clouds iris)
        if (effectiveUpper < 0.45) {
          vec2 catchPos = vec2(er.x * 1.65, er.y) - (clampedLook * vec2(0.18, 0.12)) - vec2(-0.14, -0.22);
          float sparkle = exp(-dot(catchPos, catchPos) * 110.0) * (1.0 - smoothstep(0.25, 0.45, effectiveUpper));
          col.rgb += vec3(0.16, 0.15, 0.14) * sparkle * (0.5 + 0.5 * uMoodWarmth);
        }
      }
    }

    // 12. Emotional Cheek Blush & Atmosphere Grading
    if (uMoodWarmth > 0.05) {
      float blushL = gaussEll(p, lCheek, vec2(0.040, 0.026));
      float blushR = gaussEll(p, rCheek, vec2(0.040, 0.026));
      col.rgb = mix(col.rgb, col.rgb * vec3(1.05, 0.94, 0.94) + vec3(0.035, 0.007, 0.009), (blushL + blushR) * uMoodWarmth * 0.35);
    }

    float fairyGlow = 0.012 * sin(uTime * 1.8 + p.x * 8.0) * smoothstep(0.55, 0.92, p.x) * smoothstep(0.55, 0.15, p.y);
    col.rgb += vec3(0.022, 0.015, 0.006) * (fairyGlow + uMoodWarmth * 0.32);
    col.rgb = mix(col.rgb, col.rgb * vec3(0.92, 0.95, 1.03), clamp(uMoodCoolness * 0.42, 0.0, 0.42));

    gl_FragColor = vec4(col.rgb, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createAvatarShaderUniforms(spec) {
  return {
    uTex: { value: null },
    uTexReady: { value: 0 },
    uTime: { value: 0 },
    uViewportAspect: { value: 1 },
    uImageAspect: { value: spec.imageAspect },
    uFocusCenterY: { value: spec.focusCenterY },
    uFaceTilt: { value: spec.faceTilt || 0 },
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
    uCheekLeft: { value: new THREE.Vector2(...spec.cheekLeft) },
    uCheekRight: { value: new THREE.Vector2(...spec.cheekRight) },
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
    uUpperLidDroop: { value: 0 },
    uLowerLidSquint: { value: 0 },
    uEyeOpen: { value: 1 },
    uEyeLook: { value: new THREE.Vector2(0, 0) },
    uBrowLift: { value: 0 },
    uBrowTiltL: { value: 0 },
    uBrowTiltR: { value: 0 },
    uSmile: { value: 0.2 },
    uMouthClose: { value: 0 },
    uJawOpen: { value: 0 },
    uMouthWide: { value: 1 },
    uCheekRaise: { value: 0 },
    uMoodWarmth: { value: 0.2 },
    uMoodCoolness: { value: 0 }
  };
}
