import { KeyRound, MousePointerClick, UserRound } from 'lucide-react'

const steps = [
  {
    icon: MousePointerClick,
    title: '选择会员套餐',
    body: 'Plus、Pro 或 Gemini，按需选择',
  },
  {
    icon: KeyRound,
    title: '自动发放卡密',
    body: '付款后系统即时发卡，无需等待人工',
  },
  {
    icon: UserRound,
    title: '直充到个人账号',
    body: '登录你自己的账号兑换，权益即刻生效',
  },
]

export function RechargeFlow() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl border border-border bg-secondary"
      />
      <div className="relative flex flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-lg font-bold">充值只需三步</h2>
          <span className="rounded-md bg-highlight/60 px-2 py-0.5 text-xs font-medium">个人号直充</span>
        </div>

        <ol className="flex flex-col">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-secondary text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {index < steps.length - 1 && <span aria-hidden="true" className="my-1 w-px flex-1 bg-border" />}
              </div>
              <div className="flex flex-col gap-1 pb-6">
                <p className="font-medium">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <dl className="grid grid-cols-3 gap-3 border-t border-border pt-5 text-center">
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">账号归属</dt>
            <dd className="text-sm font-medium">你本人</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">发货方式</dt>
            <dd className="text-sm font-medium">自动发卡</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">报销凭证</dt>
            <dd className="text-sm font-medium">可开发票</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
