import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { ESTATE_FRAMES, HOTEL_LOCATIONS_3D, HotelLocation3D } from '../data/hotelData';
import { ImageReveal, Reveal, SplitText } from './Reveal';

/** Pins on the photo are numbered so they match the list beside it. */
const placeNumber = (loc: HotelLocation3D) => String(Number(loc.number));

export const EstateExplorerSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = HOTEL_LOCATIONS_3D.find((l) => l.id === activeId) ?? null;

  const image = active ? active.focusImage : ESTATE_FRAMES.overview;
  const toggle = (id: string) => setActiveId((prev) => (prev === id ? null : id));

  return (
    <section id="explore-3d" className="bg-paper py-20 md:py-28" aria-labelledby="map-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="max-w-2xl mb-10">
          <SplitText id="map-heading" text="Find your way around" className="text-4xl sm:text-5xl leading-[1.1]" />
          <Reveal delay={0.15}>
            <p className="mt-4 text-[1.0625rem] text-teak/80">
              Everything is a short, shaded walk from your room. Pick a place to take a closer look.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Photo with pins */}
          <ImageReveal from="left" className="lg:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-2xl bg-night">
            <div className="hidden" aria-hidden="true">
              <img src={ESTATE_FRAMES.poolVista} alt="" />
              <img src={ESTATE_FRAMES.courtyardClose} alt="" />
            </div>

            <img
              key={image}
              src={image}
              alt={
                active
                  ? `${active.title}: ${active.subtitle}`
                  : 'The whole hotel: the main pavilion, the pool, the room wings, the restaurant and the lotus gardens'
              }
              style={{
                transform: `scale(${active ? active.zoomScale : 1})`,
                transformOrigin: active ? active.zoomOrigin : '50% 50%',
              }}
              className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
            />

            {!active && (
              <div className="absolute inset-0">
                {HOTEL_LOCATIONS_3D.map((loc, i) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveId(loc.id)}
                    style={{ left: `${loc.hotspot.x}%`, top: `${loc.hotspot.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2"
                    aria-label={`Show ${loc.title}`}
                  >
                    <span className="relative inline-flex">
                      <span
                        className="absolute inset-0 rounded-full bg-paper animate-pin-pulse"
                        style={{ animationDelay: `${i * 0.35}s` }}
                        aria-hidden="true"
                      />
                      <span className="relative w-9 h-9 rounded-full bg-paper text-jade font-semibold inline-flex items-center justify-center shadow-[0_4px_16px_rgba(10,20,16,0.45)] transition-[transform,background-color,color] duration-300 group-hover:scale-110 group-hover:bg-jade group-hover:text-paper group-focus-visible:bg-jade group-focus-visible:text-paper">
                        {placeNumber(loc)}
                      </span>
                    </span>
                    <span className="hidden md:inline-block rounded-full bg-paper/95 px-3 py-1 text-sm text-teak shadow whitespace-nowrap transition-transform duration-300 group-hover:translate-x-1">
                      {loc.title}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {active && (
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.95rem] font-medium text-teak shadow hover:bg-celadon"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Show the whole hotel
              </button>
            )}
          </ImageReveal>

          {/* List of places */}
          <Reveal as="ol" stagger={0.08} delay={0.3} className="lg:col-span-4 divide-y divide-teak/10 border-y border-teak/10">
            {HOTEL_LOCATIONS_3D.map((loc) => {
              const isOpen = loc.id === activeId;
              return (
                <li key={loc.id}>
                  <button
                    type="button"
                    onClick={() => toggle(loc.id)}
                    aria-expanded={isOpen}
                    aria-controls={`place-${loc.id}`}
                    className="w-full flex items-center gap-4 py-4 text-left group"
                  >
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center font-semibold transition-colors ${
                        isOpen ? 'bg-jade text-paper' : 'bg-celadon text-jade group-hover:bg-celadon-deep'
                      }`}
                    >
                      {placeNumber(loc)}
                    </span>
                    <span className="flex-1">
                      <span className="block text-lg font-medium text-teak">{loc.title}</span>
                      <span className="block text-[0.95rem] text-teak/65">{loc.subtitle}</span>
                    </span>
                  </button>
                  <div id={`place-${loc.id}`} hidden={!isOpen} className="pb-5 pl-[3.25rem]">
                    <p className="text-[0.95rem] text-teak/80">{loc.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {loc.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-[0.95rem] text-teak/80">
                          <Check className="w-4 h-4 text-jade shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
