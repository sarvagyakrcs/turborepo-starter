"use client"
import React, { RefObject, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { MenuItem } from './types'
import { useHover } from '@/hooks/use-hover'
import FlyoutContent from './flyout-content'
import { cn } from '@workspace/ui/lib/utils'

type Props = {
    menuItem: MenuItem,
    setIsFlyoutOpen: (isFlyoutOpen: boolean) => void
}

const FlyoutSection = ({ menuItem, setIsFlyoutOpen }: Props) => {
    const hoverRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const isHover = useHover(hoverRef as RefObject<HTMLElement>)
    const [contentHeight, setContentHeight] = useState(0)

    useEffect(() => {
        if (contentRef.current) {
            const measuredHeight = contentRef.current.scrollHeight
            setContentHeight(measuredHeight)
        }
    }, [menuItem])

    useEffect(() => {
        if (isHover && menuItem.flyout) {
            setIsFlyoutOpen(true)
        } else {
            setIsFlyoutOpen(false)
        }
    }, [isHover])

    const duration = contentHeight ? Math.min(250, 150 + 0.1 * contentHeight) : 200

    return (
        <>
            <div ref={hoverRef}>
                <Link
                    href={menuItem.href}
                    className={cn(
                        "font-light text-sm min-h-[50px] flex items-center justify-center relative transition-all duration-300 ease-in-out after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gray-900 after:transition-all after:duration-300 after:ease-in-out",
                        isHover && "after:w-full"
                    )}
                >
                    {menuItem.label}
                </Link>

                {menuItem.flyout && (
                    <div
                        style={{
                            height: isHover ? contentHeight : 0,
                            transition: `height ${duration}ms ease-in-out`,
                            overflow: 'hidden',
                        }}
                        className="absolute top-[50px] left-0 w-full"
                    >
                        <FlyoutContent
                            contentRef={contentRef as RefObject<HTMLDivElement>}
                            menuItem={menuItem}
                        />
                    </div>
                )}
            </div>
        </>
    )
}

export default FlyoutSection