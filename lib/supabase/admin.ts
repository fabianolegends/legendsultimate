import "server-only";

import { createClient } from "@supabase/supabase-js";

import { createNeonCompatClient } from "@/lib/db/postgrest-compat";

type SupabaseAdmin = ReturnType<typeof createSupabaseClient>;

function createSupabaseClient(url: string, serviceRoleKey: string) {
  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function supabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return url && serviceRoleKey ? { url, serviceRoleKey } : null;
}

/**
 * Cliente de dados do servidor.
 *
 * - Com DATABASE_URL definida, o banco é o Postgres do Neon, acessado pela
 *   camada de compatibilidade com a API do supabase-js. O Storage continua
 *   no Supabase enquanto os arquivos não forem para o Cloudflare R2.
 * - Sem DATABASE_URL, tudo continua no Supabase, como antes.
 *
 * Assim este código pode ir ao ar antes da virada: a troca de banco é só
 * definir DATABASE_URL na Vercel.
 */
export function createSupabaseAdmin(): SupabaseAdmin {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const env = supabaseEnv();

  if (databaseUrl) {
    const db = createNeonCompatClient(databaseUrl);
    const storage = env ? createSupabaseClient(env.url, env.serviceRoleKey).storage : missingStorage();
    // A camada reproduz a parte da API usada pelas rotas; o tipo continua o do
    // supabase-js para que nenhuma rota precise mudar.
    return { from: db.from, rpc: db.rpc, storage } as unknown as SupabaseAdmin;
  }

  if (!env) {
    throw new Error("Database environment variables are not configured.");
  }

  return createSupabaseClient(env.url, env.serviceRoleKey);
}

function missingStorage(): SupabaseAdmin["storage"] {
  return new Proxy({} as SupabaseAdmin["storage"], {
    get() {
      throw new Error("Storage não configurado: defina as variáveis do Supabase Storage ou do R2.");
    },
  });
}
