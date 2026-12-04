import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

type RechargeLinkProps = {
  size?: 'sm' | 'lg'
  variant?: 'primary' | 'inverse'
  className?: string
  children?: React.ReactNode
}

export function RechargeLink({
  size = 'lg',
  variant = 'primary',
  className,
  children = '立即前往充值',
}: RechargeLinkProps) {
  return (
    <a
      href={siteConfig.rechargeUrl}
      target="_blank"
      rel="noopener sponsored"
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:translate-y-px',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-offset-background'
          : 'bg-card text-foreground hover:bg-card/90 focus-visible:ring-offset-primary',
        size === 'lg' ? 'h-12 px-6 text-base' : 'h-9 px-4 text-sm',
        className,
      )}
    >
      {children}
      <ArrowUpRight className={size === 'lg' ? 'size-4' : 'size-3.5'} aria-hidden="true" />
      <span className="sr-only">（在新标签页打开）</span>
    </a>
  )
}
