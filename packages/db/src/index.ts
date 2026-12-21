import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.ts";

export * from "./schema.ts";
export { schema };

const url = process.env.DATABASE_URL ?? "postgres://din:din-local-only@127.0.0.1:5433/din";

const g = globalThis as unknown as { __dinPool?: pg.Pool };
/** One pool per server process (survives hot reload in development). */
export const pool = g.__dinPool ?? new pg.Pool({ connectionString: url, max: 10 });
g.__dinPool = pool;

export const db = drizzle(pool, { schema });
export type DB = typeof db;
