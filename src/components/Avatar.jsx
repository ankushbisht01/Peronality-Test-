import { useState } from "react";
import Icon from "./Icon.jsx";

const GRADIENTS = {
  analyst: ["#8b5cf6", "#6d28d9"],
  diplomat: ["#34d399", "#059669"],
  sentinel: ["#38bdf8", "#0284c7"],
  explorer: ["#fbbf24", "#d97706"],
};

/**
 * Famous-person portrait. Uses a real photo if `famous.photo` is set
 * (see /public/people/ + data/results.js), otherwise a colourful
 * gradient avatar with the person's signature icon and initials.
 */
export default function Avatar({ famous, group, size = 112 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [from, to] = GRADIENTS[group] ?? GRADIENTS.analyst;

  if (famous.photo && !imgFailed) {
    return (
      <img
        src={famous.photo}
        alt={famous.alt || `Photo of ${famous.name}`}
        width={size}
        height={size}
        onError={() => setImgFailed(true)}
        className="rounded-full object-cover ring-4 ring-white shadow-lg shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={famous.alt || `Avatar representing ${famous.name}`}
      className="relative shrink-0 rounded-full ring-4 ring-white shadow-lg overflow-hidden grid place-items-center"
      style={{ width: size, height: size, background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {/* soft decorative highlights */}
      <span
        aria-hidden="true"
        className="absolute -top-3 -left-3 w-14 h-14 rounded-full bg-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-4 -right-2 w-16 h-16 rounded-full bg-white/10"
      />
      <span className="relative flex flex-col items-center gap-1 text-white">
        <Icon name={famous.icon} className="w-9 h-9" strokeWidth={1.75} />
        <span className="font-display font-extrabold text-lg tracking-[0.2em] leading-none">
          {famous.initials}
        </span>
      </span>
    </div>
  );
}
