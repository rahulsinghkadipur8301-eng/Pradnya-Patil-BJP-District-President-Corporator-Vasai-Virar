import React, {useEffect, useRef} from "react";
import * as THREE from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import {images} from "../data/images";
import {useDevicePerformance} from "../hooks/useDevicePerformance";

interface Smartphone3DProps {
  channel: "instagram" | "facebook";
  rotationProgress: number; // 0..1 maps from -12 deg to 0 deg
}

export const Smartphone3D: React.FC<Smartphone3DProps> = ({channel, rotationProgress}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const perf = useDevicePerformance();
  const stateRef = useRef({channel, rotationProgress});
  stateRef.current = {channel, rotationProgress};

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !perf.enableWebGL || perf.isMobile) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 520;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !perf.isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(perf.dpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0.1, 6.2);

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.5);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    scene.add(new THREE.HemisphereLight(0xfaf7f0, 0x10243b, 0.7));

    // Rounded graphite smartphone chassis
    const phoneGroup = new THREE.Group();
    const chassisShape = new THREE.Shape();
    const w = 1.65;
    const h = 3.35;
    const r = 0.22;
    chassisShape.moveTo(-w / 2 + r, -h / 2);
    chassisShape.lineTo(w / 2 - r, -h / 2);
    chassisShape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    chassisShape.lineTo(w / 2, h / 2 - r);
    chassisShape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    chassisShape.lineTo(-w / 2 + r, h / 2);
    chassisShape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    chassisShape.lineTo(-w / 2, -h / 2 + r);
    chassisShape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    chassisGeo.center();

    const graphiteMat = new THREE.MeshStandardMaterial({
      color: 0x1f242c,
      roughness: 0.28,
      metalness: 0.85,
    });
    const chassisMesh = new THREE.Mesh(chassisGeo, graphiteMat);
    phoneGroup.add(chassisMesh);

    // Gold side rail accent
    const rimGeo = new THREE.BoxGeometry(1.71, 2.8, 0.04);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xb89455,
      roughness: 0.25,
      metalness: 0.88,
    });
    phoneGroup.add(new THREE.Mesh(rimGeo, goldMat));

    // Screen canvas texture using approved photographs
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 512;
    screenCanvas.height = 1024;
    const sCtx = screenCanvas.getContext("2d")!;

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const screenGeo = new THREE.PlaneGeometry(1.5, 3.16);
    const screenMat = new THREE.MeshPhysicalMaterial({
      map: screenTexture,
      roughness: 0.12,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.098;
    phoneGroup.add(screenMesh);

    // Contact shadow plane beneath device
    const shadowGeo = new THREE.CircleGeometry(1.45, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x10243b,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.95, 0);
    scene.add(shadowMesh);

    scene.add(phoneGroup);

    const photoUrls = [
      images.communityWomen,
      images.podiumAddress,
      images.lampLighting,
      images.ganeshFestival,
    ];
    const loadedImgs: HTMLImageElement[] = [];

    const drawScreen = (activeChannel: "instagram" | "facebook") => {
      sCtx.fillStyle = "#FAF7F0";
      sCtx.fillRect(0, 0, 512, 1024);

      // Header bar
      sCtx.fillStyle = "#10243B";
      sCtx.fillRect(0, 0, 512, 128);
      sCtx.fillStyle = "#FAF7F0";
      sCtx.font = "bold 24px sans-serif";
      sCtx.fillText(
        activeChannel === "instagram" ? "@pradnyapatil4bjp" : "Pradnya K. Patil",
        32,
        66
      );
      sCtx.fillStyle = "#F47B20";
      sCtx.font = "600 16px sans-serif";
      sCtx.fillText(
        activeChannel === "instagram" ? "INSTAGRAM · ILLUSTRATIVE PREVIEW" : "FACEBOOK · ILLUSTRATIVE PREVIEW",
        32,
        98
      );

      // Approved 2x2 photo grid preview
      const positions = [
        [24, 152, 224, 260],
        [264, 152, 224, 260],
        [24, 430, 224, 260],
        [264, 430, 224, 260],
      ];
      positions.forEach(([x, y, pw, ph], idx) => {
        sCtx.fillStyle = "#EFE8DC";
        sCtx.fillRect(x, y, pw, ph);
        const img = loadedImgs[idx];
        if (img && img.complete && img.naturalWidth > 0) {
          const scale = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
          const sw = pw / scale;
          const sh = ph / scale;
          const sx = (img.naturalWidth - sw) / 2;
          const sy = (img.naturalHeight - sh) / 2;
          sCtx.drawImage(img, sx, sy, sw, sh, x, y, pw, ph);
        }
      });

      sCtx.fillStyle = "#10243B";
      sCtx.font = "bold 22px sans-serif";
      sCtx.fillText("Pradnya Patil · Vasai–Virar", 28, 750);
      sCtx.fillStyle = "#4A5568";
      sCtx.font = "18px sans-serif";
      sCtx.fillText("Curated archive preview of approved", 28, 790);
      sCtx.fillText("photographs. Open channel for live updates.", 28, 818);

      sCtx.fillStyle = "#F47B20";
      sCtx.fillRect(28, 870, 456, 68);
      sCtx.fillStyle = "#FFFFFF";
      sCtx.font = "bold 22px sans-serif";
      sCtx.fillText(
        activeChannel === "instagram" ? "OPEN INSTAGRAM PROFILE" : "OPEN FACEBOOK PROFILE",
        96,
        912
      );
      screenTexture.needsUpdate = true;
    };

    photoUrls.forEach((url, idx) => {
      const img = new Image();
      img.onload = () => drawScreen(stateRef.current.channel);
      img.src = url;
      loadedImgs[idx] = img;
    });
    drawScreen(stateRef.current.channel);

    let disposed = false;
    let frameId = 0;
    let lastChannel = stateRef.current.channel;
    let currentRotY = THREE.MathUtils.degToRad(-12);

    const renderFrame = () => {
      if (disposed) return;
      if (stateRef.current.channel !== lastChannel) {
        lastChannel = stateRef.current.channel;
        drawScreen(lastChannel);
      }
      const targetRot = THREE.MathUtils.degToRad(-12 * (1 - stateRef.current.rotationProgress));
      currentRotY = THREE.MathUtils.lerp(currentRotY, targetRot, 0.12);
      phoneGroup.rotation.y = currentRotY;
      phoneGroup.rotation.x = THREE.MathUtils.degToRad(3);
      renderer.render(scene, camera);

      if (perf.isSoftwareGl) {
        frameId = window.setTimeout(renderFrame, 120);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      chassisGeo.dispose();
      graphiteMat.dispose();
      rimGeo.dispose();
      goldMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      screenTexture.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [perf.enableWebGL, perf.isMobile, perf.isSoftwareGl, perf.dpr]);

  return (
    <div
      ref={mountRef}
      data-testid="smartphone-3d-canvas"
      className="h-[460px] w-full max-w-[380px] mx-auto"
      aria-label="3D smartphone preview"
    />
  );
};
