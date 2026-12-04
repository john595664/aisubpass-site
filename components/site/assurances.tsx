import { FileText, LifeBuoy, ShieldCheck, Zap } from 'lucide-react'

const points = [
  {
    icon: ShieldCheck,
    title: '充到你自己的账号',
    body: '不拼车、不共享，会员权益与聊天记录都留在你本人账号里。',
  },
  {
    icon: Zap,
    title: '付款后自动发货',
    body: '系统自动发放卡密，不用等客服上线，夜里下单也能马上用。',
  },
  {
    icon: FileText,
    title: '支持开具发票',
    body: '个人与企业都可申请发票，方便公司报销或团队统一采购。',
  },
  {
    icon: LifeBuoy,
    title: '售后有保障',
    body: '质保期内充值异常可联系售后处理，问题有人跟进到底。',
  },
]

export function Assurances() {
  return (
    <section aria-labelledby="assurances-title">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-20">
        <h2 id="assurances-title" className="text-balance font-serif text-2xl font-bold md:text-3xl">
          为什么选择个人号直充
        </h2>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {points.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3">
              <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-lg font-bold">{title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
