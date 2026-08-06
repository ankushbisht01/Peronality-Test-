import { useState } from "react";
import Icon from "./Icon.jsx";

const FLOATERS = [
  { icon: "Puzzle", cls: "top-10 left-6 w-10 h-10 text-primary-300", delay: "0s" },
  { icon: "Sparkles", cls: "top-28 right-8 w-8 h-8 text-accent-400", delay: "0.8s" },
  { icon: "Rocket", cls: "bottom-32 left-10 w-8 h-8 text-primary-300", delay: "1.6s" },
  { icon: "Gamepad2", cls: "bottom-20 right-12 w-10 h-10 text-accent-400", delay: "0.4s" },
];

export default function Landing({ onStart, sharedBanner }) {
  const [name, setName] = useState("");

  return (
    <div className="relative min-h-dvh flex items-center justify-center px-5 py-10 overflow-hidden">
      {/* decorative background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary-200/50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent-300/30 blur-3xl" />
        {FLOATERS.map((f) => (
          <span
            key={f.icon}
            className={`absolute anim-float opacity-70 ${f.cls}`}
            style={{ animationDelay: f.delay }}
          >
            <Icon name={f.icon} className="w-full h-full" strokeWidth={1.5} />
          </span>
        ))}
      </div>

      <main className="w-full max-w-xl text-center">
        {sharedBanner}

        <p className="font-display font-bold text-primary-600 tracking-wide uppercase text-sm mb-3 anim-pop-in">
          Lab 0 · The Icebreaker
        </p>
        <h1
          className="font-display font-extrabold text-4xl sm:text-6xl leading-tight text-slate-900 anim-pop-in"
          style={{ animationDelay: "0.08s" }}
        >
          Which <span className="text-primary-600">Personality</span>
          <br />
          Are You?
        </h1>
        <p
          className="mt-4 text-slate-500 text-base sm:text-lg leading-relaxed anim-pop-in"
          style={{ animationDelay: "0.16s" }}
        >
          32 mini-scenarios from hostel life, fests, exams & road trips.
          Drag, drop, rank and choose your way to your 4-letter type — and the
          famous personality who shares it.
        </p>

        <div
          className="mt-8 mx-auto max-w-sm anim-pop-in"
          style={{ animationDelay: "0.24s" }}
        >
          <label htmlFor="player-name" className="sr-only">
            Your name (optional)
          </label>
          <input
            id="player-name"
            type="text"
            value={name}
            maxLength={30}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            className="w-full rounded-2xl border-2 border-slate-200 bg-white px-5 py-3.5 text-center font-medium text-slate-700 placeholder:text-slate-400 focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100 transition-all"
            onKeyDown={(e) => e.key === "Enter" && onStart(name.trim())}
          />
          <button
            type="button"
            onClick={() => onStart(name.trim())}
            className="mt-3 w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-primary-600 px-6 py-4 font-display font-bold text-lg text-white shadow-lg shadow-primary-300 hover:bg-primary-700 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Icon name="Gamepad2" className="w-6 h-6" />
            Start the Game
          </button>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-400 anim-pop-in"
          style={{ animationDelay: "0.32s" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Icon name="Clock" className="w-4 h-4" /> ~8–10 min
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="Puzzle" className="w-4 h-4" /> 4 game modes
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="Smartphone" className="w-4 h-4" /> phone-friendly
          </span>
        </div>

        <p
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 anim-pop-in"
          style={{ animationDelay: "0.4s" }}
        >
          <Icon name="CircleCheck" className="w-4 h-4" />
          There are no wrong answers — every option is a valid you.
        </p>

        <div>
          <a
            href="#teacher"
            className="mt-10 inline-block text-xs text-slate-300 hover:text-primary-500 transition-colors"
          >
            For educators: class tally view →
          </a>
        </div>
      </main>
    </div>
  );
}
