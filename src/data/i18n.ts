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
  rows: { label: string; detail: string; state: string }[];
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
  footer: string;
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
      headline: 'Foundations first, then code.',
      steps: [
        {
          id: 'scope',
          tone: 'red',
          sentence: 'Map platforms, deps, and constraints first.',
          badge: 'Scope & Platforms',
          caption: 'Lock down target OSes, third-party SDKs, ABI boundaries, and real bottlenecks before writing feature code.',
          panelTitle: 'target-matrix.cmake',
          panelMeta: '5 PLATFORMS',
          rows: [
            { label: 'Desktop Targets', detail: 'Linux · Windows · macOS', state: 'x64 / arm64' },
            { label: 'Mobile Targets', detail: 'iOS · Android NDK', state: 'Unified ABI' },
            { label: 'Core Dependencies', detail: 'SDL3 · Wwise · Tracy', state: 'Pinned' },
            { label: 'Toolchain Spec', detail: 'Clang · MSVC · Xcode', state: 'C++20 / 23' },
          ],
        },
        {
          id: 'tests',
          tone: 'blue',
          sentence: 'Build cross-platform tests before features.',
          badge: 'Testing First',
          caption: 'Bring up doctest and CTest suites early so edge cases and platform regressions fail loudly on day one.',
          panelTitle: 'ctest --preset cross-platform',
          panelMeta: 'DOCTEST + CTEST',
          rows: [
            { label: 'constexpr Math & Invariants', detail: 'Compile-time & runtime checks', state: 'Verified' },
            { label: 'Multithreaded Stress Cases', detail: 'Live reload & race detection', state: 'TSan / ASan' },
            { label: 'Platform Parity Matrix', detail: 'Linux · Win · macOS · Mobile', state: 'Automated' },
            { label: 'Deterministic Repro Harness', detail: 'Minimal bug & crash fixtures', state: 'Ready' },
          ],
        },
        {
          id: 'infra',
          tone: 'emerald',
          sentence: 'Tune CMake, caching, and CI/CD pipelines.',
          badge: 'Build & Infra',
          caption: 'Fast incremental builds, clean presets, symbol handling, and reproducible CI keep iteration loops tight.',
          panelTitle: 'CMakePresets.json',
          panelMeta: 'CMAKE · CI/CD',
          rows: [
            { label: 'Unified CMake Presets', detail: 'Ninja · Xcode · Visual Studio', state: 'Zero drift' },
            { label: 'Incremental Build Tuning', detail: 'PCH · unity · link time trim', state: 'Fast loop' },
            { label: 'Headless CI & Symbols', detail: 'macOS / Linux / Win runners', state: 'Hardened' },
            { label: 'Dependency Graph Hygiene', detail: 'Clean targets & install rules', state: 'Modular' },
          ],
        },
        {
          id: 'ai',
          tone: 'violet',
          sentence: 'Wire AI workflows into R&D and verification.',
          badge: 'AI-Assisted R&D',
          caption: 'Use AI to accelerate exploration, prototyping, and spec analysis — always gated by real compilers and benchmarks.',
          panelTitle: 'rd-verification.flow',
          panelMeta: 'AI + HUMAN GATE',
          rows: [
            { label: 'Spec & Context Distillation', detail: 'RFCs · headers · upstream diffs', state: 'Structured' },
            { label: 'Rapid Prototype Loops', detail: 'Isolated spikes before core merge', state: 'Scoped' },
            { label: 'Static & ABI Audits', detail: 'Compiler Explorer · Ghidra · AST', state: 'Checked' },
            { label: 'Benchmark Sign-Off', detail: 'Tracy captures & frame budgets', state: 'Measured' },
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
          year: '2025–now',
          title: 'Middle C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Core cross-platform engine systems serving 10M+ active players. CMake build tuning and CI/CD across 5 native platforms, cross-platform testing with doctest & CTest, constexpr math, and multithreaded live reload including concurrent Wwise project switching.',
          tags: ['C++20/23', 'CMake Tuning', 'CI/CD', 'doctest / CTest', 'constexpr Math', 'Multithreading', 'Wwise Reload'],
        },
        {
          year: '2023–2025',
          title: 'Junior C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Cross-platform C++ engine internals across Linux, Windows, macOS, iOS, and Android. Maintained CMake targets, integrated SDL3 and Wwise audio pipelines, profiled with Tracy, and grew into the Middle role.',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', 'Cross-Platform'],
        },
        {
          year: '2023–2025',
          title: 'Team Lead · Simulation Developer',
          company: 'Contract — ZRK Osa Training Simulator',
          desc: 'Led a 4-developer team building a cross-platform networked training simulator in Godot. Owned architecture, milestones, code reviews, stakeholder coordination, and real-time multi-unit sync.',
          tags: ['Team Lead', 'R&D Organization', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021–2025',
          title: 'Aerospace & Embedded Systems',
          company: 'Belarusian State University — RFCT',
          desc: 'Built thermal sensor telemetry parsers for CubeSat-2, studied radiophysics & space weather, competed in rocket engineering (live launches) with Moscow State University, and built embedded UAV prototypes.',
          tags: ['C++', 'Radiophysics', 'Telemetry', 'Aerospace', 'Embedded'],
        },
        {
          year: '2023',
          title: 'Advanced C++ & Rendering Intensive',
          company: 'Leonid Chaika Program',
          desc: 'Intensive course on modern C++, generic programming, and cross-platform rendering engines prior to joining Lesta Games Engine Core.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018–2020',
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
      subtitle: 'My daily engineering tools, AI workflow, systems internals, and research stack.',
      leadership: 'AI Tools & R&D',
      systems: 'Build, CI/CD & Platforms',
      engine: 'Engine & Concurrency',
      languages: 'Languages & Standards',
      anticheat: 'Reverse Eng. & Anti-Cheat',
      osint: 'OSINT & Private Research',
      desc: {
        leadership: 'Agentic AI coding tools, static analysis, and structured R&D execution.',
        systems: 'Fast reproducible CMake builds, automated tests, and 5 native platforms.',
        engine: 'Multithreaded subsystems, live audio hot-reload, and low-level profiling.',
        languages: 'Modern C++20/23, compile-time math invariants, and native interop.',
        anticheat: 'Binary inspection, ABI boundaries, memory tracing, and integrity audits.',
        osint: 'Source-backed public records, infrastructure mapping, and strict OPSEC.',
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
    footer: 'Built with Astro & Tailwind CSS',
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
      headline: 'Сначала фундамент, потом код.',
      steps: [
        {
          id: 'scope',
          tone: 'red',
          sentence: 'Фиксирую платформы, зависимости и ограничения.',
          badge: 'Платформы и зависимости',
          caption: 'До старта разработки я фиксирую целевые ОС, внешние SDK, границы ABI и реальные узкие места системы.',
          panelTitle: 'target-matrix.cmake',
          panelMeta: '5 ПЛАТФОРМ',
          rows: [
            { label: 'Десктоп', detail: 'Linux · Windows · macOS', state: 'x64 / arm64' },
            { label: 'Мобильные цели', detail: 'iOS · Android NDK', state: 'Единый ABI' },
            { label: 'Ключевые SDK', detail: 'SDL3 · Wwise · Tracy', state: 'Зафиксированы' },
            { label: 'Тулчейн', detail: 'Clang · MSVC · Xcode', state: 'C++20 / 23' },
          ],
        },
        {
          id: 'tests',
          tone: 'blue',
          sentence: 'Сначала поднимаю кросс-платформенные тесты.',
          badge: 'Тесты до фич',
          caption: 'Каркас на doctest и CTest запускается раньше новой логики — регрессии ловятся сразу на всех платформах.',
          panelTitle: 'ctest --preset cross-platform',
          panelMeta: 'DOCTEST + CTEST',
          rows: [
            { label: 'constexpr-математика', detail: 'Проверки на компиляции и в рантайме', state: 'Покрыто' },
            { label: 'Многопоточные стресс-тесты', detail: 'Hot-reload и поиск гонок данных', state: 'TSan / ASan' },
            { label: 'Матрица платформ', detail: 'Linux · Win · macOS · Mobile', state: 'Автопрогон' },
            { label: 'Воспроизводимые фикстуры', detail: 'Минимальные репро багов и крашей', state: 'Готово' },
          ],
        },
        {
          id: 'infra',
          tone: 'emerald',
          sentence: 'Настраиваю CMake, кеш и CI/CD.',
          badge: 'Сборка и инфра',
          caption: 'Тюнинг сборок, единые пресеты, работа с символами и стабильный CI сокращают цикл проверки до минимума.',
          panelTitle: 'CMakePresets.json',
          panelMeta: 'CMAKE · CI/CD',
          rows: [
            { label: 'Единые CMake-пресеты', detail: 'Ninja · Xcode · Visual Studio', state: 'Без расхождений' },
            { label: 'Ускорение пересборок', detail: 'PCH · unity · тюнинг линковки', state: 'Быстрый цикл' },
            { label: 'Headless CI и символы', detail: 'Раннеры macOS / Linux / Win', state: 'Стабильно' },
            { label: 'Чистый граф зависимостей', detail: 'Таргеты и правила install()', state: 'Модульно' },
          ],
        },
        {
          id: 'ai',
          tone: 'violet',
          sentence: 'Подключаю AI-инструменты в R&D и проверку.',
          badge: 'AI и R&D-контур',
          caption: 'Использую AI для ускорения прототипов, ресёрча и рутины — но каждое решение проверяется компилятором и замерами.',
          panelTitle: 'rd-verification.flow',
          panelMeta: 'AI + КОНТРОЛЬ',
          rows: [
            { label: 'Разбор спеков и контекста', detail: 'RFC · заголовки · диффы апстрима', state: 'Структурно' },
            { label: 'Быстрые прототипы', detail: 'Изолированные спайки до слияния', state: 'Под контролем' },
            { label: 'Статический и ABI-аудит', detail: 'Godbolt · Ghidra · ревью кода', state: 'Проверено' },
            { label: 'Замеры производительности', detail: 'Профили Tracy и бюджеты кадра', state: 'Замерено' },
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
          year: '2025–сейчас',
          title: 'Middle C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Основные системы кросс-платформенного движка для 10M+ игроков. Тюнинг CMake и CI/CD на 5 нативных платформ, кросс-платформенные тесты на doctest и CTest, constexpr-математика и многопоточный hot-reload, включая переключение проектов Wwise без перезапуска.',
          tags: ['C++20/23', 'CMake Tuning', 'CI/CD', 'doctest / CTest', 'constexpr Math', 'Multithreading', 'Wwise Reload'],
        },
        {
          year: '2023–2025',
          title: 'Junior C++ Engine Core Engineer',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: 'Внутренние системы кросс-платформенного движка на C++ (Linux, Windows, macOS, iOS, Android). Поддержка CMake-таргетов, интеграция SDL3 и Wwise, профилирование в Tracy и рост до Middle.',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', 'Cross-Platform'],
        },
        {
          year: '2023–2025',
          title: 'Team Lead · Разработка симулятора',
          company: 'Контракт — тренажёр ЗРК «Оса»',
          desc: 'Собрал и вёл команду из 4 разработчиков: кросс-платформенный сетевой симулятор на Godot. Архитектура, сроки, код-ревью, общение с заказчиками и синхронизация узлов в реальном времени.',
          tags: ['Team Lead', 'Организация R&D', 'Networking', 'Real-time', 'Godot'],
        },
        {
          year: '2021–2025',
          title: 'Радиофизика, космос и embedded',
          company: 'БГУ — ФРФиКТ',
          desc: 'Писал парсеры телеметрии термальных датчиков для спутника CubeSat-2, изучал радиофизику и космическую погоду, участвовал в ракетных запусках с МГУ и собирал прототипы дронов.',
          tags: ['C++', 'Радиофизика', 'Телеметрия', 'Космос', 'Embedded'],
        },
        {
          year: '2023',
          title: 'Интенсив по C++ и рендерингу',
          company: 'Курс Леонида Чайки',
          desc: 'Интенсив по современному C++, шаблонам и архитектуре кросс-платформенных движков перед переходом в Lesta Games.',
          tags: ['C++20', 'Generic Programming', 'Rendering'],
        },
        {
          year: '2018–2020',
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
      subtitle: 'Мои рабочие инструменты, AI-среда, системный стек и исследовательские задачи.',
      leadership: 'AI-инструменты и R&D',
      systems: 'Сборка, CI/CD и платформы',
      engine: 'Движок и многопоточность',
      languages: 'Языки и стандарты',
      anticheat: 'Реверс и античиты',
      osint: 'OSINT и ресёрч',
      desc: {
        leadership: 'AI-инструменты для разработки, статический анализ и организация R&D.',
        systems: 'Быстрые воспроизводимые сборки CMake, автотесты и 5 нативных платформ.',
        engine: 'Многопоточные подсистемы, live hot-reload Wwise и профилирование.',
        languages: 'Современный C++20/23, constexpr-инварианты и нативная интеграция.',
        anticheat: 'Анализ бинарников, ABI, трассировка памяти и проверка целостности.',
        osint: 'Проверка по первоисточникам, разбор инфраструктуры и жёсткий OPSEC.',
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
    footer: 'Собрано на Astro и Tailwind CSS',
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
      headline: '先打稳地基，再写业务代码。',
      steps: [
        {
          id: 'scope',
          tone: 'red',
          sentence: '先理清目标平台、依赖关系与边界约束。',
          badge: '平台与依赖梳理',
          caption: '写代码前先明确 5 大原生平台、第三方 SDK、ABI 边界与核心瓶颈，避免后期返工。',
          panelTitle: 'target-matrix.cmake',
          panelMeta: '5 大平台',
          rows: [
            { label: '桌面端目标', detail: 'Linux · Windows · macOS', state: 'x64 / arm64' },
            { label: '移动端目标', detail: 'iOS · Android NDK', state: '统一 ABI' },
            { label: '核心依赖', detail: 'SDL3 · Wwise · Tracy', state: '版本锁定' },
            { label: '工具链基线', detail: 'Clang · MSVC · Xcode', state: 'C++20 / 23' },
          ],
        },
        {
          id: 'tests',
          tone: 'blue',
          sentence: '在功能开发前先搭建跨平台测试框架。',
          badge: '测试先行',
          caption: '先跑通 doctest 与 CTest 跨平台测试套件，让回归和边界错误在第一天就暴露出来。',
          panelTitle: 'ctest --preset cross-platform',
          panelMeta: 'DOCTEST + CTEST',
          rows: [
            { label: 'constexpr 数学断言', detail: '编译期与运行期双校验', state: '已验证' },
            { label: '多线程压力测试', detail: '热重载与竞态检测', state: 'TSan / ASan' },
            { label: '多平台一致性矩阵', detail: 'Linux · Win · macOS · 移动端', state: '自动运行' },
            { label: '确定性复现用例', detail: '最小崩溃与缺陷样本', state: '就绪' },
          ],
        },
        {
          id: 'infra',
          tone: 'emerald',
          sentence: '打通 CMake 调优、构建缓存与 CI/CD。',
          badge: '构建与基础设施',
          caption: '统一 CMake 预设、缩短增量编译时间并加固符号与 CI 流水线，让迭代保持高速可靠。',
          panelTitle: 'CMakePresets.json',
          panelMeta: 'CMAKE · CI/CD',
          rows: [
            { label: '统一 CMake 预设', detail: 'Ninja · Xcode · Visual Studio', state: '零漂移' },
            { label: '增量构建调优', detail: 'PCH · unity · 链接耗时优化', state: '快速反馈' },
            { label: '无头 CI 与符号管线', detail: 'macOS / Linux / Win 节点', state: '已加固' },
            { label: '依赖图整洁度', detail: '模块化 Target 与 install 规则', state: '清晰解耦' },
          ],
        },
        {
          id: 'ai',
          tone: 'violet',
          sentence: '把 AI 工作流接入 R&D 与验证闭环。',
          badge: 'AI 辅助 R&D',
          caption: '用 AI 加速调研、原型探索与样板搭建，同时以编译器、静态分析与实测数据作为最终准入门槛。',
          panelTitle: 'rd-verification.flow',
          panelMeta: 'AI + 人工把关',
          rows: [
            { label: '规范与上下文提炼', detail: 'RFC · 头文件 · 上游差异', state: '结构化' },
            { label: '快速原型验证', detail: '隔离实验后再合入核心', state: '可控范围' },
            { label: '静态与 ABI 审计', detail: 'Godbolt · Ghidra · 代码评审', state: '已核验' },
            { label: '性能基准验收', detail: 'Tracy 采样与帧预算把关', state: '数据量化' },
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
          year: '2025–至今',
          title: 'Middle C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '负责支撑 1000 万+ 活跃玩家的跨平台引擎核心：5 平台 CMake 构建调优与 CI/CD、基于 doctest 与 CTest 的跨平台测试、编译期 constexpr 数学库以及多线程热重载（含并发 Wwise 工程切换）。',
          tags: ['C++20/23', 'CMake 调优', 'CI/CD', 'doctest / CTest', 'constexpr Math', '多线程', 'Wwise 热切换'],
        },
        {
          year: '2023–2025',
          title: 'Junior C++ 引擎核心工程师',
          company: 'Lesta Games — Engine Core, Tanks Blitz',
          desc: '开发并维护覆盖 Linux、Windows、macOS、iOS 与 Android 的 C++ 引擎底层，负责 CMake 维护、SDL3 与 Wwise 集成及 Tracy 性能分析，晋升为 Middle 工程师。',
          tags: ['C++20', 'CMake', 'SDL3', 'Tracy', 'Wwise', '跨平台'],
        },
        {
          year: '2023–2025',
          title: '技术负责人 · 仿真系统开发',
          company: '项目合同 — ZRK Osa 训练模拟器',
          desc: '带领 4 人团队基于 Godot 交付跨平台联网训练模拟器，负责架构、里程碑推进、代码评审及多端实时协同。',
          tags: ['Team Lead', 'R&D 组织', '网络同步', '实时系统', 'Godot'],
        },
        {
          year: '2021–2025',
          title: '航天与嵌入式系统研发',
          company: '白俄罗斯国立大学 — RFCT',
          desc: '开发 CubeSat-2 卫星热传感器遥测解析模型，研习无线电物理与空间天气；与莫斯科国立大学共同参与火箭实弹发射竞赛并开发无人机原型。',
          tags: ['C++', '无线电物理', '遥测', '航天', '嵌入式'],
        },
        {
          year: '2023',
          title: '现代 C++ 与跨平台渲染强化课程',
          company: 'Leonid Chaika Program',
          desc: '系统完成现代 C++、泛型编程及跨平台渲染引擎架构强化训练，随后加入 Lesta Games 引擎核心团队。',
          tags: ['C++20', '泛型编程', '图形渲染'],
        },
        {
          year: '2018–2020',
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
      subtitle: '我的日常工具、AI 工作流、底层系统与研究领域。',
      leadership: 'AI 工具与 R&D',
      systems: '构建、CI/CD 与平台',
      engine: '引擎与并发',
      languages: '语言与标准',
      anticheat: '逆向与反作弊',
      osint: 'OSINT 与私密研究',
      desc: {
        leadership: 'Agentic AI 编程工具、静态分析与结构化 R&D 推进。',
        systems: '高效可复现的 CMake 构建、自动化测试与 5 大原生平台。',
        engine: '多线程子系统、Wwise 热切换与低开销性能剖析。',
        languages: '现代 C++20/23、编译期数学约束与原生互操作。',
        anticheat: '二进制分析、ABI 边界、内存追踪与运行期完整性排查。',
        osint: '以一手证据为核心的公开记录分析、基础设施测绘与 OPSEC。',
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
    footer: '基于 Astro 与 Tailwind CSS 构建',
  },
} as const satisfies Record<string, Locale>;

export type Language = keyof typeof languages;
