import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { roadmap } from '../data/portfolio';

const stateClasses = {
  done: 'border-accent bg-accent text-ink',
  current: 'border-accent text-accent',
  upcoming: 'border-line text-neutral-500',
} as const;

const stateLabel = { done: 'Done', current: 'In progress', upcoming: 'Upcoming' } as const;

export default function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="03 / Roadmap"
          title="My Cyber Security Roadmap"
          sub="A phase-based plan I follow daily — fundamentals first, then offensive skills, then specialization in Web/API and Cloud security."
        />
        <ol className="relative space-y-0 border-l border-line pl-0">
          {roadmap.map((item, i) => (
            <Reveal key={item.phase} delay={Math.min(i * 0.04, 0.3)}>
              <li className="relative flex gap-5 pb-8 pl-8 last:pb-0 sm:gap-8">
                <span
                  aria-hidden
                  className={`absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full border bg-ink font-mono text-[11px] font-bold ${stateClasses[item.state]}`}
                >
                  {i}
                </span>
                <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-white">
                      <span className="mr-2 font-mono text-sm text-accent">{item.phase}</span>
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-neutral-500">
                    {stateLabel[item.state]}
                  </span>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
