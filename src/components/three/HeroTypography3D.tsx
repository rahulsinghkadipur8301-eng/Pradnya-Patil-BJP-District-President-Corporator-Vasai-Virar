import React, {useEffect, useRef, useState} from "react";
import * as THREE from "three";
import type {LanguageCode} from "../../data/biography";
import {useReducedMotion} from "../../hooks/useReducedMotion";
import {useAppStore} from "../../store/appStore";
import {computeMobileHeroLayout} from "./mobileHeroLayout";

interface HeroTypography3DProps {
  firstName: string;
  lastName: string;
  marathiName: string;
  lang: LanguageCode;
  variant?: "desktop" | "mobile";
  className?: string;
}

interface MeasuredLine {
  words: string[];
  widths: number[];
  totalWidth: number;
  maxAscent: number;
  maxDescent: number;
  inkHeight: number;
  wordGapPx: number;
}

interface CrispTextTexture {
  texture: THREE.CanvasTexture;
  texW: number;
  texH: number;
  inkW: number;
  inkH: number;
}

function isSoftwareRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const renderer = String(gl.getParameter(param) || "");
    return /swiftshader|llvmpipe|softpipe|software|mesa offscreen|virtualbox|basic render/i.test(
      renderer
    );
  } catch {
    return false;
  }
}

function measureWordLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  font: string,
  wordGapPx: number,
  fontSizePx: number
): MeasuredLine {
  ctx.font = font;
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return {
      words: [],
      widths: [],
      totalWidth: 0,
      maxAscent: fontSizePx * 0.78,
      maxDescent: fontSizePx * 0.22,
      inkHeight: fontSizePx,
      wordGapPx,
    };
  }

  let maxAscent = 0;
  let maxDescent = 0;
  const widths = words.map((word) => {
    const m = ctx.measureText(word);
    maxAscent = Math.max(maxAscent, m.actualBoundingBoxAscent || fontSizePx * 0.78);
    maxDescent = Math.max(maxDescent, m.actualBoundingBoxDescent || fontSizePx * 0.22);
    return m.width;
  });

  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) + Math.max(0, words.length - 1) * wordGapPx;

  return {
    words,
    widths,
    totalWidth,
    maxAscent,
    maxDescent,
    inkHeight: Math.max(1, maxAscent + maxDescent),
    wordGapPx,
  };
}

function drawMeasuredWords(
  ctx: CanvasRenderingContext2D,
  line: MeasuredLine,
  centerX: number,
  baselineY: number,
  align: "center" | "left",
  mode: "fill" | "stroke"
) {
  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  let cursor = align === "center" ? centerX - line.totalWidth / 2 : centerX;

  line.words.forEach((word, idx) => {
    if (mode === "stroke") ctx.strokeText(word, cursor, baselineY);
    else ctx.fillText(word, cursor, baselineY);
    cursor += line.widths[idx] + line.wordGapPx;
  });

  ctx.textAlign = prevAlign;
}

function createCrispTextTexture(
  text: string,
  opts: {
    font: string;
    fontSizePx: number;
    color: string;
    texW: number;
    texH: number;
    align: "center" | "left";
    wordGapPx: number;
    strokeColor?: string;
    strokeWidth?: number;
    maxAnisotropy?: number;
    leftPadPx?: number;
  }
): CrispTextTexture {
  const canvas = document.createElement("canvas");
  canvas.width = opts.texW;
  canvas.height = opts.texH;
  const ctx = canvas.getContext("2d");

  let inkW = opts.texW * 0.8;
  let inkH = opts.texH * 0.6;

  if (ctx) {
    ctx.clearRect(0, 0, opts.texW, opts.texH);
    ctx.font = opts.font;
    ctx.textBaseline = "alphabetic";
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const line = measureWordLine(ctx, text, opts.font, opts.wordGapPx, opts.fontSizePx);
    inkW = line.totalWidth;
    inkH = line.inkHeight;

    // Mathematically center the actual ink bounding box at texH / 2
    const baselineY = opts.texH / 2 + (line.maxAscent - line.maxDescent) / 2;
    const anchorX = opts.align === "center" ? opts.texW / 2 : opts.leftPadPx ?? 24;

    if (opts.strokeColor && opts.strokeWidth && opts.strokeWidth > 0) {
      ctx.strokeStyle = opts.strokeColor;
      ctx.lineWidth = opts.strokeWidth;
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      drawMeasuredWords(ctx, line, anchorX, baselineY, opts.align, "stroke");
    }

    ctx.fillStyle = opts.color;
    drawMeasuredWords(ctx, line, anchorX, baselineY, opts.align, "fill");
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  if (opts.maxAnisotropy) {
    texture.anisotropy = Math.min(16, opts.maxAnisotropy);
  }
  texture.needsUpdate = true;

  return {texture, texW: opts.texW, texH: opts.texH, inkW, inkH};
}

/**
 * Pure matte black (#000000) real-time Three.js 3D Hero Typography with physical
 * layered muted champagne gold (#C5A059) embossed backing. Zero gloss, zero glare,
 * zero shine, zero metallic reflections, and exact HarfBuzz Devanagari shaping.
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
  const mobileEnRef = useRef<HTMLDivElement | null>(null);
  const mobileMrRef = useRef<HTMLDivElement | null>(null);
  const [mobileSizes, setMobileSizes] = useState<{en: number; mr: number; gap: number}>({
    en: 47.5,
    mr: 45,
    gap: 8,
  });

  // Measure actual rendered widths for DOM fallback (reduced-motion / WebGL unavailable)
  useEffect(() => {
    if (!isMobile || webglActive) return;
    let disposed = false;
    let rafId = 0;

    const fitTextWidth = (
      el: HTMLDivElement | null,
      targetWidth: number,
      minPx: number,
      maxPx: number,
      fallbackPx: number
    ) => {
      if (!el || !targetWidth) return fallbackPx;
      const prevFontSize = el.style.fontSize;
      const probeSize = 50;
      el.style.fontSize = `${probeSize}px`;
      const measured = el.getBoundingClientRect().width;
      el.style.fontSize = prevFontSize;
      if (measured <= 0) return fallbackPx;
      const fitted = (probeSize * targetWidth) / measured;
      return Math.max(minPx, Math.min(maxPx, Number(fitted.toFixed(2))));
    };

    const measure = () => {
      if (disposed) return;
      const vw = Math.min(window.innerWidth || 390, 480);
      const enTarget = vw * 0.915;
      const mrTarget = vw * 0.545;
      const scale = vw / 390;

      const en = fitTextWidth(mobileEnRef.current, enTarget, 24, 66, 47.5 * scale);
      const mr = fitTextWidth(mobileMrRef.current, mrTarget, 22, 60, 45 * scale);
      const gap = Math.max(6, Math.min(12, Math.round(9 * scale)));

      setMobileSizes((prev) =>
        Math.abs(prev.en - en) < 0.25 && Math.abs(prev.mr - mr) < 0.25 && prev.gap === gap
          ? prev
          : {en, mr, gap}
      );
    };

    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    scheduleMeasure();
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!disposed) scheduleMeasure();
      });
    }

    const ro = new ResizeObserver(scheduleMeasure);
    if (hostRef.current) ro.observe(hostRef.current);

    window.addEventListener("resize", scheduleMeasure, {passive: true});
    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [firstName, isMobile, lastName, marathiName, webglActive]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !allow3D) {
      setWebglActive(false);
      return;
    }

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let isSoftwareGl = false;
    let rafId = 0;
    let timerId = 0;
    let isVisible = true;
    let lastAspect = 0;
    const texturesToDispose: THREE.Texture[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const pointer = {x: 0, y: 0, tx: 0, ty: 0};
    let scrollProgress = 0;

    try {
      const canvasEl = document.createElement("canvas");
      const probeCtx =
        canvasEl.getContext("webgl2", {alpha: true, antialias: true}) ||
        canvasEl.getContext("webgl", {alpha: true, antialias: true});
      if (!probeCtx) {
        setWebglActive(false);
        return;
      }
      isSoftwareGl = isSoftwareRenderer(probeCtx);

      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? "default" : "high-performance",
        premultipliedAlpha: true,
      });
    } catch {
      setWebglActive(false);
      return;
    }

    const r = renderer;
    // Ultra-sharp 4K clarity on real retina displays (capped at 3x mobile / 2x desktop)
    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 3 : 2);
    r.setPixelRatio(dpr);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.NoToneMapping;
    r.toneMappingExposure = 1;
    r.setClearColor(0x000000, 0);

    const canvas = r.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "block h-full w-full pointer-events-none select-none";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const fovDeg = isMobile ? 30 : 32;
    const cameraZ = isMobile ? 5.2 : 5.4;

    const getHostSize = () => {
      const w = Math.max(240, host.clientWidth || (isMobile ? window.innerWidth || 390 : 560));
      const h = Math.max(
        isMobile ? 92 : 160,
        host.clientHeight || (isMobile ? Math.round(w * (116 / 390)) : 250)
      );
      return {w, h};
    };

    const initialSize = getHostSize();
    const cam = new THREE.PerspectiveCamera(fovDeg, initialSize.w / initialSize.h, 0.1, 40);
    cam.position.set(0, 0, cameraZ);
    r.setSize(initialSize.w, initialSize.h, false);
    lastAspect = initialSize.w / initialSize.h;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const maxAniso = r.capabilities.getMaxAnisotropy?.() ?? 4;

    // Reusable dynamic base positions — NEVER hardcode overlap-prone constants in renderFrame
    const basePos = {
      line1Y: isMobile ? 0.52 : 0.80,
      line2Y: -0.02,
      lineMrY: isMobile ? -0.52 : -0.82,
    };

    const buildMatteWordStack = (
      text: string,
      opts: {
        font: string;
        fontSizePx: number;
        texW: number;
        texH: number;
        worldW: number;
        worldH: number;
        y: number;
        align: "center" | "left";
        wordGapPx: number;
        leftPadPx?: number;
        extrudeColors: string[];
        extrudeStepX: number;
        extrudeStepY: number;
        extrudeStepZ: number;
        shadowColor?: string;
        shadowOpacity?: number;
        backStrokeWidth?: number;
        frontColor?: string;
      }
    ) => {
      const group = new THREE.Group();
      group.position.set(0, opts.y, 0);

      const geo = new THREE.PlaneGeometry(opts.worldW, opts.worldH);
      geometriesToDispose.push(geo);

      const makeMat = (tex: THREE.CanvasTexture, opacity = 1) => {
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity,
          depthWrite: false,
          depthTest: false,
          toneMapped: false,
        });
        materialsToDispose.push(mat);
        return mat;
      };

      const layerCount = opts.extrudeColors.length;

      // Subtle grounding contact shadow layer (pure matte antique bronze, soft opacity)
      if (opts.shadowColor && opts.shadowOpacity) {
        const shadowTex = createCrispTextTexture(text, {
          font: opts.font,
          fontSizePx: opts.fontSizePx,
          color: opts.shadowColor,
          texW: opts.texW,
          texH: opts.texH,
          align: opts.align,
          wordGapPx: opts.wordGapPx,
          leftPadPx: opts.leftPadPx,
          strokeColor: opts.backStrokeWidth ? opts.shadowColor : undefined,
          strokeWidth: opts.backStrokeWidth,
          maxAnisotropy: maxAniso,
        });
        texturesToDispose.push(shadowTex.texture);
        const shadowMesh = new THREE.Mesh(geo, makeMat(shadowTex.texture, opts.shadowOpacity));
        shadowMesh.position.set(
          (layerCount + 1.4) * opts.extrudeStepX,
          -(layerCount + 1.4) * opts.extrudeStepY,
          -(layerCount + 1.4) * opts.extrudeStepZ
        );
        shadowMesh.renderOrder = 1;
        group.add(shadowMesh);
      }

      // Stepped matte champagne-gold physical extrusion layers (rear -> inner edge)
      const uniqueTextures = new Map<string, CrispTextTexture>();
      opts.extrudeColors.forEach((hex, idx) => {
        const depthIdx = layerCount - idx; // deepest has largest offset
        let spec = uniqueTextures.get(hex);
        if (!spec) {
          spec = createCrispTextTexture(text, {
            font: opts.font,
            fontSizePx: opts.fontSizePx,
            color: hex,
            texW: opts.texW,
            texH: opts.texH,
            align: opts.align,
            wordGapPx: opts.wordGapPx,
            leftPadPx: opts.leftPadPx,
            strokeColor: opts.backStrokeWidth ? hex : undefined,
            strokeWidth: opts.backStrokeWidth,
            maxAnisotropy: maxAniso,
          });
          uniqueTextures.set(hex, spec);
          texturesToDispose.push(spec.texture);
        }

        const layer = new THREE.Mesh(geo, makeMat(spec.texture, 1));
        layer.position.set(
          depthIdx * opts.extrudeStepX,
          -depthIdx * opts.extrudeStepY,
          -depthIdx * opts.extrudeStepZ
        );
        layer.renderOrder = 2 + idx;
        group.add(layer);
      });

      // Ultra-sharp pure matte black front face — ZERO glare, ZERO shine, ZERO gloss
      const frontSpec = createCrispTextTexture(text, {
        font: opts.font,
        fontSizePx: opts.fontSizePx,
        color: opts.frontColor ?? "#000000",
        texW: opts.texW,
        texH: opts.texH,
        align: opts.align,
        wordGapPx: opts.wordGapPx,
        leftPadPx: opts.leftPadPx,
        maxAnisotropy: maxAniso,
      });
      texturesToDispose.push(frontSpec.texture);

      const frontMesh = new THREE.Mesh(geo, makeMat(frontSpec.texture, 1));
      frontMesh.position.set(0, 0, 0);
      frontMesh.renderOrder = 10 + layerCount;
      group.add(frontMesh);

      return group;
    };

    // Subtle matte champagne-gold rule for desktop only (centered between PATIL and प्रज्ञा पाटील)
    const goldLineGeo = new THREE.PlaneGeometry(2.15, 0.02);
    const goldLineMat = new THREE.MeshBasicMaterial({
      color: 0xc5a059,
      toneMapped: false,
      depthWrite: false,
    });
    geometriesToDispose.push(goldLineGeo);
    materialsToDispose.push(goldLineMat);
    const goldLine = new THREE.Mesh(goldLineGeo, goldLineMat);
    goldLine.position.set(-1.72, -0.43, 0.01);
    goldLine.renderOrder = 20;
    goldLine.scale.x = 0.01;
    goldLine.visible = !isMobile;
    rootGroup.add(goldLine);

    let line1: THREE.Group | null = null;
    let line2: THREE.Group | null = null;
    let lineMr: THREE.Group | null = null;

    const clearDynamicObjects = () => {
      if (line1) {
        rootGroup.remove(line1);
        line1 = null;
      }
      if (line2) {
        rootGroup.remove(line2);
        line2 = null;
      }
      if (lineMr) {
        rootGroup.remove(lineMr);
        lineMr = null;
      }
      // Keep goldLine geo/mat (first items in arrays) and dispose only rebuilt ones
      while (texturesToDispose.length) {
        texturesToDispose.pop()?.dispose();
      }
      while (geometriesToDispose.length > 1) {
        geometriesToDispose.pop()?.dispose();
      }
      while (materialsToDispose.length > 1) {
        materialsToDispose.pop()?.dispose();
      }
    };

    const rebuildText = () => {
      if (disposed) return;
      clearDynamicObjects();

      const {w: hostW, h: hostH} = getHostSize();
      lastAspect = hostW / hostH;

      const displayFont = `'Playfair Display', 'Bodoni Moda', Georgia, serif`;
      const devanagariFont = `'Noto Serif Devanagari', 'Mukta', serif`;

      if (isMobile) {
        const fullName = `${firstName} ${lastName}`.trim().toUpperCase();
        const measureCtx = document.createElement("canvas").getContext("2d");

        // Measure exact ink aspect ratios at a high reference font size
        const refSize = 200;
        const enRefGap = 46; // crisp visible separation between PRADNYA and PATIL
        const mrRefGap = 36; // crisp visible separation between प्रज्ञा and पाटील

        const enRef = measureCtx
          ? measureWordLine(measureCtx, fullName, `800 ${refSize}px ${displayFont}`, enRefGap, refSize)
          : {totalWidth: 1680, inkHeight: 152, maxAscent: 148, maxDescent: 4};
        const mrRef = measureCtx
          ? measureWordLine(
              measureCtx,
              marathiName,
              `800 ${refSize}px ${devanagariFont}`,
              mrRefGap,
              refSize
            )
          : {totalWidth: 940, inkHeight: 218, maxAscent: 168, maxDescent: 50};

        const enInkHeightRatio = enRef.inkHeight / Math.max(1, enRef.totalWidth);
        const mrInkHeightRatio = mrRef.inkHeight / Math.max(1, mrRef.totalWidth);

        const layout = computeMobileHeroLayout({
          widthPx: hostW,
          heightPx: hostH,
          fovDeg,
          cameraZ,
          enInkHeightRatio,
          mrInkHeightRatio,
          enWidthFrac: 0.915,
          mrWidthFrac: 0.545,
          gapFrac: 0.085,
          padFrac: 0.055,
        });

        basePos.line1Y = layout.enCenterY;
        basePos.lineMrY = layout.mrCenterY;

        // Expose solved coordinates for automated geometry verification
        host.dataset.mobileLayoutGap = layout.gapWorld.toFixed(4);
        host.dataset.mobileLayoutEnBottom = layout.enBottomY.toFixed(4);
        host.dataset.mobileLayoutMrTop = layout.mrTopY.toFixed(4);

        // Supersampled 2048px wide textures for 4K ultra-crisp edges on retina screens
        const enTexW = 2048;
        const enInnerW = enTexW * 0.92;
        const enScale = enInnerW / Math.max(1, enRef.totalWidth);
        const enFontPx = Math.round(refSize * enScale);
        const enGapPx = Math.round(enRefGap * enScale);
        const enInkPxH = Math.ceil(enRef.inkHeight * enScale);
        const enTexH = Math.max(220, Math.ceil(enInkPxH * 1.48));
        const enPxToWorld = layout.enInkW / enInnerW;

        const mrTexW = 1536;
        const mrInnerW = mrTexW * 0.88;
        const mrScale = mrInnerW / Math.max(1, mrRef.totalWidth);
        const mrFontPx = Math.round(refSize * mrScale);
        const mrGapPx = Math.round(mrRefGap * mrScale);
        const mrInkPxH = Math.ceil(mrRef.inkHeight * mrScale);
        const mrTexH = Math.max(280, Math.ceil(mrInkPxH * 1.44));
        const mrPxToWorld = layout.mrInkW / mrInnerW;

        // Subtle ~1.5px total champagne-gold matte embossed thickness
        const pxWorld = layout.visW / hostW;
        const matteGoldSteps = ["#967332", "#A9833F", "#B9934D", "#C5A059", "#CEA85E"];

        line1 = buildMatteWordStack(fullName, {
          font: `800 ${enFontPx}px ${displayFont}`,
          fontSizePx: enFontPx,
          texW: enTexW,
          texH: enTexH,
          worldW: enTexW * enPxToWorld,
          worldH: enTexH * enPxToWorld,
          y: basePos.line1Y,
          align: "center",
          wordGapPx: enGapPx,
          extrudeColors: matteGoldSteps,
          extrudeStepX: pxWorld * 0.31,
          extrudeStepY: pxWorld * 0.34,
          extrudeStepZ: 0.014,
          shadowColor: "#6E5221",
          shadowOpacity: 0.22,
          frontColor: "#000000",
        });

        lineMr = buildMatteWordStack(marathiName, {
          font: `800 ${mrFontPx}px ${devanagariFont}`,
          fontSizePx: mrFontPx,
          texW: mrTexW,
          texH: mrTexH,
          worldW: mrTexW * mrPxToWorld,
          worldH: mrTexH * mrPxToWorld,
          y: basePos.lineMrY,
          align: "center",
          wordGapPx: mrGapPx,
          extrudeColors: matteGoldSteps,
          extrudeStepX: pxWorld * 0.29,
          extrudeStepY: pxWorld * 0.32,
          extrudeStepZ: 0.013,
          shadowColor: "#6E5221",
          shadowOpacity: 0.2,
          frontColor: "#000000",
        });

        rootGroup.add(line1, lineMr);
      } else {
        const worldW = 5.95;
        basePos.line1Y = 0.80;
        basePos.line2Y = -0.02;
        basePos.lineMrY = -0.82;

        const deskGoldSteps = ["#876425", "#9D7833", "#B28B44", "#C5A059", "#CEA85E"];

        line1 = buildMatteWordStack(firstName, {
          font: `900 206px ${displayFont}`,
          fontSizePx: 206,
          texW: 1280,
          texH: 260,
          worldW,
          worldH: worldW * (260 / 1280),
          y: basePos.line1Y,
          align: "left",
          wordGapPx: 0,
          leftPadPx: 24,
          extrudeColors: deskGoldSteps,
          extrudeStepX: 0.006,
          extrudeStepY: 0.009,
          extrudeStepZ: 0.02,
          shadowColor: "#4A3410",
          shadowOpacity: 0.28,
          backStrokeWidth: 7,
          frontColor: "#000000",
        });

        line2 = buildMatteWordStack(lastName, {
          font: `900 206px ${displayFont}`,
          fontSizePx: 206,
          texW: 1280,
          texH: 260,
          worldW,
          worldH: worldW * (260 / 1280),
          y: basePos.line2Y,
          align: "left",
          wordGapPx: 0,
          leftPadPx: 24,
          extrudeColors: deskGoldSteps,
          extrudeStepX: 0.006,
          extrudeStepY: 0.009,
          extrudeStepZ: 0.02,
          shadowColor: "#4A3410",
          shadowOpacity: 0.28,
          backStrokeWidth: 7,
          frontColor: "#000000",
        });

        lineMr = buildMatteWordStack(marathiName, {
          font: `800 130px ${devanagariFont}`,
          fontSizePx: 130,
          texW: 1280,
          texH: 240,
          worldW,
          worldH: worldW * (240 / 1280),
          y: basePos.lineMrY,
          align: "left",
          wordGapPx: 32,
          leftPadPx: 24,
          extrudeColors: deskGoldSteps.slice(1),
          extrudeStepX: 0.005,
          extrudeStepY: 0.008,
          extrudeStepZ: 0.017,
          shadowColor: "#4A3410",
          shadowOpacity: 0.24,
          backStrokeWidth: 5.5,
          frontColor: "#000000",
        });

        rootGroup.add(line1, line2, lineMr);
      }

      setWebglActive(true);
    };

    const startTime = performance.now();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const handleResize = () => {
      if (disposed || !host) return;
      const {w, h} = getHostSize();
      const nextAspect = w / h;
      cam.aspect = nextAspect;
      const targetScale = isMobile ? 1 : Math.min(1.12, Math.max(0.82, w / 520));
      rootGroup.scale.setScalar(targetScale);
      cam.updateProjectionMatrix();
      r.setSize(w, h, false);

      // Keep mobile bilingual math locked to exact container aspect ratio
      if (isMobile && Math.abs(nextAspect - lastAspect) > 0.03) {
        rebuildText();
      }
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

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = 0;
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglActive(false);
      stopLoop();
    };

    const onContextRestored = () => {
      if (!disposed) {
        rebuildText();
        handleResize();
        startLoop();
      }
    };

    const afterDraw = (cb: () => void) => {
      const gl = r.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === "function") {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || !isVisible || document.hidden) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            timerId = window.setTimeout(poll, 6);
          } else {
            if (sync) gl.deleteSync(sync);
            timerId = window.setTimeout(cb, 80);
          }
        };
        timerId = window.setTimeout(poll, 6);
      } else {
        timerId = window.setTimeout(cb, 80);
      }
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      timerId = 0;
      if (disposed || !isVisible || document.hidden) return;

      const elapsed = (now - startTime) / 1000;

      // Subtle choreographed entrance without any flash, shine, or overlap
      const tGold = Math.min(1, Math.max(0, (elapsed - 0.05) / 0.65));
      goldLine.scale.x = 0.01 + 0.99 * easeOutCubic(tGold);

      if (line1) {
        const t1 = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 0.04) / 0.72)));
        line1.position.y = basePos.line1Y - (1 - t1) * (isMobile ? 0.12 : 0.18);
        line1.position.z = -(1 - t1) * (isMobile ? 0.36 : 0.55);
        line1.rotation.x = (1 - t1) * (isMobile ? 0.12 : 0.18);
      }
      if (line2) {
        const t2 = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 0.18) / 0.72)));
        line2.position.y = basePos.line2Y - (1 - t2) * 0.22;
        line2.position.z = -(1 - t2) * 0.62;
        line2.rotation.x = (1 - t2) * 0.2;
      }
      if (lineMr) {
        const t3 = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 0.18) / 0.72)));
        lineMr.position.y = basePos.lineMrY - (1 - t3) * (isMobile ? 0.11 : 0.16);
        lineMr.position.z = -(1 - t3) * (isMobile ? 0.3 : 0.42);
        lineMr.rotation.x = (1 - t3) * (isMobile ? 0.1 : 0.14);
      }

      // Smooth damped pointer parallax (desktop) + calm dimensional 3D breathing motion
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const ambientYaw = Math.sin(elapsed * 0.58) * (isMobile ? 0.028 : 0.038);
      const ambientPitch = Math.cos(elapsed * 0.44) * (isMobile ? 0.02 : 0.024);

      rootGroup.rotation.y = ambientYaw + pointer.x * 0.1;
      rootGroup.rotation.x = ambientPitch - pointer.y * 0.05 + scrollProgress * 0.09;
      rootGroup.position.z = -scrollProgress * (isMobile ? 0.42 : 0.62);
      rootGroup.position.y =
        Math.sin(elapsed * 0.72) * (isMobile ? 0.014 : 0.02) +
        scrollProgress * (isMobile ? 0.08 : 0.12);

      r.render(scene, cam);
      if (isSoftwareGl) {
        afterDraw(() => renderFrame(performance.now()));
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (!rafId && !timerId && isVisible && !document.hidden && !disposed) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    let resizeRaf = 0;
    const scheduleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        handleResize();
      });
    };

    const ro = new ResizeObserver(scheduleResize);
    ro.observe(host);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      {threshold: 0.01}
    );
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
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
          if (isSoftwareGl) {
            r.render(scene, cam);
          }
        }
      });
    }

    return () => {
      disposed = true;
      stopLoop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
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
            ? "aspect-[390/116]"
            : "h-[210px] sm:h-[250px] lg:h-[280px]"
          : "h-auto"
      } ${className}`}
    >
      {/* Semantic HTML heading for accessibility, SEO, and non-WebGL / reduced-motion fallback */}
      {isMobile ? (
        <div
          className={
            webglActive
              ? "sr-only"
              : "flex w-full flex-col items-center justify-center overflow-visible"
          }
          style={{gap: `${mobileSizes.gap}px`}}
        >
          <h1 className="sr-only">{`${firstName} ${lastName}`}</h1>
          <p className="sr-only">{marathiName}</p>

          <div
            ref={mobileEnRef}
            data-mobile-hero-en
            aria-hidden="true"
            className="hero-seq-first whitespace-nowrap text-center uppercase select-none"
            style={{
              fontFamily: "'Playfair Display', 'Bodoni Moda', Georgia, serif",
              fontWeight: 800,
              fontSize: `${mobileSizes.en}px`,
              lineHeight: 0.96,
              letterSpacing: "-0.02em",
              color: "#000000",
              textShadow: "1.1px 1.2px 0 #C5A059, 1.8px 2px 0 #9D7938",
            }}
          >
            {`${firstName} ${lastName}`}
          </div>

          <div
            ref={mobileMrRef}
            data-mobile-hero-mr
            aria-hidden="true"
            className="hero-seq-mr whitespace-nowrap text-center select-none"
            style={{
              fontFamily: "'Noto Serif Devanagari', 'Mukta', serif",
              fontWeight: 800,
              fontSize: `${mobileSizes.mr}px`,
              lineHeight: 1.22,
              letterSpacing: "0em",
              color: "#000000",
              textShadow: "1.1px 1.2px 0 #C5A059, 1.8px 2px 0 #9D7938",
            }}
          >
            {marathiName}
          </div>
        </div>
      ) : (
        <div className={webglActive ? "sr-only" : "flex w-full flex-col items-start justify-center"}>
          <h1 className="sr-only">{`${firstName} ${lastName}`}</h1>
          <p className="sr-only">{marathiName}</p>

          {/* Desktop left-aligned pure matte black 3D text with muted champagne-gold backing */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 226"
            preserveAspectRatio="xMinYMid meet"
            className="hero-seq-first block w-full max-w-[560px] h-auto overflow-visible"
          >
            <g
              fontFamily="'Playfair Display', 'Cinzel', Georgia, serif"
              fontWeight="900"
              fontSize="94"
              letterSpacing="1"
              textAnchor="start"
            >
              <text x="11" y="87" fill="#8C6828" stroke="#8C6828" strokeWidth="8" strokeLinejoin="round">
                {firstName}
              </text>
              <text x="9.5" y="84.5" fill="#C5A059" stroke="#C5A059" strokeWidth="6" strokeLinejoin="round">
                {firstName}
              </text>
              <text x="8" y="82" fill="#000000">
                {firstName}
              </text>

              <text x="11" y="169" fill="#8C6828" stroke="#8C6828" strokeWidth="8" strokeLinejoin="round">
                {lastName}
              </text>
              <text x="9.5" y="166.5" fill="#C5A059" stroke="#C5A059" strokeWidth="6" strokeLinejoin="round">
                {lastName}
              </text>
              <text x="8" y="164" fill="#000000">
                {lastName}
              </text>
            </g>
            <g
              fontFamily="'Noto Serif Devanagari', 'Mukta', serif"
              fontWeight="800"
              fontSize="44"
              textAnchor="start"
            >
              <text x="12.5" y="216" fill="#8C6828" stroke="#8C6828" strokeWidth="6" strokeLinejoin="round">
                {mrFirst}
                {mrLast ? <tspan dx="18">{mrLast}</tspan> : null}
              </text>
              <text x="11.2" y="214" fill="#C5A059" stroke="#C5A059" strokeWidth="4.5" strokeLinejoin="round">
                {mrFirst}
                {mrLast ? <tspan dx="18">{mrLast}</tspan> : null}
              </text>
              <text x="10" y="212" fill="#000000">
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

