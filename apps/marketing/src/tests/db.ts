import { db } from "@/lib/db";
import { usersTable } from "@workspace/db/src/db/schema/index";

export const getUsers = async () => {
    try {
        const users = await db.select().from(usersTable);
        return users;
    } catch (error) {
        console.error(error);
        return [];
    }
};

getUsers().then(console.log).catch(console.error);