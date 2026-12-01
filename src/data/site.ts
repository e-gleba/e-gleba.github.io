// Locale-independent static site data — compiled at build time, zero client JS.

import type { ServiceKey, ContributionKey, SkillKey } from './i18n';

export const dossierMeta = {
  id: 'DOSSIER // E-GLEBA',
  coords: '53.90°N 27.56°E',
} as const;

export const serviceKeys: readonly ServiceKey[] = [
  'osint',
  'anticheat',
  'systems',
  'rd',
] as const;

export interface ContributionLink {
  label: string;
  url: string;
  badge?: string;
}

export interface ContributionEntry {
  key: ContributionKey;
  code: string;
  org: string;
  links: ContributionLink[];
}

export const contributions: ContributionEntry[] = [
  {
    key: 'firebase',
    code: 'REC-01',
    org: 'Google · Firebase',
    links: [
      {
        label: 'firebase-ios-sdk #15896',
        url: 'https://github.com/firebase/firebase-ios-sdk/issues/15896',
        badge: 'Fixed upstream',
      },
    ],
  },
  {
    key: 'cmake',
    code: 'REC-02',
    org: 'Kitware · CMake',
    links: [
      {
        label: 'cmake !12871',
        url: 'https://gitlab.kitware.com/cmake/cmake/-/merge_requests/12871#note_1915628',
        badge: 'MR · 4.6.0',
      },
      {
        label: 'cmake #23505',
        url: 'https://gitlab.kitware.com/cmake/cmake/-/work_items/23505#note_1868381',
        badge: 'API & naming',
      },
    ],
  },
  {
    key: 'sdl3',
    code: 'REC-03',
    org: 'Simple DirectMedia Layer',
    links: [
      {
        label: 'SDL3 PR #16554',
        url: 'https://github.com/libsdl-org/SDL/pull/16554',
        badge: 'Pull request',
      },
    ],
  },
  {
    key: 'diagnostics',
    code: 'REC-04',
    org: 'Linux & Engineering Docs',
    links: [
      {
        label: 'GModPatchTool #232',
        url: 'https://github.com/solsticegamestudios/GModPatchTool/issues/232',
        badge: 'Official FAQ',
      },
      {
        label: 'e-gleba/how-to',
        url: 'https://github.com/e-gleba/how-to',
      },
      {
        label: 'e-gleba/ai',
        url: 'https://github.com/e-gleba/ai',
      },
      {
        label: 'e-gleba/dev-glossary',
        url: 'https://github.com/e-gleba/dev-glossary',
      },
    ],
  },
];

export interface SkillGroup {
  key: SkillKey;
  code: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'osint',
    code: '01',
    items: ['Private Info Research (OSINT)', 'Political & Public-Record Analysis', 'Entity & Attribution Mapping', 'Shodan / Nmap / Infrastructure', 'OPSEC & Hardware Auth (YubiKey)', 'Verifiable Intelligence Briefs'],
  },
  {
    key: 'anticheat',
    code: '02',
    items: ['Anti-Cheat Diagnostics', 'Runtime Integrity Analysis', 'Ghidra / Rizin / radare2', 'GDB / LLDB', 'Memory & ABI Analysis', 'API Hooking · Mach-O / PE'],
  },
  {
    key: 'languages',
    code: '03',
    items: ['C++20 / C++23 (WG21)', 'C17 / C23', 'constexpr Math', 'Multithreading', 'Python 3', 'Obj-C++', 'C++ Contracts (P2900)'],
  },
  {
    key: 'systems',
    code: '04',
    items: ['CMake Build Tuning', 'CTest / doctest', 'CI/CD (GitHub · GitLab · TeamCity)', 'Ninja', 'Clang / LLVM / Xcode', 'Linux / Windows / macOS', 'Android NDK / iOS', 'Docker / Podman'],
  },
  {
    key: 'engine',
    code: '05',
    items: ['SDL3 (GPU, Input, Audio)', 'Wwise Live Project Switch', 'Multithreaded Hot-Reload', 'OpenGL / GLSL', 'Tracy Profiler', 'RenderDoc'],
  },
  {
    key: 'leadership',
    code: '06',
    items: ['R&D Technical Organization', 'Aerospace & Telemetry R&D', 'Static Analysis (clang-tidy)', 'Godbolt / Dogbolt / ABI Explorer', 'Neovim / CLion / Tmux / Alacritty'],
  },
];

export interface ContactLink {
  label: string;
  href: string;
  primary?: boolean;
  svg: string;
}

export const contactLinks: ContactLink[] = [
  {
    label: 'i@egleba.ru',
    href: 'mailto:i@egleba.ru',
    primary: true,
    svg: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/egleba',
    primary: true,
    svg: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/e-gleba',
    svg: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
  },
  {
    label: 'X',
    href: 'https://x.com/e_gleba',
    svg: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  },
  {
    label: 'VK',
    href: 'https://vk.ru/e_gleba',
    svg: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.48 2.708 7.376 2.708z"/></svg>',
  },
];
