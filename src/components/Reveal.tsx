import React, { useLayoutEffect, useRef } from 'react';
import { EASE_REVEAL, gsap, MOTION_OK, REVEAL_START } from '../utils/motion';

type RevealTag = 'div' | 'ul' | 'ol' | 'p' | 'figure' | 'aside' | 'dl';

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: RevealTag;
  /** up: rise and fade in. scale: rise with a slight grow, for photo grids. */
  variant?: 'up' | 'scale';
  /** Seconds between each child starting. */
  stagger?: number;
  delay?: number;
  /** Animate straight away instead of when scrolled into view (for the hero). */
  immediate?: boolean;
  /** CSS selector for what to animate. Defaults to the direct children. */
  items?: string;
  /** Hold the content hidden until this turns true (e.g. until the intro loader leaves). */
  play?: boolean;
}

/**
 * Children fade up one after another when the group scrolls into view.
 * Leaves no transform behind afterwards, so fixed-position dialogs inside keep working.
 */
export const Reveal: React.FC<RevealProps> = ({
  as = 'div',
  variant = 'up',
  stagger = 0.09,
  delay = 0,
  immediate = false,
  items,
  play = true,
  children,
  ...rest
}) => {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const targets = items ? el.querySelectorAll(items) : Array.from(el.children);
      if (!targets.length) return;
      gsap.from(targets, {
        ...(variant === 'scale' ? { opacity: 0, y: 24, scale: 0.94 } : { opacity: 0, y: 34 }),
        duration: 1.1,
        ease: EASE_REVEAL,
        stagger,
        delay,
        paused: !play,
        clearProps: 'transform,opacity',
        scrollTrigger: immediate ? undefined : { trigger: el, start: REVEAL_START, once: true },
      });
    });
    return () => mm.revert();
  }, [variant, stagger, delay, immediate, items, play]);

  return React.createElement(as, { ref, ...rest }, children);
};

interface SplitTextProps {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  id?: string;
  className?: string;
  tabIndex?: number;
  delay?: number;
  immediate?: boolean;
  /** Hold the words hidden until this turns true. */
  play?: boolean;
}

/** A heading whose words rise one by one from behind a mask. */
export const SplitText: React.FC<SplitTextProps> = ({
  as = 'h2',
  text,
  delay = 0,
  immediate = false,
  play = true,
  ...rest
}) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(el.querySelectorAll('.split-word > span'), {
        yPercent: 115,
        duration: 1.25,
        ease: EASE_REVEAL,
        stagger: 0.07,
        delay,
        paused: !play,
        clearProps: 'transform',
        scrollTrigger: immediate ? undefined : { trigger: el, start: REVEAL_START, once: true },
      });
    });
    return () => mm.revert();
  }, [text, delay, immediate, play]);

  return React.createElement(
    as,
    { ref, ...rest },
    words.map((word, i) => (
      <React.Fragment key={i}>
        <span className="split-word">
          <span>{word}</span>
        </span>
        {i < words.length - 1 ? ' ' : null}
      </React.Fragment>
    ))
  );
};

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Side the photo wipes open from. */
  from?: 'bottom' | 'left' | 'right';
  /** Gentle drift while scrolling past, in percent of the photo's height. 0 = off. */
  parallax?: number;
  delay?: number;
  /** Corner radius in px, kept while the wipe runs. */
  radius?: number;
}

const CLIP_FROM = {
  bottom: (r: number) => `inset(100% 0% 0% 0% round ${r}px)`,
  left: (r: number) => `inset(0% 100% 0% 0% round ${r}px)`,
  right: (r: number) => `inset(0% 0% 0% 100% round ${r}px)`,
};

/**
 * Wipes a photo open while it eases back from a slight zoom. Put
 * `data-reveal-img` on the element that should zoom (usually the <img>).
 */
export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  className = '',
  from = 'bottom',
  parallax = 0,
  delay = 0,
  radius = 16,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const img = el.querySelector<HTMLElement>('[data-reveal-img]');
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({
        delay,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
      tl.fromTo(
        el,
        { clipPath: CLIP_FROM[from](radius) },
        { clipPath: `inset(0% 0% 0% 0% round ${radius}px)`, duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' },
        0
      );
      if (img) {
        // Pause any CSS transform transition so it doesn't smear the tween.
        tl.set(img, { transition: 'none' }, 0);
        tl.fromTo(
          img,
          { scale: 1.25 },
          {
            scale: parallax ? 1.12 : 1,
            duration: 1.8,
            ease: EASE_REVEAL,
            // Without parallax, hand the transform back to CSS so hover zooms keep working.
            clearProps: parallax ? 'transition' : 'transform,transition',
          },
          0
        );
      }
      if (img && parallax) {
        gsap.fromTo(
          img,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }
    });
    return () => mm.revert();
  }, [from, parallax, delay, radius]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
