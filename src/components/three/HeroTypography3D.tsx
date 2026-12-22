import React, {useEffect, useRef, useState} from "react";
import * as THREE from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import type {LanguageCode} from "../../data/biography";
import {useReducedMotion} from "../../hooks/useReducedMotion";
import {useAppStore} from "../../store/appStore";

interface HeroTypography3DProps {
  firstName: string;
  lastName: string;
  marathiName: string;
  lang: LanguageCode;
  variant?: "desktop" | "mobile";
  className?: string;
}

interface TextLayerSpec {
  texture: THREE.CanvasTexture;
  width: number;
  height: number;
}

function isSoftwareRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "");
    return /swiftshader|llvmpipe|software|mesa offscreen|virtualbox/i.test(renderer);
  } catch {
    return false;
  }
}

function drawSpacedWords(
  ctx: CanvasRenderingContext2D,
  words: string[],
  centerX: number,
  y: number,
  wordGapPx: number,
  mode: "fill" | "stroke"
) {
  if (words.length <= 1) {
    const single = words[0] ?? "";
    if (mode === "stroke") ctx.strokeText(single, centerX, y);
    else ctx.fillText(single, centerX, y);
    return;
  }

  const widths = words.map((w) => ctx.measureText(w).width);
  const totalWidth = widths.reduce((sum, w) => sum + w, 0) + wordGapPx * (words.length - 1);
  let cursor = centerX - totalWidth / 2;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  words.forEach((word, idx) => {
    if (mode === "stroke") ctx.strokeText(word, cursor, y);
    else ctx.fillText(word, cursor, y);
    cursor += widths[idx] + wordGapPx;
  });
  ctx.textAlign = prevAlign;
}

function createTextTexture(
  text: string,
  opts: {
    font: string;
    color: string | [string, string, string];
    width: number;
    height: number;
    align?: CanvasTextAlign;
    wordGapPx?: number;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetY?: number;
    strokeColor?: string | [string, string, string];
    strokeWidth?: number;
    maxAnisotropy?: number;
    yRatio?: number;
  }
): TextLayerSpec {
  const canvas = document.createElement("canvas");
  canvas.width = opts.width;
  canvas.height = opts.height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, opts.width, opts.height);
    ctx.font = opts.font;
    ctx.textBaseline = "middle";
    ctx.textAlign = opts.align ?? "left";
    const x = opts.align === "center" ? opts.width / 2 : 12;
    const y = opts.height * (opts.yRatio ?? 0.54);
    const words = opts.wordGapPx != null ? text.trim().split(/\s+/).filter(Boolean) : [text];

    if (opts.shadowColor && opts.shadowBlur) {
      ctx.shadowColor = opts.shadowColor;
      ctx.shadowBlur = opts.shadowBlur;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = opts.shadowOffsetY ?? 3;
    }

    if (opts.strokeColor && opts.strokeWidth) {
      if (Array.isArray(opts.strokeColor)) {
        const sg = ctx.createLinearGradient(0, y - opts.height * 0.36, 0, y + opts.height * 0.36);
        sg.addColorStop(0, opts.strokeColor[0]);
        sg.addColorStop(0.5, opts.strokeColor[1]);
        sg.addColorStop(1, opts.strokeColor[2]);
        ctx.strokeStyle = sg;
      } else {
        ctx.strokeStyle = opts.strokeColor;
      }
      ctx.lineWidth = opts.strokeWidth;
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      if (opts.wordGapPx != null && opts.align === "center") {
        drawSpacedWords(ctx, words, x, y, opts.wordGapPx, "stroke");
      } else {
        ctx.strokeText(text, x, y);
      }
    }

    if (Array.isArray(opts.color)) {
      const fg = ctx.createLinearGradient(0, y - opts.height * 0.34, 0, y + opts.height * 0.34);
      fg.addColorStop(0, opts.color[0]);
      fg.addColorStop(0.48, opts.color[1]);
      fg.addColorStop(1, opts.color[2]);
      ctx.fillStyle = fg;
    } else {
      ctx.fillStyle = opts.color;
    }

    if (opts.wordGapPx != null && opts.align === "center") {
      drawSpacedWords(ctx, words, x, y, opts.wordGapPx, "fill");
    } else {
      ctx.fillText(text, x, y);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  if (opts.maxAnisotropy) {
    texture.anisotropy = Math.min(8, opts.maxAnisotropy);
  }
  texture.needsUpdate = true;

  return {texture, width: opts.width, height: opts.height};
}

/**
 * Real-time Three.js 3D Cinematic Hero Typography.
 * Preserves HarfBuzz Devanagari shaping by rendering complete words into
 * high-DPI CanvasTextures stacked as dimensional gold-beveled midnight-navy layers.
 */
export const HeroTypography3D: React.FC<HeroTypography3DProps> = ({
  firstName,
  lastName,
  marathiName,
  lang,
  variant = "desktop",
  className = "",
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const visualQuality = useAppStore((s) => s.visualQuality);
  const [webglActive, setWebglActive] = useState(false);

  const isMobile = variant === "mobile";
  const allow3D = !reducedMotion && animationsEnabled && visualQuality !== "lite";

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !allow3D) {
      setWebglActive(false);
      return;
    }

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let rafId = 0;
    let isVisible = true;
    const texturesToDispose: THREE.Texture[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const pointer = {x: 0, y: 0, tx: 0, ty: 0};
    let scrollProgress = 0;

    try {
      const testCanvas = document.createElement("canvas");
      const testCtx =
        testCanvas.getContext("webgl2", {alpha: true, antialias: true}) ||
        testCanvas.getContext("webgl", {alpha: true, antialias: true});
      if (!testCtx || isSoftwareRenderer(testCtx)) {
        setWebglActive(false);
        return;
      }

      renderer = new THREE.WebGLRenderer({
        canvas: testCanvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: isMobile ? "low-power" : "high-performance",
      });
    } catch {
      setWebglActive(false);
      return;
    }

    const r = renderer;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    r.setPixelRatio(dpr);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.08;
    r.setClearColor(0x000000, 0);

    const canvas = r.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "block h-full w-full pointer-events-none select-none";
    host.appendChild(canvas);

    scene = new THREE.Scene();
    const s = scene;

    // Physical lighting with RoomEnvironment PMREM for metallic sheen
    pmrem = new THREE.PMREMGenerator(r);
    const roomEnv = new RoomEnvironment();
    envRT = pmrem.fromScene(roomEnv, 0.04);
    s.environment = envRT.texture;
    roomEnv.dispose();

    const hemi = new THREE.HemisphereLight(0xe6dcc8, 0x0b1c30, 0.72);
    s.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xe3c382, 1.25);
    keyLight.position.set(2.4, 2.8, 4.2);
    s.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb85a1c, 0.75);
    rimLight.position.set(-3.2, -1.0, 2.2);
    s.add(rimLight);

    const width = Math.max(240, host.clientWidth || (isMobile ? 330 : 560));
    const height = Math.max(120, host.clientHeight || (isMobile ? 140 : 250));
    camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    const cam = camera;
    cam.position.set(0, 0, isMobile ? 5.2 : 5.4);
    r.setSize(width, height, false);

    const rootGroup = new THREE.Group();
    s.add(rootGroup);

    const maxAniso = r.capabilities.getMaxAnisotropy?.() ?? 4;

    const buildWordStack = (
      text: string,
      opts: {
        font: string;
        texW: number;
        texH: number;
        worldW: number;
        worldH: number;
        depthLayers: number;
        zStep: number;
        y: number;
        align?: CanvasTextAlign;
        wordGapPx?: number;
        frontColor: string | [string, string, string];
        frontStroke?: [string, string, string];
        frontStrokeWidth?: number;
        bevelColor: string | [string, string, string];
        accentColor: string | [string, string, string];
        haloColor: string;
      }
    ) => {
      const group = new THREE.Group();
      group.position.set(0, opts.y, 0);

      const geo = new THREE.PlaneGeometry(opts.worldW, opts.worldH);
      geometriesToDispose.push(geo);

      const align = opts.align ?? "left";

      // Soft dark depth shadow behind the extruded stack (zero white glow/shine)
      const haloSpec = createTextTexture(text, {
        font: opts.font,
        color: opts.haloColor,
        width: opts.texW,
        height: opts.texH,
        align,
        wordGapPx: opts.wordGapPx,
        shadowColor: "rgba(18,12,4,0.42)",
        shadowBlur: isMobile ? 14 : 16,
        shadowOffsetY: isMobile ? 6 : 4,
        strokeColor: "rgba(70,44,8,0.22)",
        strokeWidth: isMobile ? 8 : 6,
        maxAnisotropy: maxAniso,
      });
      texturesToDispose.push(haloSpec.texture);
      const haloMat = new THREE.MeshBasicMaterial({
        map: haloSpec.texture,
        transparent: true,
        depthWrite: false,
        opacity: isMobile ? 0.85 : 0.78,
      });
      materialsToDispose.push(haloMat);
      const haloMesh = new THREE.Mesh(geo, haloMat);
      haloMesh.position.set(0, -0.02, -opts.depthLayers * opts.zStep - 0.04);
      group.add(haloMesh);

      // Extruded metallic champagne-gold / antique-bronze bevel backing layers
      const bevelSpec = createTextTexture(text, {
        font: opts.font,
        color: opts.bevelColor,
        width: opts.texW,
        height: opts.texH,
        align,
        wordGapPx: opts.wordGapPx,
        strokeColor: opts.bevelColor,
        strokeWidth: isMobile ? 7 : 0,
        maxAnisotropy: maxAniso,
      });
      texturesToDispose.push(bevelSpec.texture);

      const accentSpec = createTextTexture(text, {
        font: opts.font,
        color: opts.accentColor,
        width: opts.texW,
        height: opts.texH,
        align,
        wordGapPx: opts.wordGapPx,
        strokeColor: opts.accentColor,
        strokeWidth: isMobile ? 9 : 0,
        maxAnisotropy: maxAniso,
      });
      texturesToDispose.push(accentSpec.texture);

      for (let i = opts.depthLayers; i >= 1; i--) {
        const useAccent = i === opts.depthLayers;
        const mat = new THREE.MeshStandardMaterial({
          map: useAccent ? accentSpec.texture : bevelSpec.texture,
          transparent: true,
          alphaTest: 0.14,
          metalness: 0.84,
          roughness: useAccent ? 0.3 : 0.22,
          envMapIntensity: 1.15,
        });
        materialsToDispose.push(mat);
        const layer = new THREE.Mesh(geo, mat);
        layer.position.set(i * 0.006, -i * 0.011, -i * opts.zStep);
        group.add(layer);
      }

      // Glossy deep midnight-navy front face with sharp metallic gold rim stroke
      const frontSpec = createTextTexture(text, {
        font: opts.font,
        color: opts.frontColor,
        width: opts.texW,
        height: opts.texH,
        align,
        wordGapPx: opts.wordGapPx,
        strokeColor: opts.frontStroke,
        strokeWidth: opts.frontStrokeWidth,
        maxAnisotropy: maxAniso,
      });
      texturesToDispose.push(frontSpec.texture);

      const frontMat = new THREE.MeshPhysicalMaterial({
        map: frontSpec.texture,
        transparent: true,
        alphaTest: 0.12,
        metalness: 0.14,
        roughness: 0.58,
        clearcoat: 0,
        clearcoatRoughness: 1,
        envMapIntensity: 0.25,
      });
      materialsToDispose.push(frontMat);
      const frontMesh = new THREE.Mesh(geo, frontMat);
      frontMesh.position.z = 0.025;
      group.add(frontMesh);

      return group;
    };

    const goldLineGeo = new THREE.BoxGeometry(isMobile ? 2.1 : 2.35, 0.02, 0.04);
    const goldLineMat = new THREE.MeshStandardMaterial({
      color: 0xd9a94b,
      emissive: 0xc97b13,
      emissiveIntensity: 0.18,
      metalness: 0.9,
      roughness: 0.2,
    });
    geometriesToDispose.push(goldLineGeo);
    materialsToDispose.push(goldLineMat);
    const goldLine = new THREE.Mesh(goldLineGeo, goldLineMat);
    goldLine.position.set(isMobile ? 0 : -1.55, isMobile ? -0.46 : -0.48, 0.02);
    goldLine.scale.x = 0.01;
    goldLine.visible = !isMobile;
    rootGroup.add(goldLine);

    const worldW = isMobile ? 6.0 : 5.95;
    let line1: THREE.Group | null = null;
    let line2: THREE.Group | null = null;
    let lineMr: THREE.Group | null = null;

    const rebuildText = () => {
      if (disposed) return;
      if (line1) rootGroup.remove(line1);
      if (line2) rootGroup.remove(line2);
      if (lineMr) rootGroup.remove(lineMr);

      // Clear previous textures safely before creating new ones
      while (texturesToDispose.length) {
        texturesToDispose.pop()?.dispose();
      }

      const displayFont = `'Playfair Display', 'Cinzel', Georgia, serif`;
      const devanagariFont = `'Noto Serif Devanagari', 'Mukta', serif`;

      if (isMobile) {
        const fullName = `${firstName} ${lastName}`.trim();
        line1 = buildWordStack(fullName, {
          font: `900 156px ${displayFont}`,
          texW: 1360,
          texH: 230,
          worldW,
          worldH: worldW * (230 / 1360),
          depthLayers: 5,
          zStep: 0.022,
          y: 0.36,
          align: "center",
          wordGapPx: 66,
          frontColor: "#060606",
          frontStroke: ["#E0AE42", "#C08924", "#8A5B10"],
          frontStrokeWidth: 7,
          bevelColor: ["#D9A43B", "#B37D1E", "#7A4E0C"],
          accentColor: ["#825410", "#5C3908", "#3B2203"],
          haloColor: "rgba(38,24,4,0.45)",
        });

        line2 = null;

        lineMr = buildWordStack(marathiName, {
          font: `800 144px ${devanagariFont}`,
          texW: 1360,
          texH: 230,
          worldW,
          worldH: worldW * (230 / 1360),
          depthLayers: 4,
          zStep: 0.02,
          y: -0.38,
          align: "center",
          wordGapPx: 48,
          frontColor: "#060606",
          frontStroke: ["#E0AE42", "#C08924", "#8A5B10"],
          frontStrokeWidth: 6.5,
          bevelColor: ["#D9A43B", "#B37D1E", "#7A4E0C"],
          accentColor: ["#825410", "#5C3908", "#3B2203"],
          haloColor: "rgba(38,24,4,0.42)",
        });

        rootGroup.add(line1, lineMr);
      } else {
        line1 = buildWordStack(firstName, {
          font: `900 206px ${displayFont}`,
          texW: 1120,
          texH: 230,
          worldW,
          worldH: worldW * (230 / 1120),
          depthLayers: 6,
          zStep: 0.022,
          y: 0.80,
          frontColor: "#060606",
          frontStroke: ["#E0AE42", "#C08924", "#8A5B10"],
          frontStrokeWidth: 8,
          bevelColor: ["#D9A43B", "#B37D1E", "#7A4E0C"],
          accentColor: ["#825410", "#5C3908", "#3B2203"],
          haloColor: "rgba(38,24,4,0.42)",
        });

        line2 = buildWordStack(lastName, {
          font: `900 206px ${displayFont}`,
          texW: 1120,
          texH: 230,
          worldW,
          worldH: worldW * (230 / 1120),
          depthLayers: 6,
          zStep: 0.022,
          y: -0.02,
          frontColor: "#060606",
          frontStroke: ["#E0AE42", "#C08924", "#8A5B10"],
          frontStrokeWidth: 8,
          bevelColor: ["#D9A43B", "#B37D1E", "#7A4E0C"],
          accentColor: ["#825410", "#5C3908", "#3B2203"],
          haloColor: "rgba(38,24,4,0.42)",
        });

        lineMr = buildWordStack(marathiName, {
          font: `800 130px ${devanagariFont}`,
          texW: 1120,
          texH: 205,
          worldW,
          worldH: worldW * (205 / 1120),
          depthLayers: 4,
          zStep: 0.018,
          y: -0.82,
          frontColor: "#060606",
          frontStroke: ["#E0AE42", "#C08924", "#8A5B10"],
          frontStrokeWidth: 6.5,
          bevelColor: ["#D9A43B", "#B37D1E", "#7A4E0C"],
          accentColor: ["#825410", "#5C3908", "#3B2203"],
          haloColor: "rgba(38,24,4,0.42)",
        });

        rootGroup.add(line1, line2, lineMr);
      }

      setWebglActive(true);
    };

    const startTime = performance.now();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const handleResize = () => {
      if (disposed || !host) return;
      const w = Math.max(240, host.clientWidth || (isMobile ? 358 : 560));
      const h = Math.max(96, host.clientHeight || (isMobile ? 118 : 250));
      cam.aspect = w / h;
      // Fit full single-line name cleanly inside narrow phones like 320px
      const targetScale = isMobile
        ? Math.min(1.06, Math.max(0.82, w / 360))
        : Math.min(1.12, Math.max(0.82, w / 520));
      rootGroup.scale.setScalar(targetScale);
      cam.updateProjectionMatrix();
      r.setSize(w, h, false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isMobile || e.pointerType !== "mouse") return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };

    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      scrollProgress = Math.max(0, Math.min(1, (window.scrollY || 0) / (vh * 0.9)));
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglActive(false);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onContextRestored = () => {
      if (!disposed) {
        rebuildText();
        handleResize();
        startLoop();
      }
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed || !isVisible || document.hidden) return;

      const elapsed = (now - startTime) / 1000;

      // Choreographed 0 - 1.5s entrance without blocking usability
      const tGold = Math.min(1, Math.max(0, (elapsed - 0.05) / 0.65));
      goldLine.scale.x = 0.01 + 0.99 * easeOutCubic(tGold);

      if (line1) {
        const t1 = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 0.08) / 0.72)));
        const baseY = isMobile ? 0.44 : 0.92;
        line1.position.y = baseY - (1 - t1) * 0.18;
        line1.position.z = -(1 - t1) * 0.55;
        line1.rotation.x = (1 - t1) * 0.18;
      }
      if (line2) {
        const t2 = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 0.22) / 0.72)));
        line2.position.y = 0.06 - (1 - t2) * 0.24;
        line2.position.z = -(1 - t2) * 0.65;
        line2.rotation.x = (1 - t2) * 0.22;
      }
      if (lineMr) {
        const t3 = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 0.34) / 0.68)));
        const baseMrY = isMobile ? -0.44 : -0.88;
        lineMr.position.y = baseMrY - (1 - t3) * 0.16;
        lineMr.position.z = -(1 - t3) * 0.42;
      }

      // Smooth pointer parallax on desktop + gentle ambient motion + subtle scroll recession
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const ambientYaw = Math.sin(elapsed * 0.55) * (isMobile ? 0.025 : 0.042);
      const ambientPitch = Math.cos(elapsed * 0.42) * (isMobile ? 0.015 : 0.024);

      rootGroup.rotation.y = ambientYaw + pointer.x * 0.12;
      rootGroup.rotation.x = ambientPitch - pointer.y * 0.06 + scrollProgress * 0.11;
      rootGroup.position.z = -scrollProgress * 0.65;
      rootGroup.position.y = Math.sin(elapsed * 0.7) * 0.02 + scrollProgress * 0.12;

      // Subtle light sweep moving across metallic gold bevel edges
      keyLight.position.x = 2.4 + Math.sin(elapsed * 0.65) * 1.6;
      keyLight.position.y = 3.0 + Math.cos(elapsed * 0.48) * 0.7;

      r.render(s, cam);
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden && !disposed) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      {threshold: 0.01}
    );
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("scroll", handleScroll, {passive: true});
    window.addEventListener("pointermove", handlePointerMove, {passive: true});

    rebuildText();
    handleResize();
    handleScroll();
    startLoop();

    // Refresh canvas textures once web fonts (Playfair Display / Noto Serif Devanagari) finish loading
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!disposed) {
          rebuildText();
        }
      });
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      texturesToDispose.forEach((tex) => tex.dispose());
      geometriesToDispose.forEach((geo) => geo.dispose());
      materialsToDispose.forEach((mat) => mat.dispose());
      envRT?.dispose();
      pmrem?.dispose();
      r.dispose();
      if (canvas.parentElement === host) {
        host.removeChild(canvas);
      }
      setWebglActive(false);
    };
  }, [allow3D, firstName, isMobile, lang, lastName, marathiName]);

  const mrParts = marathiName.trim().split(/\s+/).filter(Boolean);
  const mrFirst = mrParts[0] ?? marathiName;
  const mrLast = mrParts.slice(1).join(" ");

  return (
    <div
      ref={hostRef}
      data-hero-typography-3d={webglActive ? "webgl" : "fallback"}
      className={`relative w-full ${
        webglActive
          ? isMobile
            ? "h-[118px] sm:h-[132px]"
            : "h-[210px] sm:h-[250px] lg:h-[280px]"
          : "h-auto"
      } ${className}`}
    >
      {/* Semantic HTML heading for accessibility, SEO, and non-WebGL / reduced-motion fallback */}
      {isMobile ? (
        <div className={webglActive ? "sr-only" : "flex w-full flex-col items-center justify-center"}>
          <h1 className="sr-only">{`${firstName} ${lastName}`}</h1>
          <p className="sr-only">{marathiName}</p>

          {/* Single-line centered pure black 3D text with rich golden bevel/backing & snug alignment */}
          <svg
            aria-hidden="true"
            viewBox="0 0 790 100"
            preserveAspectRatio="xMidYMid meet"
            className="hero-seq-first block w-full h-auto overflow-visible"
          >
            <defs>
              <linearGradient id="ppGoldBackEn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E0AE42" />
                <stop offset="48%" stopColor="#C08924" />
                <stop offset="100%" stopColor="#8A5B10" />
              </linearGradient>
              <linearGradient id="ppGoldDeepEn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A6918" />
                <stop offset="100%" stopColor="#523306" />
              </linearGradient>
              <filter id="ppDropEn" x="-8%" y="-20%" width="116%" height="160%">
                <feDropShadow dx="0" dy="4" stdDeviation="2.8" floodColor="#140C04" floodOpacity="0.48" />
              </filter>
            </defs>
            <g
              fontFamily="'Playfair Display', 'Cinzel', Georgia, serif"
              fontWeight="900"
              fontSize="82"
              letterSpacing="0.6"
              textAnchor="middle"
              filter="url(#ppDropEn)"
            >
              <text
                x="395"
                y="84"
                fill="url(#ppGoldDeepEn)"
                stroke="url(#ppGoldDeepEn)"
                strokeWidth="12"
                strokeLinejoin="round"
              >
                {firstName}
                <tspan dx="40">{lastName}</tspan>
              </text>
              <text
                x="395"
                y="80"
                fill="#B88222"
                stroke="#B88222"
                strokeWidth="10.5"
                strokeLinejoin="round"
              >
                {firstName}
                <tspan dx="40">{lastName}</tspan>
              </text>
              <text
                x="395"
                y="76"
                fill="url(#ppGoldBackEn)"
                stroke="url(#ppGoldBackEn)"
                strokeWidth="8.5"
                strokeLinejoin="round"
              >
                {firstName}
                <tspan dx="40">{lastName}</tspan>
              </text>
              {/* Solid pure black front face (zero white shine) */}
              <text x="395" y="76" fill="#050505">
                {firstName}
                <tspan dx="40">{lastName}</tspan>
              </text>
            </g>
          </svg>

          {/* Centered matching black & gold Marathi name snug directly beneath */}
          <svg
            aria-hidden="true"
            viewBox="0 0 760 112"
            preserveAspectRatio="xMidYMid meet"
            className="hero-seq-mr -mt-1 block w-[90%] max-w-[366px] h-auto overflow-visible"
          >
            <defs>
              <linearGradient id="ppGoldBackMr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E0AE42" />
                <stop offset="48%" stopColor="#C08924" />
                <stop offset="100%" stopColor="#8A5B10" />
              </linearGradient>
              <linearGradient id="ppGoldDeepMr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A6918" />
                <stop offset="100%" stopColor="#523306" />
              </linearGradient>
              <filter id="ppDropMr" x="-8%" y="-20%" width="116%" height="160%">
                <feDropShadow dx="0" dy="3.5" stdDeviation="2.6" floodColor="#140C04" floodOpacity="0.46" />
              </filter>
            </defs>
            <g
              fontFamily="'Noto Serif Devanagari', 'Mukta', serif"
              fontWeight="800"
              fontSize="88"
              textAnchor="middle"
              filter="url(#ppDropMr)"
            >
              <text
                x="380"
                y="88"
                fill="url(#ppGoldDeepMr)"
                stroke="url(#ppGoldDeepMr)"
                strokeWidth="12"
                strokeLinejoin="round"
              >
                {mrFirst}
                {mrLast ? <tspan dx="34">{mrLast}</tspan> : null}
              </text>
              <text
                x="380"
                y="84"
                fill="#B88222"
                stroke="#B88222"
                strokeWidth="10.5"
                strokeLinejoin="round"
              >
                {mrFirst}
                {mrLast ? <tspan dx="34">{mrLast}</tspan> : null}
              </text>
              <text
                x="380"
                y="80"
                fill="url(#ppGoldBackMr)"
                stroke="url(#ppGoldBackMr)"
                strokeWidth="8.5"
                strokeLinejoin="round"
              >
                {mrFirst}
                {mrLast ? <tspan dx="34">{mrLast}</tspan> : null}
              </text>
              <text x="380" y="80" fill="#050505">
                {mrFirst}
                {mrLast ? <tspan dx="34">{mrLast}</tspan> : null}
              </text>
            </g>
          </svg>
        </div>
      ) : (
        <div className={webglActive ? "sr-only" : "flex w-full flex-col items-start justify-center"}>
          <h1 className="sr-only">{`${firstName} ${lastName}`}</h1>
          <p className="sr-only">{marathiName}</p>

          {/* Desktop left-aligned solid black 3D text with rich golden backing — clean tight vertical stack */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 226"
            preserveAspectRatio="xMinYMid meet"
            className="hero-seq-first block w-full max-w-[560px] h-auto overflow-visible"
          >
            <defs>
              <linearGradient id="ppGoldBackDesk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E0AE42" />
                <stop offset="50%" stopColor="#C08924" />
                <stop offset="100%" stopColor="#8A5B10" />
              </linearGradient>
              <linearGradient id="ppGoldDeepDesk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A6918" />
                <stop offset="100%" stopColor="#523306" />
              </linearGradient>
              <filter id="ppDropDesk" x="-4%" y="-6%" width="110%" height="118%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#140C04" floodOpacity="0.45" />
              </filter>
            </defs>
            <g
              fontFamily="'Playfair Display', 'Cinzel', Georgia, serif"
              fontWeight="900"
              fontSize="94"
              letterSpacing="1"
              textAnchor="start"
              filter="url(#ppDropDesk)"
            >
              <text x="8" y="88" fill="url(#ppGoldDeepDesk)" stroke="url(#ppGoldDeepDesk)" strokeWidth="11" strokeLinejoin="round">
                {firstName}
              </text>
              <text x="8" y="82" fill="url(#ppGoldBackDesk)" stroke="url(#ppGoldBackDesk)" strokeWidth="8.5" strokeLinejoin="round">
                {firstName}
              </text>
              <text x="8" y="82" fill="#050505">
                {firstName}
              </text>

              <text x="8" y="170" fill="url(#ppGoldDeepDesk)" stroke="url(#ppGoldDeepDesk)" strokeWidth="11" strokeLinejoin="round">
                {lastName}
              </text>
              <text x="8" y="164" fill="url(#ppGoldBackDesk)" stroke="url(#ppGoldBackDesk)" strokeWidth="8.5" strokeLinejoin="round">
                {lastName}
              </text>
              <text x="8" y="164" fill="#050505">
                {lastName}
              </text>
            </g>
            <g
              fontFamily="'Noto Serif Devanagari', 'Mukta', serif"
              fontWeight="800"
              fontSize="44"
              textAnchor="start"
              filter="url(#ppDropDesk)"
            >
              <text x="10" y="216" fill="url(#ppGoldDeepDesk)" stroke="url(#ppGoldDeepDesk)" strokeWidth="8.5" strokeLinejoin="round">
                {mrFirst}
                {mrLast ? <tspan dx="18">{mrLast}</tspan> : null}
              </text>
              <text x="10" y="212" fill="url(#ppGoldBackDesk)" stroke="url(#ppGoldBackDesk)" strokeWidth="6.5" strokeLinejoin="round">
                {mrFirst}
                {mrLast ? <tspan dx="18">{mrLast}</tspan> : null}
              </text>
              <text x="10" y="212" fill="#050505">
                {mrFirst}
                {mrLast ? <tspan dx="18">{mrLast}</tspan> : null}
              </text>
            </g>
          </svg>
        </div>
      )}
    </div>
  );
};
