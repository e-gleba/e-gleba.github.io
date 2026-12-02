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

export interface FocusStep {
  id: 'scope' | 'tests' | 'infra' | 'ai';
  tone: 'red' | 'blue' | 'emerald' | 'violet';
  sentence: string;
  badge: string;
  caption: string;
  panelTitle: string;
  panelMeta: string;
  rows: { label: string; detail: string }[];
}

export interface Locale {
  meta: { title: string; description: string };
  nav: Record<'services' | 'contributions' | 'experience' | 'projects' | 'skills' | 'contact', string>;
  hero: {
    role: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    printCta: string;
  };
  metrics: {
    years: string;
    platforms: string;
    repos: string;
  };
  services: {
    label: string;
    subtitle: string;
    items: Record<ServiceKey, { tag: string; title: string; desc: string }>;
    briefTitle: string;
    briefDesc: string;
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
  focus: {
    eyebrow: string;
    headline: string;
    steps: FocusStep[];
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
    desc: Record<SkillKey, string>;
  } & Record<SkillKey, string>;
  contact: {
    label: string;
    text: string;
    closedNotice: string;
    emailCardMeta: string;
    emailCardDesc: string;
    emailCardCta: string;
    tgCardMeta: string;
    tgCardDesc: string;
    tgCardCta: string;
    share: string;
    copied: string;
  };
  footer: {
    builtWith: string;
    source: string;
    columns: {
      sections: string;
      connect: string;
      openSource: string;
      site: string;
    };
  };
}

export const languages = {
  en: {
    meta: {
      title: 'Evgeniy Gleba — C++ Engine Core Engineer · R&D & Independent Consulting',
      description: 'Middle C++ Engine Core engineer, R&D organizer, reverse engineering & anti-cheat diagnostics, and private information research (OSINT). Direct consulting from $150/hr.',
    },
    nav: {
      services: 'Services',
      contributions: 'Open Source',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Stack',
      contact: 'Contact',
    },
    hero: {
      role: 'Middle C++ Engine Core Engineer · R&D & Research',
      summary: 'I build cross-platform C++ and CMake systems, multithreaded game engine internals, run reverse engineering & anti-cheat diagnostics, and conduct private information research (OSINT). Direct, person-to-person.',
      primaryCta: 'Services & Consulting',
      secondaryCta: 'Upstream Contributions',
      printCta: 'Print / PDF',
    },
    metrics: {
      years: 'Years commercial C++',
      platforms: 'Native platforms',
      repos: 'Public repositories',
    },
    services: {
      label: 'Services & Consulting',
      subtitle: 'Work directly with me — no agencies, no middlemen.',
      items: {
        osint: {
          tag: 'OSINT & Research',
          title: 'Private Information Research & OSINT',
          desc: 'Open-source intelligence investigations, public-record and political/regulatory filings analysis, digital footprint & infrastructure mapping, delivered as clear source-backed briefs.',
        },
        anticheat: {
          tag: 'Security & RE',
          title: 'Reverse Engineering & Anti-Cheat Diagnostics',
          desc: 'Binary, ABI, and memory analysis with Ghidra, Rizin, and GDB/LLDB. Investigating anti-cheat issues, runtime integrity problems, API hooking vectors, and legacy formats.',
        },
        systems: {
          tag: 'C++ · CMake · CI/CD',
          title: 'CMake Build Tuning, CI/CD & Cross-Platform Tests',
          desc: 'Unified CMake builds across Linux, Windows, macOS, iOS, and Android NDK. CI/CD pipelines, doctest + CTest test suites, constexpr math libraries, and compiler/SDK crash triage.',
        },
        rd: {
          tag: 'R&D & Engine Core',
          title: 'R&D Organization & Multithreaded Engine Systems',
          desc: 'Turning messy R&D tasks into working milestones. Game engine internals (SDL3, multithreaded Wwise project switching & hot-reload, Tracy profiling), architecture reviews, and team coordination.',
        },
      },
      briefTitle: 'Working With Me',
      briefDesc: 'Send the problem statement — I scope it directly, set the format, and get to work. NDA-ready, async-first, or focused technical calls.',
      consultingOpen: 'Independent consulting: open — starting from $150/hr or fixed-scope audit.',
      employmentClosed: 'Full-time roles: closed for now — not reviewing job offers.',
      ctaEmail: 'Email',
      ctaTelegram: 'Telegram',
    },
    contributions: {
      label: 'Upstream Contributions',
      subtitle: 'Real bug reports, pull requests, and design discussions across Google Firebase, Kitware CMake, SDL3, and Linux tooling.',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — CI Crash Fix',
          desc: 'Reported and diagnosed upload-symbols 3.20 crashing with "Path to CoreSymbolication is invalid" + SEGFAULT on headless macOS CI runners (via secondary account). Helped Google ship the upstream fix in PR #16007 / Firebase SDK 12.12.1 reading DEVELOPER_DIR.',
        },
        cmake: {
          title: 'CMake — Upstream MR & API Naming',
          desc: 'Authored upstream docs MR !12871 clarifying Xcode generator limits on per-configuration target_sources (CMake 4.6.0), and took part in naming and design discussions with maintainers on transitive install(TARGETS) (#23505).',
        },
        sdl3: {
          title: 'SDL3 — Upstream Pull Request',
          desc: 'Submitted upstream pull request #16554 to libsdl-org/SDL, coming directly out of cross-platform desktop and mobile engine work.',
        },
        diagnostics: {
          title: 'Linux Diagnostics & Public Notes',
          desc: 'Tracked down a Fedora glibc static-TLS crash in GModPatchTool #232 — workaround is linked from the official FAQ. Maintain public C++/CMake guides, a dev glossary, and an AI engineering handbook.',
        },
      },
    },
    focus: {
      eyebrow: 'How I Work',
      headline: 'Understand first, then build.',
      steps: [
        {
          id: 'scope',
          tone: 'red',
          sentence: 'Define the real problem, constraints, and explicit contracts first.',
          badge: 'Scope & Contracts',
          caption: 'Before touching implementation, I separate root causes from symptoms, map constraints, and make assumptions explicit through contract programming.',
          panelTitle: 'Scope & Contracts',
          panelMeta: '01 / 04',
          rows: [
            { label: 'Root-Cause Analysis', detail: 'Separate underlying causes from surface symptoms before proposing fixes' },
            { label: 'Contract Programming', detail: 'Encode preconditions, postconditions, and invariants directly at boundaries' },
            { label: 'System Constraints', detail: 'Clarify target environments, toolchains, ABI limits, and failure modes' },
            { label: 'Clear Milestones', detail: 'Agree on concrete scope, priorities, and objective exit criteria' },
          ],
        },
        {
          id: 'tests',
          tone: 'blue',
          sentence: 'Push invariants into compile-time constexpr checks and reproducible tests.',
          badge: 'Static & Runtime Verification',
          caption: 'Catch mistakes as early as possible: prove invariants at compile time with constexpr verification, and back runtime behavior with minimal repros and sanitizers.',
          panelTitle: 'Verification & Invariants',
          panelMeta: '02 / 04',
          rows: [
            { label: 'constexpr Verification', detail: 'Validate invariants and logic at compile time before binaries ever run' },
            { label: 'Minimal Reproductions', detail: 'Isolate bugs and edge cases into small, deterministic test cases' },
            { label: 'Automated Test Suites', detail: 'Cover critical behavior across targets so regressions fail immediately' },
            { label: 'Runtime Diagnostics', detail: 'Keep sanitizers, assertions, and contract checks active during development' },
          ],
        },
        {
          id: 'infra',
          tone: 'emerald',
          sentence: 'Keep build and CI pipelines simple and fast — feedback speed matters most in the AI era.',
          badge: 'Fast Feedback Pipelines',
          caption: 'When AI makes writing code cheap, fast and predictable verification becomes the real bottleneck. Simple presets and snappy CI keep every loop tight.',
          panelTitle: 'Fast Feedback Pipelines',
          panelMeta: '03 / 04',
          rows: [
            { label: 'High-Speed Feedback Loops', detail: 'Shorten build-test-verify cycles for both engineers and AI agents' },
            { label: 'Simple, Reproducible Pipelines', detail: 'One clean configuration shared across local machines and CI runners' },
            { label: 'Low-Friction Iteration', detail: 'Eliminate flaky jobs, redundant rebuilds, and fragile glue scripts' },
            { label: 'Clean Dependency Boundaries', detail: 'Modular targets and explicit interfaces that stay easy to reason about' },
          ],
        },
        {
          id: 'ai',
          tone: 'violet',
          sentence: 'Use AI to move faster, gated by real tooling and measurable results.',
          badge: 'AI-Native Execution',
          caption: 'AI speeds up codebase exploration, prototyping, and routine changes — compilers, contracts, tests, and real measurements decide what ships.',
          panelTitle: 'AI-Native Delivery',
          panelMeta: '04 / 04',
          rows: [
            { label: 'AI-Assisted Exploration', detail: 'Accelerate research, spec digestion, and isolated prototyping' },
            { label: 'Objective Tooling Gates', detail: 'Every change is verified by compilers, static analysis, tests, and profiling' },
            { label: 'Evidence-Backed Reporting', detail: 'Deliver before/after metrics, logs, and verifiable primary sources' },
            { label: 'Self-Contained Handoff', detail: 'Leave clean documentation and tooling the team can own independently' },
          ],
        },
      ],
    },
    experience: {
      label: 'Experience',
      subtitle: 'Game engine core, simulation leadership, aerospace telemetry, and independent consulting.',
      items: [
        {
          year: 'Ongoing',
          title: 'Independent Consultant & Researcher',
          company: 'Direct Practice · from $150/hr',
          desc: 'Direct consulting and private research: C++/CMake architecture, CI/CD & build tuning, R&D technical organization, anti-cheat & binary diagnostics, and private information research (OSINT).',
          tags: ['Consulting', 'OSINT', 'Anti-Cheat', 'R&D', 'C++ / CMake'],
        },
        {
          year: '2025 – now',
          title: 'Middle C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Core cross-platform engine systems serving 10M+ active players. CMake build tuning and CI/CD across 5 native platforms, cross-platform testing with doctest & CTest, constexpr math, and multithreaded live reload including concurrent Wwise project switching.',
          tags: ['C++20/23', 'CMake Tuning', 'CI/CD', 'doctest / CTest', 'constexpr Math', 'Multithreading', 'Wwise Reload'],
        },
        {
          year: '2023 – 2025',
          title: 'Junior C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Cross-platform C++ engine internals across Linux, Windows, macOS, iOS, and Android. Maintained CMake targets, integrated SDL3 and Wwise audio pipelines, profiled with Tracy, and grew into the Middle role.',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', 'Cross-Platform'],
        },
        {
          year: '2023 – 2025',
          title: 'Team Lead · Simulation Developer',
          company: 'Contract — ZRK Osa Training Simulator',
          desc: 'Led a 4-developer team building a cross-platform networked training simulator in Godot. Owned architecture, milestones, code reviews, stakeholder coordination, and real-time multi-unit sync.',
          tags: ['Team Lead', 'R&D Organization', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021 – 2025',
          title: 'Radiophysics, Aerospace & Embedded Systems',
          company: 'Belarusian State University — RFCT',
          desc: 'Graduated with honors (Red Diploma) in Radiophysics. Built thermal sensor telemetry parsers for CubeSat-2, studied space weather, competed in live rocket launches with Moscow State University, and built embedded UAV prototypes.',
          tags: ['Red Diploma', 'Radiophysics', 'C++', 'Telemetry', 'Aerospace', 'Embedded'],
        },
        {
          year: '2023',
          title: 'Advanced C++ & Rendering Intensive',
          company: 'Leonid Chaika Program',
          desc: 'Intensive course on modern C++, generic programming, and cross-platform rendering engines prior to joining Lesta Games Engine Core.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018 – 2020',
          title: 'Reverse Engineering & Localization Lead',
          company: 'Community Release',
          desc: 'Reverse-engineered game binaries for full Russian localization of World Conqueror 4. Coordinated translators and voice actors, integrated audio assets, and ran community funding (42K+ video review views).',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: 'Video review',
          tags: ['Reverse Engineering', 'Project Lead', 'Binary Analysis'],
        },
      ],
    },
    projects: {
      label: 'Projects',
      subtitle: 'Selected public repositories — synced automatically from GitHub.',
      view: 'View',
      noDesc: 'No description provided.',
    },
    skills: {
      label: 'Stack & Disciplines',
      subtitle: 'Production capabilities across AI-native R&D, multi-platform builds, engine internals, reverse engineering, and intelligence.',
      leadership: 'AI-Native R&D & Ops',
      systems: 'Build, CI/CD & Quality',
      engine: 'Engine & Profiling',
      languages: 'Modern C++ & Systems',
      anticheat: 'Reverse Eng. & Anti-Cheat',
      osint: 'OSINT & Intelligence',
      desc: {
        leadership: 'Agentic harnesses, custom MCP stacks, deterministic guard hooks, and LaTeX / AI-legible docs built for team velocity.',
        systems: 'Cross-generator CMake presets (Ninja, Xcode, VS, Make), pinned toolchains, cross-compilation, auto-lint/test gates, and fast CI.',
        engine: 'Multithreaded real-time subsystems, cross-platform native audio/GPU pipelines, and trace-driven performance diagnostics.',
        languages: 'Boost-inspired C++20/23 with contracts, constexpr/consteval verification, LLVM codegen audits, and native cross-language FFI.',
        anticheat: 'Static disassembly (Ghidra, Rizin, radare2), multi-decompiler auditing, YARA rules, live memory debugging, and integrity checks.',
        osint: 'External attack-surface recon, corporate and regulatory registry research, entity graph pivoting, and hardware-backed OPSEC.',
      },
    },
    contact: {
      label: 'Get in Touch',
      text: 'Direct consulting, CMake/CI audits, R&D organization, anti-cheat diagnostics, or private OSINT research.',
      closedNotice: 'Not considering full-time roles for now.',
      emailCardMeta: 'from $150/hr',
      emailCardDesc: 'Best for detailed technical briefs, build/CI audits, and NDA engagements.',
      emailCardCta: 'Write email',
      tgCardMeta: '@egleba',
      tgCardDesc: 'Fastest channel for quick scoping, OSINT questions, and direct coordination.',
      tgCardCta: 'Message',
      share: 'Share page',
      copied: 'Link copied',
    },
    footer: {
      builtWith: 'Built with Astro & Tailwind CSS',
      source: 'Source code',
      columns: {
        sections: 'Sections',
        connect: 'Connect',
        openSource: 'Open Source',
        site: 'Site',
      },
    },
  },

  ru: {
    meta: {
      title: 'Евгений Глеба — Middle C++ Engine Core инженер · R&D и консалтинг',
      description: 'Middle C++ инженер (Engine Core), организация R&D, реверс-инжиниринг и диагностика античитов, приватный OSINT. Прямой консалтинг от $150/час.',
    },
    nav: {
      services: 'Услуги',
      contributions: 'Вклад в OSS',
      experience: 'Опыт',
      projects: 'Проекты',
      skills: 'Стек',
      contact: 'Контакты',
    },
    hero: {
      role: 'Middle C++ Engine Core инженер · R&D и исследования',
      summary: 'Кросс-платформенный C++ и CMake, многопоточные системы игровых движков, реверс-инжиниринг, задачи вокруг античитов и приватный OSINT. Работаю напрямую, без агентств.',
      primaryCta: 'Услуги и консалтинг',
      secondaryCta: 'Вклад в open-source',
      printCta: 'Печать / PDF',
    },
    metrics: {
      years: 'года коммерческого C++',
      platforms: 'нативных платформ',
      repos: 'открытых репозиториев',
    },
    services: {
      label: 'Услуги и консалтинг',
      subtitle: 'Работаю напрямую как частный специалист — без студий и посредников.',
      items: {
        osint: {
          tag: 'OSINT и ресёрч',
          title: 'Приватный поиск информации и OSINT',
          desc: 'Поиск и проверка данных по открытым источникам, разбор публичных, корпоративных и политических реестров, аудит цифрового следа и инфраструктуры. На выходе — понятный отчёт со ссылками.',
        },
        anticheat: {
          tag: 'Реверс и античиты',
          title: 'Реверс-инжиниринг и проблемы с античитами',
          desc: 'Анализ бинарников, ABI и памяти в Ghidra, Rizin и GDB/LLDB. Разбор конфликтов античитов, проблем целостности рантайма, хуков/инжекций и старых форматов.',
        },
        systems: {
          tag: 'C++ · CMake · CI/CD',
          title: 'Тюнинг сборок CMake, CI/CD и тесты',
          desc: 'Настройка и ускорение сборок CMake под Linux, Windows, macOS, iOS и Android NDK. Пайплайны CI/CD, кросс-платформенные тесты на doctest и CTest, constexpr-математика и разбор падений SDK.',
        },
        rd: {
          tag: 'R&D и движок',
          title: 'Организация R&D и многопоточные системы',
          desc: 'Помогаю выстроить инженерную работу в R&D и довести прототип до продакшена. Движковые подсистемы (SDL3, многопоточное переключение и hot-reload проектов Wwise, Tracy), ревью архитектуры.',
        },
      },
      briefTitle: 'Как со мной работать',
      briefDesc: 'Описываете задачу — я быстро оцениваю объём, фиксирую формат и сразу беру в работу. Можно под NDA, асинхронно или короткими созвонами по делу.',
      consultingOpen: 'Консалтинг открыт: почасово от $150/час или фикс на аудит.',
      employmentClosed: 'Найм в штат: сейчас не рассматриваю предложения о постоянной работе.',
      ctaEmail: 'Почта',
      ctaTelegram: 'Telegram',
    },
    contributions: {
      label: 'Вклад в open-source',
      subtitle: 'Реальные баг-репорты, PR и обсуждения в Google Firebase, Kitware CMake, SDL3 и Linux.',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — фикс краша на CI',
          desc: 'Нашёл и описал причину падения upload-symbols 3.20 («Path to CoreSymbolication is invalid» + SEGFAULT) на macOS CI-раннерах (с запасного аккаунта). Помогло команде Google выкатить фикс в PR #16007 / Firebase SDK 12.12.1 с чтением DEVELOPER_DIR.',
        },
        cmake: {
          title: 'CMake — MR и обсуждение именования API',
          desc: 'Отправил MR !12871 в документацию CMake 4.6.0 про ограничения Xcode с per-configuration target_sources и участвовал в обсуждении с мейнтейнерами по именованию и дизайну транзитивного install(TARGETS) (#23505).',
        },
        sdl3: {
          title: 'SDL3 — Pull Request в upstream',
          desc: 'Прямой pull request #16554 в libsdl-org/SDL по итогам реальной кросс-платформенной интеграции SDL3 на десктоп и мобилки.',
        },
        diagnostics: {
          title: 'Диагностика Linux и публичные заметки',
          desc: 'Разобрал сбой static-TLS в glibc на Fedora (GModPatchTool #232) — решение добавили в официальный FAQ. Веду публичные заметки по C++/CMake, глоссарий и хендбук по работе с AI-инструментами.',
        },
      },
    },
    focus: {
      eyebrow: 'Как я работаю',
      headline: 'Сначала разобраться, потом делать.',
      steps: [
        {
          id: 'scope',
          tone: 'red',
          sentence: 'Сначала фиксирую реальную задачу, ограничения и контракты.',
          badge: 'Задача и контракты',
          caption: 'До написания кода отделяю первопричины от симптомов, разбираю ограничения и явно фиксирую допущения через контрактное программирование.',
          panelTitle: 'Задача и контракты',
          panelMeta: '01 / 04',
          rows: [
            { label: 'Поиск первопричины', detail: 'Отделить реальную проблему от поверхностных симптомов до правок' },
            { label: 'Контрактное программирование', detail: 'Явные предусловия, постусловия и инварианты на границах систем' },
            { label: 'Ограничения среды', detail: 'Платформы, тулчейны, границы ABI и сценарии отказов' },
            { label: 'Понятные этапы', detail: 'Конкретный объём, приоритеты и измеримые критерии готовности' },
          ],
        },
        {
          id: 'tests',
          tone: 'blue',
          sentence: 'Выношу инварианты в constexpr-проверки и воспроизводимые тесты.',
          badge: 'Проверки и инварианты',
          caption: 'Ловлю ошибки как можно раньше: часть инвариантов доказывается на этапе компиляции через constexpr, а рантайм страхуют минимальные репро и санитайзеры.',
          panelTitle: 'Проверки и инварианты',
          panelMeta: '02 / 04',
          rows: [
            { label: 'constexpr-верификация', detail: 'Проверка инвариантов и логики на этапе компиляции до запуска кода' },
            { label: 'Минимальные репро', detail: 'Изоляция багов и краевых случаев в короткие детерминированные кейсы' },
            { label: 'Автоматические тесты', detail: 'Проверка ключевого поведения, чтобы регрессии падали сразу' },
            { label: 'Диагностика рантайма', detail: 'Санитайзеры, ассерты и проверки контрактов в рабочем цикле' },
          ],
        },
        {
          id: 'infra',
          tone: 'emerald',
          sentence: 'Держу сборки и CI простыми и быстрыми — в эпоху AI скорость фидбека решает всё.',
          badge: 'Быстрые пайплайны',
          caption: 'Когда AI делает генерацию кода дешёвой, главным узким местом становится проверка. Простые и быстрые пайплайны дают мгновенную обратную связь.',
          panelTitle: 'Быстрые пайплайны',
          panelMeta: '03 / 04',
          rows: [
            { label: 'Короткий цикл обратной связи', detail: 'Быстрая связка «сборка → тесты → проверка» для людей и AI-агентов' },
            { label: 'Простые воспроизводимые пайплайны', detail: 'Единые понятные пресеты локально и на CI без магии' },
            { label: 'Минимум трения в итерациях', detail: 'Убрать флаки, лишние пересборки и хрупкие скрипты' },
            { label: 'Чистые границы зависимостей', detail: 'Модульная структура и явные интерфейсы, которые легко поддерживать' },
          ],
        },
        {
          id: 'ai',
          tone: 'violet',
          sentence: 'Ускоряюсь с AI, а решения пропускаю через реальные инструменты и замеры.',
          badge: 'AI и проверка фактами',
          caption: 'Использую AI для быстрого разбора кода, прототипов и рутины — но в прод попадает только то, что прошло компилятор, контракты, тесты и профилирование.',
          panelTitle: 'AI-подход и передача',
          panelMeta: '04 / 04',
          rows: [
            { label: 'AI в ресёрче и прототипах', detail: 'Ускорение изучения кодовой базы, спеков и изолированных проверок' },
            { label: 'Объективный контроль тулчейном', detail: 'Компиляторы, статический анализ, тесты и реальные замеры' },
            { label: 'Отчётность на фактах', detail: 'Цифры до и после, логи и проверяемые первоисточники' },
            { label: 'Автономная передача', detail: 'Понятная документация и инструменты, с которыми команда работает сама' },
          ],
        },
      ],
    },
    experience: {
      label: 'Опыт работы',
      subtitle: 'Игровые движки, симуляторы, космос и независимый консалтинг.',
      items: [
        {
          year: 'Сейчас',
          title: 'Независимый консультант и исследователь',
          company: 'Частная практика · от $150/час',
          desc: 'Личный консалтинг и исследования: архитектура C++/CMake, тюнинг сборок и CI/CD, организация R&D, диагностика античитов и бинарников, приватный OSINT.',
          tags: ['Консалтинг', 'OSINT', 'Античиты', 'R&D', 'C++ / CMake'],
        },
        {
          year: '2025 – сейчас',
          title: 'Middle C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Основные системы кросс-платформенного движка для 10M+ игроков. Тюнинг CMake и CI/CD на 5 нативных платформ, кросс-платформенные тесты на doctest и CTest, constexpr-математика и многопоточный hot-reload, включая переключение проектов Wwise без перезапуска.',
          tags: ['C++20/23', 'CMake Tuning', 'CI/CD', 'doctest / CTest', 'constexpr Math', 'Multithreading', 'Wwise Reload'],
        },
        {
          year: '2023 – 2025',
          title: 'Junior C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Внутренние системы кросс-платформенного движка на C++ (Linux, Windows, macOS, iOS, Android). Поддержка CMake-таргетов, интеграция SDL3 и Wwise, профилирование в Tracy и рост до Middle.',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', 'Cross-Platform'],
        },
        {
          year: '2023 – 2025',
          title: 'Team Lead · Разработка симулятора',
          company: 'Контракт — тренажёр ЗРК «Оса»',
          desc: 'Собрал и вёл команду из 4 разработчиков: кросс-платформенный сетевой симулятор на Godot. Архитектура, сроки, код-ревью, общение с заказчиками и синхронизация узлов в реальном времени.',
          tags: ['Team Lead', 'Организация R&D', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021 – 2025',
          title: 'Радиофизика, космос и embedded',
          company: 'БГУ — ФРФиКТ',
          desc: 'Окончил с красным дипломом. Писал парсеры телеметрии термальных датчиков для спутника CubeSat-2, изучал радиофизику и космическую погоду, участвовал в ракетных запусках с МГУ и собирал прототипы дронов.',
          tags: ['Красный диплом', 'Радиофизика', 'C++', 'Телеметрия', 'Космос', 'Embedded'],
        },
        {
          year: '2023',
          title: 'Интенсив по C++ и рендерингу',
          company: 'Курс Леонида Чайки',
          desc: 'Интенсив по современному C++, шаблонам и архитектуре кросс-платформенных движков перед переходом в Lesta Games.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018 – 2020',
          title: 'Реверс-инжиниринг и локализация',
          company: 'Проект сообщества',
          desc: 'Разобрал бинарники игры для полной русской локализации World Conqueror 4. Организовал переводчиков и озвучку, встроил аудио и настроил поддержку через донаты. Видео-обзор набрал 42K+ просмотров.',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: 'Видео-обзор',
          tags: ['Reverse Engineering', 'Управление проектом', 'Бинарный анализ'],
        },
      ],
    },
    projects: {
      label: 'Проекты',
      subtitle: 'Публичные репозитории — подтягиваются автоматически с GitHub.',
      view: 'Открыть',
      noDesc: 'Описание не указано.',
    },
    skills: {
      label: 'Стек и направления',
      subtitle: 'Практические компетенции: AI-инфраструктура, сборки и CI/CD, движки, современный C++, реверс и OSINT.',
      leadership: 'AI-инфраструктура и R&D',
      systems: 'Сборка, CI/CD и качество',
      engine: 'Движок и профилирование',
      languages: 'Современный C++ и ядро',
      anticheat: 'Реверс и античиты',
      osint: 'OSINT и разведка',
      desc: {
        leadership: 'Агентские контуры, MCP-интеграции, хуки правил и чистая документация (LaTeX, Doxygen, графы) для команды и AI.',
        systems: 'Кросс-генераторные CMake-пресеты (Ninja, Xcode, VS, Make), кросс-компиляция, автолинт, санитайзеры и быстрый CI.',
        engine: 'Многопоточные real-time подсистемы, нативные аудио/GPU-пайплайны и диагностика производительности по реальным трейсам.',
        languages: 'C++20/23 в духе Boost с контрактами, constexpr/consteval-верификацией, анализом кодогенерации LLVM и нативным FFI.',
        anticheat: 'Статический реверс (Ghidra, Rizin, radare2), сравнение декомпиляторов, YARA-правила, отладка памяти и аудит античитов.',
        osint: 'Разведка внешней инфраструктуры, разбор корпоративных и регуляторных реестров, графы связей и строгий OPSEC.',
      },
    },
    contact: {
      label: 'Связаться',
      text: 'Консалтинг, аудит CMake и CI/CD, организация R&D, задачи с античитами или приватный OSINT.',
      closedNotice: 'Предложения по найму в штат сейчас не рассматриваю.',
      emailCardMeta: 'от $150/час',
      emailCardDesc: 'Удобно для подробного описания задачи, аудита сборок и работы под NDA.',
      emailCardCta: 'Написать',
      tgCardMeta: '@egleba',
      tgCardDesc: 'Самый быстрый способ обсудить задачу, OSINT-запрос или согласовать созвон.',
      tgCardCta: 'Открыть чат',
      share: 'Поделиться',
      copied: 'Ссылка скопирована',
    },
    footer: {
      builtWith: 'Собрано на Astro и Tailwind CSS',
      source: 'Исходный код',
      columns: {
        sections: 'Разделы',
        connect: 'Связь',
        openSource: 'Open Source',
        site: 'Сайт',
      },
    },
  },

  zh: {
    meta: {
      title: 'Evgeniy Gleba — Middle C++ 引擎核心工程师 · R&D 与独立咨询',
      description: 'Middle C++ 引擎核心工程师、R&D 技术组织者、逆向工程与反作弊诊断、私密信息研究 (OSINT)。个人直接咨询 $150/小时起。',
    },
    nav: {
      services: '服务',
      contributions: '开源贡献',
      experience: '经历',
      projects: '项目',
      skills: '技术栈',
      contact: '联系',
    },
    hero: {
      role: 'Middle C++ 引擎核心工程师 · R&D 与独立研究',
      summary: '专注跨平台 C++ 与 CMake 构建系统、多线程游戏引擎底层、逆向工程与反作弊排查，以及私密信息研究（OSINT）。个人直接对接，无代理环节。',
      primaryCta: '服务与咨询',
      secondaryCta: '上游开源贡献',
      printCta: '打印 / PDF',
    },
    metrics: {
      years: '年商业 C++ 经验',
      platforms: '个原生平台',
      repos: '个公开仓库',
    },
    services: {
      label: '服务与咨询',
      subtitle: '直接与执行工作的工程师对接 — 无代理层、无中间环节。',
      items: {
        osint: {
          tag: 'OSINT 与研究',
          title: '私密信息研究与 OSINT',
          desc: '开源情报调查、公共与政策/监管档案核查、数字足迹与基础设施测绘，交付清晰且附一手信源的简报。',
        },
        anticheat: {
          tag: '安全与逆向',
          title: '逆向工程与反作弊诊断',
          desc: '基于 Ghidra、Rizin 与 GDB/LLDB 的二进制、ABI 与内存分析；排查反作弊冲突、运行时完整性问题、Hook/注入及旧格式恢复。',
        },
        systems: {
          tag: 'C++ · CMake · CI/CD',
          title: 'CMake 构建调优、CI/CD 与跨平台测试',
          desc: '覆盖 Linux、Windows、macOS、iOS 与 Android NDK 的 CMake 调优与 CI/CD 流水线，doctest + CTest 自动化测试、constexpr 数学库及 SDK 崩溃排查。',
        },
        rd: {
          tag: 'R&D 与引擎核心',
          title: 'R&D 组织与多线程引擎系统',
          desc: '将模糊的研发任务落地为可交付里程碑：SDL3、多线程 Wwise 工程热切换与重载、Tracy 性能分析、架构评审及小团队协调。',
        },
      },
      briefTitle: '直接与我对接',
      briefDesc: '发来具体问题 — 我直接评估范围、确认方式并开始推进。支持 NDA、异步沟通或高效技术会议。',
      consultingOpen: '独立咨询开放：按小时 $150/时起或固定范围审计。',
      employmentClosed: '全职职位：暂关闭 — 目前不接受全职岗位邀约。',
      ctaEmail: '邮件',
      ctaTelegram: 'Telegram',
    },
    contributions: {
      label: '上游开源贡献',
      subtitle: '在 Google Firebase、Kitware CMake、SDL3 与 Linux 工具链中的真实贡献。',
      items: {
        firebase: {
          title: 'Firebase iOS SDK — CI 崩溃修复',
          desc: '报告并定位了 upload-symbols 3.20 在 macOS 无头 CI 下的 CoreSymbolication 路径错误与段崩溃（通过备用账号），推动 Google 在 PR #16007 / Firebase SDK 12.12.1 中通过读取 DEVELOPER_DIR 完成修复。',
        },
        cmake: {
          title: 'CMake — 上游 MR 与 API 命名讨论',
          desc: '提交上游文档 MR !12871 说明 Xcode 对按配置 target_sources 的限制（CMake 4.6.0），并参与维护者关于 install(TARGETS) 传递闭包的命名与设计讨论（#23505）。',
        },
        sdl3: {
          title: 'SDL3 — 上游 Pull Request',
          desc: '向 libsdl-org/SDL 提交上游 PR #16554，源于桌面与移动端跨平台引擎集成实战。',
        },
        diagnostics: {
          title: 'Linux 排查与公开工程笔记',
          desc: '定位 Fedora 下 glibc 静态 TLS 故障（GModPatchTool #232），方案已收录于官方 FAQ。持续维护 C++/CMake 指南、术语表及 AI 工程手册。',
        },
      },
    },
    focus: {
      eyebrow: '工作方式',
      headline: '先厘清问题，再动手实现。',
      steps: [
        {
          id: 'scope',
          tone: 'red',
          sentence: '先界定真实问题、系统约束与显式契约。',
          badge: '范围与契约',
          caption: '动代码前先区分根因与表象、梳理边界条件，并通过契约式编程把关键假设显式落到接口上。',
          panelTitle: '范围与契约',
          panelMeta: '01 / 04',
          rows: [
            { label: '根因定位', detail: '在提出改动前，先剥离表面现象找到真正原因' },
            { label: '契约式编程', detail: '在边界处显式声明前置条件、后置条件与不变量' },
            { label: '系统约束梳理', detail: '明确目标平台、工具链、ABI 边界与失效模式' },
            { label: '清晰里程碑', detail: '对齐具体范围、优先级与客观验收标准' },
          ],
        },
        {
          id: 'tests',
          tone: 'blue',
          sentence: '把不变量前移到编译期 constexpr 校验与可复现测试中。',
          badge: '静态与运行期校验',
          caption: '尽量把错误拦在最早阶段：用 constexpr 在编译期验证不变量，再配合最小复现用例与运行时检查守住边界。',
          panelTitle: '校验与不变量',
          panelMeta: '02 / 04',
          rows: [
            { label: 'constexpr 编译期验证', detail: '在程序运行之前就由编译器证明关键逻辑与不变量' },
            { label: '最小复现用例', detail: '把缺陷与边界情况抽离为稳定可重复的精简样本' },
            { label: '自动化测试套件', detail: '覆盖核心行为，让回归在第一时间直接暴露' },
            { label: '运行期诊断检查', detail: '在开发流程中保持 Sanitizers、断言与契约检查常开' },
          ],
        },
        {
          id: 'infra',
          tone: 'emerald',
          sentence: '保持构建与 CI 流水线简单高效 — 在 AI 时代，反馈速度最为关键。',
          badge: '快速反馈流水线',
          caption: 'AI 让写代码变得廉价后，快速、可靠的验证环路成了真正的效率瓶颈。简单顺畅的流水线能让每次迭代都紧贴事实。',
          panelTitle: '快速反馈流水线',
          panelMeta: '03 / 04',
          rows: [
            { label: '极速反馈闭环', detail: '为工程师与 AI 代理压缩「构建 → 测试 → 验证」周期' },
            { label: '简单可复现的流水线', detail: '本地与 CI 共用一套清晰配置，去掉黑盒与隐患' },
            { label: '低摩擦持续迭代', detail: '消除不稳定任务、冗余重编与脆弱胶水脚本' },
            { label: '清晰依赖边界', detail: '模块化结构与显式接口，让系统长期易于推理与维护' },
          ],
        },
        {
          id: 'ai',
          tone: 'violet',
          sentence: '借助 AI 加速推进，并用真实工具链与实测数据把关。',
          badge: 'AI 原生执行',
          caption: '用 AI 提速代码探索、原型验证与常规工作，最终交付由编译器、契约、测试与实测数据客观裁决。',
          panelTitle: 'AI 研发与交付',
          panelMeta: '04 / 04',
          rows: [
            { label: 'AI 辅助调研与原型', detail: '加速代码梳理、规范提炼与隔离式方案验证' },
            { label: '工具链客观把关', detail: '所有改动均需通过编译器、静态分析、测试与性能剖析' },
            { label: '基于证据的汇报', detail: '附改动前后实测数据、日志与可核验的一手信源' },
            { label: '可独立接手的交接', detail: '交付清晰文档与工具，让团队后续能够自主演进' },
          ],
        },
      ],
    },
    experience: {
      label: '工作经历',
      subtitle: '游戏引擎核心、仿真系统团队负责、航天遥测与独立咨询。',
      items: [
        {
          year: '持续进行',
          title: '独立顾问与研究员',
          company: '个人实践 · $150/小时起',
          desc: '直接承接 C++/CMake 架构、CI/CD 与构建调优、R&D 技术组织、反作弊与二进制诊断以及私密信息研究（OSINT）。',
          tags: ['独立咨询', 'OSINT', '反作弊', 'R&D', 'C++ / CMake'],
        },
        {
          year: '2025 – 至今',
          title: 'Middle C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '负责支撑 1000 万+ 活跃玩家的跨平台引擎核心：5 平台 CMake 构建调优与 CI/CD、基于 doctest 与 CTest 的跨平台测试、编译期 constexpr 数学库以及多线程热重载（含并发 Wwise 工程切换）。',
          tags: ['C++20/23', 'CMake 调优', 'CI/CD', 'doctest / CTest', 'constexpr Math', '多线程', 'Wwise 热切换'],
        },
        {
          year: '2023 – 2025',
          title: 'Junior C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '开发并维护覆盖 Linux、Windows、macOS、iOS 与 Android 的 C++ 引擎底层，负责 CMake 维护、SDL3 与 Wwise 集成及 Tracy 性能分析，晋升为 Middle 工程师。',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', '跨平台'],
        },
        {
          year: '2023 – 2025',
          title: '技术负责人 · 仿真系统开发',
          company: '项目合同 — ZRK Osa 训练模拟器',
          desc: '带领 4 人团队基于 Godot 交付跨平台联网训练模拟器，负责架构、里程碑推进、代码评审及多端实时协同。',
          tags: ['Team Lead', 'R&D 组织', '网络同步', '实时系统', 'Godot'],
        },
        {
          year: '2021 – 2025',
          title: '无线电物理、航天与嵌入式系统',
          company: '白俄罗斯国立大学 — RFCT',
          desc: '以优秀荣誉学位（红本毕业证）毕业于无线电物理专业。开发 CubeSat-2 卫星热传感器遥测解析程序，研习空间天气，与莫斯科国立大学共同参与火箭实弹发射竞赛，并制作嵌入式无人机原型。',
          tags: ['荣誉毕业（红本）', '无线电物理', 'C++', '遥测', '航天', '嵌入式'],
        },
        {
          year: '2023',
          title: '现代 C++ 与跨平台渲染强化课程',
          company: 'Leonid Chaika Program',
          desc: '系统完成现代 C++、泛型编程及跨平台渲染引擎架构强化训练，随后加入 Lesta Games 引擎核心团队。',
          tags: ['C++20', '泛型编程', '图形渲染'],
        },
        {
          year: '2018 – 2020',
          title: '逆向工程与本地化项目负责',
          company: '社区项目',
          desc: '逆向分析游戏二进制文件完成《世界征服者 4》完整俄语本地化，统筹翻译、配音与音频集成，视频评测播放量超 4.2 万。',
          link: 'https://www.youtube.com/watch?v=fuOPZzfWoCY',
          linkText: '视频评测',
          tags: ['逆向工程', '项目负责', '二进制分析'],
        },
      ],
    },
    projects: {
      label: '开源项目',
      subtitle: '精选公开仓库 — 自动同步自 GitHub。',
      view: '查看',
      noDesc: '暂无描述。',
    },
    skills: {
      label: '技术栈与方向',
      subtitle: '覆盖 AI 原生研发、多端构建与 CI、实时引擎剖析、现代 C++、逆向安全与技术情报的实战能力。',
      leadership: 'AI 原生 R&D 与组织',
      systems: '构建、CI/CD 与质量',
      engine: '引擎与性能剖析',
      languages: '现代 C++ 与系统核心',
      anticheat: '逆向与反作弊',
      osint: 'OSINT 与技术情报',
      desc: {
        leadership: '面向团队提速的 Agentic 工作流、定制 MCP 工具栈、确定性规则钩子，以及 LaTeX 与 AI 友好型文档图谱。',
        systems: '跨生成器 CMake 预设（Ninja、Xcode、VS、Make）、工具链锁定、多端交叉编译、自动检查与高速 CI 流水线。',
        engine: '多线程实时子系统、跨平台原生音频与 GPU 管线，以及基于真实采样数据的性能与崩溃诊断。',
        languages: '融合 Boost 设计范式、契约编程、constexpr/consteval 编译期验证、LLVM 代码生成审计与原生 FFI 的现代 C++。',
        anticheat: '静态反汇编（Ghidra、Rizin、radare2）、多反编译器交叉审计、YARA 规则编写、实时内存调试与完整性诊断。',
        osint: '外部攻击面测绘、企业与监管档案核查、实体关系图谱关联分析，以及硬件级 OPSEC 保障。',
      },
    },
    contact: {
      label: '联系合作',
      text: '技术咨询、CMake/CI 审计、R&D 组织、反作弊诊断或私密 OSINT 研究。',
      closedNotice: '目前暂不接受全职工作邀约。',
      emailCardMeta: '$150/小时起',
      emailCardDesc: '适合发送详细需求、构建与 CI 审计以及 NDA 合作委托。',
      emailCardCta: '发送邮件',
      tgCardMeta: '@egleba',
      tgCardDesc: '最快沟通渠道 — 适合快速确认范围、OSINT 咨询或安排技术会议。',
      tgCardCta: '发起对话',
      share: '分享页面',
      copied: '已复制链接',
    },
    footer: {
      builtWith: '基于 Astro 与 Tailwind CSS 构建',
      source: '源码仓库',
      columns: {
        sections: '导航',
        connect: '联系与社交',
        openSource: '开源与文档',
        site: '站点',
      },
    },
  },
} as const satisfies Record<string, Locale>;

export type Language = keyof typeof languages;
