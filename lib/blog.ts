import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const CHARS_PER_MINUTE = 400

export type PostMeta = {
  slug: string
  title: string
  description: string
  date: string
  updated?: string
  tags: string[]
  readingMinutes: number
}

export type Post = PostMeta & { content: string }

function toDateString(value: unknown) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value === 'string' && value.trim()) return value.trim()
  return undefined
}

function readPost(slug: string): (Post & { draft: boolean }) | null {
  if (!SLUG_PATTERN.test(slug)) return null

  const filePath = path.join(BLOG_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'))
  const date = toDateString(data.date)
  if (typeof data.title !== 'string' || !date) return null

  const textLength = content.replace(/[\s#>*_`|\-\[\]()]/g, '').length
  const readingMinutes =
    typeof data.readingMinutes === 'number' && data.readingMinutes > 0
      ? Math.round(data.readingMinutes)
      : Math.max(1, Math.round(textLength / CHARS_PER_MINUTE))

  return {
    slug,
    title: data.title,
    description: typeof data.description === 'string' ? data.description : '',
    date,
    updated: toDateString(data.updated),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes,
    draft: data.draft === true,
    content,
  }
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return []

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => readPost(file.replace(/\.md$/, '')))
    .filter((post): post is NonNullable<typeof post> => post !== null && !post.draft)
    .map(({ content: _content, draft: _draft, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): Post | null {
  const post = readPost(slug)
  if (!post || post.draft) return null
  const { draft: _draft, ...rest } = post
  return rest
}

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export function formatPostDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`))
}
