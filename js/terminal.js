/**
 * terminal.js
 * ------------------------------------------------------------------
 * The commands the hero terminal "types" for each project.
 * Keyed by project id from projects.js. Output kinds:
 *   info (grey) · ok (green) · warn (orange) · wait (blue)
 * Featured projects auto-play in PLAY_ORDER; every project with an
 * entry here also gets a run button.
 * ------------------------------------------------------------------
 */

const TERMINAL = {
  jarvis: {
    cmd: 'jarvis remember "I ride on weekends"',
    out: [
      ["info", "→ recall_memory · 150 ms deadline"],
      ["ok", "✓ supporting quote found in user’s words — saved"],
    ],
  },
  "trip-ai": {
    cmd: "trip-ai plan seoul --days 2",
    out: [
      ["info", "→ searching the web, drafting itinerary"],
      ["warn", "✗ opening-hours check failed → 1 revision requested"],
      ["ok", "✓ plan valid · LLM cost reserved before the call"],
    ],
  },
  "job-dam": {
    cmd: "job-dam profile --from-interview",
    out: [
      ["info", "→ structured output validated on the server"],
      ["wait", "… waiting for user to confirm — nothing saved yet"],
    ],
  },
  tests: {
    label: "tests",
    cmd: "npm test",
    out: [["ok", "✓ 377 passed (jarvis)  ✓ 46 passed (job-dam)"]],
  },
  "hp-plus": {
    cmd: "hp-plus recommend --near campus",
    out: [
      ["info", "→ edge function: first-pass candidate scoring"],
      ["info", "→ LLM reranks the top candidates"],
      ["ok", "✓ score-based fallback ready if the LLM fails"],
    ],
  },
  reelsking: {
    cmd: "reelsking score --challenge dance.mp4",
    out: [
      ["info", "→ extracting motion features (Python)"],
      ["ok", "✓ heuristic scoring layer → accuracy per move"],
    ],
  },
  escapeoffice: {
    cmd: "escape-office run --wave 1",
    out: [
      ["info", "→ Phaser 3 roguelike loop started"],
      ["ok", "✓ office monsters incoming — survive to clock out"],
    ],
  },
  godlifenote: {
    cmd: "godlife log --group study",
    out: [
      ["info", "→ today’s routine recorded"],
      ["ok", "✓ shared with the group for review"],
    ],
  },
  "aot-combat-sim": {
    cmd: "unity play aot-combat-sim",
    out: [
      ["info", "→ grapple movement · raycast physics"],
      ["info", "→ titans: NavMesh chase AI"],
      ["ok", "✓ intro → combat → boss → ending"],
    ],
  },
  bairo: {
    cmd: "bairo ride --start",
    out: [
      ["info", "→ GPS logging route, distance, time"],
      ["ok", "✓ mileage added to maintenance history · live on the App Store"],
    ],
  },
  dangolo: {
    cmd: "dangolo order --table 3",
    out: [
      ["info", "→ QR order page · no app install, no delivery-app fee"],
      ["ok", "✓ owner notified (TTS + push)"],
    ],
  },
};

const PLAY_ORDER = ["jarvis", "trip-ai", "job-dam", "tests"];
