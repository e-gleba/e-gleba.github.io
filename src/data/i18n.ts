// Multilingual site copy — compiled at build time into /, /ru/, and /zh/.

export const serviceKeys = ['systems', 'rd', 'anticheat', 'osint'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export const contributionKeys = ['firebase', 'cmake', 'sdl3', 'diagnostics'] as const;
export type ContributionKey = (typeof contributionKeys)[number];

export const skillKeys = ['languages', 'systems', 'engine', 'anticheat', 'osint', 'leadership'] as const;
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
    items: Record<ServiceKey, { title: string; desc: string }>;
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
      title: 'Evgeniy Gleba — R&D Systems Engineer & Independent Consultant',
      description: 'Cross-platform C++ systems, R&D organization, anti-cheat & reverse engineering, and private information research (OSINT). Direct consulting from $150/hr. Closed to full-time roles.',
    },
    nav: {
      services: 'Services',
      contributions: 'Contributions',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Capabilities',
      contact: 'Contact',
    },
    hero: {
      closedBadge: 'Closed to full-time roles',
      consultingBadge: 'Consulting from $150/hr',
      role: 'R&D Systems Engineer · Technical Organizer · Independent Researcher',
      summary: 'Production cross-platform C++ and build architecture (CMake, SDL3), technical R&D execution, reverse engineering & anti-cheat diagnostics, and discreet private information research (OSINT). Working directly as an individual engineer.',
      primaryCta: 'Services & Consulting',
      secondaryCta: 'Upstream Contributions',
      printCta: 'Print / PDF',
    },
    metrics: {
      years: 'Years production C++',
      platforms: 'Native platforms',
      rateValue: '$150/hr+',
      rateLabel: 'Direct consulting',
      jobsValue: 'Closed',
      jobsLabel: 'Full-time roles',
    },
    services: {
      label: 'Services & Advisory',
      subtitle: 'Direct, person-to-person engineering and research — no agency layer, no middlemen.',
      ratePill: 'Starting from $150 / hr',
      directNote: 'Hourly advisory, targeted technical audits, or short-term R&D engagements. NDA-friendly, async-first, scoped before work begins.',
      items: {
        systems: {
          title: 'C++ & Cross-Platform Build Architecture',
          desc: 'Modern CMake trees, multi-platform native toolchains (Linux, Windows, macOS, iOS, Android NDK), CI/CD pipelines, compiler/SDK crash triage, and profiling.',
        },
        rd: {
          title: 'R&D Technical Organization & Engine Core',
          desc: 'Structuring ambiguous R&D problems into shipped milestones. Game engine architecture (SDL3, graphics, audio, hot-reload), design reviews, and small-team engineering leadership.',
        },
        anticheat: {
          title: 'Reverse Engineering & Anti-Cheat Diagnostics',
          desc: 'Binary and memory analysis, runtime integrity investigation, API hooking/injection diagnostics, anti-cheat troubleshooting, and legacy software recovery.',
        },
        osint: {
          title: 'Private Information Research & OSINT',
          desc: 'Discreet open-source intelligence investigations, technical attribution, digital footprint and infrastructure mapping, and structured, verifiable research briefs.',
        },
      },
      availabilityTitle: 'Availability',
      employmentClosed: 'Full-time employment: Closed for now — not reviewing job offers.',
      consultingOpen: 'Independent consulting: Open — direct individual engagements starting from $150/hr.',
      ctaEmail: 'Inquire via Email',
      ctaTelegram: 'Message on Telegram',
    },
    contributions: {
      label: 'Upstream Contributions',
      subtitle: 'Verified engineering work across major open-source ecosystems — bug reports that shipped fixes, upstream PRs, and specification discussions.',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — CI Crash Root-Cause',
          desc: 'Reported and diagnosed upload-symbols 3.20 crashing with "Path to CoreSymbolication is invalid" and SEGFAULT on headless macOS CI runners (filed via secondary account). Directly led to Google’s upstream fix in PR #16007 / Firebase SDK 12.12.1 reading DEVELOPER_DIR.',
        },
        cmake: {
          title: 'CMake — Upstream MR & API Naming Design',
          desc: 'Authored upstream documentation merge request !12871 clarifying Xcode generator constraints on per-configuration target_sources (CMake 4.6.0), and participated in upstream naming and architecture negotiations with CMake maintainers on transitive install(TARGETS) closure (#23505).',
        },
        sdl3: {
          title: 'SDL3 — Upstream Pull Request',
          desc: 'Contributed directly upstream to libsdl-org/SDL (PR #16554), backed by day-to-day production integration of SDL3 across desktop and mobile native build targets.',
        },
        diagnostics: {
          title: 'Linux Systems Triage & Technical Handbooks',
          desc: 'Root-caused Fedora glibc static-TLS failure in GModPatchTool #232 — produced a verified workaround now linked from the official FAQ. Maintain public C++/CMake cross-compilation guides, a dev glossary, and an AI engineering discipline handbook.',
        },
      },
    },
    about: {
      label: 'About',
      p1: 'I am an R&D systems engineer and technical organizer with 3+ years shipping cross-platform C++ in production game engines, alongside independent security research and technical advisory.',
      p2: 'At Lesta Games (Engine Core, Tanks Blitz), I engineer low-level systems serving 10M+ active players across Linux, Windows, macOS, iOS, and Android from a single CMake build tree.',
      p3: 'Outside core engine work, I specialize in reverse engineering, anti-cheat problem diagnostics, and discreet private information research (OSINT) — applying the same rigorous, evidence-first methodology to binaries, runtimes, and open-source intelligence.',
      philosophyLabel: 'Engineering Philosophy',
      philosophy: 'Static analysis over runtime firefighting. Compile-time invariants over defensive guesswork. Minimal, maintainable systems where every line earns its place in production.',
      focusLabel: 'Track Record',
      focusItems: [
        'Engine internals running for 10M+ active players',
        'Single CMake build tree across 5 native platforms',
        'Upstream contributions to Google Firebase, Kitware CMake & SDL3',
        'Hands-on R&D team leadership, anti-cheat diagnostics & OSINT',
      ],
    },
    experience: {
      label: 'Experience',
      subtitle: 'Selected engineering, technical leadership, and independent research background.',
      items: [
        {
          year: 'Ongoing',
          title: 'Independent R&D Consultant & Private Researcher',
          company: 'Individual Practice · Direct Consulting (from $150/hr)',
          desc: 'Providing direct, independent technical consulting and research: cross-platform C++/CMake architecture, R&D execution planning, anti-cheat and runtime integrity diagnostics, reverse engineering, and private information research (OSINT).',
          tags: ['Consulting', 'R&D', 'Anti-Cheat', 'OSINT', 'C++ / CMake'],
        },
        {
          year: '2023–now',
          title: 'C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Developing cross-platform game engine internals powering 10M+ active players. Unified CMake build infrastructure, Tracy frame profiling, SDL3 integration, Wwise audio pipelines, and mobile/desktop performance optimization.',
          tags: ['C++20/23', 'CMake', 'SDL3', 'Tracy', 'Wwise'],
        },
        {
          year: '2023–2025',
          title: 'Technical Team Lead · Simulation Systems',
          company: 'Contract — ZRK Osa Training Simulator',
          desc: 'Organized and led a 4-developer engineering team delivering a cross-platform networked training simulator in Godot. Owned architecture, milestones, code reviews, stakeholder coordination, and real-time multi-unit synchronization.',
          tags: ['Team Lead', 'Technical Organization', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021–2025',
          title: 'Aerospace & Embedded Systems R&D',
          company: 'Belarusian State University — RFCT',
          desc: 'Developed thermal sensor parsing models for the CubeSat-2 satellite. Competed in rocket engineering (adult league, live launches) with Moscow State University and built embedded UAV prototypes.',
          tags: ['C++', 'Embedded', 'Telemetry', 'Aerospace'],
        },
        {
          year: '2023',
          title: 'Advanced C++ & Cross-Platform Rendering Intensive',
          company: 'Leonid Chaika Program',
          desc: 'Completed intensive program on modern C++, generic programming, and cross-platform rendering engine architecture prior to joining Lesta Games Engine Core.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018–2020',
          title: 'Reverse Engineering & Localization Project Lead',
          company: 'Independent Community Release',
          desc: 'Reverse-engineered game binaries for full Russian localization of World Conqueror 4. Organized translators and voice actors, integrated binary audio assets, and ran community funding. Featured in a 42K+ view review.',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: 'Video review',
          tags: ['Reverse Engineering', 'Project Organization', 'Binary Analysis'],
        },
      ],
    },
    projects: {
      label: 'Open Source',
      subtitle: 'Selected public repositories — automatically synced from GitHub.',
      view: 'Repository',
      noDesc: 'No description provided.',
    },
    skills: {
      label: 'Capabilities & Stack',
      subtitle: 'Core systems, research disciplines, and daily engineering tools.',
      languages: 'Languages & Standards',
      systems: 'Build, CI & Platforms',
      engine: 'Engine & Performance',
      anticheat: 'Reverse Eng. & Anti-Cheat',
      osint: 'Private Research & OSINT',
      leadership: 'R&D Organization & Tooling',
    },
    contact: {
      label: 'Get in Touch',
      text: 'Direct inquiries for consulting, technical audits, R&D organization, anti-cheat diagnostics, or private information research — starting from $150/hr.',
      closedNotice: 'Currently closed to full-time job offers.',
      share: 'Share page',
      copied: 'Link copied',
    },
    footer: 'Built with Astro & Tailwind CSS',
  },

  ru: {
    meta: {
      title: 'Евгений Глеба — R&D системный инженер и независимый консультант',
      description: 'Кросс-платформенный C++, организация R&D, реверс-инжиниринг, античит-диагностика и приватные информационные исследования (OSINT). Консалтинг от $150/час. Закрыт для найма.',
    },
    nav: {
      services: 'Услуги',
      contributions: 'Вклад в OSS',
      about: 'Обо мне',
      experience: 'Опыт',
      projects: 'Проекты',
      skills: 'Компетенции',
      contact: 'Контакты',
    },
    hero: {
      closedBadge: 'Закрыт для найма в штат',
      consultingBadge: 'Консалтинг от $150/час',
      role: 'R&D системный инженер · Технический организатор · Независимый исследователь',
      summary: 'Промышленный кросс-платформенный C++ и архитектура сборок (CMake, SDL3), организация R&D, реверс-инжиниринг и диагностика античит-систем, а также приватные информационные исследования (OSINT). Работаю напрямую как частный специалист.',
      primaryCta: 'Услуги и консалтинг',
      secondaryCta: 'Вклад в крупные проекты',
      printCta: 'Печать / PDF',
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
      label: 'Услуги и консалтинг',
      subtitle: 'Прямая работа с инженером и исследователем — без агентств и посредников.',
      ratePill: 'От $150 / час',
      directNote: 'Почасовые консультации, технические аудиты или короткие R&D-задачи. Возможен NDA, асинхронный формат, фиксируем объём до старта.',
      items: {
        systems: {
          title: 'C++ и кросс-платформенные сборки',
          desc: 'Современный CMake, единое дерево сборки для Linux, Windows, macOS, iOS и Android NDK, пайплайны CI/CD, разбор падений SDK/компиляторов и профилирование.',
        },
        rd: {
          title: 'Организация R&D и движковые системы',
          desc: 'Превращение неопределённых R&D-задач в понятные вехи и релиз. Архитектура движков (SDL3, графика, аудио, hot-reload), ревью и координация инженерных команд.',
        },
        anticheat: {
          title: 'Реверс-инжиниринг и проблемы античита',
          desc: 'Бинарный анализ и исследование памяти, диагностика проблем античит-систем и целостности рантайма, анализ хуков/инжекций и восстановление форматов.',
        },
        osint: {
          title: 'Приватные инфо-исследования и OSINT',
          desc: 'Деликатные расследования по открытым источникам (OSINT), техническая атрибуция, аудит цифрового следа и инфраструктуры, структурированные отчёты с доказательной базой.',
        },
      },
      availabilityTitle: 'Статус доступности',
      employmentClosed: 'Полная занятость: закрыт для найма — вакансии сейчас не рассматриваю.',
      consultingOpen: 'Частный консалтинг: открыт — прямая работа со мной от $150/час.',
      ctaEmail: 'Написать на почту',
      ctaTelegram: 'Написать в Telegram',
    },
    contributions: {
      label: 'Вклад в open-source',
      subtitle: 'Подтверждённая работа в крупных проектах — репорты, приведшие к фиксам, upstream PR/MR и обсуждение дизайна API.',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — диагностика краша в CI',
          desc: 'Выявил и описал падение upload-symbols 3.20 («Path to CoreSymbolication is invalid» + SEGFAULT) на headless macOS CI-раннерах (с дополнительного аккаунта). Напрямую помогло команде Google выпустить фикс в PR #16007 / Firebase SDK 12.12.1 с чтением DEVELOPER_DIR.',
        },
        cmake: {
          title: 'CMake — upstream MR и обсуждение именования API',
          desc: 'Автор upstream merge request !12871 в документацию CMake 4.6.0 об ограничениях генератора Xcode для per-configuration target_sources, а также участник дискуссии с мейнтейнерами по именованию и архитектуре транзитивного install(TARGETS) (#23505).',
        },
        sdl3: {
          title: 'SDL3 — upstream Pull Request',
          desc: 'Прямой pull request в libsdl-org/SDL (PR #16554), основанный на реальном опыте кросс-платформенной интеграции SDL3 в продакшен-движок.',
        },
        diagnostics: {
          title: 'Диагностика Linux и инженерные руководства',
          desc: 'Разобрал сбой static-TLS в glibc на Fedora (GModPatchTool #232) — решение попало в официальный FAQ проекта. Веду публичные руководства по C++/CMake, технический глоссарий и хендбук по AI-инженерии.',
        },
      },
    },
    about: {
      label: 'Обо мне',
      p1: 'R&D системный инженер и технический организатор с опытом 3+ года в разработке кросс-платформенного C++ для игровых движков, а также независимый исследователь и консультант.',
      p2: 'В Lesta Games (Engine Core, Tanks Blitz) разрабатываю низкоуровневые системы движка для 10M+ активных игроков на Linux, Windows, macOS, iOS и Android из единого дерева CMake.',
      p3: 'Помимо движковой разработки занимаюсь реверс-инжинирингом, разбором проблем античита и приватными информационными исследованиями (OSINT) — с тем же строгим доказательным подходом.',
      philosophyLabel: 'Инженерный подход',
      philosophy: 'Статический анализ вместо тушения пожаров в рантайме. Инварианты на этапе компиляции вместо догадок. Простые, поддерживаемые системы без лишней сложности.',
      focusLabel: 'Ключевые результаты',
      focusItems: [
        'Системы движка для 10M+ активных игроков',
        'Единое дерево сборки CMake под 5 нативных платформ',
        'Вклад в upstream Google Firebase, Kitware CMake и SDL3',
        'Техническое лидерство в R&D, античит-диагностика и OSINT',
      ],
    },
    experience: {
      label: 'Опыт',
      subtitle: 'Инженерный опыт, техническое руководство и независимые исследования.',
      items: [
        {
          year: 'Сейчас',
          title: 'Независимый R&D-консультант и исследователь',
          company: 'Частная практика · Консалтинг от $150/час',
          desc: 'Прямой индивидуальный консалтинг и исследования: архитектура C++/CMake, техническая организация R&D, диагностика античита и бинарный анализ, приватные информационные исследования (OSINT).',
          tags: ['Консалтинг', 'R&D', 'Античит', 'OSINT', 'C++ / CMake'],
        },
        {
          year: '2023–сейчас',
          title: 'C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Разработка внутренних систем кросс-платформенного игрового движка для 10M+ игроков. Единая сборка CMake, профилирование Tracy, интеграция SDL3, аудио-пайплайны Wwise и оптимизация производительности.',
          tags: ['C++20/23', 'CMake', 'SDL3', 'Tracy', 'Wwise'],
        },
        {
          year: '2023–2025',
          title: 'Технический лид · Симуляторные системы',
          company: 'Контракт — тренажёр ЗРК «Оса»',
          desc: 'Организовал и возглавил команду из 4 разработчиков при создании сетевого кросс-платформенного симулятора на Godot. Отвечал за архитектуру, вехи, код-ревью, взаимодействие с заказчиками и синхронизацию узлов в реальном времени.',
          tags: ['Team Lead', 'Организация R&D', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021–2025',
          title: 'Аэрокосмический и embedded R&D',
          company: 'БГУ — ФРФиКТ',
          desc: 'Разработка моделей парсинга телеметрии термальных датчиков для спутника CubeSat-2. Участие в ракетостроительных соревнованиях с МГУ (взрослая лига, боевые пуски), разработка БПЛА.',
          tags: ['C++', 'Embedded', 'Телеметрия', 'Космос'],
        },
        {
          year: '2023',
          title: 'Интенсив по современному C++ и рендерингу',
          company: 'Программа Леонида Чайки',
          desc: 'Завершил интенсив по современному C++, обобщённому программированию и архитектуре кросс-платформенных рендер-движков перед выходом в Lesta Games.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018–2020',
          title: 'Реверс-инжиниринг и руководитель проекта локализации',
          company: 'Независимый релиз сообщества',
          desc: 'Реверс-инжиниринг бинарных файлов для полной русской локализации World Conqueror 4. Организация переводчиков и актёров озвучки, интеграция ассетов, краудфандинг. Обзор на YouTube — 42K+ просмотров.',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: 'Видео-обзор',
          tags: ['Reverse Engineering', 'Управление проектом', 'Бинарный анализ'],
        },
      ],
    },
    projects: {
      label: 'Open Source',
      subtitle: 'Избранные публичные репозитории — синхронизируются с GitHub.',
      view: 'Репозиторий',
      noDesc: 'Описание отсутствует.',
    },
    skills: {
      label: 'Компетенции и стек',
      subtitle: 'Ключевые технологии, исследовательские направления и рабочий инструментарий.',
      languages: 'Языки и стандарты',
      systems: 'Сборка, CI и платформы',
      engine: 'Движок и производительность',
      anticheat: 'Реверс-инжиниринг и античит',
      osint: 'Приватные исследования и OSINT',
      leadership: 'Организация R&D и тулинг',
    },
    contact: {
      label: 'Связаться',
      text: 'Прямые обращения по консалтингу, техническому аудиту, организации R&D, диагностике античита или приватным инфо-исследованиям — от $150/час.',
      closedNotice: 'Предложения по найму в штат сейчас не рассматриваю.',
      share: 'Поделиться',
      copied: 'Ссылка скопирована',
    },
    footer: 'Собрано на Astro и Tailwind CSS',
  },

  zh: {
    meta: {
      title: 'Evgeniy Gleba — R&D 系统工程师与独立顾问',
      description: '跨平台 C++ 系统、技术研发组织、逆向工程与反作弊诊断、私密信息研究 (OSINT)。独立咨询 $150/小时起。目前暂不接受全职工作。',
    },
    nav: {
      services: '服务',
      contributions: '上游贡献',
      about: '关于',
      experience: '经历',
      projects: '项目',
      skills: '能力栈',
      contact: '联系',
    },
    hero: {
      closedBadge: '暂不接受全职工作',
      consultingBadge: '咨询 $150/小时起',
      role: 'R&D 系统工程师 · 技术组织者 · 独立研究员',
      summary: '专注于生产级跨平台 C++ 与构建架构（CMake、SDL3）、技术研发组织执行、逆向工程与反作弊问题诊断，以及审慎的私密信息研究（OSINT）。以个人身份直接合作。',
      primaryCta: '服务与咨询',
      secondaryCta: '上游开源贡献',
      printCta: '打印 / PDF',
    },
    metrics: {
      years: '年生产级 C++',
      platforms: '个原生平台',
      rateValue: '$150/时起',
      rateLabel: '独立咨询',
      jobsValue: '暂关闭',
      jobsLabel: '全职职位',
    },
    services: {
      label: '服务与技术咨询',
      subtitle: '直接与工程师本人对接，无代理层、无中间环节。',
      ratePill: '$150 / 小时起',
      directNote: '支持按小时咨询、专项技术审计或短期研发合作。可签 NDA，异步优先，开工前明确范围。',
      items: {
        systems: {
          title: 'C++ 与跨平台构建架构',
          desc: '现代 CMake 构建树、多平台原生工具链（Linux、Windows、macOS、iOS、Android NDK）、CI/CD 流水线、编译器/SDK 崩溃排查与性能分析。',
        },
        rd: {
          title: 'R&D 技术组织与引擎核心',
          desc: '将模糊的研发需求拆解为可交付里程碑。涵盖游戏引擎架构（SDL3、图形、音频、热重载）、设计评审与小型工程团队协调。',
        },
        anticheat: {
          title: '逆向工程与反作弊诊断',
          desc: '二进制与内存分析、运行时完整性排查、API Hook 与注入机制诊断、反作弊问题定位及旧软件资产恢复。',
        },
        osint: {
          title: '私密信息研究与 OSINT',
          desc: '审慎的开源情报（OSINT）调查、技术归因、数字足迹与基础设施测绘，交付结构化、可核验的研究简报。',
        },
      },
      availabilityTitle: '当前状态',
      employmentClosed: '全职求职：暂关闭 — 目前不接受全职岗位邀约。',
      consultingOpen: '独立咨询：开放 — 个人直接承接，$150/小时起。',
      ctaEmail: '邮件联系',
      ctaTelegram: 'Telegram 联系',
    },
    contributions: {
      label: '上游开源贡献',
      subtitle: '在主流开源生态中的真实工程记录 — 推动修复的漏洞报告、上游 PR/MR 以及 API 设计讨论。',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — CI 崩溃根因定位',
          desc: '报告并定位了 upload-symbols 3.20 在 macOS 无头 CI 环境下的 CoreSymbolication 路径报错与段错误（通过备用账号提交），直接协助 Google 在 PR #16007 / Firebase SDK 12.12.1 中通过读取 DEVELOPER_DIR 完成修复。',
        },
        cmake: {
          title: 'CMake — 上游 MR 与 API 命名讨论',
          desc: '提交上游文档合并请求 !12871，明确 Xcode 生成器对按配置 target_sources 的限制（CMake 4.6.0）；并参与了与 CMake 维护者关于 install(TARGETS) 传递闭包的命名与 API 设计讨论（#23505）。',
        },
        sdl3: {
          title: 'SDL3 — 上游 Pull Request',
          desc: '直接向 libsdl-org/SDL 提交上游 PR #16554，源于生产环境中桌面与移动端跨平台引擎集成的实战经验。',
        },
        diagnostics: {
          title: 'Linux 系统排查与工程手册',
          desc: '定位 Fedora 下 glibc 静态 TLS 故障（GModPatchTool #232），方案已被收录至官方 FAQ。持续维护 C++/CMake 交叉编译指南、术语表及 AI 工程实践手册。',
        },
      },
    },
    about: {
      label: '关于',
      p1: '我是一名 R&D 系统工程师与技术组织者，拥有 3 年以上生产级跨平台 C++ 游戏引擎研发经验，同时从事独立安全研究与技术咨询。',
      p2: '在 Lesta Games（Engine Core，Tanks Blitz），我负责支撑 1000 万+ 活跃玩家的底层引擎系统，通过单一 CMake 构建树覆盖 Linux、Windows、macOS、iOS 与 Android。',
      p3: '在核心引擎之外，我深耕逆向工程、反作弊问题排查与私密信息研究（OSINT），以同样严谨的循证方法分析二进制文件、运行时环境与公开情报。',
      philosophyLabel: '工程理念',
      philosophy: '静态分析优于运行时救火，编译期约束优于防御性猜测。追求简洁、可维护、每一行都在生产中有明确价值的系统。',
      focusLabel: '核心实绩',
      focusItems: [
        '服务 1000 万+ 活跃玩家的底层引擎系统',
        '单一 CMake 构建树覆盖 5 大原生平台',
        'Google Firebase、Kitware CMake 与 SDL3 上游贡献',
        'R&D 团队技术组织、反作弊诊断与 OSINT 研究经验',
      ],
    },
    experience: {
      label: '经历',
      subtitle: '工程研发、技术组织与独立研究履历。',
      items: [
        {
          year: '持续进行',
          title: '独立 R&D 顾问与私密信息研究员',
          company: '个人实践 · 直接咨询（$150/小时起）',
          desc: '以个人身份提供跨平台 C++/CMake 架构、R&D 技术组织、反作弊与运行时完整性诊断、逆向工程以及私密信息研究（OSINT）服务。',
          tags: ['独立咨询', 'R&D', '反作弊', 'OSINT', 'C++ / CMake'],
        },
        {
          year: '2023–至今',
          title: 'C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '负责支撑 1000 万+ 活跃玩家的跨平台游戏引擎核心系统：统一 CMake 构建体系、Tracy 帧性能分析、SDL3 集成、Wwise 音频管线及移动端/桌面端性能优化。',
          tags: ['C++20/23', 'CMake', 'SDL3', 'Tracy', 'Wwise'],
        },
        {
          year: '2023–2025',
          title: '技术负责人 · 仿真系统',
          company: '项目合同 — ZRK Osa 训练模拟器',
          desc: '组织并带领 4 人开发团队使用 Godot 交付跨平台联网军事训练模拟器，负责架构设计、里程碑推进、代码评审及多端实时协同。',
          tags: ['技术负责', '研发组织', '网络同步', '实时系统', 'Godot'],
        },
        {
          year: '2021–2025',
          title: '航天与嵌入式系统研发',
          company: '白俄罗斯国立大学 — RFCT',
          desc: '为 CubeSat-2 卫星开发热传感器解析模型；与莫斯科国立大学共同参与火箭工程竞赛（成人组实弹发射）及无人机原型研发。',
          tags: ['C++', '嵌入式', '遥测', '航天'],
        },
        {
          year: '2023',
          title: '现代 C++ 与跨平台渲染强化课程',
          company: 'Leonid Chaika Intensive Program',
          desc: '系统完成现代 C++、泛型编程及跨平台渲染引擎架构强化训练，随后加入 Lesta Games 引擎核心团队。',
          tags: ['C++20', '泛型编程', '图形渲染'],
        },
        {
          year: '2018–2020',
          title: '逆向工程与本地化项目负责人',
          company: '社区独立发布',
          desc: '逆向分析游戏二进制文件完成《世界征服者 4》完整俄语本地化，统筹翻译、配音与音频资产集成，获 4.2 万+ 播放量视频评测。',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: '视频评测',
          tags: ['逆向工程', '项目组织', '二进制分析'],
        },
      ],
    },
    projects: {
      label: '开源项目',
      subtitle: '精选公开仓库 — 由 GitHub 自动同步。',
      view: '查看仓库',
      noDesc: '暂无描述。',
    },
    skills: {
      label: '能力与技术栈',
      subtitle: '核心系统工程、研究领域与日常工具链。',
      languages: '语言与标准',
      systems: '构建、CI 与平台',
      engine: '引擎与性能',
      anticheat: '逆向与反作弊',
      osint: '私密研究与 OSINT',
      leadership: 'R&D 组织与工具',
    },
    contact: {
      label: '联系合作',
      text: '欢迎直接洽谈技术咨询、架构审计、R&D 组织、反作弊诊断或私密信息研究 — $150/小时起。',
      closedNotice: '目前暂不接受全职工作邀约。',
      share: '分享页面',
      copied: '已复制链接',
    },
    footer: '基于 Astro 与 Tailwind CSS 构建',
  },
} as const satisfies Record<string, Locale>;

export type Language = keyof typeof languages;
