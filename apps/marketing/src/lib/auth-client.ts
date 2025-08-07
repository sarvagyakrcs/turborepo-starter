import { getAuthClient } from "@workspace/auth/src/auth-client";
import { config } from "dotenv";
import { resolve } from "path";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

if(!SITE_URL){
    throw new Error("NEXT_PUBLIC_SITE_URL is not set");
}

export const authClient = getAuthClient(SITE_URL);