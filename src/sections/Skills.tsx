import { CheckCircle2, CircleDashed, Loader } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { skills, type SkillStatus } from '../data/portfolio';

const statusStyle: Record<SkillStatus, { icon: typeof CheckCircle2; classes: string }> = {
  Done: { icon: CheckCircle2, classes: 'border-accentdark text-accent' },
  Learning: { icon: Loader, classes: 'border-neutral-600 text-neutral-200' },
  Next: { icon: CircleDashed, classes: 'border-line text-neutral-500' },
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="02 / Skills"
          title="Skills & Learning Status"
          sub="Honest status on every skill — done, learning now, or next in my roadmap. No inflated claims."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => {
            const style = statusStyle[skill.status];
            return (
              <Reveal key={skill.name} delay={(i % 4) * 0.08}>
                <article className="h-full rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accentdark">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-white">{skill.name}</h3>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${style.classes}`}
                    >
                      <style.icon className="h-3.5 w-3.5" aria-hidden />
                      {skill.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">{skill.detail}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
