// ============================================================
// ALL portfolio content lives in this ONE file.
// Future update = edit this file only (skills status, roadmap
// phase state, projects, links). No component changes needed.
// ============================================================

export const profile = {
  name: 'Saif Khan',
  role: 'Cyber Security Learner',
  goal: 'Aspiring AI Security Engineer',
  location: 'Mymensingh, Bangladesh',
  email: 'alviahmedsaif321@gmail.com',
  github: 'https://github.com/saif-449',
  linkedin: 'https://www.linkedin.com/in/saif449',
  site: 'https://saif449.vercel.app/',
};

export type SkillStatus = 'Done' | 'Learning' | 'Next';

export interface Skill {
  name: string;
  status: SkillStatus;
  detail: string;
}

// Only real progress. Statuses are honest: done / learning now / next in roadmap.
export const skills: Skill[] = [
  { name: 'Networking Fundamentals', status: 'Done', detail: 'TCP/IP, DNS, HTTP/HTTPS, ports, subnetting basics.' },
  { name: 'Linux Basics', status: 'Done', detail: 'Basic commands, filesystem, permissions, sudo, apt basics.' },
  { name: 'Kali Linux Lab', status: 'Learning', detail: 'Kali running in VirtualBox for hands-on practice.' },
  { name: 'Python', status: 'Learning', detail: 'Basics in progress — variables, loops, functions, small scripts.' },
  { name: 'Git & GitHub', status: 'Learning', detail: 'Documenting notes and projects in public repositories.' },
  { name: 'Security Fundamentals', status: 'Next', detail: 'Phase 2 of my roadmap — core security concepts.' },
  { name: 'Recon & Enumeration', status: 'Next', detail: 'Phase 4 — scanning and enumeration in authorized labs.' },
  { name: 'Web Security', status: 'Next', detail: 'Phase 7 — OWASP Top 10 and Burp Suite practice.' },
];

export interface Phase {
  phase: string;
  title: string;
  detail: string;
  state: 'done' | 'current' | 'upcoming';
}

// Summary of my FINAL v3.0 roadmap.
export const roadmap: Phase[] = [
  { phase: 'Phase 0', title: 'Lab Setup', detail: 'VirtualBox + Kali Linux lab ready and in use.', state: 'done' },
  { phase: 'Phase 1', title: 'Networking + Linux', detail: 'Networking fundamentals done, Linux basics done, going deeper.', state: 'current' },
  { phase: 'Phase 2', title: 'Security Fundamentals', detail: 'Core security concepts and safe lab practice.', state: 'upcoming' },
  { phase: 'Phase 3', title: 'Programming (parallel)', detail: 'Python first, plus Bash, JavaScript, SQL basics.', state: 'current' },
  { phase: 'Phase 4', title: 'Recon & Enumeration', detail: 'Finding and mapping attack surface in authorized labs.', state: 'upcoming' },
  { phase: 'Phase 5', title: 'Exploitation + PrivEsc + AD', detail: 'Exploitation, privilege escalation, Active Directory basics.', state: 'upcoming' },
  { phase: 'Phase 6', title: 'eJPT (readiness-based)', detail: 'First certification when lab practice says I am ready.', state: 'upcoming' },
  { phase: 'Phase 7', title: 'Web Security', detail: 'OWASP Top 10, Burp Suite, PortSwigger Academy labs.', state: 'upcoming' },
  { phase: 'Phase 8', title: 'API Security', detail: 'REST/GraphQL testing, auth flaws, BOLA, JWT.', state: 'upcoming' },
  { phase: 'Phase 8.5', title: 'LLM / AI Security', detail: 'Prompt injection, RAG security, AI agent testing.', state: 'upcoming' },
  { phase: 'Phase 9', title: 'Practice + Reporting', detail: 'Machines, writeups, professional reporting.', state: 'upcoming' },
  { phase: 'Phase 10', title: 'Cloud Security', detail: 'AWS/Azure misconfiguration and cloud pentesting.', state: 'upcoming' },
  { phase: 'Phase 11', title: 'AppSec', detail: 'Application security — secure SDLC and code review basics.', state: 'upcoming' },
  { phase: 'Phase 12', title: 'Career', detail: 'Internship / junior pentester roles, portfolio, networking.', state: 'upcoming' },
];

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link: string;
  linkLabel: string;
  status: string;
}

export const projects: Project[] = [
  {
    name: 'NEON STORE',
    description:
      'A full e-commerce web app I built for my own store — product listing, cart and checkout flow with a Supabase backend.',
    tech: ['React', 'Vite', 'Supabase', 'Tailwind CSS'],
    link: 'https://neonstorebd.vercel.app/',
    linkLabel: 'Live site',
    status: 'Live',
  },
  {
    name: 'cyber-learning-notes',
    description:
      'My public learning notes — Networking, Linux and Python basics, written as I study so the progress is real and checkable.',
    tech: ['Markdown', 'GitHub'],
    link: 'https://github.com/saif-449/cyber-learning-notes',
    linkLabel: 'GitHub repo',
    status: 'Ongoing',
  },
  {
    name: 'port-scanner-python',
    description:
      'A Python port scanner I am building while learning Python and networking — socket basics applied to a real tool.',
    tech: ['Python', 'Sockets'],
    link: 'https://github.com/saif-449/port-scanner-python',
    linkLabel: 'GitHub repo',
    status: 'Learning project',
  },
  {
    name: 'This Portfolio',
    description:
      'Rebuilt from a single HTML file into a modern React + TypeScript app with component structure and scroll animations.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://github.com/saif-449/saif-portfolio',
    linkLabel: 'GitHub repo',
    status: 'Live',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
