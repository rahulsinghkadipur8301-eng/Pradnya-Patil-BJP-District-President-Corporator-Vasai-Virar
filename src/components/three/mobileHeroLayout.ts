export interface MobileHeroLayoutInput {
  /** Host element CSS width in pixels (e.g. 320..480) */
  widthPx: number;
  /** Host element CSS height in pixels */
  heightPx: number;
  /** Perspective camera vertical field of view in degrees */
  fovDeg: number;
  /** Perspective camera Z distance from origin */
  cameraZ: number;
  /** Measured English glyph ink height divided by English line width (e.g. ~0.105) */
  enInkHeightRatio: number;
  /** Measured Marathi glyph ink height divided by Marathi line width (e.g. ~0.235) */
  mrInkHeightRatio: number;
  /** Target fraction of viewport width for English line (default 0.915) */
  enWidthFrac?: number;
  /** Target fraction of viewport width for Marathi line (default 0.545) */
  mrWidthFrac?: number;
  /** Desired visual gap between EN ink bottom and MR ink top as fraction of heightPx (default 0.085) */
  gapFrac?: number;
  /** Minimum guaranteed vertical padding fraction at top and bottom (default 0.055) */
  padFrac?: number;
}

export interface MobileHeroLayoutResult {
  visW: number;
  visH: number;
  /** World width of the full English line ink box */
  enInkW: number;
  /** World height of the full English line ink box */
  enInkH: number;
  /** World width of the full Marathi line ink box */
  mrInkW: number;
  /** World height of the full Marathi line ink box */
  mrInkH: number;
  /** Final scale factor applied if lines + gap exceeded safe vertical height */
  verticalScale: number;
  /** Resting Y center of the English ink box in world units */
  enCenterY: number;
  /** Resting Y center of the Marathi ink box in world units */
  mrCenterY: number;
  /** World-space gap between English ink bottom and Marathi ink top (always > 0) */
  gapWorld: number;
  /** World-space bottom edge of English ink */
  enBottomY: number;
  /** World-space top edge of Marathi ink */
  mrTopY: number;
  /** Recommended top/bottom margin inside frustum in world units */
  topMarginWorld: number;
  bottomMarginWorld: number;
}

/**
 * Pure mathematical layout solver for the bilingual mobile 3D hero typography.
 * Computes exact frustum-space resting positions from measured glyph ink ratios
 * so PRADNYA PATIL and प्रज्ञा पाटील never overlap, clip horizontally, or leave
 * excessive dead space across any mobile viewport width (320px–480px).
 */
export function computeMobileHeroLayout(
  input: MobileHeroLayoutInput
): MobileHeroLayoutResult {
  const safeW = Math.max(240, input.widthPx);
  const safeH = Math.max(72, input.heightPx);
  const fovRad = (input.fovDeg * Math.PI) / 180;
  const visH = 2 * input.cameraZ * Math.tan(fovRad / 2);
  const visW = visH * (safeW / safeH);

  const enWidthFrac = input.enWidthFrac ?? 0.915;
  const mrWidthFrac = input.mrWidthFrac ?? 0.545;
  const gapFrac = input.gapFrac ?? 0.09;
  const padFrac = input.padFrac ?? 0.055;

  const usableH = visH * (1 - 2 * padFrac);
  const baseGap = visH * gapFrac;

  let enInkW = visW * enWidthFrac;
  let enInkH = enInkW * Math.max(0.05, input.enInkHeightRatio);
  let mrInkW = visW * mrWidthFrac;
  let mrInkH = mrInkW * Math.max(0.08, input.mrInkHeightRatio);

  // If stacked ink heights + gap exceed the vertical budget, scale both proportionally
  // so spacing remains harmonious and neither line ever overflows or overlaps.
  const minGap = Math.max(visH * 0.055, baseGap * 0.72);
  const desiredTotal = enInkH + minGap + mrInkH;
  const verticalScale = desiredTotal > usableH ? usableH / desiredTotal : 1;

  enInkW *= verticalScale;
  enInkH *= verticalScale;
  mrInkW *= verticalScale;
  mrInkH *= verticalScale;

  // Give slightly more breathing room when there is spare vertical space, capped cleanly.
  const freeH = Math.max(0, usableH - (enInkH + mrInkH));
  const gapWorld = Math.max(minGap * verticalScale, Math.min(visH * 0.13, freeH * 0.58));

  const stackH = enInkH + gapWorld + mrInkH;
  const stackTopY = stackH / 2;
  const enCenterY = stackTopY - enInkH / 2;
  const enBottomY = enCenterY - enInkH / 2;
  const mrTopY = enBottomY - gapWorld;
  const mrCenterY = mrTopY - mrInkH / 2;
  const mrBottomY = mrCenterY - mrInkH / 2;

  return {
    visW,
    visH,
    enInkW,
    enInkH,
    mrInkW,
    mrInkH,
    verticalScale,
    enCenterY,
    mrCenterY,
    gapWorld,
    enBottomY,
    mrTopY,
    topMarginWorld: visH / 2 - (enCenterY + enInkH / 2),
    bottomMarginWorld: visH / 2 + mrBottomY,
  };
}
