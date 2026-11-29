import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './motion';

/** The page's main sections, top to bottom, with the names guests see in the menu. */
export const PAGE_SECTIONS = [
  { id: 'story', label: 'About' },
  { id: 'stay', label: 'Rooms' },
  { id: 'explore-3d', label: 'Hotel map' },
  { id: 'experiences', label: 'Things to do' },
  { id: 'dining', label: 'Dining' },
  { id: 'gallery', label: 'Photos' },
  { id: 'reservation', label: 'Book' },
] as const;

/**
 * Tracks which section is under the middle of the screen (-1 in the hero or
 * footer). `onProgress(index, progress)` reports how far through that section
 * the visitor is, every scroll frame, without re-rendering.
 */
export function useSectionSpy(onProgress?: (index: number, progress: number) => void): number {
  const [active, setActive] = useState(-1);
  const progressRef = useRef(onProgress);
  progressRef.current = onProgress;

  useEffect(() => {
    const triggers = PAGE_SECTIONS.map((section, i) => {
      const el = document.getElementById(section.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActive(i);
          else setActive((prev) => (prev === i ? -1 : prev));
        },
        onUpdate: (self) => progressRef.current?.(i, self.progress),
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, []);

  return active;
}
