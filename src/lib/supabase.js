import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Client is null when env vars are missing — app falls back to local data.
export const supabase = (url && key) ? createClient(url, key) : null;
export const hasSupabase = !!supabase;
