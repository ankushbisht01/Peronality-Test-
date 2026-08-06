import { useState } from "react";
import { QUESTIONS } from "../data/questions.js";
import ProgressBar from "./ProgressBar.jsx";
import Icon from "./Icon.jsx";
import McqQuestion from "./questions/McqQuestion.jsx";
import ImageQuestion from "./questions/ImageQuestion.jsx";
import RankingQuestion from "./questions/RankingQuestion.jsx";
import JigsawQuestion from "./questions/JigsawQuestion.jsx";

const FORMAT_BADGE = {
  mcq: { label: "Choose one", icon: "MousePointerClick" },
  image: { label: "Pick a picture", icon: "Image" },
  ranking: { label: "Rank them", icon: "ArrowUpDown" },
  jigsaw: { label: "Puzzle match", icon: "Puzzle" },
};

const COMPONENTS = {
  mcq: McqQuestion,
  image: ImageQuestion,
  ranking: RankingQuestion,
  jigsaw: JigsawQuestion,
};

export default function Quiz({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const q = QUESTIONS[index];
  const total = QUESTIONS.length;
  const answered = answers[q.id] != null;
  const isLast = index === total - 1;
  const badge = FORMAT_BADGE[q.format];
  const QuestionComponent = COMPONENTS[q.format];

  const setAnswer = (value) =>
    setAnswers((prev) => ({ ...prev, [q.id]: value ?? undefined }));

  const next = () => {
    if (!answered) return;
    if (isLast) onFinish(answers);
    else {
      setIndex(index + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-dvh px-4 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-2xl">
        <ProgressBar current={index + 1} total={total} />

        <div key={q.id} className="mt-6 anim-pop-in">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary-700">
              <Icon name={badge.icon} className="w-3.5 h-3.5" /> {badge.label}
            </span>
            <span className="font-display font-bold text-slate-400 text-sm">
              {q.title}
            </span>
          </div>

          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-800 leading-snug mb-5">
            {q.scenario}
          </h2>

          <QuestionComponent
            key={q.id}
            q={q}
            answer={answers[q.id] ?? null}
            onAnswer={setAnswer}
          />
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => index > 0 && setIndex(index - 1)}
            disabled={index === 0}
            className="inline-flex items-center gap-1.5 rounded-2xl px-5 py-3 font-semibold text-slate-500 hover:bg-slate-100 disabled:opacity-0 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <Icon name="ArrowLeft" className="w-4 h-4" /> Back
          </button>
          <button
            type="button"
            onClick={next}
            disabled={!answered}
            className={`inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 font-display font-bold text-lg transition-all cursor-pointer ${
              answered
                ? "bg-primary-600 text-white shadow-lg shadow-primary-300 hover:bg-primary-700 hover:-translate-y-0.5 active:scale-[0.98]"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            {isLast ? "See my result" : "Next"}
            <Icon name={isLast ? "Sparkles" : "ArrowRight"} className="w-5 h-5" />
          </button>
        </div>

        {!answered && (
          <p className="mt-3 text-center text-xs text-slate-400" aria-live="polite">
            {q.format === "jigsaw"
              ? "Place all four pieces to continue"
              : q.format === "ranking"
                ? "Reorder the cards (or confirm the current order) to continue"
                : "Pick an option to continue"}
          </p>
        )}
      </div>
    </div>
  );
}
