import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db, pool } from "./index.ts";

await migrate(db, { migrationsFolder: new URL("../drizzle", import.meta.url).pathname });
console.log("Database is up to date.");
await pool.end();
