/**
 * projects.js
 * ------------------------------------------------------------------
 * Structured project data rendered by main.js and project-detail.js.
 * ------------------------------------------------------------------
 */

const PROJECTS = [
  {
    id: "job-dam",
    featured: true,
    name: { ko: "JOB-dam", en: "JOB-dam" },
    status: { ko: "Kakao Impact · 6인 팀", en: "Kakao Impact · Team of 6" },
    period: "2026.09 - 2026.12",
    tagline: {
      ko: "LLM 출력은 사용자 확인 후에만 저장하는 시니어 일자리 매칭 서비스 백엔드",
      en: "Backend for a job-matching service for older adults that saves LLM output only after the user confirms it.",
    },
    focus: {
      ko: [
        { label: "문제", text: "시니어 일자리센터의 후보자 평가에 구조화된 프로필이 없음" },
        { label: "구현", text: "서버 검증 → 후보 제시 → 사용자 확정 후 저장하는 LLM 흐름" },
      ],
      en: [
        { label: "Problem", text: "The job center's candidate scoring lacked structured profiles" },
        { label: "Build", text: "Server-validated LLM output shown as candidates, saved only on confirmation" },
      ],
    },
    stack: ["NestJS", "TypeScript", "MySQL", "OpenAI", "Structured Outputs"],
    tags: ["web", "ai"],
    readme: "projects/job-dam.md",
    links: {},
    highlights: {
      ko: [
        "22개 테이블 MySQL 초기 스키마 설계, REST 엔드포인트 19개와 자동화 테스트 46개",
        "구조화된 LLM 응답을 서버에서 검증하고, 사용자가 확정한 것만 DB에 저장",
        "OpenAI 호출마다 사전 동의 요구",
        "시니어 일자리센터 인터뷰로 평가 공백을 찾고 프로필 수집 흐름 구축",
      ],
      en: [
        "Designed the initial 22-table MySQL schema; 19 REST endpoints with 46 automated tests",
        "Validated structured LLM responses on the server and saved only user-confirmed results",
        "Required consent before each OpenAI call",
        "Interviewed job-center staff and built the structured profile collection workflow",
      ],
    },
  },
  {
    id: "jarvis",
    featured: true,
    name: { ko: "JARVIS", en: "JARVIS" },
    status: { ko: "개인 프로젝트 · 진행 중", en: "Solo prototype · In progress" },
    period: "2026.04 - now",
    tagline: {
      ko: "직접 만든 에이전트 루프와 근거 기반 메모리를 가진 개인 음성 에이전트",
      en: "A personal voice agent with a custom agent loop and evidence-backed memory.",
    },
    focus: {
      ko: [
        { label: "문제", text: "에이전트가 사용자가 말하지 않은 내용을 기억으로 저장하는 문제" },
        { label: "구현", text: "사용자 발화 속 근거 인용이 있어야만 메모리 저장" },
      ],
      en: [
        { label: "Problem", text: "Agents saving memories the user never actually said" },
        { label: "Build", text: "Memories saved only with a supporting quote from the user's own words" },
      ],
    },
    stack: ["Flutter", "TypeScript", "Gemini", "Tool Calling", "Agent Memory", "Voice"],
    tags: ["app", "ai"],
    readme: "projects/jarvis.md",
    links: {},
    highlights: {
      ko: [
        "자체 에이전트 루프와 recall_memory 도구 (검색 150ms 데드라인, 비용 한도)",
        "통과 테스트 377개",
        "메모리 저장 전 사용자 발화 속 근거 인용 필수",
        "실기기·오토바이 헬멧에서 웨이크워드, 발화 종료 감지, 블루투스 오디오 검증",
      ],
      en: [
        "Custom agent loop and recall_memory tool with a 150 ms search deadline and cost limits",
        "Covered by 377 passing tests",
        "Each proposed memory must include a supporting quote from the user",
        "Verified wake word, end-of-speech, and Bluetooth audio on a phone and motorcycle helmet",
      ],
    },
  },
  {
    id: "trip-ai",
    featured: true,
    name: { ko: "Trip AI", en: "Trip AI" },
    status: { ko: "KAIST 창업 프로그램 · 2인 팀", en: "KAIST startup program · Team of 2" },
    period: "2026.08 - 2026.12",
    tagline: {
      ko: "웹을 검색해 일정을 짜고, 서버가 현실 제약을 검증하는 여행 플래너 에이전트",
      en: "A travel-planning agent that searches the web, drafts itineraries, and has the server check them against real constraints.",
    },
    focus: {
      ko: [
        { label: "문제", text: "LLM이 만든 일정이 영업시간·이동시간을 무시하는 문제" },
        { label: "구현", text: "서버 검증 실패 시 한 번 수정 요청, LLM 비용 사전 예약 원장" },
      ],
      en: [
        { label: "Problem", text: "LLM itineraries ignoring opening hours and travel times" },
        { label: "Build", text: "Server validation with one revision request, plus a pre-reserved LLM cost ledger" },
      ],
    },
    stack: ["Python", "Claude", "Tool Calling", "Web Search", "Clustering"],
    tags: ["web", "ai"],
    readme: "projects/trip-ai.md",
    links: {},
    highlights: {
      ko: [
        "영업시간, 이동시간, 식사 시간대를 서버가 검증하고 실패 시 한 번 수정 요청",
        "LLM 예상 비용을 호출 전 예약하고 호출 후 정산하는 월 예산 원장",
        "LLM 라벨링 속성 41개로 여행자 프로필 8종별 장소 순위, 근처 장소를 일별 동선으로 군집화",
        "베타테스터 9명에게서 장소 평가 133건, 코멘트 60건 수집",
      ],
      en: [
        "Server checks opening hours, travel times, and meal windows, then requests one revision on failure",
        "Monthly budget ledger reserves estimated LLM costs before calls and settles afterward",
        "Ranked places for 8 traveler profiles using 41 LLM-labeled attributes; clustered stops into daily routes",
        "Collected 133 place ratings and 60 comments from 9 beta testers",
      ],
    },
  },
  {
    id: "hp-plus",
    name: {
      ko: "HP+ (Healing Place)",
      en: "HP+ (Healing Place)",
    },
    status: {
      ko: "Hackathon · 진행 중",
      en: "Hackathon · In progress",
    },
    tagline: {
      ko: "전국 대학생의 상황과 위치를 바탕으로 공부·휴식 공간을 추천하는 Flutter 앱",
      en: "A Flutter app recommending study and rest spots for university students from survey and location context.",
    },
    focus: {
      ko: [
        { label: "문제", text: "사용자 상황에 맞는 장소를 빠르게 고르는 흐름" },
        { label: "구현", text: "후보지 1차 스코어링 및 LLM 재정렬 파이프라인" },
      ],
      en: [
        { label: "Problem", text: "Help users choose a fitting place without searching manually" },
        { label: "Build", text: "First-pass candidate scoring plus LLM reranking pipeline" },
      ],
    },
    stack: [
      "Flutter",
      "Dart",
      "Supabase",
      "LLM API",
      "flutter_map",
      "OpenStreetMap",
      "geolocator",
    ],
    tags: ["app", "ai"],
    readme: "projects/hp-plus.md",
    links: {
      github: "https://github.com/P4HB",
    },
    highlights: {
      ko: [
        "Flutter + Supabase 기반 종단 간 추천 앱",
        "Edge Function 후보지 1차 스코어링 및 LLM 재정렬",
        "LLM 실패·쿼터 초과 대비 스코어 기반 fallback",
        "지도, 방문 기록, 즐겨찾기, 소셜 피드 구현",
      ],
      en: [
        "Built an end-to-end Flutter + Supabase recommendation app",
        "Implemented Edge Function scoring and LLM reranking",
        "Designed score-based fallback for LLM failures and quota limits",
        "Shipped map UX, history, favorites, and social feed",
      ],
    },
  },
  {
    id: "reelsking",
    name: {
      ko: "REELSKING",
      en: "REELSKING",
    },
    status: {
      ko: "Web · AI",
      en: "Web · AI",
    },
    tagline: {
      ko: "Python 모션 인식과 휴리스틱 채점 layer를 붙인 댄스 챌린지 분석 웹 서비스",
      en: "A dance challenge analysis web service with Python motion recognition and a heuristic scoring layer.",
    },
    focus: {
      ko: [
        { label: "문제", text: "댄스 챌린지를 단순 업로드가 아니라 분석 가능한 콘텐츠로 전환" },
        { label: "구현", text: "Python 모션 인식 라이브러리와 휴리스틱 기반 점수 채점 AI layer" },
      ],
      en: [
        { label: "Problem", text: "Turn dance challenge videos into analyzable feedback loops" },
        { label: "Build", text: "Python motion-recognition library plus heuristic AI scoring layer" },
      ],
    },
    stack: ["Python", "Motion Recognition", "Computer Vision", "Heuristic Scoring", "Video Analysis"],
    tags: ["web", "ai"],
    readme: "projects/reelsking.md",
    links: {
      notion: "https://www.notion.so/REELSKING-24793351a63b8034be30ede53597a17f?source=copy_link",
    },
    highlights: {
      ko: [
        "Python 모션 인식 라이브러리 기반 동작 특징 추출",
        "휴리스틱 기반 점수 채점 AI layer 구현",
        "검색 가능한 소셜 피드와 영상 공유 인터랙션",
        "챌린지별 점수 이력·통계 기반 성장 추적",
      ],
      en: [
        "Extracted motion features with a Python motion-recognition library",
        "Built a heuristic AI scoring layer for dance accuracy",
        "Designed searchable social feed and video sharing interactions",
        "Implemented score history and progress tracking by challenge",
      ],
    },
  },
  {
    id: "escapeoffice",
    name: {
      ko: "Escape Office",
      en: "Escape Office",
    },
    status: {
      ko: "Game · AI",
      en: "Game · AI",
    },
    tagline: {
      ko: "퇴근을 방해하는 몬스터를 처치하는 2D 로그라이크 서바이벌 게임",
      en: "A 2D roguelike survival game about fighting office-themed monsters to escape work.",
    },
    focus: {
      ko: [
        { label: "문제", text: "짧은 플레이 안에서 성장 루프와 AI 상호작용을 동시에 제공" },
        { label: "구현", text: "Phaser 전투 루프와 Groq/Flask 기반 NPC·보스 연동" },
      ],
      en: [
        { label: "Problem", text: "Create a short-session game loop with AI-powered interactions" },
        { label: "Build", text: "Phaser combat loop plus Groq/Flask NPC and boss integration" },
      ],
    },
    stack: ["Phaser 3", "JavaScript", "Vite", "Flask", "Groq", "LLM API", "MySQL"],
    tags: ["game", "ai", "web"],
    readme: "projects/escapeoffice.md",
    links: {
      github: "https://github.com/P4HB/escapeoffice",
      notion: "https://www.notion.so/24793351a63b809a83c0d96cc8bf8786?source=copy_link",
    },
    highlights: {
      ko: [
        "Phaser 3 기반 2D 로그라이크 서바이벌 게임",
        "무기 강화·진화, XP, 보스 등장 조건 등 성장 루프",
        "Groq/Flask 기반 NPC 대화 및 보스 스탯 연동",
        "로그인, 플레이 기록, 대화 로그 저장용 Flask/MySQL 백엔드",
      ],
      en: [
        "Built a Phaser 3-based 2D roguelike survival game",
        "Designed progression loops for weapons, XP, evolution, and boss spawns",
        "Implemented Groq/Flask NPC dialogue tied to boss stat changes",
        "Built Flask/MySQL backend for auth, play records, and dialogue logs",
      ],
    },
  },
  {
    id: "godlifenote",
    name: {
      ko: "갓생노트",
      en: "God Life Note",
    },
    status: {
      ko: "App · MVP",
      en: "App · MVP",
    },
    tagline: {
      ko: "소규모 그룹이 매일의 목표를 기록하고 서로 확인하는 소셜 책임감 앱",
      en: "A social accountability app for small groups to record and review daily routines.",
    },
    focus: {
      ko: [
        { label: "문제", text: "개인 다짐을 그룹 책임감과 피드백으로 이어가기" },
        { label: "구현", text: "인증, 그룹, 기록, 평가, 댓글, 벌금 확인 흐름" },
      ],
      en: [
        { label: "Problem", text: "Turn private goals into shared accountability" },
        { label: "Build", text: "Auth, groups, records, grading, comments, and penalty views" },
      ],
    },
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "Zustand", "Expo Router"],
    tags: ["app"],
    readme: "projects/godlifenote.md",
    links: {
      github: "https://github.com/P4HB/godlifenote",
    },
    highlights: {
      ko: [
        "Expo Router 기반 인증·탭 플로우 구현",
        "초대 코드 기반 그룹 생성·가입 시스템",
        "일일 기록, 자가 평가, 댓글, 벌금 확인 흐름",
        "Supabase Auth/Postgres와 Zustand 상태 관리 연동",
      ],
      en: [
        "Built auth and tab flows with Expo Router",
        "Implemented invite-code group creation and joining",
        "Shipped daily records, grading, comments, and penalty views",
        "Integrated Supabase Auth/Postgres with Zustand state stores",
      ],
    },
  },
  {
    id: "aot-combat-sim",
    name: {
      ko: "진격의 거인 전투 시뮬레이션",
      en: "Attack on Titan: Combat Simulation",
    },
    status: {
      ko: "Game · Unity",
      en: "Game · Unity",
    },
    tagline: {
      ko: "3D 기동 장치로 거인과 전투하는 팀 제작 Unity 3D 게임",
      en: "A team-built Unity 3D game where you fight titans using 3D-maneuver-gear-style movement.",
    },
    focus: {
      ko: [
        { label: "문제", text: "빠른 이동과 전투가 동시에 느껴지는 3D 조작감 구현" },
        { label: "구현", text: "그랩플 이동, Raycast 물리, NavMesh 추격 AI" },
      ],
      en: [
        { label: "Problem", text: "Make fast 3D movement and combat feel responsive" },
        { label: "Build", text: "Grapple movement, Raycast physics, and NavMesh chase AI" },
      ],
    },
    stack: ["Unity", "C#", "Blender", "NavMesh", "Rigidbody", "Raycast", "TextMeshPro"],
    tags: ["game"],
    readme: "projects/aot-combat-sim.md",
    links: {
      github: "https://github.com/P4HB",
      notion: "https://www.notion.so/24793351a63b80f9887df251a5d869dc?source=copy_link",
    },
    highlights: {
      ko: [
        "WASD 이동·그래플·공격 기반 3D 기동 컨트롤",
        "NavMesh 추격 AI와 Raycast 그래플 물리 시스템",
        "Blender 기반 캐릭터·거인 모델링 및 텍스처 제작",
        "인트로, 전투, 보스전, 엔딩 흐름 설계",
      ],
      en: [
        "Implemented movement, grapple, and attack-based 3D controls",
        "Built NavMesh chase AI and Raycast grapple physics",
        "Produced character and titan models/textures in Blender",
        "Designed intro, combat, boss, and ending scene flow",
      ],
    },
  },
  {
    id: "dangolo",
    name: { ko: "단골로 (BuddyOrder)", en: "Dangolo (BuddyOrder)" },
    status: { ko: "출시 · 운영 중", en: "Live" },
    tagline: {
      ko: "배달앱 수수료 없이 가게가 직접 여는 웹 주문 서비스. QR 주문, 실시간 주문 알림, 매출 대시보드",
      en: "A web ordering service shops run themselves, without delivery-app fees: QR ordering, real-time order alerts, and a sales dashboard.",
    },
    stack: [],
    tags: ["web"],
    links: { site: "https://www.buddyorder.kr/" },
    highlights: { ko: [], en: [] },
  },
  {
    id: "bairo",
    name: { ko: "BAIRO", en: "BAIRO" },
    status: { ko: "App Store 출시 · 운영 중", en: "On the App Store · Live" },
    tagline: {
      ko: "주행 기록, 정비 이력, 지출을 한곳에서 관리하는 iPhone 오토바이 앱",
      en: "An iPhone motorcycle app for ride logs, maintenance history, and expenses.",
    },
    stack: ["iOS", "GPS"],
    tags: ["app"],
    readme: "projects/bairo.md",
    links: {
      appstore: "https://apps.apple.com/kr/app/bairo/id6809313375",
      site: "https://www.liwic.kr/bairo",
    },
    screens: [
      { src: "https://www.liwic.kr/bairo/screenshots/homescreen.png", alt: { ko: "라이딩 시작 화면", en: "Start a ride" } },
      { src: "https://www.liwic.kr/bairo/screenshots/records.png", alt: { ko: "주행 기록 목록", en: "Ride records" } },
      { src: "https://www.liwic.kr/bairo/screenshots/garage.png", alt: { ko: "바이크 관리 · 머신 뷰", en: "Garage & machine view" } },
    ],
    highlights: { ko: [], en: [] },
  },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = PROJECTS;
}
