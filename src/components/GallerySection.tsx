import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/hotelData';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Architecture',
  'Interiors',
  'Gardens & Pool',
  'Dining',
  'Battambang',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategorySelect = (cat: 'All' | GalleryItem['category']) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#F4F0E8] text-[#101512] py-24 md:py-36 border-b border-[#101512]/8"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-4">
              08 · Photographic Archive
            </p>
            <h2
              id="gallery-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] text-[#101512] leading-[1.05]"
            >
              Light, Water & Stillness.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#101512]/12 pb-3"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategorySelect(category)}
                  className={`relative pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isSelected
                      ? 'text-[#142D26] font-semibold after:content-[""] after:absolute after:left-0 after:-bottom-[13px] after:h-[2px] after:w-full after:bg-[#142D26]'
                      : 'text-[#101512]/55 hover:text-[#101512]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredItems.map((item, idx) => {
            // Rhythmic asymmetric spans when showing All
            const colSpan =
              activeCategory === 'All' && (idx === 0 || idx === 5)
                ? 'md:col-span-8'
                : activeCategory === 'All' && (idx === 1 || idx === 6)
                ? 'md:col-span-4'
                : 'md:col-span-4';

            const aspectClass =
              activeCategory === 'All' && (idx === 0 || idx === 5)
                ? 'aspect-[16/9]'
                : 'aspect-[4/3]';

            return (
              <figure key={item.id} className={`${colSpan} group`}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left overflow-hidden bg-[#E5DDD0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142D26]"
                  aria-label={`View ${item.title} in full screen`}
                >
                  <div className={`${aspectClass} w-full overflow-hidden`}>
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.caption}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-serif-editorial text-lg text-[#101512]">
                    {item.title}
                  </span>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#101512]/50 shrink-0">
                    {item.category}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#101512]/94 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery full-screen image viewer"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between text-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#D8CCB7]">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')} · {activeLightboxItem.category}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="p-2.5 border border-[#FAF8F4]/25 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#101512] transition-colors"
              aria-label="Close lightbox viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              className="absolute left-0 sm:left-4 z-10 p-3 bg-[#101512]/70 border border-[#FAF8F4]/20 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#101512] transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title}
              className="max-h-[75vh] max-w-[88vw] object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
              }
              className="absolute right-0 sm:right-4 z-10 p-3 bg-[#101512]/70 border border-[#FAF8F4]/20 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#101512] transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="text-center max-w-xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif-editorial text-2xl text-[#FAF8F4]">
              {activeLightboxItem.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#F4F0E8]/70">
              {activeLightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
