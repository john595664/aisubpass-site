import type { Metadata } from 'next'
import { PostCard } from '@/components/blog/post-card'
import { ProductCta } from '@/components/blog/product-cta'
import { JsonLd } from '@/components/seo/json-ld'
import { getAllPosts } from '@/lib/blog'
import { absoluteUrl, siteConfig } from '@/lib/site'

const title = 'AI 订阅指南'
const description =
  'ChatGPT Plus / Pro、Gemini 会员订阅排障指南：国内如何安全订阅、支付失败与卡被拒怎么办、个人号与拼车号的区别。'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: `${title} · ${siteConfig.name}`,
    description,
    url: '/blog',
    images: [{ url: siteConfig.ogImage, alt: siteConfig.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} · ${siteConfig.name}`,
    description,
    images: [siteConfig.ogImage],
  },
}

export default function BlogIndexPage() {
  const posts = getAllPosts()

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 md:px-6 md:py-20">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: `${title} · ${siteConfig.name}`,
          description,
          url: absoluteUrl('/blog'),
          inLanguage: 'zh-CN',
          blogPost: posts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.date,
          })),
        }}
      />

      <header className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-balance font-serif text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>
      </header>

      {posts.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} className="flex">
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">文章正在整理中，敬请期待。</p>
      )}

      <ProductCta />
    </div>
  )
}
