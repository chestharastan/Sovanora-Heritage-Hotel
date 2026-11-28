import React from 'react';
import { Check, Clock, Plus } from 'lucide-react';
import { EXPERIENCES } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';
import { ImageReveal, Reveal, SplitText } from './Reveal';

export const ExperiencesSection: React.FC = () => {
  const { draft, toggleExperience } = useBooking();

  return (
    <section
      id="experiences"
      className="bg-celadon py-20 md:py-28"
      aria-labelledby="experiences-heading"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="max-w-2xl mb-10 md:mb-14">
          <SplitText id="experiences-heading" text="Things to do" className="text-4xl sm:text-5xl leading-[1.1]" />
          <Reveal delay={0.15} as="p" className="mt-4 text-[1.0625rem] text-teak/80">
            Private trips with local guides, just for you. Add any you like to your booking and our
            team will plan the day and confirm the price with you.
          </Reveal>
        </div>

        <Reveal as="ul" stagger={0.12} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp, index) => {
            const added = draft.experienceIds.includes(exp.id);
            return (
              <li key={exp.id}>
                <article
                  className={`lift group h-full flex flex-col rounded-3xl bg-paper overflow-hidden border transition-colors ${
                    added ? 'border-jade ring-1 ring-jade' : 'border-teak/10'
                  }`}
                >
                <div className="relative aspect-[4/3] overflow-hidden bg-celadon-deep">
                  <ImageReveal delay={index * 0.12} radius={0} className="absolute inset-0">
                    <img
                      data-reveal-img
                      src={exp.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      loading="lazy"
                    />
                  </ImageReveal>
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-paper/92 backdrop-blur px-3 py-1 text-sm text-teak shadow-sm">
                    <Clock className="w-3.5 h-3.5 text-jade" aria-hidden="true" />
                    {exp.duration}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl leading-tight">{exp.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-teak/65">{exp.schedule}</p>
                <p className="mt-3 text-[0.975rem] text-teak/80 flex-1">{exp.summary}</p>
                <button
                  type="button"
                  onClick={() => toggleExperience(exp.id)}
                  aria-pressed={added}
                  className={`mt-5 self-start inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.95rem] font-medium border transition-colors ${
                    added
                      ? 'bg-jade text-paper border-jade hover:bg-jade-dark'
                      : 'border-teak/25 text-teak hover:border-jade hover:bg-celadon/60'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Added to booking
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      Add to my booking
                    </>
                  )}
                </button>
                </div>
                </article>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};
