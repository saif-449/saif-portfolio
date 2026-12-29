import { useState, type FormEvent } from 'react';
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolio';
import { isSupabaseConfigured, sendContactMessage } from '../lib/supabase';

// Backend: POST /api/contact (Vercel function) saves to Supabase table
// public.contact_messages (RLS insert-only for anonymous visitors) and
// emails a notification via Resend. On network error / 404 (local dev
// without the function) it falls back to a direct Supabase insert. If the
// backend env vars are missing, falls back to a mailto link.
type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot — humans never see/fill this
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject || `Portfolio message from ${name || 'a visitor'}`,
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

  const validate = (): string | null => {
    const trimmedName = name.trim();
    if (trimmedName.length < 1 || trimmedName.length > 100) {
      return 'Please enter your name (1-100 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (subject.trim().length > 200) {
      return 'Subject is too long (max 200 characters).';
    }
    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 1 || trimmedMessage.length > 5000) {
      return 'Please write a message (1-5000 characters).';
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setErrorText(validationError);
      return;
    }
    if (!isSupabaseConfigured) {
      window.location.href = mailtoHref;
      return;
    }
    setStatus('sending');
    setErrorText('');
    const payload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || null,
      message: message.trim(),
    };
    try {
      let delivered = false;
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, website }),
        });
        if (res.ok) {
          delivered = true;
        } else if (res.status !== 404) {
          throw new Error('api-error');
        }
        // 404 = function not available (local dev) → fall through to direct insert.
      } catch (err) {
        if (err instanceof Error && err.message === 'api-error') throw err;
        // Network error → fall through to direct Supabase insert.
      }
      if (!delivered) {
        await sendContactMessage(payload);
      }
      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
    } catch {
      setStatus('error');
      setErrorText('Message could not be sent. Please try again, or email me directly.');
    }
  };

  const inputClasses =
    'input-glow w-full rounded-xl border border-line bg-ink/80 px-4 py-3.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-500 dark:placeholder:text-neutral-500 outline-none';

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-line">
      <div className="orb -left-40 top-16 h-72 w-72 bg-emerald-500/10" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          index="05 / Contact"
          title="Get In Touch"
          sub="Learning opportunities, internship openings, or just to connect with another security learner — my inbox is open."
        />
        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${profile.email}`} className="card-hover flex items-center gap-4 rounded-2xl border border-line bg-panel p-4 text-zinc-800 dark:text-neutral-200 hover:text-accent">
                  <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="card-hover flex items-center gap-4 rounded-2xl border border-line bg-panel p-4 text-zinc-800 dark:text-neutral-200 hover:text-accent">
                  <Github className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                  github.com/saif-449
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="card-hover flex items-center gap-4 rounded-2xl border border-line bg-panel p-4 text-zinc-800 dark:text-neutral-200 hover:text-accent">
                  <Linkedin className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                  linkedin.com/in/saif449
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-4 text-zinc-800 dark:text-neutral-200">
                <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                {profile.location}
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass space-y-5 rounded-3xl border border-line p-6 shadow-card sm:p-8" aria-label="Contact form">
              {/* Honeypot spam trap: hidden from humans, bots fill it and get silently dropped. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-neutral-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-neutral-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClasses}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-neutral-300">
                  Subject <span className="text-zinc-500 dark:text-neutral-500">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  maxLength={200}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is this about?"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-neutral-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  maxLength={5000}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className={inputClasses}
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-[#04120c] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="h-4 w-4" aria-hidden />
                )}
                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent ✓' : 'Send Message'}
              </button>
              {status === 'success' && (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3.5" role="status">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" aria-hidden />
                  <div>
                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">Message sent successfully!</p>
                    <p className="text-xs text-zinc-600 dark:text-neutral-400">Thank you — I will get back to you soon.</p>
                  </div>
                </div>
              )}
              {status === 'sending' && (
                <p className="flex items-center gap-2 text-sm text-zinc-500" role="status">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Sending your message, please wait...
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                  {errorText}
                </p>
              )}
              <p className="text-xs text-zinc-500 dark:text-neutral-500">
                Prefer email?{' '}
                <a href={mailtoHref} className="text-zinc-700 dark:text-neutral-300 underline-offset-2 transition-colors hover:text-accent hover:underline">
                  Send via your mail app instead
                </a>
                .
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
