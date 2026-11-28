import React, { useEffect, useRef, useState } from 'react';
import { HOTEL_HIGHLIGHTS, HighlightMetric } from '../data/hotelData';

const AnimatedMetric: React.FC<{ metric: HighlightMetric; active: boolean }> = ({
  metric,
  active,
}) => {
  const [display, setDisplay] = useState(metric.value);

  useEffect(() => {
    if (!active) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setDisplay(metric.value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.max(1, Math.round(eased * metric.value)));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, metric.value]);

  const formatted =
    metric.prefixZero && display < 10 ? `0${display}` : String(display);

  return (
    <div className="py-10 md:py-14 px-2 sm:px-6 flex flex-col justify-between">
      <span className="font-serif-editorial font-mono-tabular text-5xl sm:text-6xl lg:text-7xl font-normal text-[#FAF8F4] tracking-tight">
        {formatted}
      </span>
      <div className="mt-5">
        <p className="text-sm uppercase tracking-[0.2em] text-[#D8CCB7] font-medium">
          {metric.label}
        </p>
        <p className="mt-1.5 text-xs text-[#F4F0E8]/62 leading-relaxed">
          {metric.sublabel}
        </p>
      </div>
    </div>
  );
};

export const HighlightsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="relative bg-[#142D26] text-[#FAF8F4] py-16 md:py-24"
      aria-label="Sovanora Estate Highlights"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#FAF8F4]/14">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#D8CCB7]">
            07 · The Sanctuary in Numbers
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-[#FAF8F4]/60">
            Intimate Scale · Battambang, Cambodia
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#FAF8F4]/14">
          {HOTEL_HIGHLIGHTS.map((metric) => (
            <AnimatedMetric key={metric.id} metric={metric} active={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};
