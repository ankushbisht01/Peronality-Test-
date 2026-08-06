import SceneTile from "../SceneTile.jsx";

export default function ImageQuestion({ q, answer, onAnswer }) {
  return (
    <div role="radiogroup" aria-label={q.scenario} className="grid grid-cols-2 gap-3 sm:gap-4">
      {q.options.map((opt) => {
        const selected = answer === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={opt.alt}
            onClick={() => onAnswer(opt.id)}
            className={`rounded-2xl p-2 pb-3 border-2 transition-all duration-150 active:scale-[0.97] cursor-pointer text-center ${
              selected
                ? "border-primary-500 bg-primary-50 shadow-lg shadow-primary-200/60 -translate-y-0.5"
                : "border-slate-200 bg-white hover:border-primary-300 hover:-translate-y-0.5 hover:shadow-md"
            }`}
          >
            <SceneTile icon={opt.icon} hue={opt.hue} id={`${q.id}-${opt.id}`} />
            <span
              className={`block mt-2 px-1 text-xs sm:text-sm font-semibold leading-snug ${
                selected ? "text-primary-800" : "text-slate-600"
              }`}
            >
              {opt.caption}
            </span>
          </button>
        );
      })}
    </div>
  );
}
