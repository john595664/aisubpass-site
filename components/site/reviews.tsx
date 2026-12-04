import { RechargeLink } from './recharge-link'

const reviews = [
  {
    plan: 'ChatGPT Plus 用户',
    quote: '之前买过拼车号，用着用着就被挤下线。这次是直接充到我自己的账号，历史对话都在，用了两个多月没出过问题。',
  },
  {
    plan: 'ChatGPT Pro 用户',
    quote: '晚上十一点下的单，付完款卡密马上就发过来了，自己登录兑换，前后不到五分钟就用上了 Pro。',
  },
  {
    plan: 'Gemini 高级会员用户',
    quote: '公司让团队用 AI 工具，最头疼的是报销。这里能开发票，财务那边直接走流程，不用再自己垫钱。',
  },
]

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-col gap-3">
          <h2 id="reviews-title" className="text-balance font-serif text-2xl font-bold md:text-3xl">
            用户怎么说
          </h2>
          <p className="text-muted-foreground">来自订阅用户的使用反馈</p>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.plan} className="flex">
              <figure className="flex flex-1 flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6">
                <blockquote className="text-pretty leading-relaxed">
                  <p>{`「${review.quote}」`}</p>
                </blockquote>
                <figcaption className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="h-px w-6 bg-foreground/25" aria-hidden="true" />
                  <span className="font-medium text-secondary-foreground">{review.plan}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-4 rounded-xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-8">
          <p className="text-pretty font-serif text-lg font-bold md:text-xl">充到自己的账号，用得更安心。</p>
          <RechargeLink variant="inverse" className="w-full md:w-auto" />
        </div>
      </div>
    </section>
  )
}
