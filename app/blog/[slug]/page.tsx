import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { PostCard } from '@/components/blog/post-card'
import { ProductCta } from '@/components/blog/product-cta'
import { JsonLd } from '@/components/seo/json-ld'
import { formatPostDate, getAllPosts, getPost } from '@/lib/blog'
import { absoluteUrl, siteConfig } from '@/lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  const url = `/blog/${post.slug}`

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [siteConfig.name],
      tags: post.tags,
      images: [{ url: siteConfig.ogImage, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [siteConfig.ogImage],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const morePosts = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2)

  const postUrl = absoluteUrl(`/blog/${post.slug}`)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-12 px-4 py-10 md:px-6 md:py-16">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              dateModified: post.updated ?? post.date,
              inLanguage: 'zh-CN',
              keywords: post.tags.join(', '),
              image: absoluteUrl(siteConfig.ogImage),
              mainEntityOfPage: postUrl,
              url: postUrl,
              author: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
              publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
                { '@type': 'ListItem', position: 2, name: '订阅指南', item: absoluteUrl('/blog') },
                { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
              ],
            },
          ],
        }}
      />

      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-5">
          <nav aria-label="面包屑">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  首页
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-foreground">
                  订阅指南
                </Link>
              </li>
            </ol>
          </nav>
          <h1 className="text-balance font-serif text-3xl font-bold leading-tight md:text-4xl">
            {post.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.updated && (
              <>
                <span aria-hidden="true">{' · '}</span>
                {'更新于 '}
                <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
              </>
            )}
            <span aria-hidden="true">{' · '}</span>
            {`约 ${post.readingMinutes} 分钟读完`}
          </p>
        </header>

        <div className="prose prose-ledger max-w-none">
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ node: _node, ...props }) => <h2 {...props} />,
              a: ({ node: _node, href, children, ...props }) =>
                href?.startsWith('http') ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                    {children}
                    <span className="sr-only">（在新标签页打开）</span>
                  </a>
                ) : (
                  <a href={href} {...props}>
                    {children}
                  </a>
                ),
            }}
          >
            {post.content}
          </Markdown>
        </div>
      </article>

      <ProductCta />

      {morePosts.length > 0 && (
        <section aria-labelledby="more-posts-title" className="flex flex-col gap-5">
          <h2 id="more-posts-title" className="font-serif text-xl font-bold">
            继续阅读
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {morePosts.map((item) => (
              <li key={item.slug} className="flex">
                <PostCard post={item} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
