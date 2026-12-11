export interface LabProject {
  title: string;
  category: string;
  status: string;
  summary: string;
  highlights: string[];
  highlight: string;
  install: string;
  date: string;
}

export const labProjects: LabProject[] = [
  {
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
      'No Sign-Up Required'
    ],
    highlight: '100+ installs',
    install: 'https://chromewebstore.google.com/detail/account-switcher/mnabkbkmkplogbcpdkejmnflgbbfgkei',
    date: '2026-12-12',
  },
];
