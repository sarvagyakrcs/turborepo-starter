'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from './types'
import { cn } from '@workspace/ui/lib/utils'
import { bannerTaglineFont } from '@/styles/fonts'

type ProductPromoProps = {
  product: Product
  mode: 'light' | 'dark'
}

export const GridItem = ({ product, mode }: ProductPromoProps) => {
  return (
    <section
      className={cn(
        'relative w-screen sm:w-[648px] h-[417px] overflow-hidden',
        mode === 'dark' ? 'text-white' : 'text-black'
      )}
    >
      {/* Background Image - stretched forcibly */}
      <Image
        src={product.image}
        alt="Product Background"
        fill
        className="absolute inset-0 object-fill"
        priority
      />

      {/* Foreground Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between px-4 sm:px-6 py-4 sm:py-6">
        {/* Top Text */}
        <div className="space-y-1 sm:space-y-2">
          <p
            className={cn(
              'text-xs sm:text-sm tracking-tight',
              bannerTaglineFont.className
            )}
          >
            {product.tagline}
          </p>

          {product.title.split('<br />').map((title, index) => (
            <h2
              key={index}
              className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight"
            >
              {title}
            </h2>
          ))}

          {product.notes.map((note, idx) => (
            <p
              key={idx}
              className={cn(
                'text-xs sm:text-sm md:text-base',
                mode === 'dark' ? 'text-gray-100' : 'text-gray-800'
              )}
            >
              {note}
            </p>
          ))}
        </div>

        {/* Bottom Buttons */}
        <div className="flex items-center justify-start gap-3 mt-4">
          <Link href={product.buyNow.href}>
            <button
              className={cn(
                'rounded-full px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold hover:bg-gray-900 transition',
                mode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
              )}
            >
              {product.buyNow.text}
            </button>
          </Link>
          <Link
            href={product.learnMore.href}
            className="text-xs sm:text-sm underline underline-offset-4 hover:opacity-80"
          >
            {product.learnMore.text}
          </Link>
        </div>
      </div>
    </section>
  )
}