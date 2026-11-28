import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ESTATE_FRAMES,
  HOTEL_LOCATIONS_3D,
  HotelLocation3D,
} from '../data/hotelData';

export const EstateExplorerSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);
  const [userZoomDelta, setUserZoomDelta] = useState(0);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeLocation: HotelLocation3D | null =
    HOTEL_LOCATIONS_3D.find((l) => l.id === activeLocationId) ?? null;

  const currentImage = activeLocation ? activeLocation.focusImage : ESTATE_FRAMES.overview;
  const baseScale = activeLocation ? activeLocation.zoomScale : 1;
  const effectiveScale = Math.max(1, Math.min(2.15, baseScale + userZoomDelta));
  const transformOrigin = activeLocation ? activeLocation.zoomOrigin : '50% 50%';

  const handleSelectLocation = useCallback((loc: HotelLocation3D) => {
    setActiveLocationId(loc.id);
    setUserZoomDelta(0);
    setDockExpanded(true);
  }, []);

  const handleResetView = useCallback(() => {
    setActiveLocationId(null);
    setUserZoomDelta(0);
  }, []);

  const handleZoomIn = useCallback(() => {
    setUserZoomDelta((prev) => Math.min(0.6, Number((prev + 0.2).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setUserZoomDelta((prev) => Math.max(-0.4, Number((prev - 0.2).toFixed(2))));
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <section
      id="explore-3d"
      className="relative bg-[#FAF8F4] text-[#101512] py-20 md:py-28 border-b border-[#101512]/8"
      aria-labelledby="explore-estate-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-3">
              02 · Architectural Estate Map
            </p>
            <h2
              id="explore-estate-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] text-[#101512] leading-[1.05] text-balance"
            >
              Explore the Sanctuary Grounds.
            </h2>
          </div>

          <p className="text-sm md:text-base text-[#101512]/65 max-w-md leading-relaxed">
            Select any numbered marker across the resort or choose a destination below to inspect
            the arrival pavilion, villas, central pool, dining sala, and lotus courts up close.
          </p>
        </div>

        {/* Interactive Photorealistic Estate Frame (Captured Directly From Hero Video) */}
        <div
          ref={containerRef}
          className={`relative w-full overflow-hidden border border-[#101512]/12 bg-[#1A201C] shadow-[0_24px_60px_rgba(16,21,18,0.10)] ${
            isFullscreen
              ? 'fixed inset-0 z-50 h-screen rounded-none border-0'
              : 'h-[600px] sm:h-[660px] lg:h-[740px]'
          }`}
        >
          {/* Real Video-Captured High-Resolution Image with Smooth Cinematic Focal Zoom */}
          <div className="relative w-full h-full overflow-hidden">
            {/* Preload secondary captured frames silently for instant transitions */}
            <div className="hidden" aria-hidden="true">
              <img src={ESTATE_FRAMES.overview} alt="" />
              <img src={ESTATE_FRAMES.poolVista} alt="" />
              <img src={ESTATE_FRAMES.courtyardClose} alt="" />
            </div>

            <img
              key={currentImage}
              src={currentImage}
              alt={
                activeLocation
                  ? `${activeLocation.title} — ${activeLocation.subtitle} at Sovanora Heritage Hotel`
                  : 'Sovanora Heritage Hotel & Resort symmetrical water court, Khmer Main Pavilion, villa wings, and Lotus dining sala'
              }
              style={{
                transform: `scale(${effectiveScale})`,
                transformOrigin,
              }}
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
            />

            {/* Subtle top/bottom vignette for control legibility without obscuring the architecture */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,21,18,0.34) 0%, rgba(16,21,18,0.02) 26%, rgba(16,21,18,0.04) 68%, rgba(16,21,18,0.50) 100%)',
              }}
            />

            {/* Interactive Architectural Hotspot Pins on Overview Image */}
            {!activeLocation && effectiveScale <= 1.05 && (
              <div className="absolute inset-0 z-10 pointer-events-none">
                {HOTEL_LOCATIONS_3D.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    style={{
                      left: `${loc.hotspot.x}%`,
                      top: `${loc.hotspot.y}%`,
                    }}
                    className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 focus:outline-none"
                    aria-label={`Inspect ${loc.number} ${loc.title}`}
                  >
                    <span className="flex items-center justify-center w-8 h-8 bg-[#FAF8F4]/95 text-[#142D26] font-mono-tabular text-[11px] font-semibold border border-[#142D26]/20 shadow-[0_6px_20px_rgba(16,21,18,0.35)] transition-all duration-300 group-hover:bg-[#142D26] group-hover:text-[#FAF8F4] group-hover:scale-110">
                      {loc.number}
                    </span>
                    <span className="hidden md:inline-block bg-[#FAF8F4]/95 text-[#101512] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] font-medium border border-[#101512]/12 shadow-md opacity-90 group-hover:opacity-100 group-hover:bg-[#142D26] group-hover:text-[#FAF8F4] transition-all duration-300 whitespace-nowrap">
                      {loc.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Top Bar Controls */}
          <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between gap-3 pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-3 bg-[#FAF8F4]/95 border border-[#101512]/12 px-4 py-2 shadow-sm">
              <Compass className="w-3.5 h-3.5 text-[#142D26]" />
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#101512]">
                {activeLocation
                  ? `${activeLocation.number} · ${activeLocation.title}`
                  : 'Masterplan View · Select Any Marker to Focus'}
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleZoomIn}
                className="inline-flex items-center justify-center bg-[#FAF8F4]/95 hover:bg-[#142D26] text-[#101512] hover:text-[#FAF8F4] border border-[#101512]/12 p-2 transition-colors shadow-sm"
                aria-label="Zoom in"
                title="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleZoomOut}
                className="inline-flex items-center justify-center bg-[#FAF8F4]/95 hover:bg-[#142D26] text-[#101512] hover:text-[#FAF8F4] border border-[#101512]/12 p-2 transition-colors shadow-sm"
                aria-label="Zoom out"
                title="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex items-center gap-2 bg-[#FAF8F4]/95 hover:bg-[#142D26] text-[#101512] hover:text-[#FAF8F4] border border-[#101512]/12 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors shadow-sm"
                aria-label="Reset view to full estate overview"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Overview</span>
              </button>

              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="inline-flex items-center justify-center bg-[#FAF8F4]/95 hover:bg-[#142D26] text-[#101512] hover:text-[#FAF8F4] border border-[#101512]/12 p-2 transition-colors shadow-sm"
                aria-label={isFullscreen ? 'Exit Full-Screen Mode' : 'Enter Full-Screen Mode'}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Bottom Centered Collapsible Architectural Dock (Zero horizontal scrollbar) */}
          <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center px-4 pointer-events-none">
            <div className="pointer-events-auto w-full max-w-[980px] bg-[#FAF8F4]/97 border border-[#101512]/14 shadow-[0_14px_40px_rgba(16,21,18,0.20)] transition-all duration-300">
              {/* Clean Responsive Tab Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#101512]/8">
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Sovanora Estate Landmarks"
                >
                  {HOTEL_LOCATIONS_3D.map((loc) => {
                    const isSelected = activeLocationId === loc.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectLocation(loc)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#142D26] text-[#FAF8F4] font-medium'
                            : 'text-[#101512]/75 hover:bg-[#ECE6DA] hover:text-[#101512]'
                        }`}
                      >
                        <span
                          className={`font-mono-tabular ${
                            isSelected ? 'text-[#D8CCB7]' : 'text-[#B69A69]'
                          }`}
                        >
                          {loc.number}
                        </span>
                        <span>{loc.title}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setDockExpanded((prev) => !prev)}
                  className="shrink-0 p-2 text-[#101512]/70 hover:text-[#101512] hover:bg-[#ECE6DA] transition-colors"
                  aria-label={dockExpanded ? 'Collapse location details' : 'Expand location details'}
                >
                  {dockExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronUp className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Expanded Location Editorial Drawer */}
              {dockExpanded && (
                <div className="px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                      <span className="font-mono-tabular text-xs text-[#B69A69]">
                        {activeLocation ? activeLocation.number : '00'}
                      </span>
                      <h3 className="font-serif-editorial text-2xl text-[#101512]">
                        {activeLocation
                          ? activeLocation.title
                          : 'Sovanora Sanctuary Masterplan'}
                      </h3>
                      <span className="text-xs text-[#101512]/50">
                        ·{' '}
                        {activeLocation
                          ? activeLocation.subtitle
                          : 'Symmetrical Khmer Water Court'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#101512]/70 leading-relaxed">
                      {activeLocation
                        ? activeLocation.description
                        : 'Oriented along a north-south water axis, Sovanora pairs warm limewashed stucco, dark espresso teak joinery, and swept ceramic-shingle roofs around a serene 28-meter turquoise-slate pool.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col items-start md:items-end gap-1.5 shrink-0 text-[10.5px] uppercase tracking-[0.16em] text-[#142D26]">
                    {(activeLocation
                      ? activeLocation.highlights
                      : ['3-Tier Khmer Pavilion', '28m Infinity Pool', 'Twin Lotus Fountains']
                    ).map((item) => (
                      <span key={item} className="whitespace-nowrap">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
