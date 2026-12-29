import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

function ThemeToggle({ className = '' }: { className?: string }) {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  );
  const toggle = () => {
    const next = !dark;
    setDark(next);
    const root = document.documentElement;
    root.classList.add('theming');
    root.classList.toggle('dark', next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* private mode */ }
    window.setTimeout(() => root.classList.remove('theming'), 400);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={!dark}
      title={dark ? 'Light theme' : 'Dark theme'}
      className={`btn-ghost flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-zinc-700 hover:border-accent hover:text-accent dark:text-neutral-200 ${className}`}
    >
      {dark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-line/80 shadow-card' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="group flex items-center gap-2.5 font-mono text-sm font-bold text-zinc-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 transition-shadow group-hover:shadow-glow">
            <Terminal className="h-5 w-5 text-accent" aria-hidden />
          </span>
          {profile.name}<span className="animate-blink text-accent" aria-hidden>_</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors ${active === l.href ? 'text-accent' : 'text-zinc-700 dark:text-neutral-300 hover:text-zinc-900 dark:hover:text-white'}`}
              >
                <span className="mr-1 font-mono text-[11px] text-accent/70">0{i + 1}.</span>{l.label}
                <span className={`absolute inset-x-3.5 -bottom-0.5 h-px bg-accent transition-transform duration-300 ${active === l.href ? 'scale-x-100' : 'scale-x-0'}`} aria-hidden />
              </a>
            </li>
          ))}
          <li className="ml-2"><ThemeToggle /></li>
          <li className="ml-3">
            <a href="#contact" className="btn-primary rounded-lg px-4 py-2 text-sm font-bold text-[#04120c]">Hire / Connect</a>
          </li>
        </ul>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button type="button" className="p-1.5 text-zinc-800 dark:text-neutral-200" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="glass border-t border-line px-5 py-4 md:hidden">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2.5 text-base ${active === l.href ? 'bg-accent/10 text-accent' : 'text-zinc-800 dark:text-neutral-200'}`}>
                <span className="mr-2 font-mono text-xs text-accent/70">0{i + 1}.</span>{l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
