import { BadgeCheck } from 'lucide-react'
import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'
import { RechargeLink } from './recharge-link'

const navLinks = [
  { href: '/#plans', label: '会员套餐', showOnMobile: false },
  { href: '/#reviews', label: '用户评价', showOnMobile: false },
  { href: '/blog', label: '订阅指南', showOnMobile: true },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-serif text-base font-bold">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <BadgeCheck className="size-4" aria-hidden="true" />
          </span>
          {siteConfig.name}
        </Link>
        <nav aria-label="主导航" className="flex items-center gap-4 sm:gap-6">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href} className={cn(!link.showOnMobile && 'hidden sm:block')}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <RechargeLink size="sm">立即充值</RechargeLink>
        </nav>
      </div>
    </header>
  )
}
