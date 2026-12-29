import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="orb -top-24 left-1/2 h-48 w-96 -translate-x-1/2 bg-emerald-500/10" aria-hidden />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-12 sm:flex-row sm:px-8">
        <div>
          <p className="flex items-center gap-2 font-mono text-sm font-bold text-zinc-900 dark:text-white">
            <Terminal className="h-4 w-4 text-accent" aria-hidden />{profile.name}
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-neutral-400">
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind CSS.
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-neutral-500">Real progress only — documented step by step.</p>
        </div>
        <div className="flex items-center gap-3">
          {[
            { href: profile.github, label: 'GitHub', Icon: Github },
            { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}
              className="btn-ghost flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-panel text-zinc-700 dark:text-neutral-300 hover:border-accent hover:text-accent">
              <Icon className="h-5 w-5" />
            </a>
          ))}
          <a href="#top" aria-label="Back to top"
            className="btn-primary flex h-11 w-11 items-center justify-center rounded-xl text-[#04120c]">
            <ArrowUp className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
