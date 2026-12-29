import { BookOpen, GraduationCap, ShieldCheck, Target, TerminalSquare } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const facts = [
  { icon: GraduationCap, title: 'Education', text: 'Diploma in Engineering (CST) at Mymensingh Polytechnic Institute, session 2024–25.' },
  { icon: ShieldCheck, title: 'Foundation done', text: 'Networking fundamentals completed and Linux basic commands learned. Kali Linux lab running in VirtualBox.' },
  { icon: BookOpen, title: 'Learning now', text: 'Python basics and deeper Linux/networking, with notes documented publicly on GitHub.' },
  { icon: Target, title: 'Career goal', text: 'AI Security Engineer — entry through Web/API Pentesting, then Cloud Security and AppSec.' },
];

const nowLearning = ['Python basics — small scripts', 'Linux deeper — permissions, services', 'Networking — going beyond fundamentals'];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden border-t border-line">
      <div className="orb -left-40 top-20 h-72 w-72 bg-emerald-500/10" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading index="01 / About" title="About Me" />
        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div>
              <p className="text-lg leading-relaxed text-zinc-700 dark:text-neutral-300">
                I am a CST diploma student building a career in <span className="font-semibold text-emerald-700 dark:text-mint">Cyber Security</span>.
                I learn fundamentals first — networking, Linux, then programming — and practise everything
                hands-on in my own lab instead of only watching videos.
              </p>
              <p className="mt-4 leading-relaxed text-zinc-600 dark:text-neutral-400">
                My roadmap is fixed and phase-based: lab setup, networking and Linux, security fundamentals,
                recon, exploitation, then Web/API security, cloud security and AppSec. Everything on this page
                is real progress, with honest status on what is done, what I am learning now, and what comes next.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {facts.map((fact, i) => (
                  <Reveal key={fact.title} delay={i * 0.07}>
                    <article className="card-hover h-full rounded-2xl border border-line bg-panel p-6 shadow-card">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10">
                        <fact.icon className="h-5 w-5 text-accent" aria-hidden />
                      </span>
                      <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">{fact.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-neutral-400">{fact.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-2">
            <aside className="glass h-fit rounded-2xl border border-accent/25 p-6 shadow-glow" aria-label="Currently learning">
              <h3 className="flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-widest text-accent">
                <TerminalSquare className="h-4 w-4" aria-hidden /> Currently learning
              </h3>
              <ul className="mt-5 space-y-3.5">
                {nowLearning.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-neutral-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-5 font-mono text-xs leading-relaxed text-zinc-500 dark:text-neutral-500">
                <p><span className="text-accent">$</span> daily_routine --check</p>
                <p className="mt-1 text-zinc-600 dark:text-neutral-400">theory · docs · labs · notes · revision</p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
