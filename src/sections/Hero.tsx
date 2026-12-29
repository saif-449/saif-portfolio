import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';

const terminalLines = [
  { cmd: 'whoami', out: 'saif — CST student, cyber security learner' },
  { cmd: 'cat focus.txt', out: 'Networking · Linux · Python · Kali lab' },
  { cmd: 'cat goal.txt', out: 'Web/API Pentesting + Cloud Security → AppSec' },
];

export default function Hero() {
  return (
    <section id="top" className="grid-bg relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:pb-28 lg:pt-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-medium text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            Open to Cyber Security learning &amp; internship opportunities
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I am <span className="text-accent">{profile.name}</span>
          </h1>
          <p className="mt-4 text-xl font-semibold text-neutral-200">
            {profile.role} · {profile.goal}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-neutral-400">
            Diploma in Computer Science &amp; Technology student at Mymensingh Polytechnic Institute.
            Networking fundamentals and Linux basics are done, Python is in progress, and I practise
            hands-on in a Kali Linux lab — documenting real progress, step by step.
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-neutral-400">
            <MapPin className="h-4 w-4 text-accent" aria-hidden /> {profile.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-emerald-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl border border-line bg-panel shadow-2xl"
          aria-label="Terminal summary"
        >
          <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-neutral-700" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-neutral-700" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-accentdark" aria-hidden />
            <span className="ml-2 font-mono text-xs text-neutral-500">saif@kali: ~</span>
          </div>
          <div className="space-y-5 px-5 py-6 font-mono text-sm leading-relaxed">
            {terminalLines.map((line, i) => (
              <motion.div
                key={line.cmd}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.45, duration: 0.4 }}
              >
                <p className="text-neutral-300">
                  <span className="text-accent">$</span> {line.cmd}
                </p>
                <p className="mt-1 text-neutral-500">{line.out}</p>
              </motion.div>
            ))}
            <p className="text-neutral-300">
              <span className="text-accent">$</span>{' '}
              <span className="inline-block h-4 w-2 animate-pulse bg-accent align-middle" aria-hidden />
            </p>
          </div>
        </motion.div>
      </div>
      <div className="flex justify-center pb-10">
        <a href="#about" aria-label="Scroll to About" className="text-neutral-500 transition-colors hover:text-accent">
          <ArrowDown className="h-6 w-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
