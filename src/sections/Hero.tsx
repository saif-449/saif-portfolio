import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, MapPin, Shield } from 'lucide-react';
import { profile, projects, roadmap, skills } from '../data/portfolio';

const terminalLines = [
  { cmd: 'whoami', out: 'saif — CST student, cyber security learner' },
  { cmd: 'cat focus.txt', out: 'Networking · Linux · Python · Kali lab' },
  { cmd: 'cat goal.txt', out: 'Web/API Pentesting + Cloud Security → AppSec' },
  { cmd: './status.sh', out: 'Phase 1 + 3 in progress — learning daily, documenting everything' },
];

function useTypewriter(reduced: boolean) {
  const [line, setLine] = useState(reduced ? terminalLines.length : 0);
  const [chars, setChars] = useState(0);
  useEffect(() => {
    if (reduced) { setLine(terminalLines.length); return; }
    if (line >= terminalLines.length) return;
    const cmd = terminalLines[line].cmd;
    if (chars < cmd.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setLine((l) => l + 1); setChars(0); }, 650);
    return () => clearTimeout(t);
  }, [line, chars, reduced]);
  return { line, chars };
}

export default function Hero() {
  const reduced = useReducedMotion() ?? false;
  const { line, chars } = useTypewriter(reduced);
  const doneSkills = skills.filter((s) => s.status === 'Done').length;
  const stats = [
    { value: `${roadmap.length}`, label: 'Roadmap phases' },
    { value: `${projects.length}`, label: 'Real projects' },
    { value: `${doneSkills} done`, label: 'Foundation skills' },
    { value: 'Phase 1+3', label: 'Currently learning' },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="orb -top-32 left-1/4 h-96 w-96 bg-emerald-500/20" aria-hidden />
      <div className="orb right-0 top-40 h-80 w-80 bg-teal-400/10" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:pb-24 lg:pt-24">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="glass inline-flex items-center gap-2.5 rounded-full border border-accent/30 px-4 py-1.5 text-xs font-medium text-zinc-800 dark:text-neutral-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-70" aria-hidden />
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            </span>
            Open to Cyber Security learning &amp; internship opportunities
          </p>
          <h1 className="mt-7 text-5xl font-extrabold leading-[1.05] tracking-tight text-zinc-900 dark:text-white sm:text-6xl lg:text-7xl">
            Hi, I am<br /><span className="text-gradient animate-shimmer">{profile.name}</span>
          </h1>
          <p className="mt-5 flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-neutral-100 sm:text-xl">
            <Shield className="h-5 w-5 shrink-0 text-accent" aria-hidden />
            {profile.role} <span className="text-zinc-500 dark:text-neutral-500">·</span> <span className="text-emerald-700 dark:text-mint">{profile.goal}</span>
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-zinc-600 dark:text-neutral-400">
            Diploma in Computer Science &amp; Technology student at Mymensingh Polytechnic Institute.
            Networking fundamentals and Linux basics are done, Python is in progress, and I practise
            hands-on in a Kali Linux lab — documenting real progress, step by step.
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-zinc-600 dark:text-neutral-400">
            <MapPin className="h-4 w-4 text-accent" aria-hidden /> {profile.location}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-[#04120c]">
              View Projects <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#contact" className="btn-ghost glass rounded-xl border border-line px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white hover:border-accent hover:text-accent">Contact Me</a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="btn-ghost glass inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white hover:border-accent hover:text-accent">
              <Github className="h-4 w-4" aria-hidden /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="btn-ghost glass inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white hover:border-accent hover:text-accent">
              <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line/60 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-panel/90 px-4 py-4">
                <dt className="order-2 mt-1 block text-[11px] uppercase tracking-wider text-zinc-500 dark:text-neutral-500">{s.label}</dt>
                <dd className="font-mono text-xl font-bold text-zinc-900 dark:text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.15 }}
          className="animate-float"
        >
          <div className="relative rounded-2xl bg-[#0c100e] border border-accent/25 shadow-glow" aria-label="Terminal summary">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-red-500/70" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-accent" aria-hidden />
              <span className="ml-2 font-mono text-xs text-neutral-400">saif@kali: ~/portfolio</span>
              <span className="ml-auto rounded border border-accent/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">live lab</span>
            </div>
            <div className="min-h-[300px] space-y-5 px-5 py-6 font-mono text-sm leading-relaxed sm:px-6">
              {terminalLines.map((l, i) => {
                if (i > line) return null;
                const typing = i === line && line < terminalLines.length;
                return (
                  <div key={l.cmd}>
                    <p className="text-neutral-100">
                      <span className="text-accent">saif@kali</span><span className="text-neutral-500">:~$</span>{' '}
                      {typing ? l.cmd.slice(0, chars) : l.cmd}
                      {typing && <span className="animate-blink ml-0.5 inline-block h-4 w-2 bg-accent align-middle" aria-hidden />}
                    </p>
                    {!typing && <p className="mt-1 text-neutral-400">{l.out}</p>}
                  </div>
                );
              })}
              {line >= terminalLines.length && (
                <p className="text-neutral-100">
                  <span className="text-accent">saif@kali</span><span className="text-neutral-500">:~$</span>{' '}
                  <span className="animate-blink inline-block h-4 w-2 bg-accent align-middle" aria-hidden />
                </p>
              )}
            </div>
            <div className="border-t border-line px-5 py-3 font-mono text-[11px] text-neutral-500">
              <span className="text-accent">●</span> VirtualBox · Kali Linux · learning in public
            </div>
          </div>
        </motion.div>
      </div>
      <div className="relative flex justify-center pb-10">
        <a href="#about" aria-label="Scroll to About" className="flex flex-col items-center gap-2 text-zinc-500 dark:text-neutral-500 transition-colors hover:text-accent">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">scroll</span>
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-line pt-2">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
          </span>
        </a>
      </div>
    </section>
  );
}
