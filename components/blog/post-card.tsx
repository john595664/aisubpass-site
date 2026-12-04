import Link from 'next/link'
import { formatPostDate, type PostMeta } from '@/lib/blog'

type PostCardProps = {
  post: PostMeta
  headingLevel?: 'h2' | 'h3'
}

export function PostCard({ post, headingLevel: Heading = 'h2' }: PostCardProps) {
  return (
    <article className="group relative flex w-full flex-col gap-3 rounded-lg border border-border bg-background p-6 transition-colors hover:border-primary/40">
      <p className="text-sm text-muted-foreground">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <span aria-hidden="true">{' · '}</span>
        {`约 ${post.readingMinutes} 分钟读完`}
      </p>
      <Heading className="text-pretty font-serif text-lg font-bold leading-snug">
        <Link
          href={`/blog/${post.slug}`}
          className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none group-focus-within:underline group-hover:text-primary"
        >
          {post.title}
        </Link>
      </Heading>
      <p className="text-pretty leading-relaxed text-muted-foreground">{post.description}</p>
      {post.tags.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="标签">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
