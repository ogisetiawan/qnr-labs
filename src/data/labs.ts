export type LabCategory = 'extension' | 'ai-skill' | 'other';
export type LabStatus = 'Released' | 'In Progress' | 'Experiment';

export interface LabFaqItem {
  question: string;
  answer: string;
}

export interface LabHowToStep {
  title: string;
  description: string;
}

export interface LabChangelogEntry {
  version: string;
  date: string;
  notes: string[];
}

export interface LabProject {
  slug: string;
  title: string;
  category: LabCategory;
  status: LabStatus;
  summary: string;
  highlights: string[];
  highlight: string;
  install: string;
  view?: string;
  github?: string;
  logo?: string;
  demoVideo?: string;
  coverImage?: string;
  date: string;
  howToUse?: LabHowToStep[];
  techStack?: string[];
  faq?: LabFaqItem[];
  changelog?: LabChangelogEntry[];
  privacyPolicy?: string[];
}

export const labDocPages = [
  { id: 'overview', label: 'Overview', segment: '' },
  { id: 'how-to-use', label: 'How to use', segment: 'how-to-use' },
  { id: 'faq', label: 'FAQ', segment: 'faq' },
  { id: 'changelog', label: 'Changelog', segment: 'changelog' },
  { id: 'privacy', label: 'Privacy Policy', segment: 'privacy' },
] as const;

export type LabDocPageId = (typeof labDocPages)[number]['id'];

export const labDocHref = (slug: string, segment: string) =>
  segment ? `/labs/${slug}/${segment}` : `/labs/${slug}`;

export const labDocPaths = () =>
  labProjects.map((project) => ({
    params: { slug: project.slug },
    props: { project },
  }));

export const labCategories: { id: 'all' | LabCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'extension', label: 'Extensions' },
  { id: 'ai-skill', label: 'AI Skills' },
  { id: 'other', label: 'Other' },
];

export const labProjects: LabProject[] = [
  {
    slug: 'account-switcher',
    title: 'Account Switcher',
    category: 'extension',
    status: 'Released',
    summary:
      'A simple browser extension to save, organize, and switch between multiple website accounts effortlessly',
    highlights: [
      'Multiple Account Management',
      'Quick Account Switching',
      'Saved Account Sessions',
      'Local Data Storage',
      'Privacy-Focused',
      'No Sign-Up Required',
    ],
    highlight: '100+ installs',
    install:
      'https://chromewebstore.google.com/detail/account-switcher/mnabkbkmkplogbcpdkejmnflgbbfgkei',
    view: '/labs/account-switcher',
    github: '[TBD]',
    logo: '/images/digital-labs/account-switcher-logo.webp',
    demoVideo: '/videos/account-switcher-demo.mp4',
    coverImage: '/images/digital-labs/account-switcher-cover.webp',
    date: '2026-12-12',
    howToUse: [
      {
        title: '[TBD] Step 1',
        description: '[TBD]',
      },
    ],
    techStack: ['[TBD]'],
    faq: [
      {
        question: '[TBD]',
        answer: '[TBD]',
      },
    ],
    changelog: [
      {
        version: '[TBD]',
        date: '2026-12-12',
        notes: ['[TBD]'],
      },
    ],
    privacyPolicy: [
      'Local Data Storage',
      'Privacy-Focused',
      'No Sign-Up Required',
      '[TBD] Full privacy policy details',
    ],
  },
];
