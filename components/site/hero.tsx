import { Check } from 'lucide-react'
import { RechargeFlow } from './recharge-flow'
import { RechargeLink } from './recharge-link'

const highlights = ['充值到你自己的账号', '自动发卡密', '支持开具发票']

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-7 lg:col-span-7">
          <p className="w-fit rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-secondary-foreground">
            {'ChatGPT Plus / Pro · Gemini 会员充值'}
          </p>
          <h1
            id="hero-title"
            className="text-balance font-serif text-3xl font-bold leading-snug md:text-4xl md:leading-snug lg:text-[2.75rem] lg:leading-tight"
          >
            安全稳定的 AI 会员官方直充服务，
            <span className="bg-[linear-gradient(transparent_60%,var(--highlight)_60%)] px-0.5">
              告别封号与支付门槛
            </span>
          </h1>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed">
            支持 ChatGPT Plus / Pro、Gemini 等主流 AI 会员，官方卡直充个人账号，自动发卡密，支持开票与售后保障。
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="服务亮点">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-1.5 text-sm">
                <Check className="size-4 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <RechargeLink className="w-full sm:w-auto" />
            <a
              href="#plans"
              className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 text-base font-medium transition-colors hover:border-primary/40"
            >
              查看会员套餐
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <RechargeFlow />
        </div>
      </div>
    </section>
  )
}
