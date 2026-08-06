# Which Personality Are You?

A single-page, game-style MBTI personality assessment built as a **first-lecture icebreaker**
for first-year B.Tech students. 32 scenario questions from hostel life, fests, exams and
road trips — answered by **dragging puzzle pieces, ranking cards, picking pictures and
choose-your-adventure MCQs** — ending in a confetti reveal of the student's 4-letter type
and their celebrity "type-twin".

No backend, no accounts, no data leaves the browser. Deploys anywhere as a static site.

---

## Quick start

Requires Node.js 18+ (LTS recommended).

```bash
npm install
npm run dev        # local dev server (URL printed in the terminal)
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Deploy

The build output (`dist/`) is a plain static site.

**Vercel** — `npx vercel` from the project root (or import the repo at vercel.com).
Framework preset: *Vite*. Build command `npm run build`, output directory `dist`.

**Netlify** — drag the `dist/` folder into app.netlify.com/drop, or connect the repo
with build command `npm run build` and publish directory `dist`.

**GitHub Pages** — build, then publish `dist/` (set Vite `base` in `vite.config.js` if
the site lives under a sub-path).

---

## Project layout

```
src/
  data/questions.js     ← ALL 32 questions, options & trait weights (edit freely)
  data/results.js       ← the 16 type profiles + famous-person matches
  lib/scoring.js        ← trait totals, tie-breaking, type resolution
  lib/icons.js          ← icon registry (lucide-react) referenced by name in data
  components/
    Landing.jsx           landing page (name entry, start)
    Quiz.jsx              progress bar + question flow + Next/Back
    Result.jsx            reveal animation, confetti, share, retake
    TeacherView.jsx       class-wide tally view (open site with  #teacher)
    Avatar.jsx            famous-person portrait (icon avatar or photo)
    SceneTile.jsx         lightweight SVG illustrations for visual questions
    Icon.jsx              renders a registry icon by name
    questions/            one component per format: Mcq / Image / Ranking / Jigsaw
```

**Icons**: all visuals use [lucide](https://lucide.dev) SVG icons — no emojis.
Data files reference icons by name string (e.g. `icon: "Rocket"`). To use a new
icon, import it in `src/lib/icons.js`, add it to the `ICONS` map, then reference
it by name in `questions.js` / `results.js`.

## Editing the question bank (no code changes needed)

Everything lives in `src/data/questions.js`. Four formats:

| format    | student interaction                           | answer shape                | scoring |
|-----------|-----------------------------------------------|-----------------------------|---------|
| `mcq`     | tap one of 4 option cards                     | option id                   | option's `weights`, e.g. `{ E: 2 }` |
| `image`   | tap one of 4 illustrated tiles                | option id                   | option's `weights` |
| `ranking` | drag 4 cards into order                       | array of ids, best first    | 1st = 3 pts, 2nd = 2, 3rd = 1, 4th = 0 → to each option's `side` |
| `jigsaw`  | drag 4 puzzle pieces into 4 labelled slots    | `{ slotId: pieceId }`       | `matrix[slotId][pieceId]` weights per pairing |

Weights may target any trait letter (`E I S N T F J P`) and can mix
(e.g. `{ E: 2, N: 1 }`). Keep 8 questions per dichotomy and 2 per format per
dichotomy if you want the balance preserved. Most jigsaws use the `tierMatrix()`
helper at the top of the file ("love it → +2 own side … reject it → +2 opposite
side"); the two hand-written matrices (`q8`, `q24`) show fully custom pairings.

**Tie-breaking** (in `src/lib/scoring.js`): a tied dichotomy defaults to the
globally more common letter — `I`, `S`, `F`, `J`.

## Editing results & famous matches

`src/data/results.js` holds all 16 profiles: nickname, famous match + bio,
3-paragraph description, strengths, growth areas and engineering-flavoured career
hints. By default each famous person is drawn as a colourful **gradient avatar**
with their signature icon and initials (no licensing worries). To show real photos:

1. Add images under `public/people/` (e.g. `public/people/intj.jpg` — use
   appropriately licensed images).
2. Set `photo: "/people/intj.jpg"` on that type's `famous` entry.
3. Keep the `alt` text accurate. If a photo fails to load, the SVG avatar returns.

---

## Running it as a class activity

1. Deploy once, shorten the URL (or make a QR code) and put it on the first slide.
2. Students play on their phones (~8–10 min). Mention out loud: *no wrong answers*.
3. Big-screen reveal: ask a few volunteers to hit "See my result" on the projector.

### Class-wide aggregate (built in)

Open the deployed site with **`#teacher`** appended (e.g. `https://your-site.app/#teacher`):

- A 4×4 grid of all 16 types with **+ / − counters** — call out "raise your hand if
  you got E-N-F-P!" and tap along, or have students shout their letters as roll call.
- A **live sorted bar chart** (coloured by Analyst / Diplomat / Sentinel / Explorer
  family) updates as you count — great on a projector.
- Counts persist in that browser's localStorage; the **Reset** button clears them
  for the next batch/section.

### Other aggregation ideas

- **WhatsApp poll**: post a 16-option poll in the class group; students vote their type.
- **Google Form** with one dropdown (the 16 types) feeding a Sheet — instant pie
  chart in the Responses tab, and you keep a record across sections.
- **Physical map**: 16 sticky-note zones on the wall; students place their name where
  they landed. Excellent for "find your opposite type and say hi" follow-ups.
- Seed discussion: pair up E-with-I or J-with-P students for the next lab activity
  and ask each pair what surprised them about the other's answers.

---

## Accessibility & design notes

- Every interaction has a **non-drag path**: jigsaw pieces support tap-piece-then-tap-slot
  (keyboard friendly), rankings have ▲/▼ buttons, choices are proper buttons with
  `role="radio"` semantics and visible focus rings.
- Progress bar exposes `role="progressbar"`; image tiles carry meaningful alt text;
  decorative SVGs are `aria-hidden`.
- Honors `prefers-reduced-motion` (no confetti or reveal animation).
- Mobile-first layout; drag-and-drop uses pointer events via dnd-kit so it works with touch.
- Palette: violet primary + amber accent over warm neutrals; Baloo 2 for display
  type, Inter for body.

## A note on MBTI

The result page carries a small disclaimer: MBTI is a fun self-reflection lens and
conversation starter, not a validated psychometric verdict. Recommended framing for
class: *"today you met four letters of yourself"* — then use it to mix groups, not
to label students.

## Tech

Vite · React 19 · Tailwind CSS 4 · dnd-kit (drag & drop) · lucide-react (icons) · canvas-confetti.
All state is client-side React hooks; the only persistence is the teacher tally
(localStorage).
