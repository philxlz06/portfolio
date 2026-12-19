// All site copy lives here. Edit this file to change what the page says.

export const site = {
  name: 'Philip Shaji Baby',
  tagline: 'Backend + AI infrastructure. Building reliable agent systems.',
  prompt: 'philip@philx.dev:~$',
  status: 'status: open to internships',
  robotAlt: 'Pixel-art robot with a blinking chest light',
};

// Theme toggle labels (the button names the mode it switches to)
export const themeLabels = {
  light: '[ light mode ]',
  dark: '[ dark mode ]',
};

// The "command" shown above each section
export const commands = {
  whoami: 'whoami',
  projects: 'ls projects/',
  hackathons: 'cat hackathons.txt',
  now: 'cat now.txt',
  research: 'cat research.txt',
  about: 'cat about.txt',
  stack: 'cat stack.txt',
  exit: 'exit',
};

export const nav = [
  { label: 'projects', href: '#projects' },
  { label: 'github', href: 'https://github.com/philxlz06' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/philip-shaji-baby-499893331/' },
  { label: 'resume', href: '/resume.pdf' },
  { label: 'email', href: 'mailto:philipshajibaby@gmail.com' },
];

// badge: short status shown next to the name ("● live", "★ winner", …)
// links: shown as "→ label"
export const projects = [
  {
    name: 'agent-runtime',
    badge: '● live',
    description:
      'Chaos test of 1,000 random worker kills and freezes across 1,913 runs: zero lost runs, duplicate steps, or double refunds; recovery 2.2 s p50 / 3.1 s p95 with a 2 s lease.',
    detail:
      'durable execution engine for AI agents on Postgres · Python, PostgreSQL, FastAPI, Docker, AWS',
    links: [
      { label: 'runtime.philx.dev', href: 'https://runtime.philx.dev' },
      { label: 'code', href: 'https://github.com/philxlz06/agent-runtime' },
    ],
  },
  {
    name: 'incident-response-agent',
    badge: '● live',
    description:
      'End-to-end eval (4 fault types, 3 runs each): diagnosed 12/12 vs 9/12 for a single-prompt baseline. Fixes run only after human approval, through least-privilege access.',
    detail:
      'AI on-call agent built on agent-runtime · Python, Claude API, Prometheus, PostgreSQL, Docker',
    links: [
      { label: 'incident.philx.dev', href: 'https://incident.philx.dev' },
      { label: 'code', href: 'https://github.com/philxlz06/incident-agent' },
    ],
  },
  {
    name: 'recall-live',
    badge: '★ winner',
    description:
      'Voice scheduling assistant. Winner, Emerging Technology Track at DivHacks @ Columbia University (240+ participants).',
    detail: 'my part: I set up its Supabase database',
    links: [{ label: 'devpost', href: 'https://devpost.com/software/recall-gjvuai' }],
  },
];

// Lines may be plain strings, or { text, link: { label, href } }
export const hackathons = [
  {
    text: 'DivHacks @ Columbia University: winner, Emerging Technology Track',
    link: { label: '↑ recall-live', href: '#recall-live' },
  },
  "Morgan Stanley Code to Give: selected as 1 of 100 participants from 2,200+ applicants; deployed the team's web app to Vercel",
];

export const now = [
  'shipped incident-response-agent with auto-deploy on merge',
  'grinding LeetCode + reading unfamiliar codebases',
  'open to SWE internships',
];

export const research = [
  'Energy-efficient cryptography · research intern, BCC STEM Research Center (May–Aug 2025): benchmarked RSA, AES-256, and Hill Cipher on AWS EC2.',
  'Built a linear regression model in scikit-learn predicting memory use and runtime (R² 0.93 memory, 0.72 runtime).',
];

export const about =
  'First-gen CS student. I like the boring-but-hard parts of software: retries, queues, state that survives a crash, and the logs you read at 2am.';

export const stack = [
  { label: 'languages', items: 'Python, SQL, C++ (coursework)' },
  {
    label: 'backend',
    items: 'FastAPI, asyncio, REST APIs, PostgreSQL (psycopg), Supabase, pytest',
  },
  {
    label: 'infra & devops',
    items: 'Docker (Compose), Linux, AWS (EC2, Lightsail), Caddy, GitHub Actions (CI/CD), Git',
  },
  {
    label: 'ai & observability',
    items: 'Claude API (tool use), LLM evaluation, scikit-learn, Prometheus, Alertmanager',
  },
  { label: 'certification', items: 'AWS Certified Cloud Practitioner' },
];

export const exit = {
  lines: ['logout', 'Connection to philx.dev closed.'],
  footer: '© Philip Shaji Baby',
};
