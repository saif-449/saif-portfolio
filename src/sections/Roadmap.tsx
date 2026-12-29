import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { roadmap } from '../data/portfolio';

const stateLabel = { done: 'Done', current: 'In progress', upcoming: 'Upcoming' } as const;
const labelClasses = {
  done: 'border-accent/50 bg-accent/10 text-accent',
  current: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300',
  upcoming: 'border-line text-zinc-500 dark:text-neutral-500',
} as const;

export default function Roadmap() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="roadmap" className="relative scroll-mt-20 overflow-hidden border-t border-line">
      <div className="orb -left-40 bottom-0 h-80 w-80 bg-emerald-500/10" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          index="03 / Roadmap"
          title="My Cyber Security Roadmap"
          sub="A phase-based plan I follow daily — fundamentals first, then offensive skills, then specialization in Web/API and Cloud security."
        />
        <ol ref={ref} className="relative ml-2 sm:ml-4">
          <span className="absolute bottom-2 left-[13px] top-2 w-px bg-line" aria-hidden />
          <motion.span
            className="absolute bottom-2 left-[13px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-accentdark shadow-[0_0_12px_rgba(16,185,129,.8)]"
            style={{ scaleY }}
            aria-hidden
          />
          {roadmap.map((item, i) => (
            <Reveal key={item.phase} delay={Math.min(i * 0.03, 0.25)}>
              <li className="relative pb-5 pl-14 last:pb-0 sm:pl-16">
                <span
                  aria-hidden
                  className={`absolute left-0 top-4 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-bold ${
                    item.state === 'done'
                      ? 'border-accent bg-accent text-[#04120c]'
                      : item.state === 'current'
                        ? 'animate-pulse-ring border-accent bg-ink text-accent'
                        : 'border-line bg-panel text-zinc-500 dark:text-neutral-500'
                  }`}
                >
                  {item.state === 'done' ? <Check className="h-4 w-4" /> : i}
                </span>
                <article className={`card-hover rounded-2xl border bg-panel p-5 shadow-card sm:p-6 ${item.state === 'current' ? 'border-accent/40' : 'border-line'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-semibold text-zinc-900 dark:text-white">
                      <span className="mr-2.5 rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent">{item.phase}</span>
                      {item.title}
                    </h3>
                    <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${labelClasses[item.state]}`}>
                      {stateLabel[item.state]}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-neutral-400">{item.detail}</p>
                </article>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
