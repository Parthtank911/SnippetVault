import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Clean up URL if they pasted the REST endpoint instead of the project root URL
let cleanUrl = rawUrl.trim();
if (cleanUrl.endsWith('/rest/v1/')) {
  cleanUrl = cleanUrl.slice(0, -9);
} else if (cleanUrl.endsWith('/rest/v1')) {
  cleanUrl = cleanUrl.slice(0, -8);
}

const supabaseUrl = cleanUrl;

// Safely initialize the client. If credentials are not provided yet (e.g. initial preview),
// we use a safe mock/stub wrapper to prevent application load crashes, allowing the dev
// server to run gracefully and display setup guides in Settings.
const isConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      auth: {
        onAuthStateChange: () => ({
          data: { subscription: { unsubscribe: () => {} } }
        }),
        getSession: async () => ({ data: { session: null }, error: null }),
        getUser: async () => ({ data: { user: null }, error: null }),
        signInWithPassword: async () => {
          throw new Error('Supabase has not been configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
        },
        signUp: async () => {
          throw new Error('Supabase has not been configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
        },
        signOut: async () => ({ error: null }),
        resetPasswordForEmail: async () => {
          throw new Error('Supabase has not been configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
        },
        updateUser: async () => {
          throw new Error('Supabase has not been configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
        }
      },
      from: (table) => {
        const createDummyChain = () => {
          const chain = {
            select: () => chain,
            insert: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: new Error('Supabase is not configured') }) }) }),
            update: () => chain,
            delete: () => chain,
            eq: () => chain,
            order: () => chain,
            single: () => Promise.resolve({ data: null, error: new Error('Supabase is not configured') }),
            then: (resolve) => resolve({ data: [], error: new Error(`Supabase not configured. Cannot query table: ${table}`) })
          };
          return chain;
        };
        return createDummyChain();
      }
    };

// Utility to check if Supabase is connected/configured
export const isSupabaseConfigured = () => isConfigured;
