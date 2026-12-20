/**
 * i18n.js
 * ------------------------------------------------------------------
 * Single source of truth for Korean/English copy on the portfolio.
 * Project-specific copy lives in projects.js.
 * ------------------------------------------------------------------
 */

const I18N = {
  ko: {
    meta: {
      title: "Yunje Lee | AI Agents & Backend",
      description:
        "KAIST 전산학부에서 컴퓨터과학을 배우며 AI 기능, 웹/앱 서비스, 게임 시스템을 구현하는 Yunje Lee의 포트폴리오입니다.",
    },

    skipLink: "본문으로 건너뛰기",

    nav: {
      brand: "Yunje Lee",
      links: [
        { id: "home", label: "홈" },
        { id: "highlights", label: "역량" },
        { id: "experience", label: "경험" },
        { id: "projects", label: "프로젝트" },
        { id: "skills", label: "기술" },
        { id: "contact", label: "연락" },
      ],
      langToggleLabel: "EN",
      langToggleAria: "언어를 영어로 전환",
      menuOpenAria: "메뉴 열기",
      menuCloseAria: "메뉴 닫기",
    },

    hero: {
      eyebrow: "KAIST CS + EE · AI Agents & Backend",
      name: "Yunje Lee",
      nameNote: "KAIST 전산학부 · AI / Web / App / Game",
      headline: { pre: "AI 에이전트가 ", em: "스스로 답을 검증하게", post: " 만듭니다." },
      cta: "작업 보기 →",
      tagline:
        "모델 출력을 원본 근거, 계산된 지표, 현실의 제약과 코드로 대조합니다. Python 앱, 백엔드 API, AI 에이전트를 만듭니다.",
      badges: ["AI Product", "Full-stack", "Rapid Prototyping", "Game Systems"],
      proofs: [
        { label: "AI", body: "추천·RAG·LLM 재정렬 파이프라인" },
        { label: "Product", body: "Flutter·React Native·Web 서비스 구현" },
        { label: "Systems", body: "데이터 처리·서버·게임 로직 설계" },
      ],
      contact: {
        githubLabel: "GitHub",
        githubAria: "GitHub 프로필로 이동",
        emailLabel: "Email",
        emailAria: "2003yunje@kaist.ac.kr으로 이메일 보내기",
      },
      scrollHint: "Projects below",
    },

    highlights: {
      title: "핵심 역량",
      subtitle: "AI, 풀스택 개발, 데이터 분석을 중심으로 프로젝트를 구현합니다.",
      items: [
        {
          icon: "cpu",
          label: "AI",
          title: "LLM 기반 기능 구현",
          body: "추천, RAG, 후보 스코어링, LLM 재정렬, fallback 로직",
        },
        {
          icon: "layers",
          label: "Full-stack",
          title: "프론트엔드·백엔드 개발",
          body: "웹/앱 화면, 상태 관리, API, DB, 배포까지 제품 단위 구현",
        },
        {
          icon: "briefcase",
          label: "Data",
          title: "데이터 분석 및 전처리",
          body: "GNSS/CAN 시계열 데이터, 로그 처리, 모델 입력 파이프라인",
        },
        {
          icon: "education",
          label: "CS",
          title: "KAIST 전산학부",
          body: "알고리즘, 시스템, AI 기초를 바탕으로 한 구현 역량",
        },
      ],
    },

    experience: {
      title: "경험",
      subtitle: "최근 경험과 실제로 맡았던 역할 중심으로 정리했습니다.",
      items: [
        {
          org: "3secondz",
          role: "Software Intern",
          period: "2025.12 - 2026 봄",
          badge: "National R&D",
          bullets: [
            {
              label: "LLM 피드백 파이프라인",
              text: "현대자동차 남양연구소용 주행 피드백: CAN/GNSS 특징으로 강사 주행과의 유사도를 계산하고, 원본 데이터가 아닌 계산된 지표만 LLM에 전달. 주행 강사 검토·승인",
            },
            {
              label: "현장 데이터 로깅",
              text: "한국타이어 실차 시험용 CAN/GNSS 로거(BLF/MF4) 개발. 차량 4대, 30일간 약 30,000km. 현장 장애 진단, 데이터 복구, 안정화 수정 배포",
            },
            {
              label: "임베디드 · AI 전처리",
              text: "국책 블랙아이스 감지 과제: Jetson Nano 센서 로깅, 실시간 대시보드, 칼만 필터·보간 및 SVM/CNN 입력 전처리",
            },
          ],
        },
        {
          org: "공군",
          role: "정보체계 운용 · 웹 개발",
          period: "2023.04 - 2025.01",
          badge: null,
          bullets: [
            { label: null, text: "교관 교육과정 예약 시스템: 교육 담당자와 요구사항 정의, 설계, 3인 팀 리드로 런칭" },
            { label: null, text: "DB 스키마 공동 설계, 예약·관리자 승인 워크플로 구현" },
            { label: null, text: "공군 전체가 쓰는 학습포털 유지보수(Spring MVC + jQuery), Oracle DB 운영 데이터 SQL 관리" },
          ],
        },
        {
          org: "KAIST 전산학부",
          role: "학사 과정",
          period: "2021 - 현재",
          badge: null,
          bullets: [
            {
              label: null,
              text: "컴퓨터과학 전공으로 알고리즘, 시스템, AI 기반을 학습하고 있습니다.",
            },
          ],
        },
      ],
    },

    projects: {
      title: "프로젝트",
      otherTitle: "기타 프로젝트",
      subtitle: "아이디어에서 구현, 분석, 배포까지 직접 밀어붙인 작업들입니다.",
      filterAll: "전체",
      tagLabels: {
        game: "게임",
        ai: "AI",
        app: "앱",
        web: "웹",
      },
      links: {
        github: "GitHub",
        githubProfile: "GitHub",
        notion: "문서",
        other: "링크",
        detail: "상세 보기",
      },
      more: {
        title: "더 많은 작업은 GitHub에",
        body: "아직 정리하지 않은 실험과 작은 프로젝트들도 계속 쌓고 있습니다.",
        linkText: "GitHub 보기",
      },
    },

    skills: {
      title: "기술 스택",
      subtitle: "기술 이름을 길게 늘어놓기보다, 실제 구현 축에 맞춰 묶었습니다.",
      groups: [
        {
          label: "AI Product",
          items: ["LLM API", "RAG", "Agentic Workflow", "Prompt Engineering", "Vector Search"],
        },
        {
          label: "App / Web",
          items: ["Flutter", "React Native", "Expo", "JavaScript", "Supabase"],
        },
        {
          label: "Backend / Data",
          items: ["Python", "Java", "Spring", "PostgreSQL", "Oracle", "SQL"],
        },
        {
          label: "Game / Interactive",
          items: ["Unity", "C#", "Phaser 3", "Blender", "NavMesh"],
        },
        {
          label: "Sensor / ML",
          items: ["CAN", "GNSS", "Jetson", "BLF/MF4", "SVM/CNN", "Time-series Processing"],
        },
        {
          label: "Workflow",
          items: ["Git/GitHub", "Vite", "Netlify", "Localization"],
        },
      ],
    },

    footer: {
      title: "Contact",
      body: "프로젝트, 협업, 또는 그냥 이야기하고 싶은 주제가 있다면 편하게 연락 주세요.",
      githubLabel: "GitHub",
      emailLabel: "Email",
      copyright: "© 2026 Yunje Lee. All rights reserved.",
    },
  },

  en: {
    meta: {
      title: "Yunje Lee | AI Agents & Backend",
      description:
        "Portfolio of Yunje Lee, a KAIST Computer Science student building AI features, web/app services, and game systems.",
    },

    skipLink: "Skip to content",

    nav: {
      brand: "Yunje Lee",
      links: [
        { id: "home", label: "Home" },
        { id: "highlights", label: "Strengths" },
        { id: "experience", label: "Experience" },
        { id: "projects", label: "Projects" },
        { id: "skills", label: "Skills" },
        { id: "contact", label: "Contact" },
      ],
      langToggleLabel: "KO",
      langToggleAria: "Switch language to Korean",
      menuOpenAria: "Open menu",
      menuCloseAria: "Close menu",
    },

    hero: {
      eyebrow: "KAIST CS + EE · AI Agents & Backend",
      name: "Yunje Lee",
      nameNote: "KAIST CS · AI / Web / App / Game",
      headline: { pre: "I build AI agents that ", em: "check their own answers", post: " before anyone sees them." },
      cta: "view work →",
      tagline:
        "Model output gets checked against source evidence, computed metrics, and real-world constraints — in code. I build Python applications, backend APIs, and AI agents.",
      badges: ["AI Product", "Full-stack", "Rapid Prototyping", "Game Systems"],
      proofs: [
        { label: "AI", body: "Recommendation, RAG, and LLM reranking pipelines" },
        { label: "Product", body: "Flutter, React Native, and web services" },
        { label: "Systems", body: "Data processing, backend, and game logic" },
      ],
      contact: {
        githubLabel: "GitHub",
        githubAria: "Open GitHub profile",
        emailLabel: "Email",
        emailAria: "Send an email to 2003yunje@kaist.ac.kr",
      },
      scrollHint: "Projects below",
    },

    highlights: {
      title: "Core Strengths",
      subtitle: "AI, full-stack development, and data analysis across working projects.",
      items: [
        {
          icon: "cpu",
          label: "AI",
          title: "LLM-powered feature development",
          body: "Recommendation, RAG, candidate scoring, LLM reranking, and fallback logic",
        },
        {
          icon: "layers",
          label: "Full-stack",
          title: "Frontend and backend development",
          body: "Web/app screens, state, APIs, databases, and deployment",
        },
        {
          icon: "briefcase",
          label: "Data",
          title: "Data analysis and preprocessing",
          body: "GNSS/CAN time-series data, logs, and model-input pipelines",
        },
        {
          icon: "education",
          label: "CS",
          title: "KAIST School of Computing",
          body: "Implementation grounded in algorithms, systems, and AI fundamentals",
        },
      ],
    },

    experience: {
      title: "Experience",
      subtitle: "Recent roles and what I actually handled.",
      items: [
        {
          org: "3secondz",
          role: "Software Intern",
          period: "Dec 2025 - Spring 2026",
          badge: "National R&D",
          bullets: [
            {
              label: "LLM Feedback Pipeline",
              text: "Driving feedback for Hyundai Motor's Namyang R&D Center: scored similarity to instructor runs from CAN/GNSS features and passed only computed metrics, never raw data, to the LLM. Reviewed and approved by driving instructors",
            },
            {
              label: "Field Data Logging",
              text: "Built a CAN/GNSS logger (BLF/MF4) for Hankook Tire road tests across 4 vehicles, about 30,000 km over 30 days; diagnosed field faults, recovered data, and shipped stability fixes",
            },
            {
              label: "Embedded & AI Preprocessing",
              text: "Government-funded black-ice detection: Jetson Nano sensor logging, a real-time dashboard, Kalman-filter and interpolation preprocessing for SVM/CNN inputs",
            },
          ],
        },
        {
          org: "Republic of Korea Air Force",
          role: "Information Systems Specialist",
          period: "Apr 2023 - Jan 2025",
          badge: null,
          bullets: [
            { label: null, text: "Instructor course booking system: defined requirements with training staff, designed it, and led a three-person team through launch" },
            { label: null, text: "Co-designed the database schema and built booking and admin approval workflows" },
            { label: null, text: "Maintained the Air Force-wide learning portal (Spring MVC + jQuery) and updated Oracle production data with SQL" },
          ],
        },
        {
          org: "KAIST, School of Computing",
          role: "B.S. in Computer Science",
          period: "2021 - Present",
          badge: null,
          bullets: [
            {
              label: null,
              text: "Studying Computer Science with foundations across algorithms, systems, and AI.",
            },
          ],
        },
      ],
    },

    projects: {
      title: "Projects",
      otherTitle: "Other projects",
      subtitle: "Self-directed work pushed from idea to implementation, analysis, and release.",
      filterAll: "All",
      tagLabels: {
        game: "Game",
        ai: "AI",
        app: "App",
        web: "Web",
      },
      links: {
        github: "GitHub",
        githubProfile: "GitHub",
        notion: "Writeup",
        other: "Link",
        detail: "Details",
      },
      more: {
        title: "More work on GitHub",
        body: "Smaller experiments and unfinished notes are still accumulating there.",
        linkText: "Visit GitHub",
      },
    },

    skills: {
      title: "Skills",
      subtitle: "Grouped by implementation role rather than a raw keyword dump.",
      groups: [
        {
          label: "AI Product",
          items: ["LLM API", "RAG", "Agentic Workflow", "Prompt Engineering", "Vector Search"],
        },
        {
          label: "App / Web",
          items: ["Flutter", "React Native", "Expo", "JavaScript", "Supabase"],
        },
        {
          label: "Backend / Data",
          items: ["Python", "Java", "Spring", "PostgreSQL", "Oracle", "SQL"],
        },
        {
          label: "Game / Interactive",
          items: ["Unity", "C#", "Phaser 3", "Blender", "NavMesh"],
        },
        {
          label: "Sensor / ML",
          items: ["CAN", "GNSS", "Jetson", "BLF/MF4", "SVM/CNN", "Time-series Processing"],
        },
        {
          label: "Workflow",
          items: ["Git/GitHub", "Vite", "Netlify", "Localization"],
        },
      ],
    },

    footer: {
      title: "Contact",
      body: "For projects, collaboration, or just a good technical conversation, feel free to reach out.",
      githubLabel: "GitHub",
      emailLabel: "Email",
      copyright: "© 2026 Yunje Lee. All rights reserved.",
    },
  },
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = I18N;
}
