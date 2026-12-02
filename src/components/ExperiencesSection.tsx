import React from 'react';
import { Check, Plus } from 'lucide-react';
import { EXPERIENCES } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';

export const ExperiencesSection: React.FC = () => {
  const { draft, toggleExperience } = useBooking();

  return (
    <section id="experiences" className="bg-celadon py-20 md:py-28" aria-labelledby="experiences-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 id="experiences-heading" className="text-[2.75rem] sm:text-[3.5rem] leading-[1.04]">
            Things to do
          </h2>
          <p className="mt-4 text-[1.0625rem] text-teak/80">
            Private trips with local guides, just for you. Add any you like to your booking and our
            team will plan the day and confirm the price with you.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12">
          {EXPERIENCES.map((exp) => {
            const added = draft.experienceIds.includes(exp.id);
            return (
              <li key={exp.id} className="group flex flex-col">
                <div className="aspect-[4/5] overflow-hidden bg-celadon-deep">
                  <img
                    src={exp.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-5 text-[1.75rem] leading-[1.08]">{exp.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-silk-deep">
                  {exp.duration}, {exp.schedule.toLowerCase()}
                </p>
                <p className="mt-3 text-[0.975rem] text-teak/80 flex-1">{exp.summary}</p>
                <button
                  type="button"
                  onClick={() => toggleExperience(exp.id)}
                  aria-pressed={added}
                  className={`mt-5 self-start ${added ? 'btn-primary' : 'btn-secondary'} !px-4 !py-2.5`}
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
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
