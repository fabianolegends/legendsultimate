import "server-only";

import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Camada de compatibilidade: reproduz sobre o Postgres do Neon a parte da
 * API do supabase-js (PostgREST) que o app usa — from/select/insert/update/
 * upsert/delete, filtros, order, limit, single/maybeSingle, count e rpc.
 *
 * As linhas voltam serializadas pelo próprio Postgres (json_agg), que é o
 * mesmo formato que o PostgREST devolvia: datas em ISO, numeric como número,
 * jsonb como objeto. Assim as rotas existentes não precisam mudar.
 */

export type CompatError = {
  message: string;
  code: string;
  details: string | null;
  hint: string | null;
};

export type CompatResult<T = any> = {
  data: T;
  error: CompatError | null;
  count: number | null;
  status: number;
  statusText: string;
};

type Sql = NeonQueryFunction<false, false>;

const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;

function ident(name: string): string {
  const trimmed = name.trim();
  if (!IDENT.test(trimmed)) throw new Error(`Nome de coluna/tabela não suportado: "${name}"`);
  return `"${trimmed}"`;
}

function tableRef(table: string): string {
  return `public.${ident(table)}`;
}

function toError(err: unknown): CompatError {
  const e = err as { message?: string; code?: string; detail?: string; hint?: string };
  return {
    message: e?.message ?? String(err),
    code: e?.code ?? "",
    details: e?.detail ?? null,
    hint: e?.hint ?? null,
  };
}

function errorResult(error: CompatError, status = 400): CompatResult<null> {
  return { data: null, error, count: null, status, statusText: "Error" };
}

/** Converte valores JS para parâmetros de texto aceitos pelo Postgres. */
function param(value: unknown): unknown {
  if (value === undefined) return null;
  if (value instanceof Date) return value.toISOString();
  return value;
}

class Params {
  values: unknown[] = [];
  add(value: unknown): string {
    this.values.push(param(value));
    return `$${this.values.length}`;
  }
}

type Filter = (p: Params) => string;

/** Lista de colunas do select: "*", "a, b", "alias:coluna" (sem relações). */
function selectList(columns: string): string {
  const cols = columns.trim();
  if (!cols || cols === "*") return "*";
  return splitTopLevel(cols)
    .map((col) => {
      if (col === "*") return "*";
      if (col.includes("(")) throw new Error(`Select com relação embutida não suportado aqui: "${col}"`);
      const [alias, name] = col.includes(":") ? col.split(":") : [null, col];
      return alias ? `${ident(name)} AS ${ident(alias)}` : ident(name);
    })
    .join(", ");
}

type ForeignKey = { from_table: string; from_cols: string[]; to_table: string; to_cols: string[] };

let foreignKeysPromise: Promise<ForeignKey[]> | null = null;

function foreignKeys(sql: Sql): Promise<ForeignKey[]> {
  if (!foreignKeysPromise) {
    foreignKeysPromise = sql
      .query(
        `SELECT src.relname AS from_table, dst.relname AS to_table,
                array(SELECT a.attname FROM unnest(c.conkey) WITH ORDINALITY k(n, o)
                        JOIN pg_attribute a ON a.attrelid = c.conrelid AND a.attnum = k.n ORDER BY k.o)::text[] AS from_cols,
                array(SELECT a.attname FROM unnest(c.confkey) WITH ORDINALITY k(n, o)
                        JOIN pg_attribute a ON a.attrelid = c.confrelid AND a.attnum = k.n ORDER BY k.o)::text[] AS to_cols
           FROM pg_constraint c
           JOIN pg_class src ON src.oid = c.conrelid
           JOIN pg_class dst ON dst.oid = c.confrelid
           JOIN pg_namespace ns ON ns.oid = src.relnamespace AND ns.nspname = 'public'
           JOIN pg_namespace nd ON nd.oid = dst.relnamespace AND nd.nspname = 'public'
          WHERE c.contype = 'f'`,
      )
      .then((rows) => rows as ForeignKey[])
      .catch((err) => {
        foreignKeysPromise = null;
        throw err;
      });
  }
  return foreignKeysPromise;
}

/**
 * Select com relações embutidas no estilo PostgREST: "a, rel(b, c)",
 * "alias:rel(...)". Cada relação vira uma subconsulta correlacionada:
 * muitos-para-um devolve um objeto (ou null), um-para-muitos devolve uma lista.
 * A tabela de fora deve estar apelidada como `outerAlias`.
 */
async function selectListWithEmbeds(sql: Sql, table: string, columns: string, outerAlias: string, depth = 0): Promise<string> {
  const cols = columns.trim();
  if (!cols.includes("(")) {
    if (!cols || cols === "*") return `${outerAlias}.*`;
    return splitTopLevel(cols)
      .map((col) => {
        if (col === "*") return `${outerAlias}.*`;
        const [alias, name] = col.includes(":") ? col.split(":") : [null, col];
        return `${outerAlias}.${ident(name)} AS ${ident(alias ?? name)}`;
      })
      .join(", ");
  }
  const fks = await foreignKeys(sql);
  const parts: string[] = [];
  for (const col of splitTopLevel(cols)) {
    const open = col.indexOf("(");
    if (open < 0) {
      if (col === "*") {
        parts.push(`${outerAlias}.*`);
        continue;
      }
      const [alias, name] = col.includes(":") ? col.split(":") : [null, col];
      parts.push(`${outerAlias}.${ident(name)} AS ${ident(alias ?? name)}`);
      continue;
    }
    if (!col.endsWith(")")) throw new Error(`Select com relação embutida mal formado: "${col}"`);
    const head = col.slice(0, open).trim();
    const inner = col.slice(open + 1, -1);
    const [alias, relation] = head.includes(":") ? head.split(":").map((s) => s.trim()) : [head, head];
    if (relation.includes("!")) throw new Error(`Dica de relação (!) não suportada: "${col}"`);
    ident(relation);
    const innerAlias = `__e${depth}_${parts.length}`;
    const innerCols = await selectListWithEmbeds(sql, relation, inner, innerAlias, depth + 1);

    const manyToOne = fks.filter((fk) => fk.from_table === table && fk.to_table === relation);
    const oneToMany = fks.filter((fk) => fk.from_table === relation && fk.to_table === table);
    if (manyToOne.length + oneToMany.length !== 1) {
      throw new Error(
        `Relação "${relation}" a partir de "${table}" ${manyToOne.length + oneToMany.length === 0 ? "não encontrada" : "ambígua"}`,
      );
    }
    if (manyToOne.length === 1) {
      const fk = manyToOne[0];
      const on = fk.from_cols
        .map((c, i) => `${innerAlias}.${ident(fk.to_cols[i])} = ${outerAlias}.${ident(c)}`)
        .join(" AND ");
      parts.push(
        `(SELECT row_to_json(__r) FROM (SELECT ${innerCols} FROM ${tableRef(relation)} ${innerAlias} WHERE ${on} LIMIT 1) __r) AS ${ident(alias)}`,
      );
    } else {
      const fk = oneToMany[0];
      const on = fk.from_cols
        .map((c, i) => `${innerAlias}.${ident(c)} = ${outerAlias}.${ident(fk.to_cols[i])}`)
        .join(" AND ");
      parts.push(
        `(SELECT coalesce(json_agg(__r), '[]'::json) FROM (SELECT ${innerCols} FROM ${tableRef(relation)} ${innerAlias} WHERE ${on}) __r) AS ${ident(alias)}`,
      );
    }
  }
  return parts.join(", ");
}

/** Operadores do PostgREST em SQL, para filter/not/or. */
function operatorSql(column: string, operator: string, value: unknown, p: Params): string {
  const col = ident(column);
  switch (operator) {
    case "eq":
      return `${col} = ${p.add(value)}`;
    case "neq":
      return `${col} <> ${p.add(value)}`;
    case "gt":
      return `${col} > ${p.add(value)}`;
    case "gte":
      return `${col} >= ${p.add(value)}`;
    case "lt":
      return `${col} < ${p.add(value)}`;
    case "lte":
      return `${col} <= ${p.add(value)}`;
    case "like":
      return `${col} LIKE ${p.add(String(value).replace(/\*/g, "%"))}`;
    case "ilike":
      return `${col} ILIKE ${p.add(String(value).replace(/\*/g, "%"))}`;
    case "is": {
      const v = value === null ? "null" : String(value).toLowerCase();
      if (v === "null") return `${col} IS NULL`;
      if (v === "true") return `${col} IS TRUE`;
      if (v === "false") return `${col} IS FALSE`;
      throw new Error(`Valor inválido para is: ${String(value)}`);
    }
    case "in": {
      const list = Array.isArray(value) ? value : parseInList(String(value));
      if (!list.length) return "FALSE";
      return `${col} = ANY(${p.add(list.map((v) => (v === null ? null : String(v))))})`;
    }
    default:
      throw new Error(`Operador não suportado: ${operator}`);
  }
}

function parseInList(raw: string): string[] {
  const inner = raw.replace(/^\(/, "").replace(/\)$/, "");
  return inner.split(",").map((v) => v.trim().replace(/^"(.*)"$/, "$1"));
}

/** Divide por vírgulas de nível zero (fora de parênteses e aspas). */
function splitTopLevel(input: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quoted = false;
  let current = "";
  for (const ch of input) {
    if (ch === '"') quoted = !quoted;
    if (!quoted && ch === "(") depth++;
    if (!quoted && ch === ")") depth--;
    if (!quoted && depth === 0 && ch === ",") {
      parts.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  if (current) parts.push(current);
  return parts.map((s) => s.trim()).filter(Boolean);
}

/** Sintaxe do .or() do PostgREST: "a.eq.1,b.is.null,and(c.gt.2,d.lt.5)". */
function orExpression(expression: string, p: Params, joiner: "OR" | "AND" = "OR"): string {
  const terms = splitTopLevel(expression).map((term) => {
    const group = /^(and|or)\((.*)\)$/.exec(term);
    if (group) return `(${orExpression(group[2], p, group[1] === "and" ? "AND" : "OR")})`;
    const negated = term.startsWith("not.");
    const body = negated ? term.slice(4) : term;
    const first = body.indexOf(".");
    const second = body.indexOf(".", first + 1);
    if (first < 0 || second < 0) throw new Error(`Filtro or() inválido: ${term}`);
    const column = body.slice(0, first);
    const op = body.slice(first + 1, second);
    const value = body.slice(second + 1);
    const sql = operatorSql(column, op, value, p);
    return negated ? `NOT (${sql})` : sql;
  });
  return terms.join(` ${joiner} `);
}

type Mutation =
  | { kind: "insert"; rows: Record<string, unknown>[] }
  | { kind: "upsert"; rows: Record<string, unknown>[]; onConflict?: string; ignoreDuplicates?: boolean }
  | { kind: "update"; values: Record<string, unknown> }
  | { kind: "delete" };

const primaryKeyCache = new Map<string, Promise<string[]>>();

async function primaryKey(sql: Sql, table: string): Promise<string[]> {
  if (!primaryKeyCache.has(table)) {
    primaryKeyCache.set(
      table,
      sql
        .query(
          `SELECT a.attname AS name
             FROM pg_index i
             JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY(i.indkey)
            WHERE i.indrelid = $1::regclass AND i.indisprimary
            ORDER BY array_position(i.indkey, a.attnum)`,
          [`public.${table}`],
        )
        .then((rows) => (rows as { name: string }[]).map((r) => r.name)),
    );
  }
  return primaryKeyCache.get(table)!;
}

export class CompatQuery implements PromiseLike<CompatResult> {
  private columns: string | null = null;
  private countMode: "exact" | null = null;
  private headOnly = false;
  private mutation: Mutation | null = null;
  private filters: Filter[] = [];
  private orders: string[] = [];
  private limitValue: number | null = null;
  private offsetValue: number | null = null;
  private singleMode: "single" | "maybe" | null = null;

  constructor(
    private readonly sql: Sql,
    private readonly table: string,
  ) {}

  select(columns = "*", options?: { count?: "exact" | "planned" | "estimated"; head?: boolean }) {
    this.columns = columns;
    if (options?.count) this.countMode = "exact";
    if (options?.head) this.headOnly = true;
    return this;
  }

  insert(values: Record<string, unknown> | Record<string, unknown>[]) {
    this.mutation = { kind: "insert", rows: Array.isArray(values) ? values : [values] };
    return this;
  }

  upsert(
    values: Record<string, unknown> | Record<string, unknown>[],
    options?: { onConflict?: string; ignoreDuplicates?: boolean },
  ) {
    this.mutation = {
      kind: "upsert",
      rows: Array.isArray(values) ? values : [values],
      onConflict: options?.onConflict,
      ignoreDuplicates: options?.ignoreDuplicates,
    };
    return this;
  }

  update(values: Record<string, unknown>) {
    this.mutation = { kind: "update", values };
    return this;
  }

  delete() {
    this.mutation = { kind: "delete" };
    return this;
  }

  eq(column: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, "eq", value, p));
    return this;
  }
  neq(column: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, "neq", value, p));
    return this;
  }
  gt(column: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, "gt", value, p));
    return this;
  }
  gte(column: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, "gte", value, p));
    return this;
  }
  lt(column: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, "lt", value, p));
    return this;
  }
  lte(column: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, "lte", value, p));
    return this;
  }
  like(column: string, pattern: string) {
    this.filters.push((p) => operatorSql(column, "like", pattern, p));
    return this;
  }
  ilike(column: string, pattern: string) {
    this.filters.push((p) => operatorSql(column, "ilike", pattern, p));
    return this;
  }
  is(column: string, value: null | boolean) {
    this.filters.push((p) => operatorSql(column, "is", value, p));
    return this;
  }
  in(column: string, values: readonly unknown[]) {
    this.filters.push((p) => operatorSql(column, "in", [...values], p));
    return this;
  }
  match(query: Record<string, unknown>) {
    for (const [column, value] of Object.entries(query)) this.eq(column, value);
    return this;
  }
  not(column: string, operator: string, value: unknown) {
    this.filters.push((p) => `NOT (${operatorSql(column, operator, value, p)})`);
    return this;
  }
  filter(column: string, operator: string, value: unknown) {
    this.filters.push((p) => operatorSql(column, operator, value, p));
    return this;
  }
  or(expression: string) {
    this.filters.push((p) => `(${orExpression(expression, p)})`);
    return this;
  }

  order(column: string, options?: { ascending?: boolean; nullsFirst?: boolean }) {
    const direction = options?.ascending === false ? "DESC" : "ASC";
    const nulls =
      options?.nullsFirst === undefined ? "" : options.nullsFirst ? " NULLS FIRST" : " NULLS LAST";
    this.orders.push(`${ident(column)} ${direction}${nulls}`);
    return this;
  }

  limit(count: number) {
    this.limitValue = count;
    return this;
  }

  range(from: number, to: number) {
    this.offsetValue = from;
    this.limitValue = to - from + 1;
    return this;
  }

  single() {
    this.singleMode = "single";
    return this;
  }

  maybeSingle() {
    this.singleMode = "maybe";
    return this;
  }

  then<TResult1 = CompatResult, TResult2 = never>(
    onfulfilled?: ((value: CompatResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected);
  }

  private where(p: Params): string {
    if (!this.filters.length) return "";
    return ` WHERE ${this.filters.map((f) => `(${f(p)})`).join(" AND ")}`;
  }

  private tail(): string {
    let out = "";
    if (this.orders.length) out += ` ORDER BY ${this.orders.join(", ")}`;
    if (this.limitValue !== null) out += ` LIMIT ${Math.max(0, Math.floor(this.limitValue))}`;
    if (this.offsetValue !== null) out += ` OFFSET ${Math.max(0, Math.floor(this.offsetValue))}`;
    return out;
  }

  private async mutationSql(p: Params): Promise<string | null> {
    const m = this.mutation!;
    const table = tableRef(this.table);
    if (m.kind === "insert" || m.kind === "upsert") {
      if (!m.rows.length) return null;
      const keys = [...new Set(m.rows.flatMap((row) => Object.keys(row)))];
      const cols = keys.map(ident).join(", ");
      const rowsParam = p.add(JSON.stringify(m.rows.map((row) => normalizeRow(row, keys))));
      let sql = `INSERT INTO ${table} (${cols}) SELECT ${cols} FROM json_populate_recordset(NULL::${table}, ${rowsParam}::json)`;
      if (m.kind === "upsert") {
        const conflict = m.onConflict
          ? m.onConflict.split(",").map((c) => c.trim())
          : await primaryKey(this.sql, this.table);
        const target = conflict.map(ident).join(", ");
        const updatable = keys.filter((k) => !conflict.includes(k));
        sql +=
          m.ignoreDuplicates || !updatable.length
            ? ` ON CONFLICT (${target}) DO NOTHING`
            : ` ON CONFLICT (${target}) DO UPDATE SET ${updatable.map((k) => `${ident(k)} = EXCLUDED.${ident(k)}`).join(", ")}`;
      }
      return sql;
    }
    if (m.kind === "update") {
      const keys = Object.keys(m.values);
      if (!keys.length) return null;
      const valuesParam = p.add(JSON.stringify(normalizeRow(m.values, keys)));
      // Cada coluna lê o valor já convertido para o tipo certo (jsonb, enum, array, data).
      const set = keys
        .map((k) => `${ident(k)} = (SELECT __v.${ident(k)} FROM json_populate_record(NULL::${table}, ${valuesParam}::json) AS __v)`)
        .join(", ");
      return `UPDATE ${table} SET ${set}${this.where(p)}`;
    }
    return `DELETE FROM ${table}${this.where(p)}`;
  }

  private async execute(): Promise<CompatResult> {
    try {
      const p = new Params();
      let rows: any[] | null = null;
      let count: number | null = null;

      if (this.mutation) {
        const mutationSql = await this.mutationSql(p);
        if (mutationSql === null) {
          rows = [];
        } else if (this.columns !== null) {
          const returning = selectList(this.columns);
          const result = (await this.sql.query(
            `WITH __m AS (${mutationSql} RETURNING ${returning}) SELECT coalesce(json_agg(__m), '[]'::json) AS data FROM __m`,
            p.values,
          )) as { data: any[] }[];
          rows = result[0]?.data ?? [];
        } else {
          await this.sql.query(mutationSql, p.values);
          return { data: null, error: null, count: null, status: this.mutation.kind === "insert" ? 201 : 204, statusText: "OK" };
        }
      } else {
        const table = tableRef(this.table);
        const where = this.where(p);
        if (this.countMode) {
          const countRows = (await this.sql.query(`SELECT count(*)::int AS n FROM ${table}${where}`, p.values)) as {
            n: number;
          }[];
          count = countRows[0]?.n ?? 0;
        }
        if (this.headOnly) return { data: null, error: null, count, status: 200, statusText: "OK" };
        const requested = this.columns ?? "*";
        const fromClause = requested.includes("(") ? `${table} __b` : table;
        const cols = requested.includes("(")
          ? await selectListWithEmbeds(this.sql, this.table, requested, "__b")
          : selectList(requested);
        const result = (await this.sql.query(
          `SELECT coalesce(json_agg(__t), '[]'::json) AS data FROM (SELECT ${cols} FROM ${fromClause}${where}${this.tail()}) __t`,
          p.values,
        )) as { data: any[] }[];
        rows = result[0]?.data ?? [];
      }

      if (this.singleMode) {
        if (rows.length === 1) return { data: rows[0], error: null, count, status: 200, statusText: "OK" };
        if (rows.length === 0 && this.singleMode === "maybe") return { data: null, error: null, count, status: 200, statusText: "OK" };
        return errorResult(
          {
            message: "JSON object requested, multiple (or no) rows returned",
            code: "PGRST116",
            details: `The result contains ${rows.length} rows`,
            hint: null,
          },
          406,
        );
      }
      return { data: rows, error: null, count, status: 200, statusText: "OK" };
    } catch (err) {
      return errorResult(toError(err));
    }
  }
}

/** Mantém só as chaves usadas e troca undefined por null (como o supabase-js). */
function normalizeRow(row: Record<string, unknown>, keys: string[]) {
  const out: Record<string, unknown> = {};
  for (const key of keys) {
    const value = row[key];
    out[key] = value === undefined ? null : value instanceof Date ? value.toISOString() : value;
  }
  return out;
}

export function createNeonCompatClient(connectionString: string) {
  const sql = neon(connectionString);
  return {
    from(table: string) {
      return new CompatQuery(sql, table);
    },
    async rpc(fn: string, args: Record<string, unknown> = {}): Promise<CompatResult> {
      try {
        const p = new Params();
        const named = Object.entries(args)
          .map(([name, value]) => `${ident(name)} => ${p.add(value)}`)
          .join(", ");
        const rows = (await sql.query(`SELECT to_json(public.${ident(fn)}(${named})) AS data`, p.values)) as {
          data: any;
        }[];
        return { data: rows[0]?.data ?? null, error: null, count: null, status: 200, statusText: "OK" };
      } catch (err) {
        return errorResult(toError(err));
      }
    },
  };
}
