import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { MAX_GUESTS_PER_ROOM } from '../utils/bookingLogic';

interface GuestStepperProps {
  id: string;
  value: number;
  onChange: (value: number) => void;
  /** light: limewash controls for the laterite booking strip in the hero */
  tone?: 'default' | 'light';
}

/** A − 2 + control. Easier to use on phones than a select. */
export const GuestStepper: React.FC<GuestStepperProps> = ({ id, value, onChange, tone = 'default' }) => {
  const light = tone === 'light';
  const buttonClass = `w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-200 hover:-translate-y-px active:scale-95 disabled:opacity-35 disabled:hover:translate-y-0 ${
    light
      ? 'border-paper/40 text-paper hover:border-paper hover:bg-paper/10'
      : 'border-teak/20 text-teak hover:border-jade hover:bg-jade/5'
  }`;

  return (
    <div className="flex items-center gap-3" role="group" aria-labelledby={`${id}-label`}>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="One fewer guest"
      >
        <Minus className="w-4 h-4" />
      </button>
      <output
        id={id}
        aria-live="polite"
        className={`min-w-[5rem] text-center tabular-nums ${
          light ? 'font-display text-[1.75rem] leading-none text-paper' : 'text-lg font-medium'
        }`}
      >
        {value} {value === 1 ? 'guest' : 'guests'}
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_GUESTS_PER_ROOM}
        aria-label="One more guest"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
