import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { RESULTS, GROUPS, DISCLAIMER } from "../data/results.js";
import Avatar from "./Avatar.jsx";
import Icon from "./Icon.jsx";

const GROUP_STYLES = {
  analyst: { chip: "bg-violet-100 text-violet-700", ring: "from-violet-500 to-purple-600" },
  diplomat: { chip: "bg-emerald-100 text-emerald-700", ring: "from-emerald-500 to-teal-600" },
  sentinel: { chip: "bg-sky-100 text-sky-700", ring: "from-sky-500 to-blue-600" },
  explorer: { chip: "bg-amber-100 text-amber-700", ring: "from-amber-400 to-orange-500" },
};

function fireConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const defaults = { spread: 70, ticks: 90, gravity: 0.9, scalar: 1 };
  confetti({ ...defaults, particleCount: 90, origin: { x: 0.5, y: 0.4 } });
  setTimeout(() => confetti({ ...defaults, particleCount: 50, angle: 60, origin: { x: 0, y: 0.6 } }), 250);
  setTimeout(() => confetti({ ...defaults, particleCount: 50, angle: 120, origin: { x: 1, y: 0.6 } }), 400);
}

function Section({ title, icon, children }) {
  return (
    <section className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5">
      <h3 className="flex items-center gap-2 font-display font-bold text-slate-800 mb-3">
        <Icon name={icon} className="w-4.5 h-4.5 text-primary-500" />
        {title}
      </h3>
      {children}
    </section>
  );
}

export default function Result({ type, name, letters, onRetake, sharedMode = false }) {
  const data = RESULTS[type];
  const style = GROUP_STYLES[data.group];
  const [step, setStep] = useState(0); // 0..4 letters revealed, 5 = full card

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sharedMode) {
      setStep(5);
      return;
    }
    const timers = [1, 2, 3, 4, 5].map((s) =>
      setTimeout(() => {
        setStep(s);
        if (s === 5) fireConfetti();
      }, 350 + s * 420)
    );
    return () => timers.forEach(clearTimeout);
  }, [sharedMode]);

  const shareUrl = `${window.location.origin}${window.location.pathname}?type=${type}${
    name ? `&name=${encodeURIComponent(name)}` : ""
  }`;
  const shareText = `${name ? name + " is" : "I'm"} ${type} — ${data.nickname} (same type as ${data.famous.name}) in our class personality game! Find yours:`;

  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", shareUrl);
    }
  };

  return (
    <div className="min-h-dvh px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-2xl">
        {sharedMode && (
          <div className="mb-6 rounded-2xl border-2 border-accent-400 bg-accent-300/20 px-5 py-4 text-center anim-pop-in">
            <p className="inline-flex items-center gap-2 font-semibold text-amber-900">
              <Icon name="Share2" className="w-4 h-4" />
              {name ? `${name} shared their result with you!` : "Someone shared their result with you!"}
            </p>
            <div>
              <button
                type="button"
                onClick={onRetake}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2 font-display font-bold text-white hover:bg-amber-600 transition-colors cursor-pointer"
              >
                Find YOUR type
                <Icon name="ArrowRight" className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ── The reveal ── */}
        <div className="text-center">
          {!sharedMode && (
            <p className="font-display font-bold text-primary-600 uppercase tracking-wide text-sm mb-4">
              {name ? `${name}, you are…` : "You are…"}
            </p>
          )}
          <div className="flex justify-center gap-2 sm:gap-3" aria-label={`Personality type: ${type}`}>
            {type.split("").map((letter, i) => (
              <span
                key={i}
                className={`grid place-items-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${style.ring} text-white font-display font-extrabold text-3xl sm:text-4xl shadow-lg ${
                  step > i ? "anim-flip-in" : "opacity-0"
                }`}
              >
                {letter}
              </span>
            ))}
          </div>
          <h1
            className={`mt-4 font-display font-extrabold text-3xl sm:text-4xl text-slate-900 ${
              step >= 5 ? "anim-pop-in" : "opacity-0"
            }`}
          >
            {data.nickname}
          </h1>
          <span
            className={`mt-2 inline-block rounded-full px-4 py-1 text-sm font-bold ${style.chip} ${
              step >= 5 ? "anim-pop-in" : "opacity-0"
            }`}
          >
            {GROUPS[data.group].label} family
          </span>
        </div>

        {/* ── Everything below reveals with the card ── */}
        <div className={step >= 5 ? "anim-pop-in" : "opacity-0"} style={{ animationDelay: "0.15s" }}>
          {/* Famous match */}
          <div className="mt-8 rounded-3xl bg-white border border-slate-100 shadow-md p-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <Avatar famous={data.famous} group={data.group} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-1">
                Your celebrity type-twin
              </p>
              <h2 className="font-display font-bold text-2xl text-slate-900 inline-flex items-center gap-2">
                {data.famous.name}
                <Icon name={data.famous.icon} className="w-5 h-5 text-primary-500" />
              </h2>
              <p className="text-sm font-semibold text-primary-600">{data.famous.tag}</p>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{data.famous.bio}</p>
            </div>
          </div>

          {/* Trait meter */}
          {letters && (
            <div className="mt-5 rounded-2xl bg-white border border-slate-100 shadow-sm p-5">
              <h3 className="flex items-center gap-2 font-display font-bold text-slate-800 mb-4">
                <Icon name="SlidersHorizontal" className="w-4.5 h-4.5 text-primary-500" />
                Your trait mix
              </h3>
              <div className="grid gap-3">
                {letters.map((l) => (
                  <div key={l.pair} className="flex items-center gap-3 text-sm font-semibold">
                    <span className={`w-6 text-center ${l.winner === l.a ? "text-primary-700" : "text-slate-300"}`}>
                      {l.a}
                    </span>
                    <div
                      className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden flex"
                      role="img"
                      aria-label={`${l.winner} preference, ${l.pct}%`}
                    >
                      <div
                        className={`h-full ${l.winner === l.a ? "bg-primary-500" : "bg-primary-200"} transition-all duration-700`}
                        style={{ width: `${l.winner === l.a ? l.pct : 100 - l.pct}%` }}
                      />
                      <div className="h-full flex-1 bg-slate-100" />
                    </div>
                    <span className={`w-6 text-center ${l.winner === l.b ? "text-primary-700" : "text-slate-300"}`}>
                      {l.b}
                    </span>
                    <span className="w-12 text-right text-xs text-slate-400">
                      {l.pct}% {l.winner}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="mt-5 grid gap-4">
            <Section title={`Being ${type} in one breath`} icon="BookOpen">
              <div className="grid gap-3 text-slate-600 leading-relaxed text-[15px]">
                {data.summary.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Section>

            <div className="grid sm:grid-cols-2 gap-4">
              <Section title="Superpowers" icon="Zap">
                <ul className="grid gap-2">
                  {data.strengths.map((s) => (
                    <li key={s} className="flex gap-2 text-sm text-slate-600">
                      <Icon name="Sparkles" className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Section>
              <Section title="Side quests (growth)" icon="Sprout">
                <ul className="grid gap-2">
                  {data.growth.map((g) => (
                    <li key={g} className="flex gap-2 text-sm text-slate-600">
                      <Icon name="ArrowUpRight" className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                      {g}
                    </li>
                  ))}
                </ul>
              </Section>
            </div>

            <Section title="Engineering paths that tend to fit" icon="Compass">
              <div className="flex flex-wrap gap-2">
                {data.careers.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-primary-50 border border-primary-200 px-3.5 py-1.5 text-sm font-medium text-primary-800"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Section>
          </div>

          {/* Share + retake */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-primary-300 bg-white px-4 py-3.5 font-display font-bold text-primary-700 hover:bg-primary-50 transition-colors cursor-pointer"
            >
              <Icon name={copied ? "Check" : "Link2"} className="w-4.5 h-4.5" />
              {copied ? "Copied!" : "Copy link"}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3.5 text-center font-display font-bold text-white hover:bg-emerald-600 transition-colors"
            >
              <Icon name="Send" className="w-4.5 h-4.5" />
              WhatsApp
            </a>
          </div>
          <button
            type="button"
            onClick={onRetake}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-800 px-4 py-3.5 font-display font-bold text-white hover:bg-slate-900 transition-colors cursor-pointer"
          >
            <Icon name="RotateCcw" className="w-4.5 h-4.5" />
            {sharedMode ? "Take the quiz" : "Retake the quiz"}
          </button>

          <p className="mt-6 text-center text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
            {DISCLAIMER}
          </p>
        </div>
      </div>
    </div>
  );
}
