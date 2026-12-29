import { CheckCircle2, CircleDashed, Code2, GitBranch, Globe, Loader, Network, Radar, ShieldCheck, TerminalSquare, type LucideIcon } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { skills, type SkillStatus } from '../data/portfolio';

const skillIcons: Record<string, LucideIcon> = {
  'Networking Fundamentals': Network,
  'Linux Basics': TerminalSquare,
  'Kali Linux Lab': ShieldCheck,
  Python: Code2,
  'Git & GitHub': GitBranch,
  'Security Fundamentals': ShieldCheck,
  'Recon & Enumeration': Radar,
  'Web Security': Globe,
};

const statusStyle: Record<SkillStatus, { icon: LucideIcon; classes: string; segments: number; stage: string }> = {
  Done: { icon: CheckCircle2, classes: 'border-accent/50 bg-accent/10 text-accent', segments: 3, stage: 'Foundation complete' },
  Learning: { icon: Loader, classes: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300', segments: 2, stage: 'In progress now' },
  Next: { icon: CircleDashed, classes: 'border-line text-zinc-500 dark:text-neutral-500', segments: 1, stage: 'Up next in roadmap' },
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 overflow-hidden border-t border-line bg-panel/40">
      <div className="orb -right-40 top-10 h-72 w-72 bg-emerald-500/10" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          index="02 / Skills"
          title="Skills & Learning Status"
          sub="Honest status on every skill — done, learning now, or next in my roadmap. No inflated claims, no fake percentages."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => {
            const style = statusStyle[skill.status];
            const Icon = skillIcons[skill.name] ?? ShieldCheck;
            return (
              <Reveal key={skill.name} delay={(i % 4) * 0.08} className="h-full">
                <article className="card-hover group relative h-full overflow-hidden rounded-2xl border border-line bg-panel p-6 shadow-card">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 transition-shadow group-hover:shadow-glow">
                      <Icon className="h-5 w-5 text-accent" aria-hidden />
                    </span>
                    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${style.classes}`}>
                      <style.icon className="h-3.5 w-3.5" aria-hidden />{skill.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">{skill.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-neutral-400">{skill.detail}</p>
                  <div className="mt-5">
                    <div className="flex gap-1.5" aria-hidden>
                      {[0, 1, 2].map((n) => (
                        <span key={n} className={`h-1.5 flex-1 rounded-full ${n < style.segments ? 'bg-accent' : 'bg-zinc-200 dark:bg-neutral-800'}`} />
                      ))}
                    </div>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-neutral-500">{style.stage}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
