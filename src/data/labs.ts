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
  title?: string;
  label?: string;
  notes: string[];
}

export interface LabFeature {
  name: string;
  detail?: string;
}

export interface LabUseCase {
  title: string;
  description: string;
}

export interface LabLink {
  label: string;
  href: string;
}

export interface LabPolicyBlock {
  title: string;
  paragraphs?: string[];
  items?: string[];
  after?: string[];
  links?: LabLink[];
}

export interface LabPolicySection extends LabPolicyBlock {
  subsections?: LabPolicyBlock[];
}

export interface LabPrivacy {
  updated?: string;
  summary?: string;
  sections: LabPolicySection[];
}

export interface LabPageIntro {
  howToUse?: string;
  faq?: string;
  changelog?: string;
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
  installNote?: string;
  useCases?: LabUseCase[];
  features?: LabFeature[];
  howToUse?: LabHowToStep[];
  techStack?: string[];
  stackIntro?: string;
  stackNotes?: string[];
  faq?: LabFaqItem[];
  changelog?: LabChangelogEntry[];
  pageIntro?: LabPageIntro;
  privacy?: LabPrivacy;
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
      'Kill the logout → login loop. Account Switcher keeps multiple website sessions on your device and switches between them in one click.',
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
      'https://chromewebstore.google.com/detail/account-switcher/lbfnppdlkmbhiallnmpalgcfaifpigmm',
    installNote: 'Chrome Web Store · Firefox Add-ons listing coming soon',
    view: '/labs/account-switcher',
    github: 'https://github.com/ogisetiawan/account-switcher',
    logo: '/images/digital-labs/account-switcher-logo.webp',
    demoVideo: '/videos/account-switcher-demo.mp4',
    coverImage: '/images/digital-labs/account-switcher-cover.webp',
    date: '2026-12-12',
    useCases: [
      {
        title: 'Web dev UAT & QA',
        description:
          'Jump between admin, user, and guest roles on staging without logging out. Useful for regression testing, bug reproduction, and sign-off across personas.',
      },
      {
        title: 'AI rate & token limits',
        description:
          'Hit the daily cap on ChatGPT, Claude, or DeepSeek? Rotate between saved accounts. Each session keeps its own auth state and usage quota.',
      },
      {
        title: 'Multi-account SaaS',
        description:
          'Manage personal and work accounts on the same platform, such as Stripe, Notion, Figma, or internal dashboards, without the logout-login loop.',
      },
      {
        title: 'Client demos & support',
        description:
          "Switch to a client's sandbox or demo account before a call. Support can reproduce issues in the exact account without asking for credentials again.",
      },
      {
        title: 'Agency & freelancer',
        description:
          "Juggle client environments from one browser. Save each client's logged-in session and switch in one click, with no separate browser profiles.",
      },
      {
        title: 'Social & marketing teams',
        description:
          'Handle several brand or client accounts on social platforms and ad managers. Stay signed in to all of them and swap without clearing cookies.',
      },
    ],
    features: [
      { name: 'Save session', detail: 'Snapshot cookies, localStorage, and sessionStorage' },
      { name: 'One-click switch', detail: 'Restore any saved session instantly' },
      { name: 'Add session', detail: 'Clear the current state and log in with another account' },
      { name: 'Rename & delete', detail: 'Manage sessions from the popup' },
      { name: 'Domain management', detail: 'Delete one website or clear every website and session' },
      { name: 'Import JSON', detail: 'Merge website and session backups with strict validation' },
      { name: 'Export JSON', detail: 'Download all websites and sessions as a portable backup' },
      { name: 'Light, dark & system themes', detail: 'Pick a theme or follow the operating system' },
      { name: 'Auto-sync', detail: 'The active session updates after you log in again' },
      { name: 'Smart tab routing', detail: 'Find or open a tab for the target domain' },
      { name: 'Toast notifications', detail: 'Inline feedback for every action' },
      { name: 'Local-only storage', detail: 'chrome.storage.local, with no cloud sync' },
      { name: 'Chrome & Firefox', detail: 'Manifest V3, cross-browser build' },
    ],
    howToUse: [
      {
        title: 'Log in to a website',
        description: 'Open any website that needs an account and log in as usual.',
      },
      {
        title: 'Open Account Switcher',
        description: 'Open Account Switcher from the browser toolbar.',
      },
      {
        title: 'Save the session',
        description: 'Click Save Session (the disk icon) and give the session a name.',
      },
      {
        title: 'Add another account',
        description: 'Use Add Session (+) to save more accounts on the same site.',
      },
      {
        title: 'Switch in one click',
        description: 'Pick a saved session from the detail view to switch instantly.',
      },
    ],
    techStack: ['TypeScript', 'Manifest V3', 'chrome.storage.local', 'Chrome', 'Firefox'],
    stackIntro:
      'Open source and auditable. Account Switcher runs entirely in your browser, with no backend, no telemetry, and no account required.',
    stackNotes: [
      'Open source on GitHub, so you can audit the code yourself',
      'Strict TypeScript and Manifest V3, one codebase for Chrome and Firefox',
      'No telemetry and no external APIs, except an optional favicon fetch',
      'Each session is a local snapshot of cookies, localStorage, and sessionStorage',
      'Auto-sync keeps the active session fresh after you log in again',
    ],
    pageIntro: {
      howToUse:
        'Save any logged-in session locally, add several accounts per website, and switch between them without logging out.',
      faq: 'Quick answers about privacy, how sessions work, and what Account Switcher can do.',
      changelog: 'Release history of the extension. Current build: v2.2.0.',
    },
    faq: [
      {
        question: 'Is my data uploaded to a server?',
        answer:
          'No. All session data stays on your device in chrome.storage.local. Account Switcher does not send cookies, storage, or browsing data to any remote server.',
      },
      {
        question: 'How do I add a second account on the same website?',
        answer:
          'Open the extension and click Add Session to clear the current login. Sign in with the other account in the browser, then click Save and name the new session.',
      },
      {
        question: 'Does switching sessions log me out of other sites?',
        answer:
          'No. Sessions are scoped per website domain. Switching replaces cookies and storage only for the site you picked. Other tabs and domains are left alone.',
      },
      {
        question: 'Can I use it for ChatGPT, Claude, or DeepSeek?',
        answer:
          'Yes. Save each AI account as a separate session, then switch when you hit a rate or token limit. Each session keeps its own authentication state.',
      },
      {
        question: 'Which browsers are supported?',
        answer:
          'Chrome, through the Chrome Web Store. Firefox support is built into the codebase, and the Firefox Add-ons listing is coming soon. Until then you can load the extension manually from the GitHub repository.',
      },
    ],
    changelog: [
      {
        version: 'v2.2.0',
        date: 'July 2026',
        label: 'Latest',
        title: 'Session sync, support tools & personalization',
        notes: [
          'Synchronize active session data after re-login or authentication refresh',
          'Help menu with Getting Started, FAQ, Changelog, and Privacy Policy navigation',
          'Settings menu with validated JSON import/export for websites and sessions',
          'Delete all websites and sessions with typed DELETE ALL confirmation',
          'Light, dark, and system theme modes with saved preferences',
        ],
      },
      {
        version: 'v2.1.2',
        date: 'July 2026',
        title: 'UI polish & extension refinements',
        notes: [
          'Redesigned popup with semantic CSS and improved layout',
          'Updated extension icons and Manifest V3 permissions',
          'Favicon fallback chain for website grid',
        ],
      },
      {
        version: 'v2.0.0',
        date: 'June 2026',
        title: 'New popup experience',
        notes: [
          'Two-page UI: website grid and session detail view',
          'Save, rename, and delete session modals with validation',
          'Delete all sessions for a domain',
          'Toast notification system',
          'Smart tab management: find or create a tab when switching',
        ],
      },
      {
        version: 'v1.1.0',
        date: 'May 2026',
        title: 'Session management improvements',
        notes: [
          'Multi-session support per domain',
          'Active session tracking per website',
          'Improved cookie and web storage capture',
          'Error handling and input validation',
        ],
      },
      {
        version: 'v1.0.0',
        date: 'April 2026',
        title: 'Initial public release',
        notes: [
          'Core session save & switch engine',
          'Cookie + localStorage + sessionStorage architecture',
          'Local-only persistence via chrome.storage.local',
          'Manifest V3 background service worker',
        ],
      },
    ],
    privacy: {
      updated: 'July 1, 2026',
      summary:
        "Account Switcher stores all data locally on your device using the browser's built-in storage API. It never collects, transmits, or shares your personal data, browsing history, or session information with any server or third party.",
      sections: [
        {
          title: '1. Introduction',
          paragraphs: [
            'Account Switcher is a browser extension that lets you save, manage, and switch between multiple account sessions on the same website without logging out and back in. This policy explains what information the extension accesses and how it handles that data.',
            'By installing and using the extension, you agree to the practices described here.',
          ],
        },
        {
          title: '2. Data the extension accesses',
          subsections: [
            {
              title: 'Session data (stored locally)',
              paragraphs: [
                'The extension saves cookie data and browser storage only from websites you choose to save sessions for. All of it is stored in chrome.storage.local and never leaves your device.',
              ],
              items: [
                'Cookies: authentication tokens, session identifiers, and other cookie data from websites you actively save.',
                'Web storage: localStorage and sessionStorage content from websites you actively save.',
                'Session metadata: the name you give each session, the website domain, and when the session was last used.',
              ],
            },
            {
              title: 'Tab information',
              paragraphs: [
                'When the popup opens, the extension reads the URL of the active tab to know which website you are on. The URL is used only to:',
              ],
              items: [
                "Show that website's saved sessions.",
                'Save a session for the current website.',
                'Switch sessions on the correct tab.',
              ],
              after: [
                'Tab URLs are not stored. They are held in memory while the popup is open and discarded when it closes.',
              ],
            },
            {
              title: 'No personal information',
              paragraphs: ['The extension does not collect, store, or transmit:'],
              items: [
                'Your name, email address, or any contact information.',
                'Your browsing history, apart from the current tab URL held temporarily in memory.',
                'Passwords, credit card numbers, or other sensitive financial data.',
                'IP addresses or geolocation data.',
                'Device identifiers or hardware information.',
              ],
            },
          ],
        },
        {
          title: '3. How data is used',
          paragraphs: ["Data is used only to provide the extension's core functions:"],
          items: [
            'Save sessions: capture and store cookies and storage from a website so you can restore that session later.',
            'Switch sessions: restore a saved session by putting its cookies and storage back into the browser.',
            'Create new sessions: clear the current session data so you can log in with a different account.',
            'Organize sessions: show your saved sessions grouped by website, with the names you assign.',
          ],
          after: ['It is not used for analytics, advertising, profiling, or anything beyond these functions.'],
        },
        {
          title: '4. Data storage & retention',
          subsections: [
            {
              title: 'Storage location',
              paragraphs: [
                'All data is stored on your device in chrome.storage.local. The browser sandboxes this storage, so other extensions and websites cannot read it.',
              ],
            },
            {
              title: 'Data retention',
              paragraphs: ['Data is kept until you delete it. You can:'],
              items: [
                'Delete a single session from the session action menu in the popup.',
                'Delete all sessions for a website with the delete icon on the website grid.',
                'Remove all extension data by uninstalling the extension. Uninstalling removes everything it stored.',
              ],
            },
          ],
        },
        {
          title: '5. Data sharing & third parties',
          paragraphs: ['The extension does not share, sell, or transmit data to third parties.'],
          items: [
            'No data is sent to servers or APIs owned by the developer.',
            "The only external request goes to Google's favicon service (https://www.google.com/s2/favicons) to show website icons in the popup. It includes the website domain, such as example.com. Google's Privacy Policy governs how Google uses it.",
            'No analytics SDKs, tracking pixels, or telemetry services are used.',
          ],
        },
        {
          title: '6. Permissions',
          paragraphs: ['The extension asks for these browser permissions:'],
          items: [
            'storage: save and read your session data (cookies, storage, metadata) locally on your device.',
            'cookies: capture and restore cookies when you save or switch sessions.',
            "tabs: read the current tab's URL and switch tabs when activating a session.",
            '<all_urls> or activeTab: access cookies and storage on the website you are viewing. Sessions are saved and restored only for websites you use the extension on.',
          ],
        },
        {
          title: '7. Security',
          paragraphs: [
            "All data lives in the browser's sandboxed storage, so the extension relies on the browser's built-in security. In practice:",
          ],
          items: [
            'No external data transmission, so there is no server to compromise.',
            'Minimal permission scope: only the permissions the features need.',
            'Open source code: the source is public on GitHub for independent review.',
          ],
          after: [
            'The extension saves the full cookie state of a website, which can include authentication tokens. Anyone with physical access to your device could reach these sessions. Treat saved sessions with the same care as saved passwords.',
          ],
        },
        {
          title: '8. Your rights & choices',
          items: [
            'Control your data: view, rename, or delete any saved session from the popup.',
            'Opt out: uninstall the extension at any time from your browser’s extension page. Uninstalling removes all of its data.',
            'Disable: turn the extension off without uninstalling. It cannot access any data until you turn it back on.',
          ],
        },
        {
          title: '9. Changes to this policy',
          paragraphs: [
            'This policy may be updated from time to time. The last-updated date above changes when it does. Material changes are announced in the extension, for example with a notification in the popup.',
          ],
        },
        {
          title: '10. Contact',
          paragraphs: ["Questions about this policy or the extension's data practices:"],
          links: [
            { label: 'GitHub: github.com/ogisetiawan/account-switcher', href: 'https://github.com/ogisetiawan/account-switcher' },
            { label: 'Website: ogisetiawan.github.io', href: 'https://ogisetiawan.github.io' },
          ],
        },
      ],
    },
  },
  {
    slug: 'changelog-release-note',
    title: 'Changelog Release Note',
    category: 'ai-skill',
    status: 'Released',
    summary:
      'An AI skill that writes CHANGELOG.md and CHANGELOG.html from a repository’s Conventional Commits.',
    highlights: [
      'CHANGELOG.md and CHANGELOG.html',
      'Conventional Commits sections',
      'Versions from existing git tags',
      'Unreleased commits kept separate',
      'Skips a changelog it does not own',
    ],
    highlight: 'From git history',
    install: '[TBD]',
    view: '/labs/changelog-release-note',
    github: '[TBD]',
    logo: '/svg/logos/mark.svg',
    coverImage: '/images/digital-labs/qnr-skill-changelog-release-note-cover.webp',
    date: '[TBD]',
    howToUse: [
      {
        title: 'Open the repository',
        description:
          'Ask for a changelog from the root of the git project you want to document. The skill uses that repository, not a different folder.',
      },
      {
        title: 'Generate both files',
        description:
          'The skill runs its script and writes CHANGELOG.md, then renders CHANGELOG.html from that markdown. A second run adds only commits that are not already listed.',
      },
      {
        title: 'Read the sections',
        description:
          'Features land under Added, fixes under Fixed, and other Conventional Commit types under their own headings. Commits after the latest tag stay in Unreleased.',
      },
    ],
    techStack: ['Node.js', 'Git', 'Conventional Commits', 'Keep a Changelog'],
    faq: [
      {
        question: 'Where do version numbers come from?',
        answer:
          'Only from semver tags that already exist, such as v1.2.0. The skill does not invent a version or create a tag.',
      },
      {
        question: 'What happens if CHANGELOG.md already exists?',
        answer:
          'It updates the file only when the changelog marker is present. A file without that marker is left untouched.',
      },
      {
        question: 'Are every commit included?',
        answer:
          'Docs, style, refactor, test, chore, build, and ci commits are omitted unless they are breaking changes. Anything that is not a Conventional Commit is listed under Other.',
      },
    ],
    changelog: [
      {
        version: '[TBD]',
        date: '[TBD]',
        notes: ['[TBD] Release notes for this skill'],
      },
    ],
    privacyPolicy: [
      'Reads commit history from the local git repository you point it at.',
      'Writes CHANGELOG.md and CHANGELOG.html in that same repository.',
      'Does not create a git tag or a commit unless you ask for one.',
      '[TBD] Full privacy policy details',
    ],
  },
];
