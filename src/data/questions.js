/**
 * ─────────────────────────────────────────────────────────────────────────────
 * QUESTION BANK — 32 questions, 8 per dichotomy, 4 interactive formats.
 *
 * Edit THIS file to change questions — no component code changes needed.
 *
 * Formats:
 *  "mcq"     → scenario + 4 tappable option cards.
 *              option: { id, text, weights: { E:2 } }
 *  "image"   → scenario + 4 illustrated SVG tiles.
 *              option: { id, caption, icon, alt, hue, weights }
 *  "ranking" → drag 4 cards into priority order (1st…4th).
 *              option: { id, text, side } · scoring: 1st=3, 2nd=2, 3rd=1, 4th=0
 *              points to that option's side.
 *  "jigsaw"  → drag 4 puzzle pieces into 4 labelled slots.
 *              matrix[slotId][pieceId] = weights earned by that pairing.
 *
 * `icon` values are lucide icon names from the registry in src/lib/icons.js.
 *
 * Weights: { E:2 } means "+2 towards Extraversion". Any of E/I/S/N/T/F/J/P.
 * There are no wrong answers — every option simply points somewhere.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const RANK_MULTIPLIERS = [3, 2, 1, 0];

const OPP = { E: "I", I: "E", S: "N", N: "S", T: "F", F: "T", J: "P", P: "J" };

/**
 * Helper for "tier" jigsaws (love it → hate it slots).
 * Slot order must be: [loveIt, likeIt, neutral, notMe].
 * A piece in "loveIt" earns +2 to its side, "likeIt" +1, neutral 0,
 * and "notMe" +2 to the OPPOSITE side (rejecting it is also a signal).
 */
function tierMatrix(slotIds, pieces) {
  const [love, like, meh, nope] = slotIds;
  const m = { [love]: {}, [like]: {}, [meh]: {}, [nope]: {} };
  for (const p of pieces) {
    m[love][p.id] = { [p.side]: 2 };
    m[like][p.id] = { [p.side]: 1 };
    m[meh][p.id] = {};
    m[nope][p.id] = { [OPP[p.side]]: 2 };
  }
  return m;
}

export const QUESTIONS = [
  // ══════════════════ 1 · E/I · MCQ ══════════════════
  {
    id: "q1",
    dichotomy: "EI",
    format: "mcq",
    title: "Intro Night",
    scenario:
      "First night in the hostel. Seniors gather all the freshers in the common room: “Everyone introduces themselves — name, branch, and one fun fact!” You…",
    options: [
      { id: "a", text: "Volunteer to go first — a mic and a crowd? Say less.", weights: { E: 2 } },
      { id: "b", text: "Chat with the people around you till your turn feels natural.", weights: { E: 1 } },
      { id: "c", text: "Quietly prepare two neat lines and deliver them when called.", weights: { I: 1 } },
      { id: "d", text: "Pray time runs out — you'd rather do intros one-on-one later.", weights: { I: 2 } },
    ],
  },

  // ══════════════════ 2 · S/N · IMAGE ══════════════════
  {
    id: "q2",
    dichotomy: "SN",
    format: "image",
    title: "Margin Stories",
    scenario: "Flip open your class notebook. What do the margins actually look like?",
    options: [
      {
        id: "a",
        caption: "Clean bullet lists & numbered steps",
        icon: "ListChecks",
        alt: "A tidy notebook page with neat bullet points and numbered steps",
        hue: "sky",
        weights: { S: 2 },
      },
      {
        id: "b",
        caption: "Step-by-step flowcharts of solved problems",
        icon: "Workflow",
        alt: "A notebook page with careful flowcharts tracing each solution step",
        hue: "teal",
        weights: { S: 1 },
      },
      {
        id: "c",
        caption: "Mind-map webs linking every chapter",
        icon: "Network",
        alt: "A notebook page covered in a web of connected ideas and arrows",
        hue: "violet",
        weights: { N: 2 },
      },
      {
        id: "d",
        caption: "Doodles of inventions & random worlds",
        icon: "Rocket",
        alt: "A notebook margin full of imaginative doodles of rockets and inventions",
        hue: "amber",
        weights: { N: 1 },
      },
    ],
  },

  // ══════════════════ 3 · T/F · RANKING ══════════════════
  {
    id: "q3",
    dichotomy: "TF",
    format: "ranking",
    title: "President Material",
    scenario:
      "Your coding club is electing its next president. Rank what matters MOST to you in a leader (top = matters most).",
    options: [
      { id: "a", text: "Gets things done — a track record of shipped projects", side: "T" },
      { id: "b", text: "Judges every idea purely on merit, zero favourites", side: "T" },
      { id: "c", text: "Genuinely checks on juniors when they're struggling", side: "F" },
      { id: "d", text: "Keeps the whole team bonded and drama-free", side: "F" },
    ],
  },

  // ══════════════════ 4 · J/P · JIGSAW ══════════════════
  {
    id: "q4",
    dichotomy: "JP",
    format: "jigsaw",
    title: "Goa Plan (Finally?)",
    scenario:
      "The legendary first-year Goa trip is ACTUALLY happening. Four planning styles, four boxes — drag each one to how much it sounds like you.",
    slots: [
      { id: "s1", label: "Totally me", icon: "Flame" },
      { id: "s2", label: "Mostly me", icon: "Smile" },
      { id: "s3", label: "Sometimes me", icon: "Meh" },
      { id: "s4", label: "Not me at all", icon: "Ban" },
    ],
    pieces: [
      { id: "p1", label: "Book tickets & rooms TODAY, prices only go up", icon: "Ticket", side: "J" },
      { id: "p2", label: "Make a shared day-wise itinerary sheet", icon: "CalendarRange", side: "J" },
      { id: "p3", label: "Keep whole days deliberately unplanned", icon: "Waves", side: "P" },
      { id: "p4", label: "Decide everything on the spot, by mood", icon: "Shuffle", side: "P" },
    ],
    get matrix() {
      return tierMatrix(["s1", "s2", "s3", "s4"], this.pieces);
    },
  },

  // ══════════════════ 5 · S/N · MCQ ══════════════════
  {
    id: "q5",
    dichotomy: "SN",
    format: "mcq",
    title: "The Click Moment",
    scenario:
      "The professor introduces a brand-new algorithm. It finally *clicks* for you when…",
    options: [
      { id: "a", text: "They trace a worked example on the board, number by number.", weights: { S: 2 } },
      { id: "b", text: "You run the code yourself and watch each step execute.", weights: { S: 1 } },
      { id: "c", text: "You get the big picture — why it exists and where it leads.", weights: { N: 2 } },
      { id: "d", text: "They drop one killer real-world analogy.", weights: { N: 1 } },
    ],
  },

  // ══════════════════ 6 · E/I · IMAGE ══════════════════
  {
    id: "q6",
    dichotomy: "EI",
    format: "image",
    title: "Recharge Mode",
    scenario:
      "Last exam of the week is done. Your battery is at 4%. Which evening actually recharges you?",
    options: [
      {
        id: "a",
        caption: "Canteen table takeover with the whole floor",
        icon: "PartyPopper",
        alt: "A big lively canteen table crowded with friends celebrating",
        hue: "amber",
        weights: { E: 2 },
      },
      {
        id: "b",
        caption: "Street-food walk with three close friends",
        icon: "UtensilsCrossed",
        alt: "A small group of friends walking between street food stalls",
        hue: "rose",
        weights: { E: 1 },
      },
      {
        id: "c",
        caption: "One-on-one chai and a deep conversation",
        icon: "Coffee",
        alt: "Two friends sharing chai and a quiet deep conversation",
        hue: "teal",
        weights: { I: 1 },
      },
      {
        id: "d",
        caption: "Headphones, balcony, zero humans",
        icon: "Headphones",
        alt: "One person alone on a balcony at dusk wearing headphones",
        hue: "violet",
        weights: { I: 2 },
      },
    ],
  },

  // ══════════════════ 7 · J/P · RANKING ══════════════════
  {
    id: "q7",
    dichotomy: "JP",
    format: "ranking",
    title: "Exam Week Opens",
    scenario:
      "Exam week starts Monday. It's Friday evening. Rank these moves in the order you'd ACTUALLY do them.",
    options: [
      { id: "a", text: "Draw up a day-by-day revision timetable first", side: "J" },
      { id: "b", text: "Update the syllabus tracker and tick off what's done", side: "J" },
      { id: "c", text: "Just start with whichever subject calls to you", side: "P" },
      { id: "d", text: "Keep evenings open — the plan will reveal itself", side: "P" },
    ],
  },

  // ══════════════════ 8 · T/F · JIGSAW ══════════════════
  {
    id: "q8",
    dichotomy: "TF",
    format: "jigsaw",
    title: "Friend Emergency Hotline",
    scenario:
      "Four friends message you the same evening, each with a crisis. Match your go-to response to each friend. (Every response fits somewhere — where YOU put it is the story.)",
    slots: [
      { id: "s1", label: "Just got dumped", icon: "HeartCrack" },
      { id: "s2", label: "Big fight with parents", icon: "Home" },
      { id: "s3", label: "Bombed a class test", icon: "TrendingDown" },
      { id: "s4", label: "Lost their wallet", icon: "Wallet" },
    ],
    pieces: [
      { id: "p1", label: "Build them a fix-it action plan", icon: "ListTodo" },
      { id: "p2", label: "Give an honest, logical analysis", icon: "Search" },
      { id: "p3", label: "Sit with them and just listen", icon: "Ear" },
      { id: "p4", label: "Drag them out for chai & distraction", icon: "Coffee" },
    ],
    // Emotional crises (s1, s2): choosing logic there is a strong T signal.
    // Practical crises (s3, s4): choosing comfort there is a strong F signal.
    matrix: {
      s1: { p1: { T: 2 }, p2: { T: 2 }, p3: { F: 2 }, p4: { F: 1 } },
      s2: { p1: { T: 2 }, p2: { T: 2 }, p3: { F: 2 }, p4: { F: 1 } },
      s3: { p1: { T: 1 }, p2: { T: 1 }, p3: { F: 1 }, p4: { F: 2 } },
      s4: { p1: { T: 1 }, p2: { T: 1 }, p3: { F: 1 }, p4: { F: 2 } },
    },
  },

  // ══════════════════ 9 · J/P · MCQ ══════════════════
  {
    id: "q9",
    dichotomy: "JP",
    format: "mcq",
    title: "Eight Whole Weeks",
    scenario:
      "Semester project assigned today. Deadline: 8 weeks away. Your honest first move is…",
    options: [
      { id: "a", text: "Break it into weekly milestones tonight — with buffer weeks.", weights: { J: 2 } },
      { id: "b", text: "Set up the group and book the first planning meet for tomorrow.", weights: { J: 1 } },
      { id: "c", text: "Let it simmer. Good ideas need wandering time before plans.", weights: { P: 1 } },
      { id: "d", text: "Honestly? Week-6 me will handle it, and brilliantly.", weights: { P: 2 } },
    ],
  },

  // ══════════════════ 10 · T/F · IMAGE ══════════════════
  {
    id: "q10",
    dichotomy: "TF",
    format: "image",
    title: "The Logo",
    scenario:
      "Your best friend proudly reveals the logo for their startup idea. It's… not great. Your instant reaction:",
    options: [
      {
        id: "a",
        caption: "Marker out: “Okay, here are five fixes.”",
        icon: "PenLine",
        alt: "A person marking up a logo design with direct corrections",
        hue: "sky",
        weights: { T: 2 },
      },
      {
        id: "b",
        caption: "Pull up examples: “Compare yours with these.”",
        icon: "ChartColumn",
        alt: "A laptop screen comparing several professional logo examples",
        hue: "teal",
        weights: { T: 1 },
      },
      {
        id: "c",
        caption: "Ask the story behind it before any verdict",
        icon: "MessageCircle",
        alt: "Two friends talking, one listening closely to the story behind the design",
        hue: "rose",
        weights: { F: 2 },
      },
      {
        id: "d",
        caption: "Lead with what genuinely works, nudge gently after",
        icon: "Sprout",
        alt: "A friend pointing out the good parts of a design encouragingly",
        hue: "amber",
        weights: { F: 1 },
      },
    ],
  },

  // ══════════════════ 11 · E/I · RANKING ══════════════════
  {
    id: "q11",
    dichotomy: "EI",
    format: "ranking",
    title: "Tech Fest Weekend",
    scenario:
      "It's the college tech fest and you can only fit four things in. Rank them by what you'd run to FIRST.",
    options: [
      { id: "a", text: "Volunteer at the registration desk — meet literally everyone", side: "E" },
      { id: "b", text: "Front row at the pro-show with the whole gang", side: "E" },
      { id: "c", text: "Backstage tech crew — lights, sound, no spotlight", side: "I" },
      { id: "d", text: "Skip a slot to quietly sketch your own project idea", side: "I" },
    ],
  },

  // ══════════════════ 12 · S/N · JIGSAW ══════════════════
  {
    id: "q12",
    dichotomy: "SN",
    format: "jigsaw",
    title: "Operation: Surprise Birthday",
    scenario:
      "You're throwing a surprise birthday for your best friend. Four jobs need owners. Drag each job to how you'd honestly respond to it.",
    slots: [
      { id: "s1", label: "I'd OWN this", icon: "Hand" },
      { id: "s2", label: "I'd happily help", icon: "Handshake" },
      { id: "s3", label: "I'd advise from the side", icon: "Glasses" },
      { id: "s4", label: "I'd quietly avoid this", icon: "EyeOff" },
    ],
    pieces: [
      { id: "p1", label: "Budget, cake order & guest headcount", icon: "Calculator", side: "S" },
      { id: "p2", label: "Minute-by-minute schedule for the big day", icon: "Timer", side: "S" },
      { id: "p3", label: "Invent a treasure-hunt storyline for the gift", icon: "Map", side: "N" },
      { id: "p4", label: "Dream up a perfect emotional plot-twist ending", icon: "Clapperboard", side: "N" },
    ],
    get matrix() {
      return tierMatrix(["s1", "s2", "s3", "s4"], this.pieces);
    },
  },

  // ══════════════════ 13 · T/F · MCQ ══════════════════
  {
    id: "q13",
    dichotomy: "TF",
    format: "mcq",
    title: "The 11 PM Call",
    scenario:
      "Your closest friend calls at 11 PM — their exam went badly and their voice is shaking. Your first response:",
    options: [
      { id: "a", text: "Help them figure out exactly what went wrong, step by step.", weights: { T: 2 } },
      { id: "b", text: "Zoom out with facts: one paper has never sunk a career.", weights: { T: 1 } },
      { id: "c", text: "Say almost nothing. Stay on the line. Just listen.", weights: { F: 2 } },
      { id: "d", text: "Tell them about the time you bombed one even worse.", weights: { F: 1 } },
    ],
  },

  // ══════════════════ 14 · J/P · IMAGE ══════════════════
  {
    id: "q14",
    dichotomy: "JP",
    format: "image",
    title: "Desktop Reveal",
    scenario: "Screen-share roulette: your laptop desktop appears on the projector. What does the class see?",
    options: [
      {
        id: "a",
        caption: "Folders by semester → subject → sorted",
        icon: "Folders",
        alt: "A perfectly organised desktop with labelled folders in a grid",
        hue: "sky",
        weights: { J: 2 },
      },
      {
        id: "b",
        caption: "Calendar wallpaper, deadlines colour-coded",
        icon: "CalendarDays",
        alt: "A desktop with a calendar wallpaper and colour-coded deadlines",
        hue: "teal",
        weights: { J: 1 },
      },
      {
        id: "c",
        caption: "47 files everywhere — but you know each one",
        icon: "Tornado",
        alt: "A desktop scattered with dozens of files placed seemingly at random",
        hue: "amber",
        weights: { P: 2 },
      },
      {
        id: "d",
        caption: "Five half-finished side projects, all open",
        icon: "FlaskConical",
        alt: "A desktop with many open windows of different unfinished projects",
        hue: "violet",
        weights: { P: 1 },
      },
    ],
  },

  // ══════════════════ 15 · S/N · RANKING ══════════════════
  {
    id: "q15",
    dichotomy: "SN",
    format: "ranking",
    title: "Pick Your Hackathon Squad",
    scenario:
      "Four teams pitch you to join them for the 24-hour hackathon. Rank what convinces you most (top = most convincing).",
    options: [
      { id: "a", text: "They already have a working prototype to demo", side: "S" },
      { id: "b", text: "They show a clear, step-by-step build plan", side: "S" },
      { id: "c", text: "They paint a “this could change everything” vision", side: "N" },
      { id: "d", text: "They're using a technology nobody's touched yet", side: "N" },
    ],
  },

  // ══════════════════ 16 · E/I · JIGSAW ══════════════════
  {
    id: "q16",
    dichotomy: "EI",
    format: "jigsaw",
    title: "Freshers' Week Lineup",
    scenario:
      "Freshers' week drops four events on the same evening. Drag each event into your honest tier list.",
    slots: [
      { id: "s1", label: "Front row, going first!", icon: "Flame" },
      { id: "s2", label: "Will happily tag along", icon: "Smile" },
      { id: "s3", label: "Only if friends drag me", icon: "Meh" },
      { id: "s4", label: "Sneaking out of this one", icon: "DoorOpen" },
    ],
    pieces: [
      { id: "p1", label: "Open-mic & DJ night", icon: "Disc3", side: "E" },
      { id: "p2", label: "Speed-friending mixer", icon: "Zap", side: "E" },
      { id: "p3", label: "Quiet board-games corner", icon: "Dice5", side: "I" },
      { id: "p4", label: "Solo campus photo-walk", icon: "Camera", side: "I" },
    ],
    get matrix() {
      return tierMatrix(["s1", "s2", "s3", "s4"], this.pieces);
    },
  },

  // ══════════════════ 17 · S/N · MCQ ══════════════════
  {
    id: "q17",
    dichotomy: "SN",
    format: "mcq",
    title: "Elective Shopping",
    scenario:
      "Elective registration opens in 10 minutes. Everyone's arguing in the group chat. What actually decides YOUR pick?",
    options: [
      { id: "a", text: "Great notes, clear labs, proven scoring pattern. Done.", weights: { S: 2 } },
      { id: "b", text: "Hands-on skills I can directly use in an internship.", weights: { S: 1 } },
      { id: "c", text: "The syllabus sounds fascinating — even if it's abstract.", weights: { N: 2 } },
      { id: "d", text: "The prof is famous for wild tangents and big ideas.", weights: { N: 1 } },
    ],
  },

  // ══════════════════ 18 · E/I · IMAGE ══════════════════
  {
    id: "q18",
    dichotomy: "EI",
    format: "image",
    title: "Study Habitat",
    scenario: "Mid-sems are close. Where does your best studying genuinely happen?",
    options: [
      {
        id: "a",
        caption: "Whiteboard huddle — six people, loud debates",
        icon: "Presentation",
        alt: "A group of six students debating around a whiteboard",
        hue: "amber",
        weights: { E: 2 },
      },
      {
        id: "b",
        caption: "Pair study — explaining topics to each other",
        icon: "Users",
        alt: "Two students teaching each other across a table",
        hue: "teal",
        weights: { E: 1 },
      },
      {
        id: "c",
        caption: "Same room as friends, but headphones on",
        icon: "Headset",
        alt: "Students in the same room studying separately with headphones",
        hue: "sky",
        weights: { I: 1 },
      },
      {
        id: "d",
        caption: "Solo library cubicle, phone on DND",
        icon: "Library",
        alt: "One student alone in a quiet library cubicle, deep in focus",
        hue: "violet",
        weights: { I: 2 },
      },
    ],
  },

  // ══════════════════ 19 · T/F · RANKING ══════════════════
  {
    id: "q19",
    dichotomy: "TF",
    format: "ranking",
    title: "Startup Meltdown",
    scenario:
      "You and three friends run a tiny startup. A brutal week: deadline, bugs, and two co-founders not talking to each other. Rank what you'd protect FIRST.",
    options: [
      { id: "a", text: "The launch deadline — we ship no matter what", side: "T" },
      { id: "b", text: "The quality of the build — no broken product goes out", side: "T" },
      { id: "c", text: "The friendship behind the startup", side: "F" },
      { id: "d", text: "Everyone feeling genuinely heard before we move on", side: "F" },
    ],
  },

  // ══════════════════ 20 · J/P · JIGSAW ══════════════════
  {
    id: "q20",
    dichotomy: "JP",
    format: "jigsaw",
    title: "Dream Startup Culture",
    scenario:
      "Ten years later, you're founding your dream startup. Drag each culture rule onto the wall where it belongs.",
    slots: [
      { id: "s1", label: "Core value on the wall", icon: "Trophy" },
      { id: "s2", label: "Definitely important", icon: "Star" },
      { id: "s3", label: "Nice to have", icon: "Smile" },
      { id: "s4", label: "Not our vibe", icon: "Ban" },
    ],
    pieces: [
      { id: "p1", label: "Crisp deadlines & sprint boards", icon: "CalendarClock", side: "J" },
      { id: "p2", label: "Clear roles — one owner for everything", icon: "Compass", side: "J" },
      { id: "p3", label: "Pivot the plan whenever it needs it", icon: "RefreshCw", side: "P" },
      { id: "p4", label: "Work when inspiration hits, not by clock", icon: "Moon", side: "P" },
    ],
    get matrix() {
      return tierMatrix(["s1", "s2", "s3", "s4"], this.pieces);
    },
  },

  // ══════════════════ 21 · E/I · MCQ ══════════════════
  {
    id: "q21",
    dichotomy: "EI",
    format: "mcq",
    title: "Open House Hero",
    scenario:
      "Your coding club's project got selected for the college open house. Someone has to present it to visitors all afternoon. You…",
    options: [
      { id: "a", text: "Grab it. Presenting our work to a crowd sounds like fun.", weights: { E: 2 } },
      { id: "b", text: "Co-present with a friend — we'll riff off each other.", weights: { E: 1 } },
      { id: "c", text: "Make the demo rock-solid so someone else can talk.", weights: { I: 1 } },
      { id: "d", text: "Write the script and slides — powering it from backstage.", weights: { I: 2 } },
    ],
  },

  // ══════════════════ 22 · S/N · IMAGE ══════════════════
  {
    id: "q22",
    dichotomy: "SN",
    format: "image",
    title: "Sunday Hobby",
    scenario: "A rare free Sunday and zero deadlines. Which of these are you happily lost in?",
    options: [
      {
        id: "a",
        caption: "Building a model kit, manual open beside you",
        icon: "Wrench",
        alt: "A desk with a half-built model kit and its instruction manual",
        hue: "sky",
        weights: { S: 2 },
      },
      {
        id: "b",
        caption: "Perfecting a family recipe from memory",
        icon: "CookingPot",
        alt: "A steaming pot on a stove, cooked from a well-loved family recipe",
        hue: "amber",
        weights: { S: 1 },
      },
      {
        id: "c",
        caption: "Writing a sci-fi story set in 2200",
        icon: "Orbit",
        alt: "A notebook and laptop with a science fiction story in progress",
        hue: "violet",
        weights: { N: 2 },
      },
      {
        id: "d",
        caption: "Inventing house rules for a brand-new game",
        icon: "Dices",
        alt: "Friends around a table inventing rules for a homemade game",
        hue: "teal",
        weights: { N: 1 },
      },
    ],
  },

  // ══════════════════ 23 · J/P · RANKING ══════════════════
  {
    id: "q23",
    dichotomy: "JP",
    format: "ranking",
    title: "The Free Sunday",
    scenario:
      "Sunday morning, no plans, no pending panic. Rank how your day ACTUALLY unfolds (top = first instinct).",
    options: [
      { id: "a", text: "Plan the whole day over breakfast", side: "J" },
      { id: "b", text: "Clear pending chores first, then relax guilt-free", side: "J" },
      { id: "c", text: "Wait and see what the group chat decides", side: "P" },
      { id: "d", text: "Wander towards the canteen and follow the day", side: "P" },
    ],
  },

  // ══════════════════ 24 · T/F · JIGSAW ══════════════════
  {
    id: "q24",
    dichotomy: "TF",
    format: "jigsaw",
    title: "The Code Review",
    scenario:
      "A first-year junior submits their first-ever pull request. It has real bugs. Build your review by dragging each comment style into a section. Where you OPEN says a lot.",
    slots: [
      { id: "s1", label: "Opening line", icon: "Flag" },
      { id: "s2", label: "The bug section", icon: "Bug" },
      { id: "s3", label: "The suggestions", icon: "Lightbulb" },
      { id: "s4", label: "The sign-off", icon: "Signature" },
    ],
    pieces: [
      { id: "p1", label: "Point straight at the biggest bug", icon: "Target" },
      { id: "p2", label: "Cite the style guide & standards", icon: "Ruler" },
      { id: "p3", label: "Call out what they genuinely did well", icon: "Sparkles" },
      { id: "p4", label: "An encouraging personal note", icon: "Heart" },
    ],
    // The opening line and sign-off are the most diagnostic positions.
    matrix: {
      s1: { p1: { T: 2 }, p2: { T: 2 }, p3: { F: 2 }, p4: { F: 2 } },
      s2: { p1: { T: 1 }, p2: { T: 1 }, p3: { F: 1 }, p4: { F: 1 } },
      s3: { p1: { T: 1 }, p2: { T: 1 }, p3: { F: 1 }, p4: { F: 1 } },
      s4: { p1: { T: 2 }, p2: { T: 2 }, p3: { F: 1 }, p4: { F: 1 } },
    },
  },

  // ══════════════════ 25 · J/P · MCQ ══════════════════
  {
    id: "q25",
    dichotomy: "JP",
    format: "mcq",
    title: "Deadline Extended!",
    scenario:
      "Plot twist: the fest committee just extended your submission deadline by a full week. Your honest inner reaction:",
    options: [
      { id: "a", text: "Doesn't change anything — I'm finishing on my original schedule.", weights: { J: 2 } },
      { id: "b", text: "Nice — let me re-spread the plan neatly across the extra days.", weights: { J: 1 } },
      { id: "c", text: "More room to explore that better idea I shelved!", weights: { P: 1 } },
      { id: "d", text: "Relief. The real sprint now starts a week later.", weights: { P: 2 } },
    ],
  },

  // ══════════════════ 26 · E/I · RANKING ══════════════════
  {
    id: "q26",
    dichotomy: "EI",
    format: "ranking",
    title: "Road Trip Reel",
    scenario:
      "Semester-break road trip with the gang. Rank these moments by how much you'd love them (top = your highlight).",
    options: [
      { id: "a", text: "Leading antakshari from the back seat", side: "E" },
      { id: "b", text: "Befriending total strangers at the dhaba stop", side: "E" },
      { id: "c", text: "Window seat, playlist on, fields blurring past", side: "I" },
      { id: "d", text: "Quiet stargazing once everyone else is asleep", side: "I" },
    ],
  },

  // ══════════════════ 27 · T/F · MCQ ══════════════════
  {
    id: "q27",
    dichotomy: "TF",
    format: "mcq",
    title: "Ghosted",
    scenario:
      "Your group-project partner goes completely silent TWO days before submission. Not seen since Tuesday. You…",
    options: [
      { id: "a", text: "Reassign their tasks and update the prof with the facts.", weights: { T: 2 } },
      { id: "b", text: "Finish it solo tonight. The accountability talk comes later.", weights: { T: 1 } },
      { id: "c", text: "Call them first — something might genuinely be wrong.", weights: { F: 2 } },
      { id: "d", text: "Quietly cover for them, then check in gently afterwards.", weights: { F: 1 } },
    ],
  },

  // ══════════════════ 28 · S/N · JIGSAW ══════════════════
  {
    id: "q28",
    dichotomy: "SN",
    format: "jigsaw",
    title: "The Fest Stall",
    scenario:
      "Your class is running a stall at the cultural fest. Four jobs are up for grabs — drag each one to your honest level of ownership.",
    slots: [
      { id: "s1", label: "My baby — I own it", icon: "Crown" },
      { id: "s2", label: "Co-pilot on this", icon: "Handshake" },
      { id: "s3", label: "Will review a draft", icon: "FileText" },
      { id: "s4", label: "Delegating. Fully.", icon: "Send" },
    ],
    pieces: [
      { id: "p1", label: "Stock list, pricing & the change box", icon: "Coins", side: "S" },
      { id: "p2", label: "Counter layout & queue flow design", icon: "ClipboardList", side: "S" },
      { id: "p3", label: "An out-there theme story for the stall", icon: "Tent", side: "N" },
      { id: "p4", label: "A futuristic gimmick nobody's seen before", icon: "Gem", side: "N" },
    ],
    get matrix() {
      return tierMatrix(["s1", "s2", "s3", "s4"], this.pieces);
    },
  },

  // ══════════════════ 29 · T/F · IMAGE ══════════════════
  {
    id: "q29",
    dichotomy: "TF",
    format: "image",
    title: "Devil's Advocate",
    scenario:
      "Debate club assigns you a motion you personally disagree with. Which face are you making?",
    options: [
      {
        id: "a",
        caption: "Game on — arguing any side sharpens me",
        icon: "Swords",
        alt: "A confident debater relishing the challenge of arguing any side",
        hue: "sky",
        weights: { T: 2 },
      },
      {
        id: "b",
        caption: "I'll win it on pure evidence, feelings aside",
        icon: "Scale",
        alt: "A speaker calmly presenting a stack of evidence",
        hue: "teal",
        weights: { T: 1 },
      },
      {
        id: "c",
        caption: "It genuinely bothers me — feels dishonest",
        icon: "HeartCrack",
        alt: "A thoughtful person visibly uncomfortable arguing against their beliefs",
        hue: "violet",
        weights: { F: 2 },
      },
      {
        id: "d",
        caption: "I'll reframe it to an angle I can believe in",
        icon: "Bird",
        alt: "A speaker finding a sincere human angle within the assigned motion",
        hue: "rose",
        weights: { F: 1 },
      },
    ],
  },

  // ══════════════════ 30 · S/N · RANKING ══════════════════
  {
    id: "q30",
    dichotomy: "SN",
    format: "ranking",
    title: "Lost on the Trek",
    scenario:
      "Weekend trek. The trail markers have vanished and the sun is dropping. Rank your instincts in the order you'd trust them.",
    options: [
      { id: "a", text: "Retrace our exact steps back to the last marker", side: "S" },
      { id: "b", text: "Match visible landmarks against the offline map", side: "S" },
      { id: "c", text: "Follow a strong hunch about where the trail should go", side: "N" },
      { id: "d", text: "Work out the pattern in how the paths have branched", side: "N" },
    ],
  },

  // ══════════════════ 31 · J/P · IMAGE ══════════════════
  {
    id: "q31",
    dichotomy: "JP",
    format: "image",
    title: "Going Home",
    scenario: "Semester's over — you're heading home tomorrow. What does packing look like tonight?",
    options: [
      {
        id: "a",
        caption: "Packed two days ago, checklist fully ticked",
        icon: "ClipboardCheck",
        alt: "A neatly packed suitcase beside a completed checklist",
        hue: "teal",
        weights: { J: 2 },
      },
      {
        id: "b",
        caption: "Essentials list + packing cubes, done calmly",
        icon: "Luggage",
        alt: "A suitcase being packed methodically with labelled packing cubes",
        hue: "sky",
        weights: { J: 1 },
      },
      {
        id: "c",
        caption: "Night-before blitz with the playlist blasting",
        icon: "Music",
        alt: "A student energetically packing late at night with music on",
        hue: "amber",
        weights: { P: 1 },
      },
      {
        id: "d",
        caption: "Stuffing the bag while the cab waits outside",
        icon: "AlarmClock",
        alt: "A student frantically stuffing clothes into a bag as a cab waits",
        hue: "rose",
        weights: { P: 2 },
      },
    ],
  },

  // ══════════════════ 32 · E/I · JIGSAW ══════════════════
  {
    id: "q32",
    dichotomy: "EI",
    format: "jigsaw",
    title: "Fest Duty Draft",
    scenario:
      "Fest committee is assigning duties and you get to choose. Drag each duty into your honest tier list.",
    slots: [
      { id: "s1", label: "Dream duty", icon: "Sparkles" },
      { id: "s2", label: "Sounds fun", icon: "SmilePlus" },
      { id: "s3", label: "Meh, okay", icon: "Meh" },
      { id: "s4", label: "Trading this away", icon: "Repeat" },
    ],
    pieces: [
      { id: "p1", label: "Stage anchor with the mic", icon: "Mic", side: "E" },
      { id: "p2", label: "Crowd hype & flash-mob lead", icon: "Megaphone", side: "E" },
      { id: "p3", label: "Solo poster & reel designer", icon: "Palette", side: "I" },
      { id: "p4", label: "Backstage control-room operator", icon: "Settings2", side: "I" },
    ],
    get matrix() {
      return tierMatrix(["s1", "s2", "s3", "s4"], this.pieces);
    },
  },
];
