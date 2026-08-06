import { QUESTIONS, RANK_MULTIPLIERS } from "../data/questions.js";

/**
 * Ties default to the statistically more common side of each pair
 * (I, S, F, J per global distribution surveys).
 */
const TIE_DEFAULTS = { EI: "I", SN: "S", TF: "F", JP: "J" };
const PAIRS = { EI: ["E", "I"], SN: ["S", "N"], TF: ["T", "F"], JP: ["J", "P"] };

function addWeights(totals, weights) {
  if (!weights) return;
  for (const [trait, pts] of Object.entries(weights)) {
    totals[trait] = (totals[trait] || 0) + pts;
  }
}

/**
 * answers: { [questionId]: answer }
 *   mcq/image → optionId (string)
 *   ranking   → array of optionIds, best-first
 *   jigsaw    → { [slotId]: pieceId }
 * Returns { type, totals, letters: [{pair, winner, pct}] }
 */
export function scoreAnswers(answers) {
  const totals = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const q of QUESTIONS) {
    const a = answers[q.id];
    if (a == null) continue;

    if (q.format === "mcq" || q.format === "image") {
      const opt = q.options.find((o) => o.id === a);
      addWeights(totals, opt?.weights);
    } else if (q.format === "ranking") {
      a.forEach((optId, idx) => {
        const opt = q.options.find((o) => o.id === optId);
        if (opt) totals[opt.side] += RANK_MULTIPLIERS[idx] ?? 0;
      });
    } else if (q.format === "jigsaw") {
      for (const [slotId, pieceId] of Object.entries(a)) {
        addWeights(totals, q.matrix?.[slotId]?.[pieceId]);
      }
    }
  }

  const letters = Object.entries(PAIRS).map(([pair, [a, b]]) => {
    const winner =
      totals[a] > totals[b] ? a : totals[b] > totals[a] ? b : TIE_DEFAULTS[pair];
    const sum = totals[a] + totals[b];
    const pct = sum === 0 ? 50 : Math.round((totals[winner] / sum) * 100);
    return { pair, a, b, winner, pct, scoreA: totals[a], scoreB: totals[b] };
  });

  return { type: letters.map((l) => l.winner).join(""), totals, letters };
}

export function isValidType(str) {
  return /^[EI][SN][TF][JP]$/.test(str || "");
}
