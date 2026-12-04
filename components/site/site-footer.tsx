import Link from 'next/link'
import { siteConfig } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex max-w-2xl flex-col gap-2">
          <p>{`© 2026 ${siteConfig.name}. 保留所有权利.`}</p>
          <p className="text-pretty leading-relaxed">
            本站为第三方 AI 会员订阅服务与指南站点，与 OpenAI、Google 无隶属关系。ChatGPT、Gemini
            为其各自所有者的商标。
          </p>
        </div>
        <nav aria-label="页脚导航">
          <ul className="flex items-center gap-5">
            <li>
              <Link href="/" className="hover:text-foreground">
                首页
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-foreground">
                订阅指南
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
