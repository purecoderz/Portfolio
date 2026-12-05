// Central content for the portfolio. Edit anything here — every section reads
// from this file, so you never have to touch the components to update copy.

export const profile = {
  name: 'Oyetunji Taofeek Ololade',
  firstName: 'Oyetunji',
  title: 'Backend Developer & Technical Educator',
  location: 'Ilorin, Kwara State, Nigeria',
  email: 'oyetunjiteelad@gmail.com',
  phone: '0906 957 9704',
  availability: 'Available for backend roles & freelance work',
  // Headshot for the About section — files in /public are served from the root
  photo: '/profile.png',
  // Short value proposition shown in the hero
  lead:
    'I design and ship reliable REST APIs, WebSockets, and real-time collaborative systems in Python and Go — backed by clean PostgreSQL schemas and self-hosted Linux infrastructure.',
  // Longer narrative shown in the About section
  about: [
    'I’m a backend developer focused on designing and shipping reliable APIs, relational database schemas, and real-time systems using Python (FastAPI) and PostgreSQL.',
    'I’m also the founder of Logixia Academy, where I architected and self-hosted an interactive coding education platform on Oracle Cloud Infrastructure (OCI) and taught 45+ students live — guiding them from Python fundamentals to practical backend workflows.',
    'Previously, I managed the development and deployment of production web platforms at Mstar Innovation Limited, and built Gopher OS, an interactive Go learning lab that scaled to 600+ peak active users.',
  ],
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/purecoderz', handle: 'purecoderz', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/purecoders', handle: 'purecoders', icon: 'linkedin' },
  { label: 'Website', href: 'https://logixia.com.ng', handle: 'logixia.com.ng', icon: 'globe' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
]

export const stats = [
  { value: '600+', label: 'Peak active users' },
  { value: '45+', label: 'Students taught live' },
  { value: '3', label: 'Platforms shipped' },
  { value: '100%', label: 'Self-hosted on Linux' },
]

// Services render as little editor panes, so each one carries a `file` name for
// the window title bar, `lines` shown as `//` comments, and mono `tags`.
export const services = [
  {
    icon: 'server',
    title: 'Backend & API Development',
    file: 'app/main.py',
    lines: [
      'FastAPI REST APIs with Pydantic validation',
      'JWT authentication & role-based access',
      'Clean separation of routes, logic & DB',
    ],
    tags: ['python', 'fastapi', 'jwt'],
  },
  {
    icon: 'database',
    title: 'Database Design & Modeling',
    file: 'app/models/courses.py',
    lines: [
      'Relational schema design (SQLAlchemy ORM)',
      'ACID transactions & unique constraints',
      'Self-hosted PostgreSQL administration',
    ],
    tags: ['postgresql', 'sqlalchemy', 'sql'],
  },
  {
    icon: 'bolt',
    title: 'Real-Time Systems & Streaming',
    file: 'app/routes/classroom.py',
    lines: [
      'Bidirectional WebSocket state sync',
      'Live classroom audio via MediaMTX',
      'Per-student isolated workspace sessions',
    ],
    tags: ['websockets', 'mediamtx', 'async'],
  },
  {
    icon: 'layers',
    title: 'Deployment & Linux Infrastructure',
    file: 'deploy/Caddyfile',
    lines: [
      'Ubuntu Linux server provisioning on OCI',
      'Reverse proxy & automatic HTTPS via Caddy',
      'Process management & log monitoring',
    ],
    tags: ['ubuntu-linux', 'oracle-cloud', 'caddy'],
  },
  {
    icon: 'card',
    title: 'Payments & Webhook Integrations',
    file: 'app/routes/webhooks.py',
    lines: [
      'HMAC signature verification',
      'Idempotent event processing',
      'Automated Paystack cohort access gating',
    ],
    tags: ['paystack', 'webhooks', 'fastapi'],
  },
  {
    icon: 'cap',
    title: 'Technical Training & Curriculum',
    file: 'academy/curriculum.py',
    lines: [
      'Hands-on Python cohort curriculum',
      'Live coding walkthroughs & mentoring',
      'Automated exercise grading workflows',
    ],
    tags: ['python', 'mentoring', 'cohorts'],
  },
]

export const projects = [
  {
    image: '/logixia.png',
    name: 'Logixia Academy',
    badge: 'Flagship',
    role: 'Founder & Backend Developer',
    live: 'https://logixia.com.ng',
    desc: 'An interactive coding classroom platform I architected and self-hosted on Oracle Cloud Infrastructure. Features real-time WebSocket editors with live instructor access, client-side Python execution via Pyodide with automated grading, live classroom audio through MediaMTX, and Paystack webhook access gating backed by self-hosted PostgreSQL.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'WebSockets', 'Pyodide', 'MediaMTX', 'OCI'],
  },
{
    image: '/webhook.jpeg',
    name: 'Payment Webhook Processor',
    badge: 'Open Source',
    role: 'Backend Developer',
    live: 'https://github.com/purecoderz/payment-webhook-processor',
    cta: 'View source on GitHub',
    desc: '...',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Pytest', 'HMAC-SHA256'],
  },
  {
    // The file on disk is "gopher os.png" — the space has to be URL-encoded
    image: '/gopher%20os.png',
    name: 'Gopher OS',
    badge: '600+ users',
    role: 'Creator & Developer',
    live: 'https://go-learning-lab.vercel.app',
    desc: 'A browser-based interactive Go programming learning lab built with React and Supabase, featuring an integrated code editor, exercises, and workspace. Built to help learners practice Go fundamentals hands-on, scaling to 600+ peak active users.',
    tech: ['React', 'Supabase'],
  },
  {
    image: '/osun.png',
    name: 'Osun Youth Affairs Portal',
    badge: 'Production',
    role: 'Manager & Web Developer',
    live: 'https://osunyouthaffairs.com/home.php',
    desc: 'Managed the development, deployment, and live maintenance of the official Osun State Youth Affairs digital portal during my tenure at Mstar Innovation Limited.',
    tech: ['Web Development', 'PostgreSQL', 'Deployment'],
  },
]

// Rendered as a branching timeline: `dir` is the mono badge, `title` the
// human label, `icon` the badge glyph, `items` the branch leaves.
export const skillGroups = [
  {
    dir: 'languages/',
    title: 'Languages',
    icon: 'code',
    items: ['Python', 'SQL', 'Go', 'JavaScript (ES6+)'],
  },
  {
    dir: 'backend/',
    title: 'Backend & APIs',
    icon: 'server',
    items: ['FastAPI', 'REST APIs', 'WebSockets', 'JWT & HMAC Auth', 'Pydantic', 'Pytest'],
  },
  {
    dir: 'databases/',
    title: 'Databases',
    icon: 'database',
    items: ['PostgreSQL (Self-hosted)', 'SQLAlchemy ORM', 'Alembic Migrations', 'Transactions & Constraints'],
  },
  {
    dir: 'infrastructure/',
    title: 'Infrastructure & Tools',
    icon: 'terminal',
    items: ['Linux (Ubuntu)', 'Oracle Cloud (OCI)', 'Caddy', 'MediaMTX', 'Git & GitHub'],
  },
]

export const education = [
  { title: 'Software & AI Engineering Fellow', org: 'Learn2Earn', year: '2026' },
  { title: 'HND, Statistics', org: 'Federal Polytechnic Ede', year: '2022' },
]
