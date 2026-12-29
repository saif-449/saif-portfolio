// Vercel serverless function: portfolio contact form.
// 1) Inserts the message into Supabase public.contact_messages (RLS
//    insert-only for anon; publishable key is a public client key).
// 2) Sends an email notification via Resend (RESEND_API_KEY is a server
//    secret — set it only in Vercel env vars, never in code/repo).
// If the insert succeeds but email fails, still returns 200 so the
// visitor's message is not lost. Error details/keys are never leaked.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseBody(req) {
  if (!req.body) return null;
  if (typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return null;
  }
}

/**
 * @param {import('http').IncomingMessage & { body?: unknown }} req
 * @param {{ status: (code: number) => any, json: (body: unknown) => void, setHeader: (k: string, v: string) => void }} res
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const body = parseBody(req);
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Invalid request.' });
  }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 1 || name.length > 100) {
    return res.status(400).json({ ok: false, error: 'Please enter your name (1-100 characters).' });
  }
  if (email.length > 200 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (subject.length > 200) {
    return res.status(400).json({ ok: false, error: 'Subject is too long (max 200 characters).' });
  }
  if (message.length < 1 || message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Please write a message (1-5000 characters).' });
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const publishableKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !publishableKey) {
    return res.status(502).json({ ok: false, error: 'Message could not be sent. Please try again later.' });
  }

  // 1) Save to Supabase.
  try {
    const insertRes = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ name, email, subject: subject || null, message }),
    });
    if (!insertRes.ok) {
      return res.status(502).json({ ok: false, error: 'Message could not be sent. Please try again later.' });
    }
  } catch {
    return res.status(502).json({ ok: false, error: 'Message could not be sent. Please try again later.' });
  }

  // 2) Email notification via Resend (best effort — message already saved).
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return res.status(200).json({ ok: true, email: false });
  }
  const to = process.env.CONTACT_TO_EMAIL || 'alviahmedsaif321@gmail.com';
  const mailSubject = `New portfolio message: ${subject || name}`;
  const text = `Name: ${name}\nEmail: ${email}\nSubject: ${subject || '(none)'}\n\n${message}`;
  const html = [
    '<h2>New portfolio message</h2>',
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    `<p><strong>Subject:</strong> ${escapeHtml(subject || '(none)')}</p>`,
    `<p>${escapeHtml(message).replaceAll('\n', '<br>')}</p>`,
  ].join('\n');

  try {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Saif Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: mailSubject,
        text,
        html,
      }),
    });
    return res.status(200).json({ ok: true, email: mailRes.ok });
  } catch {
    return res.status(200).json({ ok: true, email: false });
  }
}
