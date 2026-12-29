import Reveal from './Reveal';

export default function SectionHeading({ index, title, sub }: { index: string; title: string; sub?: string }) {
  return (
    <Reveal>
      <div className="mb-10">
        <p className="font-mono text-sm text-accent">{index}</p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        {sub && <p className="mt-3 max-w-2xl text-neutral-400">{sub}</p>}
      </div>
    </Reveal>
  );
}
