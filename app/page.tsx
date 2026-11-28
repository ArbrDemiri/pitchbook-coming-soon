import { CountdownTimer } from '@/components/CountdownTimer';
import './globals.css';
export default function ComingSoonPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-primary">
      {/* Top Editorial Bar */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
              <path
                d="M4 19V7C4 5.89543 4.89543 5 6 5H18C19.1046 5 20 5.89543 20 7V19"
                stroke="#B7D894"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M2.5 19H21.5"
                stroke="#B7D894"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-xl font-extrabold tracking-tight">
              <span className="text-white">Pitch</span>
              <span className="text-accent">Book</span>
            </span>
          </div>

          <div className="text-xs font-medium tracking-[0.18em] text-slate-300 uppercase">
            12 Dhjetor 2026
          </div>
        </div>
      </header>

      {/* Main Typographic Layout */}
      <main className="flex-1 flex items-center">
        <div className="mx-auto w-full max-w-5xl px-6 py-16 lg:py-24">
          <div className="max-w-3xl space-y-12">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent reveal">
                Së shpejti
              </p>

              <h1 className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl leading-[0.98] reveal reveal-d1">
                More football.
                <span className="block text-accent mt-1">Less waiting.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg reveal reveal-d2">
                PitchBook është platforma e re për zbulimin dhe rezervimin e
                fushave të futbollit dhe sallave sportive në Maqedoninë e Veriut —
                e shpejtë, e qartë dhe pa krijuar llogari.
              </p>
            </div>

            <CountdownTimer />
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5 text-xs text-slate-400">
          <span>&copy; {currentYear} PitchBook</span>
          <span>Rezervime sportive • Maqedonia e Veriut</span>
        </div>
      </footer>
    </div>
  );
}