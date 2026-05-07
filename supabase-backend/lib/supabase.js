import { createClient } from '@supabase/supabase-js';

/**
 * PRODUCTION-GRADE SUPABASE CLIENT
 * Implements a strict fail-fast policy. 
 * Initialization is lazy to prevent build-time crashes.
 */

const getEnv = (key) => {
  const value = process.env[key];
  if (!value) {
    // We only throw if we are NOT in build time OR if the code is actually called.
    // In Next.js, this prevents build crashes while ensuring production safety.
    throw new Error(`CRITICAL ERROR: Environment variable ${key} is missing.`);
  }
  return value;
};

let supabaseInstance = null;

export const getSupabaseClient = () => {
  if (supabaseInstance) return supabaseInstance;

  const url = getEnv('NEXT_PUBLIC_SUPABASE_URL');
  const key = getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY');

  supabaseInstance = createClient(url, key);
  return supabaseInstance;
};

// Legacy support for existing imports
export const supabase = {
  get auth() { return getSupabaseClient().auth; },
  from(table) { return getSupabaseClient().from(table); },
  // Add other proxies as needed or migrate to getSupabaseClient()
};

export const createSupabaseServerClient = (token) => {
  if (!token) throw new Error('CRITICAL ERROR: Authorization token is required.');
  
  return createClient(
    getEnv('NEXT_PUBLIC_SUPABASE_URL'),
    getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
    {
      global: {
        headers: { Authorization: `Bearer ${token}` }
      }
    }
  );
};
