import { db } from "../index.js";
import { usersTable } from "../db/schema/index.js";

const users = await db.select().from(usersTable);

console.log(users);