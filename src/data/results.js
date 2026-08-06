/**
 * ─────────────────────────────────────────────────────────────────────────────
 * RESULT DATA — the 16 MBTI types.
 *
 * Edit THIS file to change type descriptions or famous-person matches.
 *
 * famous.photo: null → a colourful SVG avatar with initials is shown.
 * To use a real photo, drop an image in /public/people/ and set e.g.
 *   photo: "/people/intj.jpg"
 * (keep the alt text accurate!)
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const GROUPS = {
  analyst: { label: "Analyst", color: "violet" },
  diplomat: { label: "Diplomat", color: "emerald" },
  sentinel: { label: "Sentinel", color: "sky" },
  explorer: { label: "Explorer", color: "amber" },
};

export const RESULTS = {
  INTJ: {
    code: "INTJ",
    nickname: "The Architect",
    group: "analyst",
    famous: {
      name: "Elon Musk",
      tag: "Engineer & entrepreneur — SpaceX, Tesla",
      icon: "Rocket",
      initials: "EM",
      photo: null,
      alt: "Portrait avatar representing Elon Musk",
      bio: "Sketches absurdly ambitious blueprints — reusable rockets, electric cars — then quietly grinds until reality gives in. Classic INTJ: a private master plan, executed in public.",
    },
    summary: [
      "You're the person with a 10-year plan and a backup plan for the backup plan. INTJs see systems everywhere — in code, in campus politics, in the canteen queue — and can't resist redesigning them to work better. You'd rather be effective than popular, though you're quietly pleased when you're both.",
      "In group projects you're the strategist: you say little in the first meeting, then show up with an architecture diagram that settles every argument. Small talk drains you; a real problem lights you up.",
      "People sometimes read your independence as aloofness. It isn't — it's focus. The friends who make it into your inner circle discover fierce loyalty and startlingly honest advice.",
    ],
    strengths: ["Long-range strategic thinking", "Independent and self-driven", "Ruthlessly high standards", "Turns vague ideas into working systems"],
    growth: ["Let teammates see the plan before it's perfect", "Practise patience with 'obvious' questions", "Schedule people time — connection needs reps too"],
    careers: ["Systems & software architecture", "AI / ML research", "Quantitative finance", "Chip / hardware design", "Deep-tech founder"],
  },

  INTP: {
    code: "INTP",
    nickname: "The Logician",
    group: "analyst",
    famous: {
      name: "Albert Einstein",
      tag: "Theoretical physicist",
      icon: "Brain",
      initials: "AE",
      photo: null,
      alt: "Portrait avatar representing Albert Einstein",
      bio: "Daydreamed his way to relativity by chasing thought experiments everyone else dismissed. The patron saint of 'wait, but why does it work that way?'",
    },
    summary: [
      "Your brain is a background process that never terminates. INTPs ask the questions nobody else thought to ask — usually at 2 AM, usually about something with no exam relevance whatsoever, and occasionally it turns out to be the key to everything.",
      "You learn by pulling ideas apart. Lectures that only state the formula frustrate you; you want the derivation, the edge cases, and the one weird counter-example. Debugging feels less like a chore and more like a detective story.",
      "Deadlines and paperwork are your natural predators. But hand you an unsolved, genuinely interesting problem and you'll out-focus everyone on campus.",
    ],
    strengths: ["Original, first-principles thinking", "Spots logical flaws instantly", "Deep focus on hard problems", "Endlessly curious"],
    growth: ["Ship the 80% version — perfection can iterate", "Share half-formed ideas out loud", "Track deadlines somewhere outside your head"],
    careers: ["Research & academia", "Algorithm / core systems engineering", "Data science", "Compiler & language design", "Open-source development"],
  },

  ENTJ: {
    code: "ENTJ",
    nickname: "The Commander",
    group: "analyst",
    famous: {
      name: "Steve Jobs",
      tag: "Co-founder, Apple",
      icon: "Smartphone",
      initials: "SJ",
      photo: null,
      alt: "Portrait avatar representing Steve Jobs",
      bio: "Willed entire industries into new shapes through sheer clarity of vision and refusal to compromise. ENTJ energy: 'this is where we're going — keep up.'",
    },
    summary: [
      "When a group project is drifting, you can physically feel it — and within ten minutes you've assigned tasks, set a deadline, and made the group chat useful again. ENTJs don't wait for someone to take charge; a leaderless room is simply a vacancy.",
      "You think in goals and milestones, argue hard and without grudges, and respect people who push back with logic. Efficiency isn't a preference for you, it's a moral position.",
      "Your challenge is remembering that not everyone processes at your speed — and that morale is also a deliverable. A Commander who learns warmth becomes genuinely unstoppable.",
    ],
    strengths: ["Natural leadership under pressure", "Decisive and goal-locked", "Brutal clarity in planning", "Raises the ambition of every team they join"],
    growth: ["Ask before assigning — buy-in beats orders", "Make room for slower, quieter voices", "Rest is not a weakness; burnout is a bug"],
    careers: ["Tech lead / engineering management", "Startup founder or CEO track", "Product management", "Consulting", "Operations & strategy"],
  },

  ENTP: {
    code: "ENTP",
    nickname: "The Debater",
    group: "analyst",
    famous: {
      name: "Thomas Edison",
      tag: "Inventor — 1,093 patents",
      icon: "Lightbulb",
      initials: "TE",
      photo: null,
      alt: "Portrait avatar representing Thomas Edison",
      bio: "Treated failure as a data point ('10,000 ways that won't work') and turned relentless experimentation into the modern R&D lab. Peak ENTP: argue it, test it, reinvent it.",
    },
    summary: [
      "You've never met an assumption you didn't want to poke. ENTPs play devil's advocate for sport, flip problems upside down to see what falls out, and generate ten ideas in the time it takes most people to evaluate one.",
      "Hackathons were basically invented for you: a fresh problem, a ticking clock, an audience to pitch to, and permission to improvise. You're at your best at the start of things — the zero-to-one phase where the rules haven't been written yet.",
      "The follow-through is where you'll have to fight yourself. Idea #11 will always look shinier than finishing idea #4. Pair with a finisher and you're lethal.",
    ],
    strengths: ["Rapid-fire idea generation", "Fearless in debate and pitching", "Adapts instantly when plans break", "Connects ideas across unrelated fields"],
    growth: ["Finish before you fork", "Debate ideas, not people — check the tone", "Boring details decide whether brilliant ideas ship"],
    careers: ["Startup founder", "Product & growth engineering", "Developer relations", "Innovation / R&D roles", "Tech consulting"],
  },

  INFJ: {
    code: "INFJ",
    nickname: "The Advocate",
    group: "diplomat",
    famous: {
      name: "Dr. A.P.J. Abdul Kalam",
      tag: "Scientist & 11th President of India",
      icon: "Satellite",
      initials: "AK",
      photo: null,
      alt: "Portrait avatar representing Dr. A.P.J. Abdul Kalam",
      bio: "The 'Missile Man' who dreamed for an entire nation, taught till his final breath, and led with quiet moral force. INFJ to the core: vision in service of people.",
    },
    summary: [
      "You feel like a quiet person with a loud purpose. INFJs run deep — you read rooms, remember what people said three weeks ago, and privately hold a vision of how things *should* be that you're steadily working towards.",
      "In teams you're the conscience and the glue: the one who notices a teammate silently drowning, and also the one asking 'but is this project actually worth doing?' You'd rather do one meaningful thing than five impressive ones.",
      "Because you give so much and say so little about your own needs, burnout sneaks up on you. Your vision matters — protect the visionary too.",
    ],
    strengths: ["Deep insight into people", "Purpose-driven persistence", "Principled, thoughtful decisions", "Makes others feel genuinely seen"],
    growth: ["Say no before you're drowning", "Share your vision early — don't guard it", "Accept good-enough on things that aren't the mission"],
    careers: ["Social-impact tech", "UX research & design", "EdTech / HealthTech", "Sustainable engineering", "Science communication & teaching"],
  },

  INFP: {
    code: "INFP",
    nickname: "The Mediator",
    group: "diplomat",
    famous: {
      name: "A.R. Rahman",
      tag: "Composer — two Academy Awards",
      icon: "Piano",
      initials: "AR",
      photo: null,
      alt: "Portrait avatar representing A.R. Rahman",
      bio: "Works quietly through the night turning feeling into sound, letting the music argue on his behalf. INFP energy: soft-spoken outside, an entire universe inside.",
    },
    summary: [
      "There's a whole world running inside your head — playlists for moods that don't have names yet, half-written stories, strong private convictions about what's right. INFPs feel first and deepest, even when they show it last.",
      "You do your best work when it *means* something: the project connects to a cause, the code helps someone real, the design says something true. Assign you a task you find hollow and your motivation quietly leaves the building.",
      "Friends trust you with the things they've never told anyone. Your challenge is turning your rich inner drafts into shipped, public things — the world needs them more than your Drafts folder does.",
    ],
    strengths: ["Deep empathy and loyalty", "Strong personal values compass", "Creative, original inner world", "Sees the good in people and ideas"],
    growth: ["Ship the draft — done beats perfect and private", "Take critique of work as data, not verdict", "Structure is a friend: small routines, big freedom"],
    careers: ["Design & creative technology", "Content, writing & storytelling", "Human-centred AI / accessibility", "Game design & interactive media", "Psychology-adjacent tech (mental-health apps)"],
  },

  ENFJ: {
    code: "ENFJ",
    nickname: "The Protagonist",
    group: "diplomat",
    famous: {
      name: "Barack Obama",
      tag: "44th President of the United States",
      icon: "Mic",
      initials: "BO",
      photo: null,
      alt: "Portrait avatar representing Barack Obama",
      bio: "Built a movement on the conviction that people, organised and inspired, change everything. ENFJ signature: making a crowd of strangers feel like a team.",
    },
    summary: [
      "You're the one who turns a random section of 60 strangers into a *batch*. ENFJs instinctively organise people towards good things — the notes-sharing drive, the birthday fund, the 'let's all pass this subject together' study group.",
      "You speak well because you genuinely mean it, and people can tell. When a teammate is off, you notice before they say anything, and you know exactly what to say — or not say.",
      "Your risk is carrying everyone's problems and calling it Tuesday. Leaders who never refuel eventually run on fumes. Take care of the caretaker.",
    ],
    strengths: ["Inspires and mobilises people", "Natural communicator", "Reads group dynamics instantly", "Reliably shows up for others"],
    growth: ["Your needs are agenda items too", "Let people struggle productively — don't over-rescue", "Deliver hard feedback straight; kindness can be direct"],
    careers: ["Product / program management", "Tech evangelism & developer advocacy", "EdTech & teaching", "People-facing leadership tracks", "Community & ecosystem building"],
  },

  ENFP: {
    code: "ENFP",
    nickname: "The Campaigner",
    group: "diplomat",
    famous: {
      name: "Robert Downey Jr.",
      tag: "Actor — Iron Man himself",
      icon: "Clapperboard",
      initials: "RD",
      photo: null,
      alt: "Portrait avatar representing Robert Downey Jr.",
      bio: "Improvises half his best lines, turned a comeback story into a decade of box-office joy, and radiates people-energy on every set. ENFP: charisma with a heart.",
    },
    summary: [
      "You collect people the way others collect stickers. Within a month of joining college you somehow know someone in every branch, two societies have made you their unofficial hype-person, and your ideas file is overflowing.",
      "ENFPs run on possibility and connection. The same brain that makes you brilliant at brainstorms and fests also means routine drains you fast — you don't lack discipline, you lack boredom tolerance, which is different.",
      "Your superpower is making others believe in themselves. On a team, morale visibly rises when you walk in. Guard that gift: pick a few commitments and go deep, instead of sprinkling yourself everywhere.",
    ],
    strengths: ["Infectious enthusiasm", "Creative connector of people & ideas", "Genuine warmth and curiosity", "Fearless about starting things"],
    growth: ["Fewer yeses, deeper follow-through", "Build one boring routine that protects the fun", "Sit with quiet — not every gap needs filling"],
    careers: ["Product & UX", "Developer relations / advocacy", "Startup generalist", "Marketing for tech", "Innovation & design labs"],
  },

  ISTJ: {
    code: "ISTJ",
    nickname: "The Logistician",
    group: "sentinel",
    famous: {
      name: "Rahul Dravid",
      tag: "Cricketer — 'The Wall' of India",
      icon: "BrickWall",
      initials: "RD",
      photo: null,
      alt: "Portrait avatar representing Rahul Dravid",
      bio: "Faced 31,258 balls in Test cricket with the same calm technique on ball one and ball ten-thousand. ISTJ excellence: quiet, prepared, utterly dependable.",
    },
    summary: [
      "You're the reason the group project actually got submitted. ISTJs are the quiet infrastructure of every batch — notes complete, attendance safe, deadlines met, promises kept. Not flashy. Just *always there*, like good uptime.",
      "You trust what's proven. Before adopting the shiny new framework, you'd like to see the docs, the benchmarks, and whether it'll still exist in two years — and you're usually right to ask.",
      "People may mistake your steadiness for rigidity. In truth you'll change your mind readily — you just require actual evidence, not vibes. Every team is lucky to have exactly one of you, and they know it.",
    ],
    strengths: ["Rock-solid reliability", "Meticulous and thorough", "Calm under pressure", "Master of systems and processes"],
    growth: ["Try the new tool before the third deadline forces you", "Voice your (usually right) opinions earlier", "Flexibility is a skill, not a betrayal of standards"],
    careers: ["Core engineering (civil / mech / electrical)", "DevOps & site reliability", "Quality & testing leadership", "Defence & government tech", "Database & backend engineering"],
  },

  ISFJ: {
    code: "ISFJ",
    nickname: "The Defender",
    group: "sentinel",
    famous: {
      name: "Mother Teresa",
      tag: "Nobel Peace Prize laureate",
      icon: "HeartHandshake",
      initials: "MT",
      photo: null,
      alt: "Portrait avatar representing Mother Teresa",
      bio: "Served Kolkata's forgotten for five decades with no interest in the spotlight that followed her anyway. ISFJ heart: steady, humble, tireless care.",
    },
    summary: [
      "You remember everyone's birthdays, you've shared your notes with half the class, and you once nursed three hostel-mates through viral fever in one week. ISFJs express care in deeds, not announcements.",
      "You're detail-perfect and quietly hardworking — the teammate who catches the typo in the final report at 1 AM and fixes it without a word. Recognition isn't why you do it, though it lands deeper than you admit.",
      "Your growth edge is the word 'no'. You give at 100% by default, and people can unknowingly take at 110%. Boundaries aren't unkindness — they're maintenance for the machine everyone depends on.",
    ],
    strengths: ["Dependable, thorough, humble", "Remembers what matters to people", "Patient and even-tempered", "Excellent practical judgement"],
    growth: ["Practise saying no without a paragraph of apology", "Accept help — reciprocity is allowed", "Your preferences count; state them"],
    careers: ["Healthcare technology", "QA & reliability engineering", "Technical support leadership", "EdTech & academia", "Biomedical engineering"],
  },

  ESTJ: {
    code: "ESTJ",
    nickname: "The Executive",
    group: "sentinel",
    famous: {
      name: "Kiran Bedi",
      tag: "India's first woman IPS officer",
      icon: "Shield",
      initials: "KB",
      photo: null,
      alt: "Portrait avatar representing Kiran Bedi",
      bio: "Reformed Tihar, India's toughest prison, through sheer organisational will and unbending standards. ESTJ in action: order, fairness, and visible results.",
    },
    summary: [
      "Within two weeks of college you'd already noticed everything that's badly run — and drafted mental fixes for most of it. ESTJs are natural administrators: you make rosters, enforce deadlines, and genuinely enjoy a well-executed plan.",
      "You lead from the front and by the book. Rules, to you, aren't bureaucracy — they're the agreements that make groups function, and you hold yourself to them hardest of all.",
      "Your growth edge is the exceptions: the teammate whose chaos hides a real struggle, the rule that has outlived its reason. The best Executives learn when the system should serve the person, not the reverse.",
    ],
    strengths: ["Superb organiser and executor", "Direct, honest communication", "Thrives on responsibility", "Creates order out of chaos"],
    growth: ["Hear the story before enforcing the rule", "Delegate outcomes, not just tasks", "'Different' isn't 'wrong' — probe before overruling"],
    careers: ["Engineering management", "Operations & supply chain tech", "Project management (PMP track)", "Civil services with a tech edge", "Infrastructure & construction tech"],
  },

  ESFJ: {
    code: "ESFJ",
    nickname: "The Consul",
    group: "sentinel",
    famous: {
      name: "Taylor Swift",
      tag: "12-time Grammy-winning artist",
      icon: "Guitar",
      initials: "TS",
      photo: null,
      alt: "Portrait avatar representing Taylor Swift",
      bio: "Runs a billion-dollar career on remembering fans' names, sending surprise gifts, and making stadiums feel like living rooms. ESFJ: community-building at scale.",
    },
    summary: [
      "You're the social infrastructure of your batch. The group chats that actually work? You made them. The fresher eating alone on day two? You sat with them. ESFJs keep human systems running the way sysadmins keep servers up.",
      "You're practical, organised, and happiest when effort produces visible happiness — the fest that went perfectly, the surprise party that actually stayed secret, the study group where everyone passed.",
      "You feel criticism deeply because you put yourself into everything you do. Learning that one person's bad mood isn't your report card is your quiet superpower-in-progress.",
    ],
    strengths: ["Builds and maintains community", "Reliable, organised, generous", "Great at practical coordination", "Makes people feel they belong"],
    growth: ["Not every conflict is yours to fix", "Ask for help as readily as you offer it", "Let some plans flex — people forgive imperfection"],
    careers: ["Product & customer success", "HR-tech and people operations", "Event & community management", "Sales engineering", "Hospitality & service tech"],
  },

  ISTP: {
    code: "ISTP",
    nickname: "The Virtuoso",
    group: "explorer",
    famous: {
      name: "Bear Grylls",
      tag: "Adventurer & survival expert",
      icon: "Mountain",
      initials: "BG",
      photo: null,
      alt: "Portrait avatar representing Bear Grylls",
      bio: "Drops into any wilderness with a knife and a flint, and calmly engineers a way out. ISTP in the wild: unbothered, hands-on, improvising with whatever's around.",
    },
    summary: [
      "You learn with your hands. Manuals are for other people — you'd rather open it up, break it a little, and understand it forever. ISTPs are the ones the hostel calls when the fan, the WiFi, or someone's laptop dies at midnight.",
      "You're calm in exactly the moments others panic. Crisis strips away the noise and leaves a problem, and problems are your comfort zone. Words are optional; working solutions are not.",
      "Long meetings and vague plans drain you. You commit late but execute brilliantly — teammates learn that your silence usually means you're already three steps into fixing it.",
    ],
    strengths: ["Brilliant hands-on troubleshooting", "Ice-cold under pressure", "Efficient — zero wasted motion", "Fearless experimenter"],
    growth: ["Narrate your thinking — teams can't read minds", "Commit a little earlier; you'll still adapt", "Long-term plans deserve ten minutes too"],
    careers: ["Robotics & mechatronics", "Embedded systems & IoT", "Cybersecurity / ethical hacking", "Automotive & aerospace engineering", "Field & test engineering"],
  },

  ISFP: {
    code: "ISFP",
    nickname: "The Adventurer",
    group: "explorer",
    famous: {
      name: "Michael Jackson",
      tag: "The King of Pop",
      icon: "Music",
      initials: "MJ",
      photo: null,
      alt: "Portrait avatar representing Michael Jackson",
      bio: "Rewrote what performance could be, then guarded his private world just as fiercely. ISFP paradox: shy in interviews, supernova on stage.",
    },
    summary: [
      "You experience the world in high definition — colour, sound, texture, mood. ISFPs are the batch's quiet artists: the aesthetic Instagram feed, the surprisingly beautiful project slides, the playlist everyone requests.",
      "You're gentle but not soft. Your values run deep, and while you won't argue loudly, you simply won't budge on what matters. You show love through made things: an edit, a sketch, a perfectly chosen song.",
      "Structure and five-year plans feel like cages; you navigate by what feels true now. The craft is letting your work be seen — your creations deserve an audience beyond your camera roll.",
    ],
    strengths: ["Strong aesthetic instincts", "Quietly bold — tries things others won't", "Deeply loyal to people and values", "Fully present in the moment"],
    growth: ["Show your work before it's 'ready'", "Small plans protect big freedom", "Speak up early when something feels wrong"],
    careers: ["UI / visual design", "Creative coding & interactive art", "Media, film & audio tech", "Architecture & spatial design", "Product photography / content"],
  },

  ESTP: {
    code: "ESTP",
    nickname: "The Dynamo",
    group: "explorer",
    famous: {
      name: "Virat Kohli",
      tag: "Cricketer — modern batting great",
      icon: "Flame",
      initials: "VK",
      photo: null,
      alt: "Portrait avatar representing Virat Kohli",
      bio: "Chases impossible run-targets by attacking them head-on, reads the game in real time, and feeds off a roaring crowd. ESTP: pure action intelligence.",
    },
    summary: [
      "You think by doing. While others are still weighing options, you've already tried two of them and eliminated one. ESTPs bring kinetic energy to every room — the dare accepted, the last-minute fest save, the demo rescued live on stage.",
      "You read people and moments fast, negotiate naturally, and perform best with stakes and an audience. Risk doesn't scare you; irrelevance does.",
      "The fine print, the follow-up email, the week-three grind — that's where you'll need systems (or a J-type ally). Add a little patience to your speed and you become the person everyone wants in a crisis.",
    ],
    strengths: ["Acts decisively in real time", "Street-smart people reading", "Thrives under pressure and stakes", "Makes things happen, now"],
    growth: ["Pause one beat before the leap", "Boring follow-through wins long games", "Listen fully before solving"],
    careers: ["Sales engineering & tech business", "Entrepreneurship", "Product growth & operations", "Sports / event tech", "Crisis-response & field engineering"],
  },

  ESFP: {
    code: "ESFP",
    nickname: "The Entertainer",
    group: "explorer",
    famous: {
      name: "Ranveer Singh",
      tag: "Actor & human confetti cannon",
      icon: "PartyPopper",
      initials: "RS",
      photo: null,
      alt: "Portrait avatar representing Ranveer Singh",
      bio: "Turns every red carpet, interview, and film set into a festival, powered by outfits physics can't explain. ESFP essence: joy as a public service.",
    },
    summary: [
      "You are the fest. ESFPs turn ordinary Tuesdays into stories people retell — the impromptu dance-off, the birthday flash mob, the canteen table that somehow became a concert. Energy flows out of you and multiplies.",
      "You're more observant than people credit: you notice outfits, moods, and who needs cheering up, and you act on it immediately. Your generosity is spontaneous and real.",
      "Spreadsheets, syllabi, and six-week plans feel like punishment. The trick isn't becoming boring — it's building just enough scaffolding that your spotlight moments keep coming for decades, not just semesters.",
    ],
    strengths: ["Radiates energy and joy", "Sharp practical observation", "Instantly connects with anyone", "Grace under social pressure"],
    growth: ["Automate the boring stuff you avoid", "Sit with hard feelings instead of outrunning them", "A little planning = more spotlight, not less"],
    careers: ["Tech evangelism & content creation", "Event & experience design", "Front-end / creative development", "PR & brand for startups", "Media & entertainment tech"],
  },
};

/** Standard first-lecture disclaimer, shown on the result page. */
export const DISCLAIMER =
  "MBTI is a fun lens for self-reflection and conversation — not a scientific verdict or a box. You contain multitudes; today you met four letters of them.";
