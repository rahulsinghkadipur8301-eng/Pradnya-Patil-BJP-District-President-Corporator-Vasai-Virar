import {create} from "zustand";

export type VisualQuality = "auto" | "ultra" | "high" | "tablet" | "mobile" | "lite";

interface AppState {
  activeSectionIndex: number;
  activeSectionId: string;
  scrollProgress: number;
  introCompleted: boolean;
  visualQuality: VisualQuality;
  animationsEnabled: boolean;
  lightboxPhotoId: string | null;
  mobileMenuOpen: boolean;
  settingsOpen: boolean;
  lastRefreshedAt: string | null;
  tabScrollPositions: Record<string, number>;
  setActiveSection: (index: number, id: string) => void;
  setScrollProgress: (progress: number) => void;
  setIntroCompleted: (done: boolean) => void;
  setVisualQuality: (quality: VisualQuality) => void;
  setAnimationsEnabled: (enabled: boolean) => void;
  openLightbox: (photoId: string) => void;
  closeLightbox: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  markRefreshed: (isoDate?: string) => void;
  saveTabScroll: (routeKey: string, y: number) => void;
}

const savedQuality =
  typeof window !== "undefined"
    ? (localStorage.getItem("pp_visual_quality") as VisualQuality | null)
    : null;

const savedAnimations =
  typeof window !== "undefined"
    ? localStorage.getItem("pp_animations_enabled") !== "0"
    : true;

const savedRefreshed =
  typeof window !== "undefined" ? localStorage.getItem("pp_last_refreshed") : null;

export const useAppStore = create<AppState>((set) => ({
  activeSectionIndex: 0,
  activeSectionId: "hero",
  scrollProgress: 0,
  introCompleted: false,
  visualQuality: savedQuality || "auto",
  animationsEnabled: savedAnimations,
  lightboxPhotoId: null,
  mobileMenuOpen: false,
  settingsOpen: false,
  lastRefreshedAt: savedRefreshed,
  tabScrollPositions: {},
  setActiveSection: (activeSectionIndex, activeSectionId) =>
    set({activeSectionIndex, activeSectionId}),
  setScrollProgress: (scrollProgress) => set({scrollProgress}),
  setIntroCompleted: (introCompleted) => set({introCompleted}),
  setVisualQuality: (visualQuality) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("pp_visual_quality", visualQuality);
    }
    set({visualQuality});
  },
  setAnimationsEnabled: (animationsEnabled) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("pp_animations_enabled", animationsEnabled ? "1" : "0");
    }
    set({animationsEnabled});
  },
  openLightbox: (lightboxPhotoId) => set({lightboxPhotoId}),
  closeLightbox: () => set({lightboxPhotoId: null}),
  setMobileMenuOpen: (mobileMenuOpen) => set({mobileMenuOpen}),
  setSettingsOpen: (settingsOpen) => set({settingsOpen}),
  markRefreshed: (isoDate) => {
    const val = isoDate || new Date().toISOString();
    if (typeof window !== "undefined") {
      localStorage.setItem("pp_last_refreshed", val);
    }
    set({lastRefreshedAt: val});
  },
  saveTabScroll: (routeKey, y) =>
    set((s) => ({
      tabScrollPositions: {...s.tabScrollPositions, [routeKey]: y},
    })),
}));
