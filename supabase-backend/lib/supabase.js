import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

/**
 * Standard client for public or client-side operations.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Helper to create a Supabase client with the user's JWT.
 * Essential for Row Level Security (RLS) to work on the server side.
 */
export const createSupabaseServerClient = (token) => {
  return createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  });
};
