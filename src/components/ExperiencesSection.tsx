import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '../data/hotelData';

export const ExperiencesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((e) => e.id === activeId) ?? EXPERIENCES[0];

  return (
    <section
      id="experiences"
      className="relative bg-[#F4F0E8] text-[#101512] py-24 md:py-36 border-b border-[#101512]/8"
      aria-labelledby="experiences-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-4">
              05 · Experiences
            </p>
            <h2
              id="experiences-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] text-[#101512] leading-[1.05] text-balance"
            >
              Curated Journeys Beyond the Gates.
            </h2>
          </div>

          <p className="text-sm md:text-base text-[#101512]/65 max-w-md leading-relaxed">
            Private, unhurried encounters with Battambang’s living heritage — guided by local
            historians, chefs, and countryside storytellers.
          </p>
        </div>

        {/* Motive One Style Interactive Numbered Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Numbered Index */}
          <div className="lg:col-span-5 divide-y divide-[#101512]/12 border-y border-[#101512]/12">
            {EXPERIENCES.map((exp) => {
              const isSelected = exp.id === activeExp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveId(exp.id)}
                  onMouseEnter={() => setActiveId(exp.id)}
                  className={`w-full text-left py-7 px-2 transition-colors duration-300 group focus:outline-none ${
                    isSelected ? 'bg-[#ECE6DA]/60' : 'hover:bg-[#ECE6DA]/35'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-tabular text-xs transition-colors ${
                          isSelected ? 'text-[#142D26] font-medium' : 'text-[#B69A69]'
                        }`}
                      >
                        {exp.number}
                      </span>
                      <h3
                        className={`font-serif-editorial text-2xl sm:text-3xl transition-colors ${
                          isSelected
                            ? 'text-[#101512]'
                            : 'text-[#101512]/65 group-hover:text-[#101512]'
                        }`}
                      >
                        {exp.title}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#101512]/45 shrink-0">
                      {exp.schedule}
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 pl-8 text-sm leading-relaxed transition-colors ${
                      isSelected ? 'text-[#101512]/78' : 'text-[#101512]/52'
                    }`}
                  >
                    {exp.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Large Photographic Stage */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0.25, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FAF8F4] border border-[#101512]/10 overflow-hidden"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5DDD0]">
                <img
                  src={activeExp.image}
                  alt={activeExp.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="max-w-lg">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#B69A69] mb-2">
                    {activeExp.number} · {activeExp.duration}
                  </p>
                  <h3 className="font-serif-editorial text-3xl text-[#101512] mb-2">
                    {activeExp.title}
                  </h3>
                  <p className="text-sm text-[#101512]/70 leading-relaxed">
                    {activeExp.detail}
                  </p>
                </div>

                <a
                  href="#reservation"
                  className="shrink-0 inline-flex items-center justify-center border border-[#142D26] text-[#142D26] hover:bg-[#142D26] hover:text-[#FAF8F4] px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  Request with Stay
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
