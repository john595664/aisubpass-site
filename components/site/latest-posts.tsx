import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { PostCard } from '@/components/blog/post-card'
import { getAllPosts } from '@/lib/blog'

export function LatestPosts() {
  const posts = getAllPosts().slice(0, 3)
  if (posts.length === 0) return null

  return (
    <section aria-labelledby="latest-posts-title" className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <h2 id="latest-posts-title" className="text-balance font-serif text-2xl font-bold md:text-3xl">
              订阅指南
            </h2>
            <p className="text-muted-foreground">订阅、支付与账号安全的常见问题排查</p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            查看全部指南
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} className="flex">
              <PostCard post={post} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
