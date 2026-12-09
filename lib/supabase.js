import { createClient } from "@supabase/supabase-js";

// Conexão com o Supabase. Só usar no servidor: a chave é secreta.
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY,
  { auth: { persistSession: false } }
);
