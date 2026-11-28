'use client';

import { useEffect, useState } from 'react';

const LAUNCH_TIMESTAMP = new Date('2026-12-12T00:00:00+01:00').getTime();
const CIRCUMFERENCE = 2 * Math.PI * 50; // 314.159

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

interface RingCardProps {
  label: string;
  value: number;
  max: number;
  strokeColor: string;
  textColor: string;
  borderClass: string;
  orbitDotClass?: string;
  orbitDuration?: string;
}

function RingCard({
  label,
  value,
  max,
  strokeColor,
  textColor,
  borderClass,
  orbitDotClass,
  orbitDuration = '12s',
}: RingCardProps) {
  const progress = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div
      className={`timer-glass group relative flex flex-col items-center justify-center rounded-3xl border p-5 transition-transform duration-300 hover:-translate-y-1.5 ${borderClass}`}
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="6"
          />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="transition-all duration-700"
          />
        </svg>

        {orbitDotClass && (
          <div
            className="orbit-ring pointer-events-none absolute inset-0"
            style={{ animationDuration: orbitDuration }}
          >
            <span
              className={`absolute left-1/2 top-1 h-2 w-2 -translate-x-1/2 rounded-full ${orbitDotClass}`}
            />
          </div>
        )}

        <span
          key={value}
          className={`digit-pop absolute font-display text-3xl font-extrabold tabular-nums ${textColor}`}
        >
          {pad(value)}
        </span>
      </div>

      <span className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
        {label}
      </span>
    </div>
  );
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

  return (
    <div
      className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6 animate-fade-up delay-3"
      aria-label="Numëruesi deri në lansimin më 12 Dhjetor 2026"
    >
      <RingCard
        label="Ditë"
        value={timeLeft.days}
        max={30}
        strokeColor="#B7D894"
        textColor="text-accent"
        borderClass="border-accent/30"
        orbitDotClass="bg-light-accent shadow-[0_0_10px_#E0F8C7]"
        orbitDuration="12s"
      />
      <RingCard
        label="Orë"
        value={timeLeft.hours}
        max={24}
        strokeColor="#E0F8C7"
        textColor="text-white"
        borderClass="border-white/15 hover:border-accent/35"
      />
      <RingCard
        label="Minuta"
        value={timeLeft.minutes}
        max={60}
        strokeColor="#B7D894"
        textColor="text-white"
        borderClass="border-white/15 hover:border-accent/35"
      />
      <RingCard
        label="Sekonda"
        value={timeLeft.seconds}
        max={60}
        strokeColor="#B7D894"
        textColor="text-light-accent"
        borderClass="border-accent/30"
        orbitDotClass="bg-accent shadow-[0_0_10px_#B7D894]"
        orbitDuration="6s"
      />
    </div>
  );
}
