import { useState } from 'react';
import { ChevronDown, Github } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const faqs = [
  { q: 'What are you learning right now?', a: 'Networking fundamentals and Linux basics are done. I am improving my Python and following my roadmap phase by phase toward AI Security.' },
  { q: 'What is your career goal?', a: 'To become an AI Security Engineer. I am entering the field through penetration testing first, then Web/API security, LLM/AI security, cloud security, and AppSec.' },
  { q: 'Are you open to internships?', a: 'Yes — cyber security or IT support internships, remote or in Bangladesh. I document my real learning on GitHub and post my journey on LinkedIn.' },
  { q: 'How can I contact you?', a: 'Use the contact form below or message me on LinkedIn. I reply as soon as I can.' },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading index="06" title="FAQ" />
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="glass-card rounded-2xl">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold" aria-expanded={open === i}>
                  {f.q}
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-600 dark:text-neutral-400">{f.a}</p>}
              </div>
            ))}
          </div>
          <div className="glass-card rounded-2xl p-5">
            <p className="flex items-center gap-2 text-sm font-bold"><Github className="h-4 w-4" aria-hidden /> GitHub Activity</p>
            <p className="mt-1 text-xs text-zinc-500">@saif-449 — real learning, documented daily</p>
            <img src="https://ghchart.rshah.org/10b981/saif-449" alt="GitHub contribution graph" className="mt-4 w-full rounded-lg" loading="lazy" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
