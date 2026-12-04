const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteConfig = {
  name: 'AI 订阅助手',
  title: 'AI 订阅助手 · ChatGPT Plus / Pro、Gemini 会员官方直充',
  description:
    '支持 ChatGPT Plus / Pro、Gemini 等主流 AI 会员，官方卡直充个人账号，自动发卡密，支持开票与售后保障。附国内订阅、支付失败与账号安全排障指南。',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionHost ? `https://${productionHost}` : 'http://localhost:3000')
  ).replace(/\/$/, ''),
  ogImage: '/og.png',
  locale: 'zh_CN',
  keywords: [
    'ChatGPT Plus 充值',
    'ChatGPT Plus 订阅',
    'ChatGPT Pro 充值',
    'Gemini 会员',
    'Gemini Advanced 订阅',
    'AI 会员代充',
    'ChatGPT 支付失败',
    'ChatGPT 封号',
    'ChatGPT 个人号直充',
  ],
  rechargeUrl: 'https://aileaderme.top/r/3J7M9',
}

export function absoluteUrl(path = '/') {
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`
}
