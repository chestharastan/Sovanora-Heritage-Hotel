import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/hotelData';
import { setScrollLocked } from '../utils/motion';
import { Reveal, useDialogEnter } from './Reveal';

type Filter = 'All' | GalleryItem['category'];

const FILTERS: Filter[] = ['All', 'Rooms', 'Architecture', 'Gardens & pool', 'Dining', 'Battambang'];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(
    () => (filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter)),
    [filter]
  );
  const current = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;
  const isOpen = lightboxIndex !== null;
  useDialogEnter(backdropRef, stageRef, isOpen);

  const showNext = () =>
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  const showPrev = () =>
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowRight') showNext();
      else if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    setScrollLocked(true);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setScrollLocked(false);
    };
  }, [isOpen, items.length]);

  useEffect(() => {
    if (lightboxIndex !== null) closeRef.current?.focus();
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="bg-celadon py-20 md:py-28" aria-labelledby="gallery-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <h2 id="gallery-heading" className="text-[2.75rem] sm:text-[3.5rem] leading-[1.04]">
            Photos
          </h2>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
            {FILTERS.map((f) => {
              const selected = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setFilter(f);
                    setLightboxIndex(null);
                  }}
                  className={`rounded px-4 py-2 text-[0.95rem] transition-colors ${
                    selected
                      ? 'bg-jade text-paper'
                      : 'bg-paper/70 text-teak hover:bg-paper'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Keyed by filter so a new selection plays the reveal again */}
        <Reveal key={filter} as="ul" variant="scale" stagger={0.07} className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
          {items.map((item, idx) => {
            const featured = filter === 'All' && idx === 0;
            return (
              <li key={item.id} className={featured ? 'col-span-2 row-span-2' : ''}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full h-full overflow-hidden bg-celadon-deep"
                  aria-label={`Open photo: ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt=""
                    className={`w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                      featured ? 'aspect-square md:aspect-auto' : 'aspect-square'
                    }`}
                    loading="lazy"
                  />
                  <span
                    className="absolute right-3 top-3 w-9 h-9 inline-flex items-center justify-center rounded-full bg-paper/90 text-teak opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
                    aria-hidden="true"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
              </li>
            );
          })}
        </Reveal>
      </div>

      {current && lightboxIndex !== null && (
        <div
          ref={backdropRef}
          className="fixed inset-0 z-[60] bg-night/95 flex flex-col p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${lightboxIndex + 1} of ${items.length}: ${current.title}`}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="flex items-center justify-between text-paper" onClick={(e) => e.stopPropagation()}>
            <span className="text-[0.95rem] text-paper/80 tabular-nums">
              {lightboxIndex + 1} of {items.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper/10 hover:bg-paper/20"
              aria-label="Close photo"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={stageRef} className="relative flex-1 min-h-0 flex items-center justify-center my-4">
            {/* Keyed by photo so each one fades in as you step through */}
            <img
              key={current.id}
              src={current.image}
              alt={current.caption}
              className="max-h-full max-w-full object-contain animate-fade-scale-in"
              onClick={(e) => e.stopPropagation()}
            />
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  className="absolute left-0 sm:left-2 w-12 h-12 inline-flex items-center justify-center rounded-full bg-night/60 text-paper hover:bg-paper hover:text-teak"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  className="absolute right-0 sm:right-2 w-12 h-12 inline-flex items-center justify-center rounded-full bg-night/60 text-paper hover:bg-paper hover:text-teak"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

        </div>
      )}
    </section>
  );
};
