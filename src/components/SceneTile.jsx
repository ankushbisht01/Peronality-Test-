import Icon from "./Icon.jsx";

/**
 * Lightweight illustration tile for visual questions: a soft gradient
 * SVG scene with floating blobs and a lucide icon in a floating chip.
 * Decorative (aria-hidden); the meaningful alt text lives on the
 * option button.
 */

const HUES = {
  violet: { sky: ["#ede9fe", "#ddd6fe"], blob: "#c4b5fd", ground: "#a78bfa", ink: "#6d28d9" },
  amber: { sky: ["#fef3c7", "#fde68a"], blob: "#fcd34d", ground: "#f59e0b", ink: "#b45309" },
  teal: { sky: ["#ccfbf1", "#99f6e4"], blob: "#5eead4", ground: "#14b8a6", ink: "#0f766e" },
  sky: { sky: ["#e0f2fe", "#bae6fd"], blob: "#7dd3fc", ground: "#0ea5e9", ink: "#0369a1" },
  rose: { sky: ["#ffe4e6", "#fecdd3"], blob: "#fda4af", ground: "#f43f5e", ink: "#be123c" },
};

export default function SceneTile({ icon, hue = "violet", id }) {
  const c = HUES[hue] ?? HUES.violet;
  const gradId = `scene-${id}-${hue}`;

  return (
    <div className="relative w-full" aria-hidden="true">
      <svg viewBox="0 0 200 130" className="w-full h-auto rounded-xl block" focusable="false">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.sky[0]} />
            <stop offset="100%" stopColor={c.sky[1]} />
          </linearGradient>
        </defs>
        <rect width="200" height="130" rx="12" fill={`url(#${gradId})`} />
        <circle cx="168" cy="26" r="16" fill={c.blob} opacity="0.55" />
        <circle cx="24" cy="98" r="22" fill={c.blob} opacity="0.35" />
        <circle cx="182" cy="104" r="9" fill={c.blob} opacity="0.4" />
        <ellipse cx="100" cy="128" rx="120" ry="26" fill={c.ground} opacity="0.28" />
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white/90 shadow-md ring-1 ring-black/5">
          <Icon name={icon} className="w-7 h-7" style={{ color: c.ink }} strokeWidth={2} />
        </span>
      </span>
    </div>
  );
}
