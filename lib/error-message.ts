/**
 * Transforma qualquer erro (Error do JS ou erro do banco devolvido pelo
 * supabase-js, que é um objeto simples com message/code/details) em uma
 * mensagem que a organização consiga entender no painel.
 */
type DatabaseError = {
  message?: unknown;
  code?: unknown;
  details?: unknown;
  hint?: unknown;
};

const UNIQUE_FIELDS: Array<[RegExp, string]> = [
  [/event_id_email/, "Já existe uma inscrição com este e-mail neste evento."],
  [/event_id_bib_number/, "Este número de atleta já está em uso neste evento."],
  [/registration_code/, "Este código de vínculo já está em uso."],
  [/external_id/, "Este ID Windfit já está vinculado a outra inscrição deste evento."],
  [/one_active_identity/, "Este atleta já tem uma inscrição ativa neste evento."],
];

const CHECK_FIELDS: Array<[RegExp, string]> = [
  [/cpf_cnpj/, "CPF/CNPJ inválido: informe 11 dígitos (CPF) ou 14 (CNPJ)."],
  [/postal_code/, "CEP inválido: informe 8 dígitos."],
  [/jersey_size/, "Tamanho de jersey só pode ser escolhido com o Kit Premium."],
  [/casual_shirt_size/, "Tamanho de camiseta inválido."],
  [/gender/, "Gênero inválido."],
];

export function errorMessage(error: unknown, fallback: string): string {
  if (!error) return fallback;
  if (typeof error === "string") return error;
  const e = error as DatabaseError;
  const message = typeof e.message === "string" ? e.message : "";
  const code = typeof e.code === "string" ? e.code : "";
  const details = typeof e.details === "string" ? e.details : "";
  const context = `${message} ${details}`;

  if (code === "23505") {
    const known = UNIQUE_FIELDS.find(([pattern]) => pattern.test(context));
    return known ? known[1] : `Registro duplicado. ${details || message}`.trim();
  }
  if (code === "23514") {
    const known = CHECK_FIELDS.find(([pattern]) => pattern.test(context));
    return known ? known[1] : `Valor não aceito pelo banco. ${message}`.trim();
  }
  if (code === "23502") return `Campo obrigatório não preenchido. ${message}`.trim();
  if (code === "42703" || code === "PGRST204")
    return `O banco de dados está desatualizado em relação ao sistema (falta aplicar uma migration). Detalhe: ${message}`;

  if (message) return message;
  return fallback;
}
