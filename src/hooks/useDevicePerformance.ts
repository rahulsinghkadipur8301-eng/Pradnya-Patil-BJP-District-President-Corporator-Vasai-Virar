import {useEffect, useMemo, useState} from "react";
import {useAppStore} from "../store/appStore";
import {resolveQualityTier, type QualitySpec, type ShellMode} from "../utils/sceneMath";
import {useDeviceLayout} from "./useDeviceLayout";
import {useReducedMotion} from "./useReducedMotion";

function probeWebGL(): {hasWebGL: boolean; isSoftwareGl: boolean} {
  if (typeof document === "undefined") {
    return {hasWebGL: false, isSoftwareGl: true};
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2") as WebGL2RenderingContext | null) ||
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return {hasWebGL: false, isSoftwareGl: true};
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return {hasWebGL: true, isSoftwareGl};
  } catch {
    return {hasWebGL: false, isSoftwareGl: true};
  }
}

export function useDevicePerformance(): QualitySpec & {
  isMobile: boolean;
  isTablet: boolean;
  shellMode: ShellMode;
  isSoftwareGl: boolean;
  hasWebGL: boolean;
} {
  const prefersReducedMotion = useReducedMotion();
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const visualQuality = useAppStore((s) => s.visualQuality);
  const {mode, isMobile, isTablet} = useDeviceLayout();
  const [lowMemory, setLowMemory] = useState(false);

  useEffect(() => {
    const mem = (navigator as unknown as {deviceMemory?: number}).deviceMemory;
    if (typeof mem === "number" && mem <= 2) {
      setLowMemory(true);
    }
  }, []);

  const webglProbe = useMemo(() => probeWebGL(), []);

  const spec = useMemo(
    () =>
      resolveQualityTier(visualQuality, {
        prefersReducedMotion: prefersReducedMotion || !animationsEnabled || lowMemory,
        isMobile,
        isTablet,
        hasWebGL: webglProbe.hasWebGL,
        isSoftwareGl: webglProbe.isSoftwareGl,
        hardwareConcurrency:
          typeof navigator !== "undefined" ? navigator.hardwareConcurrency : 4,
      }),
    [visualQuality, prefersReducedMotion, animationsEnabled, lowMemory, isMobile, isTablet, webglProbe]
  );

  return {
    ...spec,
    isMobile,
    isTablet,
    shellMode: mode,
    isSoftwareGl: webglProbe.isSoftwareGl,
    hasWebGL: webglProbe.hasWebGL,
  };
}
