/**
 * Pure math utilities for scroll-synchronized video playback and hero text transitions.
 * Decoupled from DOM/GSAP so they can be verified deterministically in unit tests.
 */

export interface HeroOverlayState {
  openingOpacity: number;
  midCaptionOpacity: number;
  closingCaptionOpacity: number;
  activeChapter: 'opening' | 'architecture' | 'stillness';
}

/**
 * Clamps a numeric scroll progress value strictly within [0, 1].
 */
export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Maps normalized scroll progress [0..1] to an exact video timestamp in seconds.
 * Keeps a tiny safety inset at the tail so browsers render the final frame cleanly
 * without resetting to frame 0 on ended.
 */
export function computeVideoTimeFromProgress(
  progress: number,
  durationSeconds: number
): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return 0;
  }
  const p = clampProgress(progress);
  const safeMax = Math.max(0, durationSeconds - 0.04);
  return Number((p * safeMax).toFixed(4));
}

/**
 * Computes minimal, non-intrusive editorial overlay opacities across the scroll timeline.
 * - 0.00 -> 0.24: Opening title + primary actions fade out smoothly so architecture takes over
 * - 0.36 -> 0.62: Short architectural poetic whisper in bottom corner
 * - 0.72 -> 0.96: Short closing invitation to descend into the 3D estate
 */
export function computeHeroOverlayState(progress: number): HeroOverlayState {
  const p = clampProgress(progress);

  // Opening fades cleanly from 1 at p=0..0.10 down to 0 at p=0.26
  let openingOpacity = 1;
  if (p > 0.1) {
    openingOpacity = Math.max(0, 1 - (p - 0.1) / 0.16);
  }

  // Mid whisper peaks around 0.45..0.55
  let midCaptionOpacity = 0;
  if (p >= 0.34 && p <= 0.64) {
    if (p < 0.44) {
      midCaptionOpacity = (p - 0.34) / 0.1;
    } else if (p > 0.54) {
      midCaptionOpacity = (0.64 - p) / 0.1;
    } else {
      midCaptionOpacity = 1;
    }
  }

  // Closing whisper appears smoothly at 0.74..1.0
  let closingCaptionOpacity = 0;
  if (p >= 0.74) {
    closingCaptionOpacity = Math.min(1, (p - 0.74) / 0.14);
  }

  const activeChapter: HeroOverlayState['activeChapter'] =
    p < 0.34 ? 'opening' : p < 0.7 ? 'architecture' : 'stillness';

  return {
    openingOpacity: Number(openingOpacity.toFixed(3)),
    midCaptionOpacity: Number(midCaptionOpacity.toFixed(3)),
    closingCaptionOpacity: Number(closingCaptionOpacity.toFixed(3)),
    activeChapter,
  };
}
