import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { account, session, user, verification } from "@workspace/db/src/db/schema/auth-schema";
import { db } from "./db";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(__dirname, '../../../.env') });
const DATABASE_URL = process.env.DATABASE_URL;
const AUTH_GOOGLE_ID = process.env.AUTH_GOOGLE_ID;
const AUTH_GOOGLE_SECRET = process.env.AUTH_GOOGLE_SECRET;

if(!DATABASE_URL || !AUTH_GOOGLE_ID || !AUTH_GOOGLE_SECRET){
    throw new Error("DATABASE_URL, AUTH_GOOGLE_ID, or AUTH_GOOGLE_SECRET is not set");
}

export const auth: ReturnType<typeof betterAuth> = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            user,
            account,
            session,
            verification
        }
    }),
    emailAndPassword: {  
        enabled: true
    },
    socialProviders: { 
        google: { 
           clientId: AUTH_GOOGLE_ID, 
           clientSecret: AUTH_GOOGLE_SECRET, 
        }, 
    }, 
})