import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Ayuda para diagnosticar si faltan las variables de entorno.
  console.error(
    "Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. " +
      "Revisá tu archivo .env (local) o las variables en Vercel."
  );
}

export const supabase = createClient(url, anonKey);
