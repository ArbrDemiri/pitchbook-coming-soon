import Image from 'next/image';
import { CountdownTimer } from '@/components/CountdownTimer';

export default function ComingSoonPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      {/* Stadium Background Photo */}
      <Image
        src="/images/hero/football.jpg"
        alt="Fushë futbolli nën ndriçimin e stadiumit"
        fill
        priority
        className="pointer-events-none object-cover object-center opacity-30 scale-105"
        sizes="100vw"
      />

      {/* Cinematic Gradients & Sweeping Floodlight Glows */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/95 via-primary/75 to-primary" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-accent/15 blur-3xl beam-glow" />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-light-accent/10 blur-3xl beam-glow"
        style={{ animationDelay: '3.5s' }}
      />

      {/* Animated Tactical Pitch Geometry */}
      <svg
        viewBox="0 0 1200 700"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect
          x="80"
          y="70"
          width="1040"
          height="560"
          rx="20"
          stroke="#B7D894"
          strokeWidth="2"
          className="pitch-line-anim"
        />
        <line
          x1="600"
          y1="70"
          x2="600"
          y2="630"
          stroke="#B7D894"
          strokeWidth="2"
          className="pitch-line-anim"
        />
        <circle
          cx="600"
          cy="350"
          r="90"
          stroke="#B7D894"
          strokeWidth="2"
          className="pitch-line-anim"
        />
        <circle cx="600" cy="350" r="5" fill="#B7D894" opacity="0.25" />
      </svg>

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-6 pt-7 pb-4 animate-fade-up">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/35 bg-secondary/85 shadow-lg">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path
                d="M4 19V7C4 5.89543 4.89543 5 6 5H18C19.1046 5 20 5.89543 20 7V19"
                stroke="#B7D894"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M7 19V8H17V19"
                stroke="#E0F8C7"
                strokeWidth="1.25"
                strokeDasharray="2 2"
              />
              <path
                d="M2.5 19H21.5"
                stroke="#B7D894"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-2xl font-extrabold tracking-tight">
            <span className="text-white">Pitch</span>
            <span className="text-accent">Book</span>
          </span>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-secondary/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
          12 Dhjetor 2026
        </span>
      </header>

      {/* Centered Editorial Description + Orbital Timer */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-10 text-center">
        <div className="space-y-6">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-light-accent backdrop-blur-sm animate-fade-up">
            SË SHPEJTI NË MAQEDONINË E VERIUT
          </span>

          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.03] animate-fade-up delay-1">
            MORE FOOTBALL.
            <span className="block shimmer-accent">LESS WAITING.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-200 sm:text-xl animate-fade-up delay-2">
            PitchBook po sjell mënyrën më të shpejtë për të zbuluar dhe rezervuar
            fushat e futbollit dhe sallat sportive — pa telefonata, pa pritje dhe
            pa krijuar llogari.
          </p>
        </div>

        <CountdownTimer />
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 py-6 text-center text-xs text-slate-400">
        <p>&copy; {currentYear} PitchBook • Lansimi zyrtar më 12 Dhjetor 2026</p>
      </footer>
    </div>
  );
}
