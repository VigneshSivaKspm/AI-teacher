import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { AVATAR_FRAGMENT_SHADER, AVATAR_VERTEX_SHADER, CHARACTER_RIG_SPECS, createAvatarShaderUniforms } from "./avatarShaderRig";
import { COMPANION_PROFILES } from "./data/companions";
function detectSoftwareWebGL() {
	try {
		const gl = document.createElement("canvas").getContext("webgl2");
		if (!gl) return true;
		const ext = gl.getExtension("WEBGL_debug_renderer_info");
		const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
		const gpu = String(gl.getParameter(param) ?? "");
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
	} catch {
		return false;
	}
}
export const Avatar3DStage = ({ companionId, gesture, mood, isSpeaking, isListening = false, voiceLevel = 0, nodTrigger = 0, waveTrigger = 0, viseme = "closed", onError }) => {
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
	}, [
		companionId,
		gesture,
		mood,
		isSpeaking,
		isListening,
		voiceLevel,
		viseme
	]);
	useEffect(() => {
		if (waveTrigger > 0) {
			stateRef.current.waveUntil = performance.now() + 2100;
		}
	}, [waveTrigger]);
	useEffect(() => {
		if (nodTrigger > 0) {
			stateRef.current.nodUntil = performance.now() + 650;
		}
	}, [nodTrigger]);
	// Swap landmark uniforms & preloaded Pixar character texture when switching Ananya <-> Arjun
	useEffect(() => {
		const uniforms = uniformsRef.current;
		if (!uniforms) return;
		const spec = CHARACTER_RIG_SPECS[companionId];
		uniforms.uImageAspect.value = spec.imageAspect;
		uniforms.uFocusCenterY.value = spec.focusCenterY;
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
				powerPreference: "high-performance"
			});
		} catch {
			onError?.();
			return;
		}
		renderer.outputColorSpace = THREE.SRGBColorSpace;
		renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
		renderer.setSize(width, height);
		renderer.domElement.style.display = "block";
		renderer.domElement.style.width = "100%";
		renderer.domElement.style.height = "100%";
		container.innerHTML = "";
		container.appendChild(renderer.domElement);
		const initialSpec = CHARACTER_RIG_SPECS[stateRef.current.companionId];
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
		// Preload both Pixar 3D character renders cleanly into GPU textures
		let disposed = false;
		const loader = new THREE.TextureLoader();
		const maxAniso = renderer.capabilities.getMaxAnisotropy();
		["ananya", "arjun"].forEach((id) => {
			const spec = CHARACTER_RIG_SPECS[id];
			loader.load(spec.imageUrl, (loadedTex) => {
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
			});
		});
		const clock = new THREE.Clock();
		let frameId = 0;
		let nextBlinkAt = 2.4;
		let blinkAmount = 0;
		// Smoothed kinematic channels (exponential damping)
		let curPointerX = 0;
		let curPointerY = 0;
		let curLean = 0;
		let curHeadYaw = 0;
		let curHeadPitch = 0;
		let curHeadRoll = 0;
		let curHandWave = 0;
		let curHandLift = 0;
		let curEyeOpen = 1;
		let curEyeLookX = 0;
		let curEyeLookY = 0;
		let curBrowLift = 0;
		let curBrowTiltL = 0;
		let curBrowTiltR = 0;
		let curSmile = .3;
		let curJawOpen = 0;
		let curMouthWide = 1;
		let curWarmth = .2;
		function afterDraw(cb) {
			const gl = renderer.getContext();
			if (!gl || typeof gl.fenceSync !== "function") {
				frameId = window.setTimeout(cb, 80);
				return;
			}
			const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
			gl.flush();
			const poll = () => {
				if (disposed) return;
				const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
				if (state === gl.UNSIGNALED) {
					frameId = window.setTimeout(poll, 5);
				} else {
					if (sync) gl.deleteSync(sync);
					frameId = window.setTimeout(cb, 80);
				}
			};
			frameId = window.setTimeout(poll, 5);
		}
		const tick = () => {
			if (disposed) return;
			const dt = Math.min(.05, clock.getDelta());
			const t = clock.getElapsedTime();
			const nowMs = performance.now();
			const s = stateRef.current;
			// Natural blinking cadence (~every 2.8 - 3.6s)
			if (t >= nextBlinkAt) {
				const bPhase = (t - nextBlinkAt) / .16;
				if (bPhase >= 1) {
					nextBlinkAt = t + 2.5 + t * 1.37 % 1.4;
					blinkAmount = 0;
				} else {
					blinkAmount = Math.sin(bPhase * Math.PI);
				}
			}
			// Compute expression & interaction targets
			let tLean = 0;
			let tHeadYaw = s.pointerX * .45;
			let tHeadPitch = -s.pointerY * .25 + Math.sin(t * .9) * .08;
			let tHeadRoll = Math.sin(t * .75) * .022;
			let tHandWave = Math.sin(t * 1.4) * .015;
			let tHandLift = 0;
			let tEyeOpen = 1;
			let tEyeLookX = s.pointerX * .55;
			let tEyeLookY = s.pointerY * .45;
			let tBrowLift = 0;
			let tBrowTiltL = 0;
			let tBrowTiltR = 0;
			let tSmile = .35;
			let tWarmth = .2;
			if (s.mood === "happy" || s.gesture === "celebrating") {
				tBrowLift = -.0038;
				tSmile = .92;
				tEyeOpen = 1.03;
				tWarmth = .65;
			} else if (s.mood === "sad" || s.gesture === "comforting") {
				tLean = .75;
				tHeadPitch += .28;
				tHeadRoll = .045;
				tBrowLift = -.0015;
				tBrowTiltL = -.0052;
				tBrowTiltR = -.0052;
				tSmile = -.55;
				tWarmth = .1;
			} else if (s.mood === "thinking" || s.gesture === "thinking") {
				tHeadYaw += .42;
				tHeadPitch -= .22;
				tHeadRoll = -.068;
				tBrowLift = -.0022;
				tBrowTiltL = .0038;
				tBrowTiltR = -.0042;
				tSmile = -.1;
				tEyeLookX = .65;
				tEyeLookY = -.6;
			} else if (s.mood === "surprised" || s.gesture === "surprised") {
				tBrowLift = -.0072;
				tEyeOpen = 1.12;
				tSmile = .15;
				tHeadPitch -= .2;
				tHandLift = .65;
				tWarmth = .55;
			} else if (s.mood === "encouraging" || s.gesture === "encouraging") {
				tLean = .45;
				tBrowLift = -.0045;
				tSmile = .85;
				tHeadPitch += Math.sin(t * 2.6) * .22;
				tHandLift = .4 + Math.sin(t * 3.8) * .22;
				tWarmth = .7;
			} else if (s.mood === "shy" || s.gesture === "shy") {
				tHeadRoll = -.072;
				tHeadPitch += .22;
				tSmile = .68;
				tEyeLookY = .5;
			}
			if (s.isListening) {
				const vLevel = THREE.MathUtils.clamp(s.voiceLevel, 0, 1);
				tLean = Math.max(tLean, .25 + vLevel * .25);
				tHeadRoll += .052 + Math.sin(t * 1.15) * .028;
				tHeadPitch += Math.sin(t * (2 + vLevel * 1.6)) * (.18 + vLevel * .18);
				tHeadYaw += Math.sin(t * .9) * .09;
				tEyeOpen = Math.max(tEyeOpen, 1.05 + vLevel * .04);
				tEyeLookX *= .35;
				tEyeLookY *= .35;
				tBrowLift -= .0022 + vLevel * .0014;
				tSmile = Math.max(tSmile, .46 + vLevel * .14);
				tWarmth = Math.max(tWarmth, .42);
			}
			if (s.isSpeaking) {
				tHeadPitch += Math.sin(t * 4.4) * .24;
				tHeadYaw += Math.sin(t * 2.2) * .28;
				tHandWave = Math.sin(t * 4.8) * .055;
				tHandLift = .35 + Math.sin(t * 3.6) * .22;
			}
			const isWavingNow = nowMs < s.waveUntil || s.gesture === "greeting";
			if (isWavingNow) {
				tHandWave = Math.sin(t * 10.5) * .14;
				tHandLift = .85;
			}
			if (nowMs < s.nodUntil) {
				tHeadPitch += .45;
			}
			// Speech viseme mouth targets
			let tJawOpen = 0;
			let tMouthWide = 1;
			if (s.isSpeaking) {
				const flutter = .72 + .28 * Math.sin(t * 22);
				if (s.viseme === "o") {
					tJawOpen = .92 * flutter;
					tMouthWide = .85;
				} else if (s.viseme === "a") {
					tJawOpen = .68 * flutter;
					tMouthWide = 1.02;
				} else if (s.viseme === "ee") {
					tJawOpen = .38 * flutter;
					tMouthWide = 1.13;
				} else {
					tJawOpen = .1;
					tMouthWide = 1;
				}
			} else if (s.mood === "surprised" || s.gesture === "surprised") {
				tJawOpen = .62;
				tMouthWide = .86;
			}
			// Exponential smoothing for organic Pixar motion
			curPointerX = THREE.MathUtils.damp(curPointerX, s.pointerX, 6, dt);
			curPointerY = THREE.MathUtils.damp(curPointerY, s.pointerY, 6, dt);
			curLean = THREE.MathUtils.damp(curLean, tLean, 4.5, dt);
			curHeadYaw = THREE.MathUtils.damp(curHeadYaw, tHeadYaw, 6.5, dt);
			curHeadPitch = THREE.MathUtils.damp(curHeadPitch, tHeadPitch, 7, dt);
			curHeadRoll = THREE.MathUtils.damp(curHeadRoll, tHeadRoll, 6.5, dt);
			curHandWave = THREE.MathUtils.damp(curHandWave, tHandWave, 10, dt);
			curHandLift = THREE.MathUtils.damp(curHandLift, tHandLift, 7, dt);
			curEyeOpen = THREE.MathUtils.damp(curEyeOpen, tEyeOpen, 8, dt);
			curEyeLookX = THREE.MathUtils.damp(curEyeLookX, tEyeLookX, 10, dt);
			curEyeLookY = THREE.MathUtils.damp(curEyeLookY, tEyeLookY, 10, dt);
			curBrowLift = THREE.MathUtils.damp(curBrowLift, tBrowLift, 9, dt);
			curBrowTiltL = THREE.MathUtils.damp(curBrowTiltL, tBrowTiltL, 9, dt);
			curBrowTiltR = THREE.MathUtils.damp(curBrowTiltR, tBrowTiltR, 9, dt);
			curSmile = THREE.MathUtils.damp(curSmile, tSmile, 7.5, dt);
			curJawOpen = THREE.MathUtils.damp(curJawOpen, tJawOpen, 18, dt);
			curMouthWide = THREE.MathUtils.damp(curMouthWide, tMouthWide, 14, dt);
			curWarmth = THREE.MathUtils.damp(curWarmth, tWarmth, 4, dt);
			uniforms.uTime.value = t;
			uniforms.uPointer.value.set(curPointerX, curPointerY);
			uniforms.uBreath.value = Math.sin(t * 1.55);
			uniforms.uLean.value = curLean;
			uniforms.uHeadYaw.value = curHeadYaw;
			uniforms.uHeadPitch.value = curHeadPitch;
			uniforms.uHeadRoll.value = curHeadRoll;
			uniforms.uHairSway.value = Math.sin(t * 1.35);
			uniforms.uHandWave.value = curHandWave;
			uniforms.uHandLift.value = curHandLift;
			uniforms.uBlink.value = blinkAmount;
			uniforms.uEyeOpen.value = curEyeOpen;
			uniforms.uEyeLook.value.set(curEyeLookX, curEyeLookY);
			uniforms.uBrowLift.value = curBrowLift;
			uniforms.uBrowTiltL.value = curBrowTiltL;
			uniforms.uBrowTiltR.value = curBrowTiltR;
			uniforms.uSmile.value = curSmile;
			uniforms.uJawOpen.value = curJawOpen;
			uniforms.uMouthWide.value = curMouthWide;
			uniforms.uMoodWarmth.value = curWarmth;
			renderer.render(scene, camera);
			if (isSoftwareGl) {
				afterDraw(tick);
			} else {
				frameId = requestAnimationFrame(tick);
			}
		};
		if (isSoftwareGl) {
			tick();
		} else {
			frameId = requestAnimationFrame(tick);
		}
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
			window.clearTimeout(frameId);
			resizeObserver.disconnect();
			quadGeo.dispose();
			shaderMat.dispose();
			Object.values(texturesRef.current).forEach((tex) => tex?.dispose());
			texturesRef.current = {};
			uniformsRef.current = null;
			renderer.dispose();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const handlePointerMove = (e) => {
		const rect = e.currentTarget.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		const nx = (e.clientX - rect.left) / rect.width * 2 - 1;
		const ny = (e.clientY - rect.top) / rect.height * 2 - 1;
		stateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
		stateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
	};
	const handlePointerLeave = () => {
		stateRef.current.pointerX = 0;
		stateRef.current.pointerY = 0;
	};
	return <div ref={mountRef} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} className="w-full h-full overflow-hidden bg-[#eadac7] touch-pan-y" role="img" aria-label={`${COMPANION_PROFILES[companionId].name}, animated AI companion`} />;
};
