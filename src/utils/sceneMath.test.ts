import test from "node:test";
import assert from "node:assert/strict";
import {
  filterGalleryPhotos,
  getSceneKeyframeForProgress,
  resolveQualityTier,
  resolveShellMode,
  validateContactForm,
} from "./sceneMath";
import {galleryPhotos} from "../data/gallery";

test("resolveShellMode classifies mobile, tablet, and desktop viewports", () => {
  assert.equal(resolveShellMode(390), "mobile");
  assert.equal(resolveShellMode(767), "mobile");
  assert.equal(resolveShellMode(768), "tablet");
  assert.equal(resolveShellMode(1023), "tablet");
  assert.equal(resolveShellMode(1024), "desktop");
  assert.equal(resolveShellMode(1440), "desktop");
});

test("scroll keyframes interpolate reversibly and stay bounded", () => {
  const start = getSceneKeyframeForProgress(0);
  const mid = getSceneKeyframeForProgress(0.16);
  const leadership = getSceneKeyframeForProgress(0.28);
  const end = getSceneKeyframeForProgress(1);

  assert.deepEqual(start.cameraPos, [0, 1.5, 8.0]);
  assert.ok(mid.cameraPos[2] < start.cameraPos[2]);
  assert.equal(leadership.skyColor.toLowerCase(), "#10243b");
  assert.ok(end.oceanWarmth > start.oceanWarmth);

  // Clamping out-of-range scroll progress
  assert.deepEqual(getSceneKeyframeForProgress(-0.5), start);
  assert.deepEqual(getSceneKeyframeForProgress(1.5), end);
});

test("resolveQualityTier respects reduced motion, lite, tablet, and software WebGL", () => {
  const reduced = resolveQualityTier("ultra", {
    prefersReducedMotion: true,
    isMobile: false,
    hasWebGL: true,
    isSoftwareGl: false,
  });
  assert.equal(reduced.tier, "lite");
  assert.equal(reduced.enableWebGL, false);

  const tablet = resolveQualityTier("auto", {
    prefersReducedMotion: false,
    isMobile: false,
    isTablet: true,
    hasWebGL: true,
    isSoftwareGl: false,
  });
  assert.equal(tablet.tier, "tablet");
  assert.equal(tablet.enableShadows, false);
  assert.equal(tablet.enableWebGL, true);

  const software = resolveQualityTier("auto", {
    prefersReducedMotion: false,
    isMobile: false,
    hasWebGL: true,
    isSoftwareGl: true,
    hardwareConcurrency: 8,
  });
  assert.equal(software.tier, "ultra");
  assert.equal(software.dpr, 1);
  assert.equal(software.enableShadows, false);
});

test("filterGalleryPhotos filters categories cleanly", () => {
  const all = filterGalleryPhotos(galleryPhotos, "all");
  const culture = filterGalleryPhotos(galleryPhotos, "culture");
  assert.equal(all.length, galleryPhotos.length);
  assert.ok(culture.length > 0 && culture.length < all.length);
  assert.ok(culture.every((item) => item.category === "culture"));
});

test("validateContactForm validates required fields and consent", () => {
  const empty = validateContactForm(
    {
      fullName: "",
      contactInfo: "abc",
      locality: "",
      subject: "",
      message: "short",
      consent: false,
    },
    "en"
  );
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.fullName);
  assert.ok(empty.errors.contactInfo);
  assert.ok(empty.errors.locality);
  assert.ok(empty.errors.subject);
  assert.ok(empty.errors.message);
  assert.ok(empty.errors.consent);

  const valid = validateContactForm(
    {
      fullName: "Aarav Kulkarni",
      contactInfo: "+91 98200 12345",
      locality: "Vasai",
      subject: "Community Meeting Inquiry",
      message: "Requesting details regarding the next Vasai ward meeting.",
      consent: true,
    },
    "en"
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
