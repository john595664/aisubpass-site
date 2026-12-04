import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Assurances } from '@/components/site/assurances'
import { Hero } from '@/components/site/hero'
import { LatestPosts } from '@/components/site/latest-posts'
import { Plans, plans } from '@/components/site/plans'
import { Reviews } from '@/components/site/reviews'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { absoluteUrl, siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      name: siteConfig.name,
      url: absoluteUrl('/'),
      inLanguage: 'zh-CN',
      description: siteConfig.description,
      publisher: { '@id': absoluteUrl('/#organization') },
    },
    {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: siteConfig.name,
      url: absoluteUrl('/'),
      logo: absoluteUrl('/icon.svg'),
    },
    {
      '@type': 'ItemList',
      '@id': absoluteUrl('/#plans'),
      name: 'AI 会员充值套餐',
      itemListElement: plans.map((plan, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: plan.name,
          description: `${plan.tagline}：${plan.features.join('、')}`,
          serviceType: 'AI 会员订阅充值',
          provider: { '@id': absoluteUrl('/#organization') },
          areaServed: 'CN',
        },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />
      <SiteHeader />
      <main>
        <Hero />
        <Plans />
        <Assurances />
        <Reviews />
        <LatestPosts />
      </main>
      <SiteFooter />
    </>
  )
}
