import { createClient } from "@supabase/supabase-js";

// Supabase environment variables

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL?.trim();

const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

// Validate required configuration

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase configuration is missing. Please check your environment variables."
  );
}

// Prevent accidental use of a secret API key

if (supabaseKey.startsWith("sb_secret_")) {
  throw new Error(
    "A Supabase secret key must not be used in frontend applications."
  );
}

// Initialize Supabase client

export const supabase = createClient(
  supabaseUrl,
  supabaseKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);