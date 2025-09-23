import { Kysely, PostgresDialect } from "kysely";
import { Pool } from "pg";

import type { DB } from "./prisma/types";

export { jsonArrayFrom, jsonObjectFrom } from "kysely/helpers/postgres";

export * from "./prisma/types";
export * from "./prisma/enums";

declare global {
  // eslint-disable-next-line no-var
  var __saasflyDb: Kysely<DB> | undefined;
}

function createDbInstance() {
  const connectionString = process.env.POSTGRES_URL;

  if (!connectionString) {
    throw new Error("POSTGRES_URL is not set. Please configure your database URL in .env.local");
  }

  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes("localhost")
      ? false
      : { rejectUnauthorized: false },
  });

  return new Kysely<DB>({
    dialect: new PostgresDialect({ pool }),
  });
}

export const db = globalThis.__saasflyDb ?? createDbInstance();

if (process.env.NODE_ENV !== "production") {
  globalThis.__saasflyDb = db;
}
