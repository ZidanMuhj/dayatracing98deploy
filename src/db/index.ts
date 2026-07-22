import 'dotenv/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const cleanEnv = (value?: string): string =>
  (value || '').trim().replace(/^['"]|['"]$/g, '');

const isPlaceholder = (value: string): boolean =>
  !value ||
  value.includes('[project-ref]') ||
  value.includes('your-supabase') ||
  value.includes('PASTE_') ||
  value.includes('xxxxxxxx');

const formatSupabaseUrl = (rawValue?: string): string => {
  const rawUrl = cleanEnv(rawValue);

  if (isPlaceholder(rawUrl)) return '';

  if (rawUrl.startsWith('postgres://') || rawUrl.startsWith('postgresql://')) {
    const match = rawUrl.match(/db\.([a-z0-9]+)\.supabase\.co/i);
    return match?.[1] ? `https://${match[1]}.supabase.co` : '';
  }

  const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;

  try {
    return new URL(url).origin;
  } catch {
    return '';
  }
};

export const supabaseUrl = formatSupabaseUrl(
  process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.DATABASE_URL
);

/**
 * Kunci secret/service-role hanya digunakan pada backend.
 * Jangan pernah menaruh SUPABASE_SECRET_KEY dalam variabel VITE_*.
 */
const resolvedKey = cleanEnv(
  process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY
);

export const supabaseKey = isPlaceholder(resolvedKey) ? '' : resolvedKey;

let client: SupabaseClient | null = null;

if (supabaseUrl && supabaseKey) {
  try {
    client = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  } catch (error) {
    console.error('Gagal membuat Supabase client:', error);
  }
}

export const supabase = client;
export const hasDbConfig = Boolean(client);
