import { Check } from 'lucide-react'
import { RechargeLink } from './recharge-link'

export const plans = [
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus 月卡',
    tagline: '日常写作、学习与办公的主力会员',
    tiers: ['月卡'],
    features: ['官方直充个人号', '质保 30 天', '自动发货'],
  },
  {
    id: 'chatgpt-pro',
    name: 'ChatGPT Pro 月卡',
    tagline: '重度用户与团队首选',
    tiers: ['Pro 100', 'Pro 200'],
    features: ['更高用量与高级模型', '稳定不掉线', '自动发货'],
  },
  {
    id: 'gemini',
    name: 'Gemini 高级会员',
    tagline: 'Google 生态用户的 AI 助手',
    tiers: ['月卡'],
    features: ['直充个人 Google 账号', '省心售后', '自动发货'],
  },
]

export function Plans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="scroll-mt-20 border-y border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-col gap-3">
          <h2 id="plans-title" className="text-balance font-serif text-2xl font-bold md:text-3xl">
            主推会员套餐
          </h2>
          <p className="text-pretty text-muted-foreground">
            全部为个人账号直充，实时价格与库存以充值页为准。
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id} className="flex">
              <article
                aria-labelledby={`${plan.id}-title`}
                className="flex flex-1 flex-col gap-6 rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex flex-col gap-2">
                  <h3 id={`${plan.id}-title`} className="font-serif text-xl font-bold">
                    {plan.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{plan.tagline}</p>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label="可选规格">
                  {plan.tiers.map((tier) => (
                    <li
                      key={tier}
                      className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tier}
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-col gap-3 border-t border-border pt-5" aria-label="套餐权益">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <RechargeLink className="mt-auto w-full" />
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
