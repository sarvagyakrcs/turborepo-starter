import { createAuthClient } from "better-auth/react"
export const getAuthClient = (siteUrl: string) => {
    return createAuthClient({
        /** The base URL of the server (optional if you're using the same domain) */
        baseURL: siteUrl
    })
}