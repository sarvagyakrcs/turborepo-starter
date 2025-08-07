import { createDb } from "@workspace/db/src/index";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(__dirname, '../../../.env') });
const DATABASE_URL = process.env.DATABASE_URL as string;

export const db = createDb(DATABASE_URL);

