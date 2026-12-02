import React, { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../utils/motion';

/** The statement, word by word. `strong` words turn to the lotus accent instead of limewash. */
const WORDS: Array<{ text: string; strong?: boolean }> = [
  ...'Twenty-four rooms and villas around a pool and two'.split(' ').map((text) => ({ text })),
  { text: 'lotus', strong: true },
  { text: 'ponds.', strong: true },
  ...'Carved teak, limewashed walls, and nothing to plan until breakfast.'.split(' ').map((text) => ({ text })),
];

const RESTING = 'rgb(238 234 226 / 0.6)'; // limewash at "half ink": readable (≥3:1 on laterite)
const INK = 'rgb(238 234 226)';
const ACCENT = '#E9A3B3'; // lotus, lifted for contrast on laterite

/**
 * One large statement on laterite (Taste Skill's dealt moment, `word-highlight`).
 * Words rest at half ink and turn to full ink as they cross the middle of the screen;
 * scrolling back up runs it in reverse.
 */
export const StatementSection: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const words = Array.from(el.querySelectorAll<HTMLElement>('[data-word]'));
      gsap.set(words, { color: RESTING });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el.querySelector('p'), start: 'top 70%', end: 'bottom 45%', scrub: 0.4 },
      });
      words.forEach((word, i) => {
        tl.to(word, { color: word.dataset.strong ? ACCENT : INK, duration: 1, ease: 'none' }, i * 0.6);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Sovanora in a sentence"
      className="bg-laterite text-paper min-h-[80svh] flex items-center py-24 md:py-32"
    >
      <div className="max-w-[1280px] w-full mx-auto px-5 md:px-12">
        <p className="font-display text-[2.4rem] leading-[1.12] sm:text-[3.4rem] lg:text-[4.6rem] lg:leading-[1.06] max-w-[22ch]">
          {WORDS.map((w, i) => (
            <React.Fragment key={i}>
              <span data-word data-strong={w.strong ? 'true' : undefined} style={w.strong ? { color: ACCENT } : undefined}>
                {w.text}
              </span>
              {i < WORDS.length - 1 ? ' ' : null}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
};
