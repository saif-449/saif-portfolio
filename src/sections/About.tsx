import { BookOpen, GraduationCap, ShieldCheck, Target } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const facts = [
  {
    icon: GraduationCap,
    title: 'Education',
    text: 'Diploma in Engineering (CST) at Mymensingh Polytechnic Institute, session 2024–25.',
  },
  {
    icon: ShieldCheck,
    title: 'Foundation done',
    text: 'Networking fundamentals completed and Linux basic commands learned. Kali Linux lab running in VirtualBox.',
  },
  {
    icon: BookOpen,
    title: 'Learning now',
    text: 'Python basics and deeper Linux/networking, with notes documented publicly on GitHub.',
  },
  {
    icon: Target,
    title: 'Career goal',
    text: 'Penetration Tester — first Web/API Pentesting with Cloud Security, then AppSec.',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading index="01 / About" title="About Me" />
        <Reveal>
          <p className="max-w-3xl leading-relaxed text-neutral-400">
            I am a CST diploma student building a career in Cyber Security. I learn fundamentals first —
            networking, Linux, then programming — and practise everything hands-on in my own lab instead
            of only watching videos. My roadmap is fixed and phase-based: lab setup, networking and Linux,
            security fundamentals, recon, exploitation, then Web/API security, cloud security and AppSec.
            Everything on this page is real progress, with honest status on what is done, what I am
            learning now, and what comes next.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, i) => (
            <Reveal key={fact.title} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accentdark">
                <fact.icon className="h-7 w-7 text-accent" aria-hidden />
                <h3 className="mt-4 font-semibold text-white">{fact.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{fact.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
