"use client"
import { PROJECT_NAME } from '@/config'
import { useHover } from '@/hooks/use-hover'
import { authClient } from '@/lib/auth-client'
import { DEFAULT_LOGIN_REDIRECT } from '@/routes'
import { Avatar, AvatarImage, AvatarFallback } from '@workspace/ui/components/avatar'
import { cn } from '@workspace/ui/lib/utils'
import { User } from 'better-auth'
import { User2Icon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { RefObject, useEffect, useRef, useState } from 'react'
import { toast } from 'react-hot-toast'
import { USER_BUTTON_MENU_ITEMS } from './constants'
import Image from 'next/image'

type Props = {
    setIsFlyoutOpen: (isFlyoutOpen: boolean) => void
    user: User | null
}

const UserButton = ({ setIsFlyoutOpen, user }: Props) => {
    const router = useRouter()
    const hoverRef = useRef<HTMLDivElement>(null)
    const isHover = useHover(hoverRef as RefObject<HTMLElement>)

    useEffect(() => {
        if (isHover) {
            setIsFlyoutOpen(true)
        } else {
            setIsFlyoutOpen(false)
        }
    }, [isHover]);

    const googleLogin = async () => {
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

    const signOut = async () => {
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

    return (
        <div
            ref={hoverRef}
            className={cn(
                "relative cursor-pointer font-light text-sm min-h-[50px] flex items-center justify-center transition-all duration-300 ease-in-out after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gray-900 after:transition-all after:duration-300 after:ease-in-out",
                isHover && "after:w-full"
            )}
        >
            {user ? <Image className='rounded-full' src={user.image ?? "/global/user-button/default.svg"} alt='user' height={25} width={25} /> : <User2Icon size={20} className='stroke-1' />}

            <div
                className={cn(
                    "absolute top-[50px] w-[380px] z-50 overflow-hidden transition-all duration-300 ease-in-out",
                    isHover ? "h-[440px] p-0" : "h-0"
                )}
            >
                <div className="h-full w-full bg-white border-b-2 border-gray-100 shadow-lg py-[16px]">
                    <div className="p-[16px] flex items-center gap-[16px]">
                        <Image
                            alt='user'
                            height={50}
                            width={50}
                            src={user?.image ?? "/global/user-button/default.svg"}
                            className='rounded-full'
                        />
                        <div className='flex tracking-tighter text-base flex-col gap-[4px]'>
                            <p>Welcome to, {PROJECT_NAME}</p>
                            <p onClick={user ? signOut : googleLogin} className='text-sm transition-all duration-300 ease-in-out hover:underline cursor-pointer'>{user ? "Sign out" : "Sign in"}</p>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        {USER_BUTTON_MENU_ITEMS.map((item) => (
                            <div className='h-[56px] w-full p-[16px] flex items-center gap-[16px] hover:bg-gray-100 transition-all duration-300 ease-in-out cursor-pointer' key={item.label}>
                                {item.icon}
                                <p>{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>

    )
}

export default UserButton
