// app/blog/page.tsx
import Link from "next/link"
import { blogs } from "@/lib/blog"

export default function BlogPage() {
  return (
    <ul className="space-y-4">
      {blogs.map(post => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}
