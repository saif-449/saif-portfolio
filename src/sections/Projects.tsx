import { ArrowUpRight, FolderGit2, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 overflow-hidden border-t border-line bg-panel/40">
      <div className="orb -right-40 top-24 h-80 w-80 bg-teal-400/10" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          index="04 / Projects"
          title="Projects"
          sub="Real projects I built or am building — a live store, public learning notes, a Python tool, and this portfolio."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => {
            const featured = i === 0;
            return (
              <Reveal key={project.name} delay={(i % 2) * 0.08} className={`h-full ${featured ? 'md:col-span-2' : ''}`}>
                <article className={`card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-panel shadow-card ${featured ? 'border-accent/35 p-7 sm:p-10' : 'border-line p-6 sm:p-8'}`}>
                  {featured && <div className="orb -right-16 -top-16 h-56 w-56 bg-emerald-500/20" aria-hidden />}
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 transition-shadow group-hover:shadow-glow">
                        <FolderGit2 className="h-5 w-5 text-accent" aria-hidden />
                      </span>
                      <h3 className={`font-bold text-zinc-900 dark:text-white ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{project.name}</h3>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/50 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
                      {featured && <Sparkles className="h-3.5 w-3.5" aria-hidden />}{project.status}
                    </span>
                  </div>
                  <p className={`relative mt-4 flex-1 leading-relaxed text-zinc-600 dark:text-neutral-400 ${featured ? 'max-w-2xl text-base' : ''}`}>{project.description}</p>
                  <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tech.map((tech) => (
                      <li key={tech} className="rounded-md border border-line bg-ink/70 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:text-neutral-300">{tech}</li>
                    ))}
                  </ul>
                  <a
                    href={project.link} target="_blank" rel="noreferrer"
                    className="relative mt-7 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-accent transition-all hover:gap-2.5 hover:text-emerald-700 dark:hover:text-emerald-300"
                  >
                    {project.linkLabel}<ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
