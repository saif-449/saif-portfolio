import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Supabase backend (project: saif-portfolio).
// The publishable key is a public client key — safe to ship in frontend code.
// Row Level Security on public.contact_messages allows anonymous INSERT only;
// anonymous visitors cannot read, update or delete any message.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && publishableKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, publishableKey as string)
  : null;

export interface ContactMessage {
  name: string;
  email: string;
  subject: string | null;
  message: string;
}

export async function sendContactMessage(payload: ContactMessage): Promise<void> {
  if (!supabase) {
    throw new Error('Backend is not configured. Please use the email link instead.');
  }
  const { error } = await supabase.from('contact_messages').insert(payload);
  if (error) {
    throw new Error(error.message);
  }
}
