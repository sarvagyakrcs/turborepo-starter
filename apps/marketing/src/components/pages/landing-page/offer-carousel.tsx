'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { cn } from '@workspace/ui/lib/utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Offers } from './types'

type Props = {
  bankOffers: Offers[]
  mode: 'light' | 'dark'
}

const BankOffersCarousel = ({ bankOffers, mode }: Props) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0)

  const stopPropagation = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handlePrevious = (e: React.MouseEvent<HTMLDivElement>) => {
    stopPropagation(e)
    setCurrentIndex((prev) => (prev - 1 < 0 ? bankOffers.length - 1 : prev - 1))
  }

  const handleNext = (e: React.MouseEvent<HTMLDivElement>) => {
    stopPropagation(e)
    setCurrentIndex((prev) => (prev + 1 > bankOffers.length - 1 ? 0 : prev + 1))
  }

  return (
    <div
      className={cn(
        'flex flex-wrap sm:flex-nowrap items-center justify-between px-4 py-2 max-w-full sm:max-w-2xl w-full z-30 mt-2',
        mode === 'dark' ? 'bg-black/60 text-white' : 'text-black'
      )}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {bankOffers[currentIndex]?.logo && (
          <Image
            src={bankOffers[currentIndex].logo}
            alt="bank logo"
            width={40}
            height={40}
            className="flex-shrink-0"
          />
        )}
        <p className="text-[10px] truncate">
          {bankOffers[currentIndex]?.offer}
        </p>
      </div>

      <div className="flex items-center gap-2 ml-auto shrink-0">
        <div
          onClick={currentIndex === 0 ? undefined : handlePrevious}
          role="button"
          tabIndex={0}
          aria-disabled={currentIndex === 0}
          className={cn(
            'flex items-center justify-center',
            currentIndex === 0 ? 'pointer-events-none' : 'cursor-pointer',
            bankOffers.length === 1 ? 'hidden' : ''
          )}
        >
          <ChevronLeft
            className={cn(
              'w-4 h-4 sm:w-5 sm:h-5',
              currentIndex === 0
                ? 'opacity-50 cursor-not-allowed'
                : 'opacity-100 cursor-pointer'
            )}
          />
        </div>

        <div
          onClick={currentIndex === bankOffers.length - 1 ? undefined : handleNext}
          role="button"
          tabIndex={0}
          aria-disabled={currentIndex === bankOffers.length - 1}
          className={cn(
            'flex items-center justify-center',
            currentIndex === bankOffers.length - 1 ? 'pointer-events-none' : 'cursor-pointer',
            bankOffers.length === 1 ? 'hidden' : ''
          )}
        >
          <ChevronRight
            className={cn(
              'w-4 h-4 sm:w-5 sm:h-5',
              currentIndex === bankOffers.length - 1
                ? 'opacity-50 cursor-not-allowed'
                : 'opacity-100 cursor-pointer'
            )}
          />
        </div>
      </div>
    </div>
  )
}

export default BankOffersCarousel