import { RechargeLink } from '@/components/site/recharge-link'

export function ProductCta() {
  return (
    <aside
      aria-label="AI 会员充值"
      className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8"
    >
      <div className="flex flex-col gap-2">
        <p className="font-serif text-lg font-bold">不想折腾支付？直接充到自己的账号</p>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          ChatGPT Plus / Pro、Gemini 会员个人号直充，自动发卡密，支持开票与售后。
        </p>
      </div>
      <RechargeLink className="shrink-0" />
    </aside>
  )
}
