import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from '../utils/motion';
import { BRAND_INFO } from '../data/hotelData';

interface HeroLoaderProps {
  /** Real download progress of the hero film, 0..1 */
  progress: number;
  /** The film is ready: fill to 100% and lift. */
  ready: boolean;
  /** We've waited long enough: lift at the current percentage (the hero keeps showing progress). */
  timedOut: boolean;
  /** Called as the curtain starts to lift, so the hero can start its own intro */
  onExitStart: () => void;
  /** Called when the loader has fully gone */
  onExited: () => void;
}

/** Shortest time the loader stays up, so a cached film doesn't cause a flash. */
const MIN_VISIBLE_MS = 900;

/**
 * Full-screen intro shown while the arrival film downloads: the wordmark, a
 * thin gold progress line and a percentage, then the curtain lifts.
 */
export const HeroLoader: React.FC<HeroLoaderProps> = ({
  progress,
  ready,
  timedOut,
  onExitStart,
  onExited,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLParagraphElement | null>(null);
  const shown = useRef({ value: 0 });
  const mountedAt = useRef(performance.now());
  const exiting = useRef(false);
  const finishing = useRef(false);

  const render = () => {
    const v = shown.current.value;
    if (barRef.current) barRef.current.style.transform = `scaleX(${v})`;
    if (numRef.current) numRef.current.textContent = `${Math.round(v * 100)}%`;
    rootRef.current?.setAttribute('aria-valuenow', String(Math.round(v * 100)));
  };

  // Wordmark eases in on mount. The page's own background shows in the space kept
  // for the scrollbar while scrolling is paused, so match it to the loader.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousBackground = root.style.backgroundColor;
    root.style.backgroundColor = 'var(--color-laterite)';
    const tween = gsap.from(contentRef.current, { opacity: 0, y: 14, duration: 0.9, ease: 'expo.out' });
    return () => {
      tween.kill();
      root.style.backgroundColor = previousBackground;
    };
  }, []);

  const liftAfterMinimum = () => {
    const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - mountedAt.current));
    window.setTimeout(lift, wait);
  };

  // Glide the counter toward the real progress instead of jumping. Once finishing
  // starts, later progress updates can't interrupt it.
  useEffect(() => {
    if (finishing.current) return;
    if (ready) {
      finishing.current = true;
      gsap.to(shown.current, {
        value: 1,
        duration: 0.5,
        ease: 'power2.out',
        onUpdate: render,
        onComplete: liftAfterMinimum,
      });
      return;
    }
    if (timedOut) {
      finishing.current = true;
      liftAfterMinimum();
      return;
    }
    const tween = gsap.to(shown.current, {
      value: progress,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: render,
    });
    return () => {
      tween.kill();
    };
  }, [progress, ready, timedOut]);

  const lift = () => {
    if (exiting.current) return;
    exiting.current = true;
    gsap
      .timeline({ onComplete: onExited })
      .to(contentRef.current, { opacity: 0, y: -24, duration: 0.5, ease: 'power2.in' })
      .add(onExitStart, '-=0.15')
      .to(
        rootRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' },
        '-=0.15'
      );
  };

  return createPortal(
    <div
      ref={rootRef}
      role="progressbar"
      aria-label="Loading the Sovanora arrival film"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="fixed inset-0 z-[80] bg-laterite text-paper flex items-center justify-center"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div ref={contentRef} className="flex flex-col items-center">
        <p className="font-display text-3xl sm:text-4xl tracking-[0.3em] pl-[0.3em] uppercase">
          {BRAND_INFO.shortName}
        </p>
        <div className="mt-7 h-px w-48 sm:w-56 bg-paper/20 overflow-hidden">
          <div ref={barRef} className="h-full bg-silk origin-left" style={{ transform: 'scaleX(0)' }} />
        </div>
        <p ref={numRef} className="mt-3 text-sm text-paper/70 tabular-nums" aria-hidden="true">
          0%
        </p>
      </div>
    </div>,
    document.body
  );
};
