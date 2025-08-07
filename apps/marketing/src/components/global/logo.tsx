import { cn } from '@workspace/ui/lib/utils'
import Image from 'next/image'
import React from 'react'
import { logoFont, PROJECT_NAME } from '@/config'

type Props = {
  className?: string
  image?: boolean
  text?: boolean
}

const Logo = ({ className, image = true, text = true }: Props) => {
  return (
    <div className={cn('flex items-center gap-2 gap-x-1', className)}>
      {
        image && <Image src="/global/logo.svg" alt="Logo" width={text===false ? 100 : 22} height={text===false ? 100 : 22} />
      }
      {
        text && <span className={cn('text-sm font-semibold text-primary', logoFont.className)}>
            {PROJECT_NAME.toLocaleUpperCase()}
        </span>
      }
    </div>
  )
}

export default Logo