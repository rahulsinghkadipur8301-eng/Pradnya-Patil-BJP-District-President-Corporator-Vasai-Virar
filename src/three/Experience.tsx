import React, {useEffect, useRef} from "react";
import * as THREE from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import {useDevicePerformance} from "../hooks/useDevicePerformance";
import {useAppStore} from "../store/appStore";
import {getSceneKeyframeForProgress} from "../utils/sceneMath";
import {buildArchitecturalArch} from "./ArchitecturalArch";
import {buildGoldenTimeline} from "./GoldenTimeline";
import {fabricFragmentShader, fabricVertexShader, oceanFragmentShader, oceanVertexShader} from "./shaders";
import {createParticleSprite, createStoneTextures} from "./textures";
import {buildVasaiFort} from "./VasaiFort";

// Reusable scratch math objects outside animation loop (zero GC)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 1.2, 0);
const _skyColor = new THREE.Color("#FAF7F0");
const _fogColor = new THREE.Color("#F5F0E7");

export const Experience: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const perf = useDevicePerformance();

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !perf.enableWebGL) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !perf.isSoftwareGl && perf.tier === "ultra",
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(perf.dpr);
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = perf.enableShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = _skyColor.clone();
    scene.fog = new THREE.FogExp2(0xf5f0e7, 0.032);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 1.5, 8.0);
    camera.lookAt(_currentLook);

    // Three-point warm/cool coastal lighting
    const hemiLight = new THREE.HemisphereLight(0xfaf7f0, 0x3b4d5e, 0.78);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffdfba, 1.45);
    sunLight.position.set(6, 7, 5);
    sunLight.castShadow = perf.enableShadows;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xf47b20, 0.35);
    rimLight.position.set(-5, 3, -6);
    scene.add(rimLight);

    // Procedural Textures & Architecture
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const stoneTex = createStoneTextures(maxAniso);
    const fort = buildVasaiFort(stoneTex);
    scene.add(fort.group);

    const arch = buildArchitecturalArch();
    arch.group.position.set(0, -0.5, -1.2);
    scene.add(arch.group);

    const timeline = buildGoldenTimeline();
    scene.add(timeline.group);

    // Procedural Arabian Sea Ocean
    const oceanGeo = new THREE.PlaneGeometry(90, 72, perf.oceanSegments, perf.oceanSegments);
    const oceanMat = new THREE.ShaderMaterial({
      vertexShader: oceanVertexShader,
      fragmentShader: oceanFragmentShader,
      transparent: true,
      uniforms: {
        uTime: {value: 0},
        uWaveScale: {value: 1.0},
        uWarmth: {value: 0.25},
        uSunDir: {value: new THREE.Vector3(0.4, 0.35, -1.0)},
      },
    });
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.rotation.x = -Math.PI / 2;
    oceanMesh.position.set(0, -0.15, -14);
    scene.add(oceanMesh);

    // Flowing Saffron Fabric Ribbon behind portrait (stays clear of face/typography)
    const fabricGeo = new THREE.PlaneGeometry(9.5, 2.2, perf.fabricSegments, 16);
    const fabricMat = new THREE.ShaderMaterial({
      vertexShader: fabricVertexShader,
      fragmentShader: fabricFragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: {value: 0},
        uOpacity: {value: 0.9},
      },
    });
    const fabricMesh = new THREE.Mesh(fabricGeo, fabricMat);
    fabricMesh.position.set(1.2, 1.35, -2.1);
    fabricMesh.rotation.set(0.08, -0.22, -0.06);
    scene.add(fabricMesh);

    // Floating warm dust particles
    let particles: THREE.Points | null = null;
    let particleGeo: THREE.BufferGeometry | null = null;
    let particleMat: THREE.PointsMaterial | null = null;
    let particleSprite: THREE.CanvasTexture | null = null;
    if (perf.particleCount > 0) {
      particleGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(perf.particleCount * 3);
      for (let i = 0; i < perf.particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 1] = Math.random() * 5.2;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;
      }
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      particleSprite = createParticleSprite();
      particleMat = new THREE.PointsMaterial({
        size: 0.11,
        map: particleSprite,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);
    }

    if (!perf.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & visibility tracking
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothProgress = useAppStore.getState().scrollProgress;

    const onPointerMove = (e: PointerEvent) => {
      if (perf.isMobile) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove, {passive: true});

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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

    function tick() {
      if (disposed) return;
      const store = useAppStore.getState();
      const hidden = document.hidden || !!store.lightboxPhotoId;

      if (!hidden) {
        const dt = Math.min(clock.getDelta(), 0.08);
        const elapsed = clock.getElapsedTime();

        smoothProgress = THREE.MathUtils.damp(smoothProgress, store.scrollProgress, 10.0, dt);
        smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerX, 4.0, dt);
        smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerY, 4.0, dt);

        const kf = getSceneKeyframeForProgress(smoothProgress);

        _targetPos.set(
          kf.cameraPos[0] + smoothPointerX,
          kf.cameraPos[1] - smoothPointerY * 0.5,
          kf.cameraPos[2]
        );
        camera.position.copy(_targetPos);

        _targetLook.set(kf.lookAt[0] + smoothPointerX * 0.3, kf.lookAt[1], kf.lookAt[2]);
        _currentLook.lerp(_targetLook, 1 - Math.exp(-5 * dt));
        camera.lookAt(_currentLook);

        _skyColor.set(kf.skyColor);
        _fogColor.set(kf.fogColor);
        (scene.background as THREE.Color).copy(_skyColor);
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.copy(_fogColor);
        }

        hemiLight.intensity = kf.ambientIntensity;
        sunLight.position.y = 3.5 + kf.sunElevation * 8;

        fort.group.position.y = (1 - kf.fortOpacity) * -1.4;
        arch.group.position.y = -2.2 + kf.archVisibility * 2.15;
        arch.group.visible = kf.archVisibility > 0.05;

        timeline.updateProgress(smoothProgress);

        oceanMat.uniforms.uTime.value = elapsed;
        oceanMat.uniforms.uWarmth.value = kf.oceanWarmth;

        fabricMat.uniforms.uTime.value = elapsed;
        fabricMat.uniforms.uOpacity.value = kf.fabricIntensity;

        if (particles) {
          particles.rotation.y = elapsed * 0.025;
        }

        renderer.render(scene, camera);
      }

      if (perf.isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      fort.dispose();
      arch.dispose();
      timeline.dispose();
      stoneTex.map.dispose();
      stoneTex.bumpMap.dispose();
      oceanGeo.dispose();
      oceanMat.dispose();
      fabricGeo.dispose();
      fabricMat.dispose();
      particleGeo?.dispose();
      particleMat?.dispose();
      particleSprite?.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [perf.enableWebGL, perf.dpr, perf.enableShadows, perf.isMobile, perf.isSoftwareGl, perf.oceanSegments, perf.fabricSegments, perf.particleCount, perf.tier]);

  if (!perf.enableWebGL) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#FAF7F0] via-[#F5F0E7] to-[#EFE8DC]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="three-experience-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
