'use client'
import React, { useState } from 'react'
import Logo from '../logo'
import { MENU_ITEMS } from './constants'
import Link from 'next/link'
import { MenuIcon, SearchIcon, ShoppingCartIcon, User2Icon, XIcon } from 'lucide-react'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@workspace/ui/lib/utils'
import FlyoutSection from './flyout'
import UserButton from '../user-button'
import { User } from 'better-auth'

type Props = {
    user: User | null
}

const Navbar = ({ user }: Props) => {
    const isMobile = useIsMobile({ breakpoint: 1024 })
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [isFlyoutOpen, setIsFlyoutOpen] = useState<boolean>(false);
    return (
        <>
            <nav className='fixed border-b bg-primary-foreground border-gray-200 top-0 left-0 right-0 z-50 w-screen h-[50px] flex items-center justify-between px-8 py-5'>
                <div className="sm:w-1/3 md:w-1/5 flex items-center justify-center">
                    <Logo text={false} />
                </div>
                <div className="sm:w-1.3 md:w-3/5 flex items-center h-full justify-center md:gap-x-4.5 xl:gap-x-8 max-w-full">
                    {isMobile ? "" : MENU_ITEMS.map((item) => {
                        return (
                            <FlyoutSection key={item.label} menuItem={item} setIsFlyoutOpen={setIsFlyoutOpen} />
                        )
                    })}
                </div>
                <div className="sm:w-1/3 md:w-1/5 flex items-center justify-center gap-x-6 xl:gap-x-8">
                    <SearchIcon size={20} className={cn('stroke-1 transition-opacity duration-300 ease-in-out', isMenuOpen && 'opacity-0 pointer-events-none')} />
                    <ShoppingCartIcon size={20} className={cn('stroke-1 transition-opacity duration-300 ease-in-out', isMenuOpen && 'opacity-0 pointer-events-none')} />
                    {isMobile
                        ? isMenuOpen
                            ? <XIcon onClick={() => setIsMenuOpen(false)} size={20} className='stroke-1' />
                            : <MenuIcon onClick={() => setIsMenuOpen(true)} size={20} className='stroke-1' />
                        : <UserButton user={user} setIsFlyoutOpen={setIsFlyoutOpen} />
                    }
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={cn(
                "overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4, 0, 0.2, 1)]",
                !isMobile && "hidden",
                isMenuOpen
                    ? "opacity-100 translate-y-0 max-h-[500px]"
                    : "opacity-0 -translate-y-4 max-h-0 pointer-events-none"
            )}>
                <div className="mt-[50px] px-16 py-4 border-b grid grid-cols-2 gap-x-4">
                    {
                        MENU_ITEMS.map((item) => (
                            <Link
                                className="font-light text-sm border px-2 py-4 my-2 text-center hover:bg-primary/10 transition-colors duration-300"
                                href={item.href}
                                key={item.label}
                            >
                                {item.label}
                            </Link>
                        ))
                    }
                </div>
            </div>

            {isFlyoutOpen && (
                <div className="fixed inset-0 transition-all duration-300 ease-in-out bg-black/50 z-30" />
            )}
        </>
    )
}

export default Navbar