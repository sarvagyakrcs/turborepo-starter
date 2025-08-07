/**
 * Banner component for promotional content with support for:
 * - Center-Top or Left-Right layout variants
 * - Dynamic text modes (light/dark)
 * - Bank offers display carousel
 * 
 * @component
 * @param {Props} props - Props for customizing banner
 * @returns React Element
 */

'use client'

import { Button } from '@workspace/ui/components/button'
import { cn } from '@workspace/ui/lib/utils'
import { bannerNotesFont, bannerTaglineFont } from '@/styles/fonts'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'
import BankOffersCarousel from './offer-carousel'
import { Offers, TextContent } from './types'

export type Props = {
  variant: 'center-top' | 'left-right'
  image: string
  textMode?: 'light' | 'dark'
  height: number
  leftContent?: TextContent
  rightContent?: TextContent
  centerTopContent?: TextContent
  href: string
  bankOffers?: Offers[]
}

const Banner = ({
  variant,
  image,
  height,
  leftContent,
  rightContent,
  centerTopContent,
  href,
  bankOffers,
  textMode = 'light'
}: Props) => {
  const router = useRouter()

  const isDark = textMode === 'dark'

  const renderContent = (content?: TextContent) => {
    if (!content) return null
    return (
      <>
        {content.tagline && (
          <p className={cn('text-[18px] tracking-tighter mb-2', bannerTaglineFont.className)}>
            {content.tagline}
          </p>
        )}
        {content.title.split('<br />').map((title, index) => (
          <h2 className="text-4xl mb-2" key={index}>
            {title}
          </h2>
        ))}
        <div className={cn('text-md mb-4', bannerNotesFont.className)}>
          {content.note.map((note, index) => (
            <p className="tracking-tighter text-sm" key={index}>
              {note}
            </p>
          ))}
        </div>
        {renderActions(content)}
      </>
    )
  }

  const renderActions = (content?: TextContent) => {
    if (!content) return null

    const buyText = content.buy?.text
    const buyHref = content.buy?.href
    const learnText = content.learn?.text
    const learnHref = content.learn?.href

    return (
      <div className="flex items-center justify-center gap-4 z-30">
        {buyText && buyHref && (
          <Button
            className={cn(
              'px-5 py-2 rounded-full text-sm',
              isDark ? 'bg-white text-black' : 'bg-black text-white'
            )}
            onClick={() => router.push(buyHref)}
          >
            {buyText}
          </Button>
        )}
        {learnText && learnHref && (
          <Button
            variant="link"
            onClick={() => router.push(learnHref)}
            className={cn('underline text-sm', isDark ? 'text-white' : 'text-black')}
          >
            {learnText}
          </Button>
        )}
      </div>
    )
  }

  return (
    <Link
      href={href}
      className="w-full relative overflow-hidden block z-20 mb-2"
      style={{ minHeight: `${height}px` }}
    >
      <Image src={image} alt="banner" fill className="object-cover" />

      {/* Left-Right Layout */}
      {variant === 'left-right' && (
        <div
          className={cn(
            'absolute inset-0 flex justify-between items-center px-16 z-10',
            isDark ? 'text-white' : 'text-black'
          )}
        >
          <div className="w-1/3 text-center">{renderContent(leftContent)}</div>
          <div className="w-1/3 text-center">{renderContent(rightContent)}</div>
        </div>
      )}

      {/* Center-Top Layout */}
      {variant === 'center-top' && (
        <div
          className={cn(
            'absolute top-10 left-1/2 transform -translate-x-1/2 z-10 text-center',
            isDark ? 'text-white' : 'text-black'
          )}
        >
          {renderContent(centerTopContent)}
        </div>
      )}

      {/* Bank Offers */}
      {bankOffers && bankOffers.length > 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
          <BankOffersCarousel bankOffers={bankOffers} mode="dark" />
        </div>
      )}
    </Link>
  )
}

export default Banner