export default function McqQuestion({ q, answer, onAnswer }) {
  return (
    <div role="radiogroup" aria-label={q.scenario} className="grid gap-3">
      {q.options.map((opt, i) => {
        const selected = answer === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onAnswer(opt.id)}
            className={`group text-left rounded-2xl border-2 px-4 py-3.5 sm:px-5 sm:py-4 transition-all duration-150 active:scale-[0.98] cursor-pointer ${
              selected
                ? "border-primary-500 bg-primary-50 shadow-md shadow-primary-200/60"
                : "border-slate-200 bg-white hover:border-primary-300 hover:shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`shrink-0 grid place-items-center w-8 h-8 rounded-xl font-display font-bold text-sm transition-colors ${
                  selected
                    ? "bg-primary-500 text-white"
                    : "bg-primary-100 text-primary-700 group-hover:bg-primary-200"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="font-medium text-slate-700 leading-snug">{opt.text}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
