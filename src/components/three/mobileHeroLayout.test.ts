import assert from "node:assert/strict";
import test from "node:test";
import {computeMobileHeroLayout} from "./mobileHeroLayout";

const MOBILE_WIDTHS = [320, 360, 375, 390, 412, 430, 480];

test("mobile hero bilingual names never overlap or clip across phone widths", () => {
  for (const widthPx of MOBILE_WIDTHS) {
    const heightPx = Math.round(widthPx * (116 / 390));
    const layout = computeMobileHeroLayout({
      widthPx,
      heightPx,
      fovDeg: 30,
      cameraZ: 5.2,
      enInkHeightRatio: 0.105,
      mrInkHeightRatio: 0.245,
    });

    // Strict separation between EN bottom and MR top
    assert.ok(
      layout.enBottomY > layout.mrTopY,
      `Expected gap > 0 at ${widthPx}px, got ${layout.enBottomY - layout.mrTopY}`
    );
    assert.ok(
      layout.gapWorld >= layout.visH * 0.05,
      `Expected visible vertical gap >= 5% of visH at ${widthPx}px`
    );

    // Safe horizontal margins so 3D yaw never clips P or L
    assert.ok(
      layout.enInkW <= layout.visW * 0.925,
      `Expected English width <= 92.5% at ${widthPx}px, got ${layout.enInkW / layout.visW}`
    );
    assert.ok(
      layout.mrInkW <= layout.visW * 0.56,
      `Expected Marathi width <= 56% at ${widthPx}px, got ${layout.mrInkW / layout.visW}`
    );

    // Safe top and bottom margins inside camera frustum
    assert.ok(
      layout.topMarginWorld >= layout.visH * 0.04,
      `Expected top margin >= 4% at ${widthPx}px, got ${layout.topMarginWorld / layout.visH}`
    );
    assert.ok(
      layout.bottomMarginWorld >= layout.visH * 0.04,
      `Expected bottom margin >= 4% at ${widthPx}px, got ${layout.bottomMarginWorld / layout.visH}`
    );
  }
});

test("solver gracefully scales tall Devanagari glyphs without overlapping", () => {
  const layout = computeMobileHeroLayout({
    widthPx: 390,
    heightPx: 96,
    fovDeg: 30,
    cameraZ: 5.2,
    enInkHeightRatio: 0.14,
    mrInkHeightRatio: 0.34,
  });

  assert.ok(layout.verticalScale < 1, "Expected proportional vertical downscaling for tall glyphs");
  assert.ok(layout.enBottomY > layout.mrTopY, "Expected zero overlap even with tall glyphs");
  assert.ok(layout.topMarginWorld > 0, "Expected positive top margin");
  assert.ok(layout.bottomMarginWorld > 0, "Expected positive bottom margin");
});
