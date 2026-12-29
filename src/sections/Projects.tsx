import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="04 / Projects"
          title="Projects"
          sub="Real projects I built or am building — a live store, public learning notes, a Python tool, and this portfolio."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accentdark sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-white">{project.name}</h3>
                  <span className="shrink-0 rounded-full border border-accentdark px-2.5 py-1 text-[11px] font-semibold text-accent">
                    {project.status}
                  </span>
                </div>
                <p className="mt-3 flex-1 leading-relaxed text-neutral-400">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tech.map((tech) => (
                    <li key={tech} className="rounded-md bg-neutral-800 px-2.5 py-1 font-mono text-xs text-neutral-300">
                      {tech}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-emerald-400"
                >
                  {project.linkLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
