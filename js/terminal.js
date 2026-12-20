/**
 * terminal.js
 * ------------------------------------------------------------------
 * The commands the hero terminal "types" for each project.
 * Keyed by project id from projects.js. Output kinds:
 *   info (grey) · ok (green) · warn (orange) · wait (blue)
 *   head (bold title) · sec (section label)
 * `out` is the short version auto-played on load; `detail` is what
 * a run button prints for that one project.
 * Featured projects auto-play in PLAY_ORDER; every project with an
 * entry here also gets a run button.
 * ------------------------------------------------------------------
 */

const TERMINAL = {
  jarvis: {
    detail: [
      ["head", "JARVIS — personal voice agent · solo · 2026.04–now"],
      ["info", "stack: Flutter · TypeScript · Gemini"],
      ["sec", "agent"],
      ["ok", "✓ custom agent loop (no framework) with tool calling"],
      ["ok", "✓ recall_memory tool: 150 ms search deadline + cost limits"],
      ["ok", "✓ 377 tests passing"],
      ["sec", "memory you can trust"],
      ["ok", "✓ every proposed memory needs a supporting quote"],
      ["info", "  found in the user’s own words, or it is not saved"],
      ["sec", "voice on real hardware"],
      ["ok", "✓ wake-word + end-of-speech detection"],
      ["ok", "✓ Bluetooth audio verified on a phone and a motorcycle helmet"],
    ],
    cmd: 'jarvis remember "I ride on weekends"',
    out: [
      ["info", "→ recall_memory · 150 ms deadline"],
      ["ok", "✓ supporting quote found in user’s words — saved"],
    ],
  },
  "trip-ai": {
    detail: [
      ["head", "Trip AI — travel-planning agent · team of 2 · KAIST startup program"],
      ["info", "stack: Python · Claude · tool calling · web search"],
      ["sec", "plan → validate → revise"],
      ["ok", "✓ agent searches the web and drafts the itinerary"],
      ["ok", "✓ server checks opening hours, travel times, meal windows"],
      ["warn", "✗ plan fails validation → exactly one revision requested"],
      ["sec", "cost control"],
      ["ok", "✓ monthly budget ledger: reserve estimated LLM cost before a call,"],
      ["info", "  settle the actual cost after it"],
      ["sec", "ranking + routes"],
      ["ok", "✓ 41 LLM-labeled attributes → places ranked for 8 traveler profiles"],
      ["ok", "✓ nearby stops clustered into daily routes"],
      ["sec", "validation"],
      ["ok", "✓ 9 beta testers · 133 place ratings · 60 comments"],
      ["info", "  spec-driven development: ~150 specs"],
    ],
    cmd: "trip-ai plan seoul --days 2",
    out: [
      ["info", "→ searching the web, drafting itinerary"],
      ["warn", "✗ opening-hours check failed → 1 revision requested"],
      ["ok", "✓ plan valid · LLM cost reserved before the call"],
    ],
  },
  "job-dam": {
    detail: [
      ["head", "JOB-dam — job matching for older adults · team of 6 · Kakao Impact"],
      ["info", "stack: NestJS · TypeScript · MySQL · OpenAI"],
      ["sec", "backend"],
      ["ok", "✓ designed the initial 22-table MySQL schema"],
      ["ok", "✓ 19 REST endpoints · 46 automated tests"],
      ["sec", "LLM output never goes straight to the DB"],
      ["ok", "✓ structured responses validated on the server"],
      ["wait", "… shown to the user as candidates"],
      ["ok", "✓ saved only what the user confirmed"],
      ["ok", "✓ consent required before each OpenAI call"],
      ["sec", "problem discovery"],
      ["ok", "✓ interviewed staff at a job center for older adults"],
      ["ok", "✓ found gaps in their candidate scoring → built profile collection flow"],
    ],
    cmd: "job-dam profile --from-interview",
    out: [
      ["info", "→ structured output validated on the server"],
      ["wait", "… waiting for user to confirm — nothing saved yet"],
    ],
  },
  tests: {
    detail: [
      ["ok", "✓ jarvis   377 passed"],
      ["ok", "✓ job-dam   46 passed (19 endpoints)"],
    ],
    label: "tests",
    cmd: "npm test",
    out: [["ok", "✓ 377 passed (jarvis)  ✓ 46 passed (job-dam)"]],
  },
  "hp-plus": {
    detail: [
      ["head", "HP+ (Healing Place) — study & rest spot recommender · hackathon"],
      ["info", "stack: Flutter · Dart · Supabase · LLM API · flutter_map · OpenStreetMap"],
      ["sec", "recommendation pipeline"],
      ["ok", "✓ Supabase Edge Function scores candidates from survey + location"],
      ["ok", "✓ LLM reranks the top candidates"],
      ["ok", "✓ score-based fallback when the LLM fails or hits its quota"],
      ["sec", "app"],
      ["ok", "✓ end-to-end Flutter + Supabase app"],
      ["ok", "✓ map UX, visit history, favorites, social feed"],
    ],
    cmd: "hp-plus recommend --near campus",
    out: [
      ["info", "→ edge function: first-pass candidate scoring"],
      ["info", "→ LLM reranks the top candidates"],
      ["ok", "✓ score-based fallback ready if the LLM fails"],
    ],
  },
  reelsking: {
    detail: [
      ["head", "REELSKING — dance challenge scoring web service"],
      ["info", "stack: Python · motion recognition · computer vision"],
      ["sec", "scoring"],
      ["ok", "✓ motion features extracted with a Python motion-recognition library"],
      ["ok", "✓ heuristic AI scoring layer → accuracy per move"],
      ["ok", "✓ YouTube / upload / webcam scoring flows"],
      ["sec", "product"],
      ["ok", "✓ searchable social feed, video sharing, likes, comments"],
      ["ok", "✓ score history and progress per challenge"],
    ],
    cmd: "reelsking score --challenge dance.mp4",
    out: [
      ["info", "→ extracting motion features (Python)"],
      ["ok", "✓ heuristic scoring layer → accuracy per move"],
    ],
  },
  escapeoffice: {
    detail: [
      ["head", "Escape Office — 2D roguelike survival game"],
      ["info", "stack: Phaser 3 · JavaScript · Vite · Flask · Groq · MySQL"],
      ["sec", "game loop"],
      ["ok", "✓ weapons, XP, evolution, and boss-spawn progression"],
      ["sec", "LLM in the game"],
      ["ok", "✓ Groq/Flask NPC dialogue that changes boss stats"],
      ["sec", "backend"],
      ["ok", "✓ Flask + MySQL for auth, play records, dialogue logs"],
    ],
    cmd: "escape-office run --wave 1",
    out: [
      ["info", "→ Phaser 3 roguelike loop started"],
      ["ok", "✓ office monsters incoming — survive to clock out"],
    ],
  },
  godlifenote: {
    detail: [
      ["head", "God Life Note — group accountability app · MVP"],
      ["info", "stack: Expo · React Native · TypeScript · Supabase · Zustand"],
      ["ok", "✓ auth and tab flows with Expo Router"],
      ["ok", "✓ invite-code group creation and joining"],
      ["ok", "✓ daily records, grading, comments, penalty views"],
      ["ok", "✓ Supabase Auth/Postgres with Zustand stores"],
    ],
    cmd: "godlife log --group study",
    out: [
      ["info", "→ today’s routine recorded"],
      ["ok", "✓ shared with the group for review"],
    ],
  },
  "aot-combat-sim": {
    detail: [
      ["head", "Attack on Titan: Combat Simulation — team Unity 3D game"],
      ["info", "stack: Unity · C# · Blender · NavMesh"],
      ["ok", "✓ movement, grapple, and attack 3D controls"],
      ["ok", "✓ Raycast grapple physics · NavMesh chase AI"],
      ["ok", "✓ character and titan models/textures in Blender"],
      ["ok", "✓ intro → combat → boss → ending scene flow"],
    ],
    cmd: "unity play aot-combat-sim",
    out: [
      ["info", "→ grapple movement · raycast physics"],
      ["info", "→ titans: NavMesh chase AI"],
      ["ok", "✓ intro → combat → boss → ending"],
    ],
  },
  bairo: {
    detail: [
      ["head", "BAIRO — iPhone motorcycle app · live on the App Store"],
      ["ok", "✓ ride logs: GPS route, distance, time"],
      ["ok", "✓ maintenance: mileage accumulates automatically, history with photos"],
      ["ok", "✓ expenses: fuel and maintenance, monthly totals"],
      ["info", "  apps.apple.com/kr/app/bairo/id6809313375"],
    ],
    cmd: "bairo ride --start",
    out: [
      ["info", "→ GPS logging route, distance, time"],
      ["ok", "✓ mileage added to maintenance history · live on the App Store"],
    ],
  },
  dangolo: {
    detail: [
      ["head", "Dangolo (BuddyOrder) — web ordering for local shops · live"],
      ["ok", "✓ shops set up their own order page — no delivery-app commission"],
      ["ok", "✓ QR ordering at tables, no app install"],
      ["ok", "✓ real-time order alerts (TTS + push)"],
      ["ok", "✓ menu options, sold-out marking, sales dashboard"],
      ["info", "  buddyorder.kr"],
    ],
    cmd: "dangolo order --table 3",
    out: [
      ["info", "→ QR order page · no app install, no delivery-app fee"],
      ["ok", "✓ owner notified (TTS + push)"],
    ],
  },
};

const PLAY_ORDER = ["jarvis", "trip-ai", "job-dam", "tests"];
