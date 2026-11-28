import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/** Animations only run when the visitor hasn't asked their device to reduce motion. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
/** One easing for every reveal, so the whole page moves with the same feel. */
export const EASE_REVEAL = 'expo.out';
/** Reveals start when the element's top passes 86% of the viewport height. */
export const REVEAL_START = 'top 86%';

export { gsap, ScrollTrigger };

let lenis: Lenis | null = null;
let scrollLocked = false;

/** Smooth, weighted wheel scrolling, kept in sync with ScrollTrigger. Returns a cleanup. */
export function startSmoothScroll(): () => void {
  if (lenis || !window.matchMedia(MOTION_OK).matches) return () => {};
  // Anchor links honour each section's CSS scroll-margin-top (the fixed nav's height).
  const instance = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
  lenis = instance;
  // A dialog or the intro loader may have locked scrolling before Lenis started.
  if (scrollLocked) instance.stop();
  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    lenis = null;
  };
}

/**
 * Scrolls to an element, through Lenis when it's running so the two never fight.
 * The target is measured from the real scroll position and the element's
 * scroll-margin-top, so it's right even if something else just moved the page.
 */
export function scrollToElement(el: HTMLElement): void {
  const marginTop = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const top = el.getBoundingClientRect().top + window.scrollY - marginTop;
  if (lenis) {
    lenis.scrollTo(top);
  } else {
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

/** Freezes page scrolling behind dialogs (both native and smooth scrolling). */
export function setScrollLocked(locked: boolean): void {
  scrollLocked = locked;
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop();
  else lenis?.start();
}
