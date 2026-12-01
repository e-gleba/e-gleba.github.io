// Multilingual site copy — compiled at build time into /, /ru/, and /zh/.

export const serviceKeys = ['osint', 'anticheat', 'systems', 'rd'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export const contributionKeys = ['firebase', 'cmake', 'sdl3', 'diagnostics'] as const;
export type ContributionKey = (typeof contributionKeys)[number];

export const skillKeys = ['osint', 'anticheat', 'languages', 'systems', 'engine', 'leadership'] as const;
export type SkillKey = (typeof skillKeys)[number];

export interface ExperienceItem {
  year: string;
  title: string;
  company?: string;
  desc: string;
  link?: string;
  linkText?: string;
  tags: string[];
}

export interface Locale {
  meta: { title: string; description: string };
  nav: Record<'services' | 'contributions' | 'about' | 'experience' | 'projects' | 'skills' | 'contact', string>;
  sections: Record<'services' | 'contributions' | 'about' | 'experience' | 'projects' | 'skills' | 'contact', string>;
  hero: {
    closedBadge: string;
    consultingBadge: string;
    role: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    printCta: string;
  };
  metrics: {
    years: string;
    platforms: string;
    rateLabel: string;
    rateValue: string;
    jobsLabel: string;
    jobsValue: string;
  };
  services: {
    label: string;
    subtitle: string;
    ratePill: string;
    directNote: string;
    items: Record<ServiceKey, { tag: string; title: string; desc: string }>;
    availabilityTitle: string;
    employmentClosed: string;
    consultingOpen: string;
    ctaEmail: string;
    ctaTelegram: string;
  };
  contributions: {
    label: string;
    subtitle: string;
    items: Record<ContributionKey, { title: string; desc: string }>;
  };
  about: {
    label: string;
    p1: string;
    p2: string;
    p3: string;
    philosophyLabel: string;
    philosophy: string;
    focusLabel: string;
    focusItems: string[];
  };
  experience: {
    label: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  projects: {
    label: string;
    subtitle: string;
    view: string;
    noDesc: string;
  };
  skills: {
    label: string;
    subtitle: string;
  } & Record<SkillKey, string>;
  contact: {
    label: string;
    text: string;
    closedNotice: string;
    share: string;
    copied: string;
  };
  footer: string;
}

export const languages = {
  en: {
    meta: {
      title: 'Evgeniy Gleba — R&D Systems Engineer · Technical & Intelligence Analyst',
      description: 'Independent R&D engineer and intelligence analyst. Private information research (OSINT), political/public-record analysis, anti-cheat & binary diagnostics, and cross-platform C++/CMake architecture. Consulting from $150/hr.',
    },
    nav: {
      services: 'Advisory',
      contributions: 'Record',
      about: 'Profile',
      experience: 'Service',
      projects: 'Repos',
      skills: 'Disciplines',
      contact: 'Channel',
    },
    sections: {
      services: '01 // ADVISORY & PRACTICE',
      contributions: '02 // UPSTREAM RECORD',
      about: '03 // ANALYST PROFILE',
      experience: '04 // SERVICE RECORD',
      projects: '05 // PUBLIC REPOSITORIES',
      skills: '06 // DISCIPLINES & TOOLING',
      contact: '07 // DIRECT CHANNEL',
    },
    hero: {
      closedBadge: 'Full-time roles: Closed',
      consultingBadge: 'Direct Consulting · from $150/hr',
      role: 'R&D Systems Engineer · Technical Organizer · Intelligence Analyst',
      summary: 'Cross-platform C++ & build internals (CMake, SDL3, WG21), reverse engineering & anti-cheat diagnostics, and discreet private information research — spanning technical OSINT, digital attribution, and political/public-record intelligence. Operating independently, direct person-to-person.',
      primaryCta: 'Advisory & Services',
      secondaryCta: 'Upstream Record',
      printCta: 'Print Dossier / PDF',
    },
    metrics: {
      years: 'Years production C++',
      platforms: 'Native platforms',
      rateValue: '$150/hr+',
      rateLabel: 'Direct advisory',
      jobsValue: 'Closed',
      jobsLabel: 'Full-time employment',
    },
    services: {
      label: 'Advisory & Independent Practice',
      subtitle: 'Direct engagement with the analyst and engineer executing the work — no agency layer, no intermediaries.',
      ratePill: 'Starting from $150 / hr',
      directNote: 'Hourly technical or intelligence advisory, scoped audits, and short-term R&D mandates. Strict discretion, NDA-ready, written briefs delivered with verifiable primary sources.',
      items: {
        osint: {
          tag: 'INTEL // OSINT & POLICY',
          title: 'Private Information Research, OSINT & Policy Analysis',
          desc: 'Discreet open-source intelligence investigations, institutional and political public-record analysis (filings, funding, regulatory trails), infrastructure & entity attribution, and structured source-backed briefs.',
        },
        anticheat: {
          tag: 'SEC // BINARY & RUNTIME',
          title: 'Reverse Engineering & Anti-Cheat Diagnostics',
          desc: 'Binary, ABI, and memory forensics using Ghidra, Rizin, and LLDB/GDB. Root-causing anti-cheat conflicts, runtime integrity failures, API hooking/injection vectors, and legacy binary recovery.',
        },
        systems: {
          tag: 'SYS // C++ · CMAKE · CI/CD',
          title: 'C++ Build Tuning, CI/CD & Cross-Platform Testing',
          desc: 'CMake build tuning across Linux, Windows, macOS, iOS, and Android NDK. Cross-platform CI/CD pipelines, doctest + CTest suites, constexpr math libraries, and compiler/SDK crash triage.',
        },
        rd: {
          tag: 'R&D // ENGINE & CONCURRENCY',
          title: 'R&D Organization & Multithreaded Engine Systems',
          desc: 'Turning ambiguous R&D objectives into shipped milestones. Game engine internals (SDL3, multithreaded Wwise project switching & live reload, Tracy profiling), architecture reviews, and team coordination.',
        },
      },
      availabilityTitle: 'Operational Status',
      employmentClosed: 'Full-time employment: Closed for now — not accepting job offers or recruiter outreach.',
      consultingOpen: 'Independent consulting: Open — direct individual engagements starting from $150/hr.',
      ctaEmail: 'Open Email Channel',
      ctaTelegram: 'Direct Telegram',
    },
    contributions: {
      label: 'Upstream Record',
      subtitle: 'Publicly verifiable engineering receipts across Google Firebase, Kitware CMake, SDL3, and Linux diagnostics.',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — CI Crash Root-Cause',
          desc: 'Diagnosed upload-symbols 3.20 crashing with "Path to CoreSymbolication is invalid" and SEGFAULT on headless macOS CI runners (filed via secondary account). Directly led to Google’s upstream fix in PR #16007 / Firebase SDK 12.12.1 reading DEVELOPER_DIR.',
        },
        cmake: {
          title: 'CMake — Upstream MR & API Naming Negotiation',
          desc: 'Authored upstream documentation merge request !12871 clarifying Xcode generator constraints on per-configuration target_sources (CMake 4.6.0), and negotiated naming & specification design with CMake maintainers on transitive install(TARGETS) closure (#23505).',
        },
        sdl3: {
          title: 'SDL3 — Upstream Pull Request',
          desc: 'Submitted upstream pull request #16554 to libsdl-org/SDL, grounded in production cross-platform engine integration across desktop and mobile targets.',
        },
        diagnostics: {
          title: 'Linux Systems Triage & Public Handbooks',
          desc: 'Root-caused Fedora glibc static-TLS failure in GModPatchTool #232 — verified workaround adopted into the project’s official FAQ. Maintain public C++/CMake cross-compilation guides, a dev glossary, and an AI engineering handbook.',
        },
      },
    },
    about: {
      label: 'Analyst Profile',
      p1: 'I operate at the intersection of low-level systems engineering, technical R&D organization, and intelligence research. Whether dissecting a Mach-O crash on a CI runner, auditing an anti-cheat boundary, or tracing public regulatory and institutional records, the method is identical: verify primary evidence, cut noise, and produce defensible conclusions.',
      p2: 'In production engineering at Lesta Games (Engine Core, Tanks Blitz), I build cross-platform C++ systems serving 10M+ active players across Linux, Windows, macOS, iOS, and Android from a single CMake build tree — complemented by prior leadership on a networked defense training simulator and aerospace telemetry R&D (CubeSat-2, space weather & radiophysics).',
      p3: 'Independently, I take on select consulting and research mandates as an individual — spanning private information research (OSINT), political and institutional open-record analysis, anti-cheat diagnostics, and high-complexity C++/CMake architecture.',
      philosophyLabel: 'Operating Doctrine',
      philosophy: 'Primary sources over speculation. Compile-time invariants over runtime patches. Minimal, surgical architecture where every line of code and every claim in a brief stands up under scrutiny.',
      focusLabel: 'Verified Track Record',
      focusItems: [
        'Engine core systems serving 10M+ active players on 5 native platforms',
        'Upstream fixes & specification work in Google Firebase, CMake & SDL3',
        'Reverse engineering, anti-cheat diagnostics & binary/ABI forensics',
        'Discreet OSINT, public-record policy research & R&D team leadership',
      ],
    },
    experience: {
      label: 'Service Record',
      subtitle: 'Production systems engineering, technical leadership, aerospace R&D, and independent research.',
      items: [
        {
          year: 'Ongoing',
          title: 'Independent R&D Consultant & Intelligence Analyst',
          company: 'Individual Practice · Direct Advisory (from $150/hr)',
          desc: 'Direct, discreet individual engagements: private information research (OSINT), political & public-record intelligence briefs, anti-cheat and runtime integrity diagnostics, reverse engineering, and cross-platform C++/CMake architecture.',
          tags: ['OSINT', 'Policy Research', 'Anti-Cheat', 'R&D Advisory', 'C++ / CMake'],
        },
        {
          year: '2025–now',
          title: 'Middle C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Owning core cross-platform engine systems serving 10M+ active players. CMake build tuning and CI/CD pipeline optimization across 5 native targets, cross-platform automated testing with doctest and CTest, compile-time constexpr math primitives, and multithreaded live reload — including concurrent Wwise project switching.',
          tags: ['C++20/23', 'CMake Tuning', 'CI/CD', 'doctest / CTest', 'constexpr Math', 'Multithreading', 'Wwise Reload'],
        },
        {
          year: '2023–2025',
          title: 'Junior C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Developed and maintained cross-platform C++ engine internals across Linux, Windows, macOS, iOS, and Android. Built and stabilized CMake targets, integrated SDL3 and Wwise audio pipelines, profiled hot paths with Tracy, and progressed to Middle Engine Core Engineer.',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', 'Cross-Platform'],
        },
        {
          year: '2023–2025',
          title: 'Technical Team Lead · Defense Simulation',
          company: 'Contract — ZRK Osa Training Simulator',
          desc: 'Organized and led a 4-developer team delivering a cross-platform networked military training simulator in Godot. Owned architecture, milestones, code reviews, stakeholder alignment, and real-time radar/command/launcher synchronization.',
          tags: ['Technical Organization', 'Team Lead', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021–2025',
          title: 'Radiophysics, Aerospace & Telemetry R&D',
          company: 'Belarusian State University — RFCT',
          desc: 'Built thermal sensor telemetry parsers for CubeSat-2, studied geomagnetic/space-weather forecasting and RF fundamentals, competed in live-launch rocket engineering with Moscow State University, and built embedded UAV prototypes.',
          tags: ['C++', 'Radiophysics', 'Telemetry', 'Aerospace', 'Embedded'],
        },
        {
          year: '2023',
          title: 'Advanced C++ & Cross-Platform Rendering Intensive',
          company: 'Leonid Chaika Program',
          desc: 'Intensive engineering program covering modern C++ standards, generic programming, and cross-platform rendering engine architecture prior to joining Lesta Games Engine Core.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018–2020',
          title: 'Reverse Engineering & Localization Project Lead',
          company: 'Independent Release',
          desc: 'Reverse-engineered game binaries for full Russian localization of World Conqueror 4. Organized translators and voice actors, integrated binary audio assets, and led community funding (42K+ review views).',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: 'Video review',
          tags: ['Reverse Engineering', 'Project Organization', 'Binary Analysis'],
        },
      ],
    },
    projects: {
      label: 'Public Repositories',
      subtitle: 'Selected open-source tooling and architecture templates — synced automatically from GitHub.',
      view: 'Inspect',
      noDesc: 'No description provided.',
    },
    skills: {
      label: 'Disciplines & Tooling',
      subtitle: 'Core analytical, reverse-engineering, and production systems stack.',
      osint: 'OSINT, Policy & Private Research',
      anticheat: 'Reverse Eng. & Anti-Cheat',
      languages: 'Languages, ABI & Standards',
      systems: 'Build, Toolchains & Platforms',
      engine: 'Engine & Graphics Internals',
      leadership: 'R&D Organization & Workbench',
    },
    contact: {
      label: 'Direct Channel',
      text: 'Direct inquiries for private information research (OSINT), policy/public-record briefs, anti-cheat diagnostics, R&D organization, or C++/CMake architecture — starting from $150/hr.',
      closedNotice: 'Closed to full-time employment offers for now.',
      share: 'Share dossier',
      copied: 'Link copied',
    },
    footer: 'Built with Astro & Tailwind CSS',
  },

  ru: {
    meta: {
      title: 'Евгений Глеба — R&D системный инженер · Технический и инфо-аналитик',
      description: 'Независимый R&D-инженер и аналитик. Приватные информационные исследования (OSINT), анализ публичных и политических реестров, реверс-инжиниринг и античит, кросс-платформенный C++/CMake. Консалтинг от $150/час.',
    },
    nav: {
      services: 'Услуги',
      contributions: 'Вклад',
      about: 'Профиль',
      experience: 'Опыт',
      projects: 'Код',
      skills: 'Дисциплины',
      contact: 'Связь',
    },
    sections: {
      services: '01 // ПРАКТИКА И КОНСАЛТИНГ',
      contributions: '02 // ПОДТВЕРЖДЁННЫЙ ВКЛАД',
      about: '03 // ПРОФИЛЬ АНАЛИТИКА',
      experience: '04 // ПОСЛУЖНОЙ СПИСОК',
      projects: '05 // ПУБЛИЧНЫЕ РЕПОЗИТОРИИ',
      skills: '06 // ДИСЦИПЛИНЫ И СТЕК',
      contact: '07 // ПРЯМОЙ КАНАЛ',
    },
    hero: {
      closedBadge: 'Найм в штат: закрыт',
      consultingBadge: 'Прямой консалтинг · от $150/час',
      role: 'R&D системный инженер · Технический организатор · Аналитик-исследователь',
      summary: 'Кросс-платформенный C++ и архитектура сборок (CMake, SDL3, WG21), реверс-инжиниринг и диагностика античит-систем, а также приватные информационные исследования — технический OSINT, цифровая атрибуция и анализ политико-правовых открытых источников. Работаю напрямую как частный специалист.',
      primaryCta: 'Услуги и консалтинг',
      secondaryCta: 'Вклад в upstream',
      printCta: 'Печать досье / PDF',
    },
    metrics: {
      years: 'года в prod C++',
      platforms: 'нативных платформ',
      rateValue: 'от $150/ч',
      rateLabel: 'Личный консалтинг',
      jobsValue: 'Закрыт',
      jobsLabel: 'Найм в штат',
    },
    services: {
      label: 'Частная практика и консалтинг',
      subtitle: 'Прямая работа с инженером и аналитиком, который лично выполняет задачу — без агентств и посредников.',
      ratePill: 'От $150 / час',
      directNote: 'Почасовые консультации, точечные аудиты и короткие R&D-мандаты. Строгая конфиденциальность, готовность к NDA, отчёты с проверяемыми первоисточниками.',
      items: {
        osint: {
          tag: 'INTEL // OSINT И ПОЛИТИКА',
          title: 'Приватные инфо-исследования, OSINT и анализ открытых реестров',
          desc: 'Деликатные расследования по открытым источникам, анализ публичной отчётности, политико-правовых и корпоративных связей, техническая атрибуция инфраструктуры и структурированные аналитические справки.',
        },
        anticheat: {
          tag: 'SEC // БИНАРНЫЙ АНАЛИЗ И АНТИЧИТ',
          title: 'Реверс-инжиниринг и диагностика античит-систем',
          desc: 'Анализ бинарников, ABI и памяти (Ghidra, Rizin, LLDB/GDB). Разбор конфликтов античита, проблем целостности рантайма, хуков/инжекций и восстановление форматов.',
        },
        systems: {
          tag: 'SYS // C++ · CMAKE · CI/CD',
          title: 'Тюнинг сборок CMake, CI/CD и кросс-платформенные тесты',
          desc: 'Оптимизация единого дерева CMake под Linux, Windows, macOS, iOS и Android NDK. Пайплайны CI/CD, автотестирование на doctest и CTest, constexpr-математика и диагностика падений SDK/компиляторов.',
        },
        rd: {
          tag: 'R&D // ДВИЖОК И МНОГОПОТОЧНОСТЬ',
          title: 'Организация R&D и многопоточные системы движка',
          desc: 'Перевод сложных R&D-задач в чёткие вехи и релиз. Внутренние системы движка (SDL3, многопоточное переключение и hot-reload проектов Wwise, Tracy), архитектурное ревью и координация команд.',
        },
      },
      availabilityTitle: 'Операционный статус',
      employmentClosed: 'Найм в штат: закрыт — предложения о постоянной работе и рекрутинг не рассматриваю.',
      consultingOpen: 'Независимый консалтинг: открыт — прямые личные обращения от $150/час.',
      ctaEmail: 'Открыть почту',
      ctaTelegram: 'Написать в Telegram',
    },
    contributions: {
      label: 'Подтверждённый вклад в upstream',
      subtitle: 'Публичные инженерные результаты в Google Firebase, Kitware CMake, SDL3 и системной диагностике Linux.',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — диагностика краша в CI',
          desc: 'Выявил и описал падение upload-symbols 3.20 («Path to CoreSymbolication is invalid» + SEGFAULT) на headless macOS CI-раннерах (с дополнительного аккаунта). Напрямую помогло Google выпустить upstream-фикс в PR #16007 / Firebase SDK 12.12.1 с чтением DEVELOPER_DIR.',
        },
        cmake: {
          title: 'CMake — upstream MR и согласование именования API',
          desc: 'Автор upstream merge request !12871 в документацию CMake 4.6.0 об ограничениях Xcode для per-configuration target_sources, а также участник переговоров с мейнтейнерами по именованию и дизайну транзитивного install(TARGETS) (#23505).',
        },
        sdl3: {
          title: 'SDL3 — upstream Pull Request',
          desc: 'Прямой pull request #16554 в libsdl-org/SDL, основанный на реальной кросс-платформенной интеграции SDL3 в продакшен-движок.',
        },
        diagnostics: {
          title: 'Диагностика Linux и инженерные руководства',
          desc: 'Разобрал сбой static-TLS в glibc на Fedora (GModPatchTool #232) — решение вошло в официальный FAQ проекта. Веду публичные руководства по C++/CMake, технический глоссарий и хендбук по AI-инженерии.',
        },
      },
    },
    about: {
      label: 'Профиль аналитика',
      p1: 'Работаю на стыке низкоуровневой системной инженерии, технической организации R&D и информационных исследований. Будь то разбор падения Mach-O на CI-раннере, аудит границы античита или проверка публичных регуляторных и политических реестров — метод один: первоисточники, отсечение шума и проверяемые выводы.',
      p2: 'В Lesta Games (Engine Core, Tanks Blitz) разрабатываю кросс-платформенные системы на C++ для 10M+ активных игроков на Linux, Windows, macOS, iOS и Android из единого дерева CMake. Ранее руководил разработкой сетевого военного тренажёра и занимался аэрокосмической телеметрией (CubeSat-2, радиофизика и космическая погода).',
      p3: 'Параллельно веду частную практику как независимый специалист — беру точечные задачи по приватным инфо-исследованиям (OSINT), анализу открытых данных и политики, диагностике античита и сложной архитектуре C++/CMake.',
      philosophyLabel: 'Принцип работы',
      philosophy: 'Первоисточники вместо домыслов. Инварианты на этапе компиляции вместо костылей в рантайме. Минималистичная, хирургически точная архитектура, где каждая строка кода и каждый тезис в отчёте выдерживают проверку.',
      focusLabel: 'Подтверждённая база',
      focusItems: [
        'Движковые системы для 10M+ активных игроков на 5 нативных платформах',
        'Upstream-вклад в Google Firebase, Kitware CMake и SDL3',
        'Реверс-инжиниринг, диагностика античита и анализ бинарников/ABI',
        'Конфиденциальный OSINT, анализ публичных данных и руководство R&D',
      ],
    },
    experience: {
      label: 'Послужной список',
      subtitle: 'Системная инженерия, техническое руководство, аэрокосмический R&D и частная аналитика.',
      items: [
        {
          year: 'Сейчас',
          title: 'Независимый R&D-консультант и аналитик-исследователь',
          company: 'Частная практика · Прямой консалтинг (от $150/час)',
          desc: 'Личные конфиденциальные задачи: приватные инфо-исследования (OSINT), аналитические справки по открытым политическим и корпоративным источникам, диагностика античита и целостности рантайма, архитектура C++/CMake.',
          tags: ['OSINT', 'Аналитика', 'Античит', 'R&D-консалтинг', 'C++ / CMake'],
        },
        {
          year: '2025–сейчас',
          title: 'Middle C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Разработка ключевых систем кросс-платформенного движка для 10M+ активных игроков. Тюнинг сборок CMake и пайплайнов CI/CD на 5 нативных платформ, кросс-платформенные тесты на doctest и CTest, compile-time constexpr-математика и многопоточные механизмы hot-reload, включая конкурентное переключение проектов Wwise.',
          tags: ['C++20/23', 'CMake Tuning', 'CI/CD', 'doctest / CTest', 'constexpr Math', 'Multithreading', 'Wwise Reload'],
        },
        {
          year: '2023–2025',
          title: 'Junior C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Разработка и поддержка внутренних систем кросс-платформенного движка на C++ (Linux, Windows, macOS, iOS, Android). Поддержка таргетов CMake, интеграция SDL3 и аудио-пайплайнов Wwise, профилирование в Tracy и переход на позицию Middle Engine Core Engineer.',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', 'Cross-Platform'],
        },
        {
          year: '2023–2025',
          title: 'Технический лид · Симуляторные системы',
          company: 'Контракт — тренажёр ЗРК «Оса»',
          desc: 'Организовал и возглавил команду из 4 инженеров при создании сетевого кросс-платформенного тренажёра на Godot. Отвечал за архитектуру, вехи, ревью кода, взаимодействие с заказчиками и синхронизацию узлов в реальном времени.',
          tags: ['Организация R&D', 'Team Lead', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021–2025',
          title: 'Радиофизика, космос и телеметрия R&D',
          company: 'БГУ — ФРФиКТ',
          desc: 'Модели парсинга телеметрии термальных датчиков для спутника CubeSat-2, исследования геомагнитной и космической погоды, ракетостроительные соревнования с МГУ (взрослая лига, боевые пуски) и разработка БПЛА.',
          tags: ['C++', 'Радиофизика', 'Телеметрия', 'Космос', 'Embedded'],
        },
        {
          year: '2023',
          title: 'Интенсив по современному C++ и рендерингу',
          company: 'Программа Леонида Чайки',
          desc: 'Интенсив по современному C++, обобщённому программированию и архитектуре кросс-платформенных рендер-движков перед переходом в Lesta Games Engine Core.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018–2020',
          title: 'Реверс-инжиниринг и руководитель проекта локализации',
          company: 'Независимый релиз',
          desc: 'Реверс-инжиниринг бинарных файлов для полной русской локализации World Conqueror 4. Организация переводчиков и озвучки, интеграция аудио-ассетов, краудфандинг. Обзор на YouTube — 42K+ просмотров.',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: 'Видео-обзор',
          tags: ['Reverse Engineering', 'Управление проектом', 'Бинарный анализ'],
        },
      ],
    },
    projects: {
      label: 'Публичные репозитории',
      subtitle: 'Избранный open-source тулинг и шаблоны архитектуры — синхронизируются с GitHub.',
      view: 'Открыть',
      noDesc: 'Описание отсутствует.',
    },
    skills: {
      label: 'Дисциплины и инструментарий',
      subtitle: 'Аналитика, реверс-инжиниринг и промышленный системный стек.',
      osint: 'OSINT, политика и инфо-поиск',
      anticheat: 'Реверс-инжиниринг и античит',
      languages: 'Языки, ABI и стандарты',
      systems: 'Сборка, тулчейны и платформы',
      engine: 'Движок и графика',
      leadership: 'Организация R&D и среда',
    },
    contact: {
      label: 'Прямой канал связи',
      text: 'Прямые обращения по приватным инфо-исследованиям (OSINT), аналитике открытых реестров, диагностике античита, организации R&D или архитектуре C++/CMake — от $150/час.',
      closedNotice: 'Предложения по найму в штат сейчас не рассматриваю.',
      share: 'Поделиться досье',
      copied: 'Ссылка скопирована',
    },
    footer: 'Собрано на Astro и Tailwind CSS',
  },

  zh: {
    meta: {
      title: 'Evgeniy Gleba — R&D 系统工程师 · 技术与情报分析师',
      description: '独立 R&D 工程师与情报分析师。私密信息研究 (OSINT)、公共与政策档案分析、反作弊与二进制诊断、跨平台 C++/CMake 架构。个人直接咨询 $150/小时起。',
    },
    nav: {
      services: '咨询',
      contributions: '上游记录',
      about: '简介',
      experience: '履历',
      projects: '仓库',
      skills: '能力栈',
      contact: '联络',
    },
    sections: {
      services: '01 // 独立咨询与实践',
      contributions: '02 // 上游开源记录',
      about: '03 // 分析师档案',
      experience: '04 // 服役与工程履历',
      projects: '05 // 公开仓库',
      skills: '06 // 学科与工具链',
      contact: '07 // 直接联络通道',
    },
    hero: {
      closedBadge: '全职职位：暂关闭',
      consultingBadge: '直接咨询 · $150/小时起',
      role: 'R&D 系统工程师 · 技术组织者 · 情报研究分析师',
      summary: '专注跨平台 C++ 与构建底层（CMake、SDL3、WG21）、逆向工程与反作弊问题诊断，以及审慎的私密信息研究——涵盖技术 OSINT、数字归因与政策/公共档案情报。以个人身份直接对接合作。',
      primaryCta: '咨询与服务',
      secondaryCta: '上游记录',
      printCta: '打印档案 / PDF',
    },
    metrics: {
      years: '年生产级 C++',
      platforms: '个原生平台',
      rateValue: '$150/时起',
      rateLabel: '个人直接咨询',
      jobsValue: '暂关闭',
      jobsLabel: '全职求职',
    },
    services: {
      label: '独立咨询与研究实践',
      subtitle: '直接与执行研究和工程的本人对接——无代理层、无中间人。',
      ratePill: '$150 / 小时起',
      directNote: '支持按小时技术或情报咨询、定向审计与短期 R&D 委托。严格保密，支持 NDA，所有简报均附可核验的一手信源。',
      items: {
        osint: {
          tag: 'INTEL // OSINT 与政策档案',
          title: '私密信息研究、OSINT 与政策档案分析',
          desc: '审慎的开源情报（OSINT）调查、机构与政治公共档案追踪（申报、资金与监管记录）、基础设施与实体归因，交付结构化、可核验的研究简报。',
        },
        anticheat: {
          tag: 'SEC // 二进制与反作弊',
          title: '逆向工程与反作弊诊断',
          desc: '基于 Ghidra、Rizin 与 LLDB/GDB 的二进制、ABI 及内存取证。定位反作弊冲突、运行时完整性异常、API Hook/注入机制以及旧二进制资产恢复。',
        },
        systems: {
          tag: 'SYS // C++ · CMAKE · CI/CD',
          title: 'CMake 构建调优、CI/CD 与跨平台测试',
          desc: '覆盖 Linux、Windows、macOS、iOS 与 Android NDK 的 CMake 构建调优与 CI/CD 流水线，基于 doctest + CTest 的跨平台测试体系、constexpr 数学库以及编译器/SDK 崩溃排查。',
        },
        rd: {
          tag: 'R&D // 引擎与多线程系统',
          title: 'R&D 技术组织与多线程引擎架构',
          desc: '将高不确定性研发目标转化为清晰里程碑与可交付系统。覆盖游戏引擎底层（SDL3、多线程 Wwise 工程热切换与重载、Tracy 分析）、架构评审与小型团队统筹。',
        },
      },
      availabilityTitle: '当前状态',
      employmentClosed: '全职求职：暂关闭 — 目前不接受全职岗位邀约或猎头对接。',
      consultingOpen: '独立咨询：开放 — 个人直接承接，$150/小时起。',
      ctaEmail: '发送邮件',
      ctaTelegram: 'Telegram 直连',
    },
    contributions: {
      label: '上游开源记录',
      subtitle: '在 Google Firebase、Kitware CMake、SDL3 与 Linux 诊断领域可公开查验的真实工程记录。',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — CI 崩溃根因定位',
          desc: '报告并定位了 upload-symbols 3.20 在 macOS 无头 CI 环境下报 CoreSymbolication 路径错误并段崩溃的问题（通过备用账号提交），直接推动 Google 在 PR #16007 / Firebase SDK 12.12.1 中通过读取 DEVELOPER_DIR 完成修复。',
        },
        cmake: {
          title: 'CMake — 上游 MR 与 API 命名协商',
          desc: '提交上游文档合并请求 !12871 明确 Xcode 生成器对按配置 target_sources 的限制（CMake 4.6.0），并参与与 CMake 维护者关于 install(TARGETS) 传递闭包的命名与规范设计讨论（#23505）。',
        },
        sdl3: {
          title: 'SDL3 — 上游 Pull Request',
          desc: '向 libsdl-org/SDL 直接提交上游 PR #16554，源于桌面与移动端跨平台引擎集成的实战沉淀。',
        },
        diagnostics: {
          title: 'Linux 系统排查与公开工程手册',
          desc: '定位 Fedora 下 glibc 静态 TLS 故障（GModPatchTool #232），方案已被收录至官方 FAQ。持续维护 C++/CMake 交叉编译指南、术语表及 AI 工程实践手册。',
        },
      },
    },
    about: {
      label: '分析师档案',
      p1: '我长期工作在底层系统工程、R&D 技术组织与情报研究的交汇处。无论是排查 CI 节点上的 Mach-O 崩溃、审计反作弊边界，还是梳理公开的监管与政策档案，方法论始终一致：核验一手证据、剥离噪音、输出经得起推敲的结论。',
      p2: '在 Lesta Games（Engine Core，Tanks Blitz），我通过单一 CMake 构建树为 1000 万+ 活跃玩家维护覆盖 Linux、Windows、macOS、iOS 与 Android 的 C++ 底层系统；此前亦主导过跨平台联网防务仿真系统研发，并从事航天遥测与无线电物理研究（CubeSat-2 与空间天气）。',
      p3: '在独立实践中，我以个人身份承接精选咨询与研究委托，涵盖私密信息研究（OSINT）、公共与政策档案分析、反作弊诊断及高复杂度 C++/CMake 架构。',
      philosophyLabel: '作业准则',
      philosophy: '一手证据优先于猜测，编译期不变量优先于运行时补丁。保持克制、外科手术般的架构，让每一行代码与简报中的每一条判断都经得起核查。',
      focusLabel: '可核验实绩',
      focusItems: [
        '支撑 1000 万+ 活跃玩家、横跨 5 大原生平台的引擎核心系统',
        'Google Firebase、Kitware CMake 与 SDL3 上游贡献记录',
        '逆向工程、反作弊诊断与二进制/ABI 深度分析',
        '审慎的 OSINT、政策公开档案研究与 R&D 团队技术统筹',
      ],
    },
    experience: {
      label: '履历记录',
      subtitle: '生产级系统工程、技术组织、航天遥测研发与独立分析实践。',
      items: [
        {
          year: '持续进行',
          title: '独立 R&D 顾问与情报分析师',
          company: '个人实践 · 直接咨询（$150/小时起）',
          desc: '以个人身份承接高保密研究与工程委托：私密信息研究（OSINT）、政策与公共档案情报简报、反作弊与运行时完整性诊断、逆向工程及跨平台 C++/CMake 架构。',
          tags: ['OSINT', '政策研究', '反作弊', 'R&D 咨询', 'C++ / CMake'],
        },
        {
          year: '2025–至今',
          title: 'Middle C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '主导支撑 1000 万+ 活跃玩家的跨平台引擎核心系统：5 平台 CMake 构建调优与 CI/CD 流水线、基于 doctest 与 CTest 的跨平台自动化测试、编译期 constexpr 数学库以及多线程热重载体系（含并发 Wwise 工程切换）。',
          tags: ['C++20/23', 'CMake 调优', 'CI/CD', 'doctest / CTest', 'constexpr Math', '多线程', 'Wwise 热切换'],
        },
        {
          year: '2023–2025',
          title: 'Junior C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '参与开发与维护跨平台 C++ 引擎底层（Linux、Windows、macOS、iOS、Android），负责 CMake 构建维护、SDL3 与 Wwise 音频管线集成及 Tracy 性能分析，晋升为 Middle 引擎核心工程师。',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', '跨平台'],
        },
        {
          year: '2023–2025',
          title: '技术负责人 · 防务仿真系统',
          company: '项目合同 — ZRK Osa 训练模拟器',
          desc: '组织并带领 4 人开发团队使用 Godot 交付跨平台联网训练模拟器，主导架构、里程碑推进、代码评审及多端实时协同。',
          tags: ['技术组织', 'Team Lead', '网络同步', '实时系统', 'Godot'],
        },
        {
          year: '2021–2025',
          title: '无线电物理、航天与遥测研发',
          company: '白俄罗斯国立大学 — RFCT',
          desc: '开发 CubeSat-2 卫星热传感器遥测解析模型，研习地磁与空间天气预测及射频基础；与莫斯科国立大学共同参与火箭实弹竞赛并研发嵌入式无人机原型。',
          tags: ['C++', '无线电物理', '遥测', '航天', '嵌入式'],
        },
        {
          year: '2023',
          title: '现代 C++ 与跨平台渲染强化课程',
          company: 'Leonid Chaika Program',
          desc: '系统完成现代 C++ 标准、泛型编程及跨平台渲染引擎架构强化训练，随后加入 Lesta Games 引擎核心团队。',
          tags: ['C++20', '泛型编程', '图形渲染'],
        },
        {
          year: '2018–2020',
          title: '逆向工程与本地化项目负责人',
          company: '独立发布',
          desc: '逆向分析游戏二进制文件完成《世界征服者 4》完整俄语本地化，统筹翻译、配音与音频资产集成，视频评测获 4.2 万+ 播放量。',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: '视频评测',
          tags: ['逆向工程', '项目组织', '二进制分析'],
        },
      ],
    },
    projects: {
      label: '公开仓库',
      subtitle: '精选开源工具与架构模板 — 自动同步自 GitHub。',
      view: '查看',
      noDesc: '暂无描述。',
    },
    skills: {
      label: '学科与工具链',
      subtitle: '情报分析、逆向工程与生产级系统技术栈。',
      osint: 'OSINT、政策与私密研究',
      anticheat: '逆向工程与反作弊',
      languages: '语言、ABI 与标准',
      systems: '构建、工具链与平台',
      engine: '引擎与图形底层',
      leadership: 'R&D 组织与工作台',
    },
    contact: {
      label: '直接联络通道',
      text: '欢迎直接洽谈私密信息研究（OSINT）、政策/公共档案简报、反作弊诊断、R&D 技术组织或 C++/CMake 架构 — $150/小时起。',
      closedNotice: '目前暂不接受全职工作邀约。',
      share: '分享档案',
      copied: '已复制链接',
    },
    footer: '基于 Astro 与 Tailwind CSS 构建',
  },
} as const satisfies Record<string, Locale>;

export type Language = keyof typeof languages;
