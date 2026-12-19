/**
 * Resolved local Hero Slide Cinematic background wall assets.
 * Matched by the first numeric filename segment against the supplied 19-photo specification.
 *
 * Excluded per owner instruction:
 *   - 649832431_4484814298417805_8542528552905061970_n
 *
 * Missing from supplied project files (no fake path created):
 *   - 612576517_18341599015234450_5777857876594556742_n.webp.webp
 */

export interface HeroWallPhoto {
  /** Original requested filename id segment */
  id: string;
  /** Resolved local optimized WebP path (empty string if missing) */
  src: string;
  /** Focal point X percentage (0-100) */
  fx: number;
  /** Focal point Y percentage (0-100) */
  fy: number;
  /** Zoom factor */
  z: number;
}

export const MISSING_HERO_WALL_ASSETS: readonly string[] = [
  "612576517_18341599015234450_5777857876594556742_n.webp.webp",
];

/**
 * Exact 19-entry specification preserving focal points and zoom factors.
 * Entry 0 (612576517) is marked missing (empty src) and gracefully substituted
 * in the rendered strip order only so no empty gap appears during the seamless loop.
 */
export const HERO_WALL_PHOTOS: readonly HeroWallPhoto[] = [
  {id: "612576517", src: "", fx: 36, fy: 46, z: 1.65},
  {id: "646948794", src: "/images/hero-wall/646948794_4484978551734713_9163323693100347665_n.webp", fx: 53, fy: 21, z: 1},
  {id: "647607270", src: "/images/hero-wall/647607270_4484965418402693_8613798867362900241_n.webp", fx: 62, fy: 38, z: 1.55},
  {id: "648073321", src: "/images/hero-wall/648073321_4484944215071480_9078925145976720896_n.webp", fx: 48, fy: 34, z: 1.55},
  {id: "648298485", src: "/images/hero-wall/648298485_4484940075071894_8754802469410935677_n.webp", fx: 52, fy: 36, z: 1.85},
  {id: "648734013", src: "/images/hero-wall/648734013_4484965401736028_7544324661532827968_n.webp", fx: 55, fy: 35, z: 1.38},
  {id: "648736818", src: "/images/hero-wall/648736818_4484942635071638_3950120229920119766_n.webp", fx: 68, fy: 45, z: 2},
  {id: "648795090", src: "/images/hero-wall/648795090_4484943438404891_5213393748031169823_n.webp", fx: 31, fy: 41, z: 2.1},
  {id: "648865720", src: "/images/hero-wall/648865720_4485184015047500_7072771097471577743_n.webp", fx: 60, fy: 28, z: 1.35},
  {id: "648868937", src: "/images/hero-wall/648868937_4484940301738538_8075730752853852064_n.webp", fx: 50, fy: 28, z: 1.26},
  {id: "648961365", src: "/images/hero-wall/648961365_4484942798404955_4582500474717561795_n.webp", fx: 22, fy: 50, z: 2.65},
  {id: "649124421", src: "/images/hero-wall/649124421_4484942831738285_6900278329208047273_n.webp", fx: 49, fy: 55, z: 1.56},
  {id: "649252663", src: "/images/hero-wall/649252663_4484965011736067_1312846223741772896_n.webp", fx: 43, fy: 58, z: 2.15},
  {id: "649567542", src: "/images/hero-wall/649567542_4485014091731159_6775300335519080389_n.webp", fx: 25, fy: 38, z: 1.9},
  {id: "649931647", src: "/images/hero-wall/649931647_4485028531729715_2612805474193450390_n.webp", fx: 62, fy: 42, z: 1.85},
  {id: "650028073", src: "/images/hero-wall/650028073_4485006415065260_6967756848276740944_n.webp", fx: 37, fy: 40, z: 1.8},
  {id: "650859651", src: "/images/hero-wall/650859651_4488894134676488_7043050773886363350_n.webp", fx: 68, fy: 33, z: 1},
  {id: "821683115", src: "/images/hero-wall/821683115_4688724024693497_906900244171102870_n.webp", fx: 27, fy: 43, z: 1.35},
  {id: "799308419", src: "/images/hero-wall/799308419_1015892268172100_3464165539497363335_n.webp", fx: 59, fy: 10, z: 1.4},
];

export const HERO_WALL_ORDER = [0, 9, 3, 17, 2, 11, 5, 13, 4, 12, 18, 8, 14, 1, 7, 6, 16, 10, 15] as const;

export const HERO_WALL_DURATIONS = [23, 27, 21, 26, 24] as const;
export const HERO_WALL_DELAYS = [1, 3, 2, 5, 1] as const;
