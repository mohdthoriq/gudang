import { type HTMLAttributes, type Ref } from 'react'
import { cn } from '@/lib/utils'

type HeaderProps = HTMLAttributes<HTMLElement> & {
  fixed?: boolean
  ref?: Ref<HTMLElement>
}

export function Header({ className, fixed, children, ...props }: HeaderProps) {
  return (
    <header
      className={cn(
        'bg-header shadow-sm z-50 h-16 w-full',
        // GANTI DI SINI: Gunakan 'fixed top-0 left-0' sebagai pengganti sticky
        fixed && 'header-fixed peer/header sticky top-0 left-0', 
        className
      )}
      {...props}
    >
      <div
        className={cn(
          'relative flex h-full items-center gap-3 p-4 sm:gap-4',
        )}
      >
        {children}
      </div>
    </header>
  )
}
