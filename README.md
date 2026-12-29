# Saif Khan — Portfolio

Advanced portfolio website for **Saif Khan**, Cyber Security learner and aspiring AI Security Engineer.
Rebuilt from a single HTML file into a modern component-based React app (same stack family as NEON STORE).

Live: https://saif449.vercel.app/ · GitHub: https://github.com/saif-449 · LinkedIn: https://www.linkedin.com/in/saif449

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** (dev server + build)
- **Tailwind CSS 3.4** + PostCSS / Autoprefixer
- **Framer Motion** (scroll animations)
- **Lucide React** (icons)
- **Supabase** (`@supabase/supabase-js`) — contact form backend

## Structure

```
src/
  components/   Navbar, Footer, Reveal, SectionHeading
  sections/     Hero, About, Skills, Roadmap, Projects, Contact
  lib/          supabase.ts — backend client (contact form)
  data/         portfolio.ts — all text/data in one place, edit here
  App.tsx       page composition (single page, anchor navigation)
  main.tsx      entry point
public/         favicon.svg, robots.txt, sitemap.xml
index.html      SEO meta + Open Graph tags
```

Single page on purpose: no router needed, faster load, no redirect/404 config on the host.
All content lives in `src/data/portfolio.ts` — update skills, roadmap status and projects there.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173).

## Build

```bash
npm run build     # type-checks, then outputs dist/
npm run preview   # preview the production build locally
```

## Deploy

**Netlify** (current host): connect the GitHub repo, then set
- Build command: `npm run build`
- Publish directory: `dist`

**Vercel**: import the repo, framework preset **Vite** — build command and output
directory are detected automatically (`npm run build`, `dist`).

## Backend (Supabase)

The contact form saves messages to Supabase project **saif-portfolio**, table
`public.contact_messages` (`id, name, email, subject, message, created_at`).
Row Level Security allows anonymous **insert only** — visitors cannot read,
update or delete messages. Read messages in the Supabase dashboard
(Table Editor → contact_messages).

Environment variables (see `.env.example`):

```bash
VITE_SUPABASE_URL=https://jkiybmwiixrqudlxgrsx.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...   # public client key
```

- Local dev: copy `.env.example` to `.env.local` and fill in the values.
- Vercel: set both variables in Project Settings → Environment Variables,
  then redeploy. Netlify: Site settings → Environment variables.
- The publishable key is a public client key, safe in frontend code; the
  `service_role` key must never be used in the frontend.
- If the variables are missing, the form falls back to a `mailto:` link
  instead of pretending to send.

## Email notification (Resend)

On Vercel, the form posts to the serverless function `api/contact.js`,
which saves the message to Supabase and then emails a notification via
[Resend](https://resend.com) (from `onboarding@resend.dev`, `reply_to` set
to the visitor, so replying in Gmail answers them directly). If email
fails, the message is still saved in Supabase and the visitor sees success.
A hidden honeypot field silently drops bot submissions. In local dev
(no function), the form falls back to a direct Supabase insert.

Server-side environment variables (Vercel → Project Settings →
Environment Variables; **never commit the real key**):

```bash
RESEND_API_KEY=re_...                    # secret, server-side only
CONTACT_TO_EMAIL=alviahmedsaif321@gmail.com   # where notifications go
```

Note: Resend's shared `onboarding@resend.dev` sender can only deliver to
the email address that owns the Resend account until a custom domain is
verified in Resend.

## Content honesty

Skills show real status only (Done / Learning / Next). No invented certifications,
clients, experience or stats.

## Security

- No secrets in the code. The only key used is the Supabase publishable
  (public client) key, loaded from environment variables; `.env.local` is
  gitignored and never committed or zipped.
- No `dangerouslySetInnerHTML`; all content renders through React escaping.
- Contact form inserts into Supabase with client-side validation matching the
  database checks (name 1-100, email format, message 1-5000). RLS is
  insert-only for anonymous visitors, so messages cannot be read back.
- Security headers ship for both hosts: `public/_headers` (Netlify) and
  `vercel.json` (Vercel) — Content-Security-Policy (own assets + Google Fonts
  + the Supabase project origin in `connect-src`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `X-Frame-Options: DENY` / `frame-ancestors 'none'`, and a restrictive
  `Permissions-Policy`.

## Future updates

All content (profile, skills, roadmap, projects, links) lives in ONE file:
`src/data/portfolio.ts`. Updating the portfolio later = edit that file only,
then rebuild/redeploy. Dependencies still need occasional updates
(`npm outdated` / `npm update`) — no website is update-free forever.
