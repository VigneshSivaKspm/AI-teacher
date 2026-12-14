import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Avatar3D({ companionId = 'luna', state = 'idle', onError }) {
  const mountRef = useRef(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let rafId = null;

    try {
      const width = 184;
      const height = 184;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.25, 3.6);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xffffff, 0.9);
      scene.add(ambient);
      const dirLight = new THREE.DirectionalLight(0xe0e7ff, 1.3);
      dirLight.position.set(2, 3, 4);
      scene.add(dirLight);

      const isAlex = companionId === 'alex';
      const primaryColor = isAlex ? 0x2563eb : 0x7c3aed;

      // Stylized 3D character group
      const rig = new THREE.Group();
      scene.add(rig);

      const skinMat = new THREE.MeshStandardMaterial({ color: 0xf6cfb6, roughness: 0.55 });
      const hairMat = new THREE.MeshStandardMaterial({ color: isAlex ? 0x1e293b : 0x312e81, roughness: 0.65 });
      const outfitMat = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.45 });
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });
      const mouthMat = new THREE.MeshStandardMaterial({ color: 0xbe123c, roughness: 0.4 });

      // Torso
      const torsoGeo = new THREE.CylinderGeometry(0.55, 0.72, 0.95, 24);
      const torso = new THREE.Mesh(torsoGeo, outfitMat);
      torso.position.y = -0.78;
      rig.add(torso);

      // Head group
      const headGroup = new THREE.Group();
      headGroup.position.y = 0.22;
      rig.add(headGroup);

      const headGeo = new THREE.SphereGeometry(0.62, 32, 32);
      const head = new THREE.Mesh(headGeo, skinMat);
      headGroup.add(head);

      // Hair cap
      const hairGeo = new THREE.SphereGeometry(0.65, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.58);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.rotation.x = -0.25;
      hair.position.y = 0.04;
      headGroup.add(hair);

      if (!isAlex) {
        const backHairGeo = new THREE.CylinderGeometry(0.64, 0.68, 0.85, 24);
        const backHair = new THREE.Mesh(backHairGeo, hairMat);
        backHair.position.set(0, -0.18, -0.12);
        headGroup.add(backHair);
      }

      // Eyes
      const eyeGeo = new THREE.SphereGeometry(0.068, 16, 16);
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.21, 0.06, 0.57);
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.21, 0.06, 0.57);
      headGroup.add(leftEye, rightEye);

      // Mouth
      const mouthGeo = new THREE.BoxGeometry(0.24, 0.055, 0.06);
      const mouth = new THREE.Mesh(mouthGeo, mouthMat);
      mouth.position.set(0, -0.2, 0.58);
      headGroup.add(mouth);

      // Floating halo ring
      const haloGeo = new THREE.TorusGeometry(1.02, 0.025, 12, 48);
      const haloMat = new THREE.MeshStandardMaterial({
        color: isAlex ? 0x60a5fa : 0xc084fc,
        emissive: primaryColor,
        emissiveIntensity: 0.45
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.z = -0.35;
      scene.add(halo);

      let t = 0;
      const animate = () => {
        t += 0.03;
        const activeState = stateRef.current;

        // Breathing
        rig.position.y = Math.sin(t * 1.1) * 0.03;
        halo.rotation.z = t * 0.35;

        // Natural blinking every ~3.5s
        const blinkCycle = t % 7.5;
        const eyeScaleY = blinkCycle > 7.2 ? 0.15 : 1;
        leftEye.scale.y = eyeScaleY;
        rightEye.scale.y = eyeScaleY;

        if (activeState === 'speaking') {
          headGroup.rotation.y = Math.sin(t * 1.8) * 0.12;
          headGroup.rotation.x = Math.sin(t * 3.1) * 0.06;
          mouth.scale.y = 1 + Math.abs(Math.sin(t * 9.5)) * 1.8;
        } else if (activeState === 'listening') {
          headGroup.rotation.z = -0.1;
          headGroup.rotation.y = Math.sin(t * 0.8) * 0.08;
          mouth.scale.y = 1;
        } else if (activeState === 'thinking') {
          headGroup.rotation.z = 0.1;
          headGroup.rotation.x = -0.08;
          headGroup.rotation.y = 0.18;
          mouth.scale.y = 0.8;
        } else {
          headGroup.rotation.z = 0;
          headGroup.rotation.x = Math.sin(t * 0.6) * 0.03;
          headGroup.rotation.y = Math.sin(t * 0.5) * 0.1;
          mouth.scale.y = 1;
        }

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        [torsoGeo, headGeo, hairGeo, eyeGeo, mouthGeo, haloGeo].forEach((g) => g.dispose());
        [skinMat, hairMat, outfitMat, eyeMat, mouthMat, haloMat].forEach((m) => m.dispose());
        renderer?.dispose();
      };
    } catch (err) {
      onError?.(err);
    }
  }, [companionId, onError]);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D AI Companion Avatar"
      className="size-[min(12rem,90cqmin)] shrink-0 rounded-full overflow-hidden shadow-2xl border-4 border-white/75 bg-gradient-to-br from-indigo-500/20 via-blue-500/15 to-purple-500/25 flex items-center justify-center"
    />
  );
}
