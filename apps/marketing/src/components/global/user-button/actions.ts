"use client"
import { authClient } from "@/lib/auth-client"
import { DEFAULT_LOGIN_REDIRECT } from "@/routes"
import { toast } from "react-hot-toast"
import { useRouter } from "next/navigation"

const router = useRouter()

export const googleLogin = async () => {
    await authClient.signIn.social({
        provider: "google",
        callbackURL: DEFAULT_LOGIN_REDIRECT,
        errorCallbackURL: "/error",
        newUserCallbackURL: "/onboarding",
        fetchOptions: {
            onRequest: () => {
                toast.loading("Signing in", { id: "sign-in" })
            },
            onSuccess: () => {
                router.push("/")
                toast.success("Signed in", { id: "sign-in" })
            },
            onError: () => {
                toast.error("Failed to sign in", { id: "sign-in" })
            }
        }
    })
}

export const signOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onRequest: () => {
            toast.loading("Signing out", { id: "sign-out" })
        },
        onSuccess: () => {
            router.push("/")
            toast.success("Signed out", { id: "sign-out" })
        },
        onError: () => {
            toast.error("Failed to sign out", { id: "sign-out" })
        }
      }  
    })
}