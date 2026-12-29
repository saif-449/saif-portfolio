import Reveal from './Reveal';

export default function SectionHeading({ index, title, sub }: { index: string; title: string; sub?: string }) {
  const [num, label] = index.split('/').map((s) => s.trim());
  return (
    <Reveal>
      <div className="mb-12">
        <p className="flex items-center gap-3 font-mono text-sm">
          <span className="rounded-md border border-accent/40 bg-accent/10 px-2 py-0.5 font-bold text-accent">{num}</span>
          <span className="uppercase tracking-[0.25em] text-zinc-600 dark:text-neutral-400">{label}</span>
          <span className="h-px flex-1 bg-gradient-to-r from-accent/50 via-line to-transparent" aria-hidden />
        </p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-[2.75rem]">{title}</h2>
        {sub && <p className="mt-3 max-w-2xl leading-relaxed text-zinc-600 dark:text-neutral-400">{sub}</p>}
      </div>
    </Reveal>
  );
}
