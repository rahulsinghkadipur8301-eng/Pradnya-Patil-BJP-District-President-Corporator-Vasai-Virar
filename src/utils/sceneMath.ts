import type {LanguageCode} from "../data/biography";
import type {EventCategory} from "../data/events";
import type {GalleryPhoto} from "../data/gallery";
import type {VisualQuality} from "../store/appStore";

export interface SceneKeyframe {
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  skyColor: string;
  fogColor: string;
  sunElevation: number;
  ambientIntensity: number;
  fortOpacity: number;
  archVisibility: number;
  oceanWarmth: number;
  fabricIntensity: number;
}

const KEYFRAMES: Array<{t: number; frame: SceneKeyframe}> = [
  {
    t: 0.0, // Hero: Warm Ivory morning sunlight & Vasai Fort
    frame: {
      cameraPos: [0, 1.5, 8.0],
      lookAt: [-0.4, 1.2, 0],
      skyColor: "#FAF7F0",
      fogColor: "#F5F0E7",
      sunElevation: 0.35,
      ambientIntensity: 0.85,
      fortOpacity: 1.0,
      archVisibility: 0.0,
      oceanWarmth: 0.25,
      fabricIntensity: 1.0,
    },
  },
  {
    t: 0.16, // About transition: moving gently inward
    frame: {
      cameraPos: [0.3, 1.8, 6.5],
      lookAt: [0, 1.4, -1],
      skyColor: "#F5F0E7",
      fogColor: "#EFE8DC",
      sunElevation: 0.45,
      ambientIntensity: 0.8,
      fortOpacity: 0.7,
      archVisibility: 0.35,
      oceanWarmth: 0.2,
      fabricIntensity: 0.65,
    },
  },
  {
    t: 0.28, // Leadership: Deep Navy & Sandstone Bronze Arch
    frame: {
      cameraPos: [0, 1.65, 5.2],
      lookAt: [0, 1.5, -2.2],
      skyColor: "#10243B",
      fogColor: "#0B192B",
      sunElevation: 0.22,
      ambientIntensity: 0.55,
      fortOpacity: 0.3,
      archVisibility: 1.0,
      oceanWarmth: 0.15,
      fabricIntensity: 0.5,
    },
  },
  {
    t: 0.46, // Community & Journey: Golden path & warm ivory
    frame: {
      cameraPos: [-0.6, 2.0, 5.8],
      lookAt: [0.2, 1.3, -1.5],
      skyColor: "#F6EFE2",
      fogColor: "#EFE8DC",
      sunElevation: 0.52,
      ambientIntensity: 0.82,
      fortOpacity: 0.55,
      archVisibility: 0.45,
      oceanWarmth: 0.35,
      fabricIntensity: 0.85,
    },
  },
  {
    t: 0.72, // Culture & Evening warm golden hue
    frame: {
      cameraPos: [0.6, 1.75, 6.0],
      lookAt: [0, 1.2, -1.0],
      skyColor: "#F5EAD8",
      fogColor: "#EADBC4",
      sunElevation: 0.25,
      ambientIntensity: 0.75,
      fortOpacity: 0.65,
      archVisibility: 0.8,
      oceanWarmth: 0.55,
      fabricIntensity: 0.75,
    },
  },
  {
    t: 1.0, // Closing coastal sunset & Vasai horizon
    frame: {
      cameraPos: [0, 1.9, 7.2],
      lookAt: [0, 1.1, -4.0],
      skyColor: "#F3D3B8",
      fogColor: "#E8BFA0",
      sunElevation: 0.1,
      ambientIntensity: 0.68,
      fortOpacity: 0.9,
      archVisibility: 0.2,
      oceanWarmth: 0.95,
      fabricIntensity: 0.9,
    },
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function getSceneKeyframeForProgress(rawProgress: number): SceneKeyframe {
  const p = Math.max(0, Math.min(1, Number.isFinite(rawProgress) ? rawProgress : 0));

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const start = KEYFRAMES[i];
    const end = KEYFRAMES[i + 1];
    if (p >= start.t && p <= end.t) {
      const span = end.t - start.t || 1;
      const localT = (p - start.t) / span;
      // Smoothstep for gentle natural easing
      const e = localT * localT * (3 - 2 * localT);
      return {
        cameraPos: [
          lerp(start.frame.cameraPos[0], end.frame.cameraPos[0], e),
          lerp(start.frame.cameraPos[1], end.frame.cameraPos[1], e),
          lerp(start.frame.cameraPos[2], end.frame.cameraPos[2], e),
        ],
        lookAt: [
          lerp(start.frame.lookAt[0], end.frame.lookAt[0], e),
          lerp(start.frame.lookAt[1], end.frame.lookAt[1], e),
          lerp(start.frame.lookAt[2], end.frame.lookAt[2], e),
        ],
        skyColor: lerpHex(start.frame.skyColor, end.frame.skyColor, e),
        fogColor: lerpHex(start.frame.fogColor, end.frame.fogColor, e),
        sunElevation: lerp(start.frame.sunElevation, end.frame.sunElevation, e),
        ambientIntensity: lerp(start.frame.ambientIntensity, end.frame.ambientIntensity, e),
        fortOpacity: lerp(start.frame.fortOpacity, end.frame.fortOpacity, e),
        archVisibility: lerp(start.frame.archVisibility, end.frame.archVisibility, e),
        oceanWarmth: lerp(start.frame.oceanWarmth, end.frame.oceanWarmth, e),
        fabricIntensity: lerp(start.frame.fabricIntensity, end.frame.fabricIntensity, e),
      };
    }
  }

  return KEYFRAMES[KEYFRAMES.length - 1].frame;
}

export type ShellMode = "mobile" | "tablet" | "desktop";

export function resolveShellMode(viewportWidth: number): ShellMode {
  if (!Number.isFinite(viewportWidth)) return "desktop";
  if (viewportWidth < 768) return "mobile";
  if (viewportWidth < 1024) return "tablet";
  return "desktop";
}

export interface QualitySpec {
  tier: Exclude<VisualQuality, "auto">;
  dpr: number;
  enableShadows: boolean;
  oceanSegments: number;
  fabricSegments: number;
  particleCount: number;
  enableWebGL: boolean;
}

export function resolveQualityTier(
  preference: VisualQuality,
  opts: {
    prefersReducedMotion: boolean;
    isMobile: boolean;
    isTablet?: boolean;
    hasWebGL: boolean;
    isSoftwareGl: boolean;
    hardwareConcurrency?: number;
  }
): QualitySpec {
  if (opts.prefersReducedMotion || !opts.hasWebGL || preference === "lite") {
    return {
      tier: "lite",
      dpr: 1,
      enableShadows: false,
      oceanSegments: 16,
      fabricSegments: 12,
      particleCount: 0,
      enableWebGL: false,
    };
  }

  const chosen: Exclude<VisualQuality, "auto"> =
    preference !== "auto"
      ? preference
      : opts.isMobile
        ? "mobile"
        : opts.isTablet
          ? "tablet"
          : (opts.hardwareConcurrency ?? 8) >= 6
            ? "ultra"
            : "high";

  if (chosen === "mobile") {
    return {
      tier: "mobile",
      dpr: opts.isSoftwareGl ? 1 : 1.5,
      enableShadows: false,
      oceanSegments: 24,
      fabricSegments: 18,
      particleCount: 36,
      enableWebGL: true,
    };
  }

  if (chosen === "tablet") {
    return {
      tier: "tablet",
      dpr: opts.isSoftwareGl ? 1 : 1.5,
      enableShadows: false,
      oceanSegments: 40,
      fabricSegments: 28,
      particleCount: 64,
      enableWebGL: true,
    };
  }

  if (chosen === "high") {
    return {
      tier: "high",
      dpr: opts.isSoftwareGl ? 1 : 1.5,
      enableShadows: !opts.isSoftwareGl,
      oceanSegments: 48,
      fabricSegments: 36,
      particleCount: 80,
      enableWebGL: true,
    };
  }

  return {
    tier: "ultra",
    dpr: opts.isSoftwareGl ? 1 : 2,
    enableShadows: !opts.isSoftwareGl,
    oceanSegments: 64,
    fabricSegments: 48,
    particleCount: 120,
    enableWebGL: true,
  };
}

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: EventCategory
): GalleryPhoto[] {
  if (category === "all") return photos;
  return photos.filter((p) => p.category === category);
}

export interface ContactFormInput {
  fullName: string;
  contactInfo: string;
  locality: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

export function validateContactForm(
  input: ContactFormInput,
  lang: LanguageCode = "en"
): {valid: boolean; errors: ContactFormErrors} {
  const errors: ContactFormErrors = {};
  const messages: Record<LanguageCode, Record<keyof ContactFormInput, string>> = {
    en: {
      fullName: "Please enter your full name.",
      contactInfo: "Please provide a valid phone number or email address.",
      locality: "Please select or enter your locality.",
      subject: "Please enter a subject.",
      message: "Please write a brief message (at least 10 characters).",
      consent: "Please confirm privacy consent before proceeding.",
    },
    mr: {
      fullName: "कृपया तुमचे पूर्ण नाव लिहा.",
      contactInfo: "कृपया वैध दूरध्वनी क्रमांक किंवा ईमेल लिहा.",
      locality: "कृपया तुमचा परिसर निवडा किंवा लिहा.",
      subject: "कृपया विषय नमूद करा.",
      message: "कृपया किमान १० अक्षरांचा संदेश लिहा.",
      consent: "पुढे जाण्यापूर्वी कृपया गोपनीयता संमती निवडा.",
    },
    hi: {
      fullName: "कृपया अपना पूरा नाम लिखें।",
      contactInfo: "कृपया मान्य फोन नंबर या ईमेल पता लिखें।",
      locality: "कृपया अपना क्षेत्र चुनें या लिखें।",
      subject: "कृपया विषय लिखें।",
      message: "कृपया कम से कम 10 अक्षरों का संदेश लिखें।",
      consent: "आगे बढ़ने से पहले कृपया गोपनीयता सहमति चुनें।",
    },
  };

  const t = messages[lang] || messages.en;
  if (!input.fullName.trim()) errors.fullName = t.fullName;
  const contactTrimmed = input.contactInfo.trim();
  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrimmed);
  const looksLikePhone = /^\+?[\d\s\-()]{7,18}$/.test(contactTrimmed);
  if (!looksLikeEmail && !looksLikePhone) errors.contactInfo = t.contactInfo;
  if (!input.locality.trim()) errors.locality = t.locality;
  if (!input.subject.trim()) errors.subject = t.subject;
  if (input.message.trim().length < 10) errors.message = t.message;
  if (!input.consent) errors.consent = t.consent;

  return {valid: Object.keys(errors).length === 0, errors};
}
