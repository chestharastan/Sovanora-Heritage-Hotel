import React, { useCallback, useRef } from 'react';
import { PAGE_SECTIONS, useSectionSpy } from '../utils/useSectionSpy';

/**
 * A slim line down the right edge with a dot per section. The line fills with
 * gold as you scroll, the current section's dot grows, and each dot jumps to its
 * section. Laptops and up only; hidden over the hero and the footer.
 */
export const SectionRail: React.FC = () => {
  const fillRef = useRef<HTMLSpanElement | null>(null);

  // Fill reaches dot i when section i starts and dot i+1 when it ends.
  const handleProgress = useCallback((index: number, progress: number) => {
    const fraction = Math.min(1, (index + progress) / (PAGE_SECTIONS.length - 1));
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${fraction})`;
  }, []);

  const active = useSectionSpy(handleProgress);
  const visible = active >= 0;

  return (
    <nav
      aria-label="Page sections"
      inert={!visible}
      className={`hidden lg:block fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-40 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'opacity-100' : 'opacity-0 translate-x-3 pointer-events-none'
      }`}
    >
      <ol className="relative flex flex-col gap-6">
        {/* Track and gold fill, centred under the dots */}
        <span className="absolute right-[5px] top-1.5 bottom-1.5 w-px bg-teak/15" aria-hidden="true" />
        <span
          ref={fillRef}
          className="absolute right-[5px] top-1.5 bottom-1.5 w-px bg-silk origin-top"
          style={{ transform: 'scaleY(0)' }}
          aria-hidden="true"
        />
        {PAGE_SECTIONS.map((section, i) => {
          const isActive = i === active;
          const passed = active > i;
          return (
            <li key={section.id} className="relative">
              <a
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                className="group flex items-center justify-end gap-3 focus:outline-none"
              >
                {/* The current section's name shows on wide screens; any name shows on hover */}
                <span
                  className={`rounded-full bg-paper/85 backdrop-blur px-2.5 py-0.5 text-sm whitespace-nowrap shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 ${
                    isActive
                      ? 'text-teak opacity-0 translate-x-2 min-[1560px]:opacity-100 min-[1560px]:translate-x-0'
                      : 'text-teak/70 opacity-0 translate-x-2'
                  }`}
                >
                  {section.label}
                </span>
                <span
                  className={`relative w-[11px] h-[11px] rounded-full border transition-all duration-500 group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-silk group-focus-visible:ring-offset-2 ${
                    isActive
                      ? 'bg-silk border-silk scale-125'
                      : passed
                        ? 'bg-silk border-silk'
                        : 'bg-paper border-teak/35'
                  }`}
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
