const WASM_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm';
const FACE_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

class CameraService {
  constructor() {
    this.stream = null;
    this.landmarker = null;
    this.rafId = null;
    this.lastNoseY = null;
    this.nodCooldown = 0;
  }

  isCameraSupported() {
    return typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);
  }

  async startCamera(videoEl) {
    this.stopCamera(videoEl);
    if (!this.isCameraSupported()) {
      return { ok: false, error: 'Camera API is not supported on this browser or insecure origin.' };
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 480 },
          height: { ideal: 360 }
        },
        audio: false
      });

      this.stream = stream;
      if (videoEl) {
        videoEl.srcObject = stream;
        await videoEl.play().catch(() => {});
      }
      return { ok: true, stream };
    } catch (err) {
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        return {
          ok: false,
          denied: true,
          error: 'Camera permission was denied. You can continue chatting normally via voice or text.'
        };
      }
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        return { ok: false, error: 'No front camera was found on this device.' };
      }
      return { ok: false, error: 'Unable to access the camera right now.' };
    }
  }

  async initFaceLandmarker() {
    if (this.landmarker) return { ok: true, mode: 'mediapipe' };
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return { ok: false, mode: 'preview-only', reason: 'Offline — showing local preview without MediaPipe model download.' };
    }

    try {
      const vision = await import('@mediapipe/tasks-vision');
      const fileset = await vision.FilesetResolver.forVisionTasks(WASM_BASE);
      this.landmarker = await vision.FaceLandmarker.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: FACE_MODEL_URL,
          delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        numFaces: 1,
        outputFaceBlendshapes: true
      });
      return { ok: true, mode: 'mediapipe' };
    } catch {
      // Retry with CPU delegate if GPU fails on mobile WebView
      try {
        const vision = await import('@mediapipe/tasks-vision');
        const fileset = await vision.FilesetResolver.forVisionTasks(WASM_BASE);
        this.landmarker = await vision.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath: FACE_MODEL_URL,
            delegate: 'CPU'
          },
          runningMode: 'VIDEO',
          numFaces: 1,
          outputFaceBlendshapes: true
        });
        return { ok: true, mode: 'mediapipe' };
      } catch {
        return {
          ok: false,
          mode: 'preview-only',
          reason: 'MediaPipe Face Landmarker unavailable offline — local preview active.'
        };
      }
    }
  }

  startTracking(videoEl, onMetrics) {
    this.stopTracking();
    if (!videoEl) return;

    let lastVideoTime = -1;
    let frameCount = 0;

    const tick = () => {
      if (!this.stream || !videoEl || videoEl.readyState < 2) {
        this.rafId = requestAnimationFrame(tick);
        return;
      }

      frameCount += 1;
      // Throttle inference to ~10-12 FPS for smooth mobile battery performance
      if (frameCount % 5 === 0 && this.landmarker && videoEl.currentTime !== lastVideoTime) {
        lastVideoTime = videoEl.currentTime;
        try {
          const result = this.landmarker.detectForVideo(videoEl, performance.now());
          const landmarks = result?.faceLandmarks?.[0];
          const blendshapes = result?.faceBlendshapes?.[0]?.categories || [];

          if (landmarks && landmarks.length > 10) {
            const nose = landmarks[1];
            const leftEye = landmarks[33];
            const rightEye = landmarks[263];

            let facePosition = 'centered';
            if (nose.x < 0.36) facePosition = 'right'; // mirrored front cam
            else if (nose.x > 0.64) facePosition = 'left';

            const smileLeft = blendshapes.find((b) => b.categoryName === 'mouthSmileLeft')?.score || 0;
            const smileRight = blendshapes.find((b) => b.categoryName === 'mouthSmileRight')?.score || 0;
            const smileScore = (smileLeft + smileRight) / 2;

            let headMovement = 'steady';
            if (this.lastNoseY !== null) {
              const deltaY = Math.abs(nose.y - this.lastNoseY);
              if (deltaY > 0.018) {
                headMovement = 'nodding';
                this.nodCooldown = 6;
              } else if (this.nodCooldown > 0) {
                this.nodCooldown -= 1;
                headMovement = 'nodding';
              } else if (leftEye && rightEye && Math.abs(leftEye.y - rightEye.y) > 0.045) {
                headMovement = 'tilted';
              }
            }
            this.lastNoseY = nose.y;

            onMetrics?.({
              faceDetected: true,
              facePosition,
              smiling: smileScore > 0.38,
              smileScore,
              headMovement,
              landmarksCount: landmarks.length
            });
          } else {
            this.lastNoseY = null;
            onMetrics?.({
              faceDetected: false,
              facePosition: 'none',
              smiling: false,
              smileScore: 0,
              headMovement: 'steady',
              landmarksCount: 0
            });
          }
        } catch {
          // ignore transient frame error
        }
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  stopTracking() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastNoseY = null;
    this.nodCooldown = 0;
  }

  stopCamera(videoEl) {
    this.stopTracking();
    if (this.stream) {
      try {
        this.stream.getTracks().forEach((track) => track.stop());
      } catch {
        // ignore
      }
      this.stream = null;
    }
    if (videoEl) {
      try {
        videoEl.pause();
        videoEl.srcObject = null;
      } catch {
        // ignore
      }
    }
  }

  disposeLandmarker() {
    if (this.landmarker) {
      try {
        this.landmarker.close();
      } catch {
        // ignore
      }
      this.landmarker = null;
    }
  }
}

export const cameraService = new CameraService();
