import Link from "next/link";
import { formatDate, readingMinutes, type Post } from "@/data/blog";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col h-full p-6 sm:p-8 rounded-3xl border border-line bg-panel/85 hover:border-accent"
    >
      <p className="font-semibold text-accent">{post.project}</p>
      <h3 className="mt-3 text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance">
        {post.title}
      </h3>
      <p className="mt-3 mb-6 text-lg leading-relaxed text-quiet">
        {post.summary}
      </p>
      <p className="mt-auto text-quiet">
        <time dateTime={post.date}>{formatDate(post.date)}</time>, {readingMinutes(post)} min read
      </p>
    </Link>
  );
}
