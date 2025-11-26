
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Usar variáveis de ambiente, com fallback para valores padrão
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://knsuygwxuoqbkdpzdcqd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtuc3V5Z3d4dW9xYmtkcHpkY3FkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMDExNjcsImV4cCI6MjA3MDY3NzE2N30.BoanuIdIIdZJKxunsQfwA9MWCJg6DUYyD_O91QFEqo4";

if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
  console.error('❌ Erro: Variáveis de ambiente do Supabase não configuradas!');
  console.error('Por favor, crie um arquivo .env.local com VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY');
}

export const supabase = createClient<Database>(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
      debug: false,
    },
    global: {
      headers: {
        'X-Client-Info': 'warningweb-app',
      },
    },
  }
);
