import { useEffect, useState } from "react";
import { RESULTS, GROUPS } from "../data/results.js";
import Icon from "./Icon.jsx";

const STORAGE_KEY = "mbti-class-tally-v1";
const TYPES = Object.keys(RESULTS);

const GROUP_BAR = {
  analyst: "bg-violet-500",
  diplomat: "bg-emerald-500",
  sentinel: "bg-sky-500",
  explorer: "bg-amber-500",
};

function loadTally() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return Object.fromEntries(TYPES.map((t) => [t, Math.max(0, raw[t] | 0)]));
  } catch {
    return Object.fromEntries(TYPES.map((t) => [t, 0]));
  }
}

/**
 * Professor's aggregate view (open the site with #teacher).
 * As students call out their types (or during a show of hands),
 * tap + on each card. Counts persist in this browser via localStorage.
 */
export default function TeacherView() {
  const [tally, setTally] = useState(loadTally);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tally));
  }, [tally]);

  const total = TYPES.reduce((s, t) => s + tally[t], 0);
  const max = Math.max(1, ...TYPES.map((t) => tally[t]));
  const bump = (t, d) =>
    setTally((prev) => ({ ...prev, [t]: Math.max(0, prev[t] + d) }));

  const reset = () => {
    if (window.confirm("Clear all class counts?")) {
      setTally(Object.fromEntries(TYPES.map((t) => [t, 0])));
    }
  };

  return (
    <div className="min-h-dvh px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h1 className="inline-flex items-center gap-2.5 font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            <Icon name="GraduationCap" className="w-8 h-8 text-primary-500" />
            Class Personality Map
          </h1>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-primary-100 px-4 py-1.5 font-bold text-primary-700">
              {total} student{total === 1 ? "" : "s"}
            </span>
            <button
              type="button"
              onClick={reset}
              className="rounded-xl border-2 border-rose-200 px-4 py-1.5 font-semibold text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              Reset
            </button>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-1.5 font-semibold text-white hover:bg-slate-900 transition-colors"
            >
              <Icon name="ArrowLeft" className="w-4 h-4" /> Quiz
            </a>
          </div>
        </div>
        <p className="text-sm text-slate-500 mb-6">
          Ask each student to call out their 4 letters (or raise hands per type) and tap
          <strong> + </strong>. Counts are saved on this device.
        </p>

        {/* legend */}
        <div className="flex flex-wrap gap-4 mb-6 text-xs font-semibold text-slate-500">
          {Object.entries(GROUPS).map(([key, g]) => (
            <span key={key} className="inline-flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full ${GROUP_BAR[key]}`} aria-hidden="true" />
              {g.label}s
            </span>
          ))}
        </div>

        {/* counter grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TYPES.map((t) => {
            const r = RESULTS[t];
            return (
              <div
                key={t}
                className="rounded-2xl bg-white border border-slate-100 shadow-sm p-3 text-center"
              >
                <p className="font-display font-extrabold text-lg text-slate-800">{t}</p>
                <p className="text-[11px] font-medium text-slate-400 truncate">
                  {r.nickname} · {r.famous.name}
                </p>
                <div className="mt-2 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => bump(t, -1)}
                    aria-label={`Decrease ${t} count`}
                    className="w-9 h-9 rounded-xl bg-slate-100 font-bold text-slate-500 hover:bg-rose-100 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    −
                  </button>
                  <span
                    className="w-8 font-display font-extrabold text-2xl text-primary-700"
                    aria-live="polite"
                    aria-label={`${t}: ${tally[t]} students`}
                  >
                    {tally[t]}
                  </span>
                  <button
                    type="button"
                    onClick={() => bump(t, 1)}
                    aria-label={`Increase ${t} count`}
                    className="w-9 h-9 rounded-xl bg-primary-100 font-bold text-primary-700 hover:bg-primary-200 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* live bar chart */}
        <h2 className="font-display font-bold text-xl text-slate-800 mt-10 mb-4">
          Live distribution
        </h2>
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 grid gap-2.5">
          {TYPES.filter((t) => tally[t] > 0).length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">
              No counts yet — tap + on the cards above as results come in.
            </p>
          ) : (
            [...TYPES]
              .sort((a, b) => tally[b] - tally[a])
              .filter((t) => tally[t] > 0)
              .map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="w-14 shrink-0 font-display font-bold text-sm text-slate-700">
                    {t}
                  </span>
                  <div className="flex-1 h-6 rounded-lg bg-slate-50 overflow-hidden">
                    <div
                      className={`h-full rounded-lg ${GROUP_BAR[RESULTS[t].group]} transition-all duration-500 flex items-center justify-end pr-2`}
                      style={{ width: `${(tally[t] / max) * 100}%`, minWidth: "1.75rem" }}
                    >
                      <span className="text-[11px] font-bold text-white">{tally[t]}</span>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
}
