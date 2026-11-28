'use client';

import { useEffect, useState } from 'react';

const LAUNCH_TIMESTAMP = new Date('2026-12-12T00:00:00+01:00').getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, LAUNCH_TIMESTAMP - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Ditë', value: timeLeft.days, color: 'text-accent', padClass: 'pr-4 sm:pr-6' },
    { label: 'Orë', value: timeLeft.hours, color: 'text-white', padClass: 'px-4 sm:px-6' },
    { label: 'Minuta', value: timeLeft.minutes, color: 'text-white', padClass: 'px-4 sm:px-6' },
    { label: 'Sekonda', value: timeLeft.seconds, color: 'text-light-accent', padClass: 'pl-4 sm:pl-6' },
  ];

  return (
    <div
      className="border-y border-white/10 py-7 reveal reveal-d3"
      aria-label="Koha deri në lansimin më 12 Dhjetor 2026"
    >
      <div className="grid grid-cols-4 divide-x divide-white/10">
        {units.map((unit) => (
          <div key={unit.label} className={unit.padClass}>
            <div
              key={unit.value}
              className={`tick-slide font-display text-3xl sm:text-5xl font-extrabold tabular-nums tracking-tight ${unit.color}`}
            >
              {pad(unit.value)}
            </div>
            <div className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}