import Link from 'next/link'
import React from 'react'
import { MenuItem } from './types'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

type Props = {
  contentRef: React.RefObject<HTMLDivElement> | null
  menuItem: MenuItem
}

const FlyoutContent = ({ contentRef, menuItem }: Props) => {
  return (
    <div 
      ref={contentRef} 
      className="bg-white border-b-2 border-gray-100 p-12 w-full"
    >
      {/* Main Heading */}
      {menuItem.flyout?.heading && (
        <div className="mb-10">
          <h3 className="text-2xl font-light text-gray-900 mb-2">
            {menuItem.flyout.heading} <ArrowRight className='inline-block ml-2 h-5 w-5' />
          </h3>
        </div>
      )}

      {/* Content Sections */}
      <div className="space-y-8 z-10">
        {menuItem.flyout?.lines.map((line, index) => (
          <section key={line.lineHeding}>
            <h4 className=" font-light text-gray-600 mb-6 tracking-wide">
              {line.lineHeding}
            </h4>
            
            <div className="flex gap-x-8 gap-8">
              {line.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex flex-col items-center text-center hover:opacity-80 transition-opacity duration-200"
                >
                  <div className="relative mb-1">
                    <div className="bg-gray-100 h-[100px] w-[100px] rounded-lg overflow-hidden flex items-center justify-center">
                      <Image
                        width={80}
                        height={80}
                        src={item.image}
                        alt={item.label}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  
                  <span className=" font-normal text-sm text-gray-800 leading-tight">
                    {item.label.replace("&", "&\n")}
                  </span>

                  {item.new && (
                    <span className="text-xs text-red-500">New</span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default FlyoutContent