import type { Kysely } from "kysely";

import type { DB } from "@saasfly/db";
import { db as sharedDb } from "@saasfly/db";

type Database = Pick<DB, "User" | "Account" | "Session" | "VerificationToken">;

export const db = sharedDb as unknown as Kysely<Database>;
