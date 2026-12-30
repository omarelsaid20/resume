import Link from "next/link";
import { formatDate, readingMinutes, type Post } from "@/data/blog";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col h-full p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-400 dark:hover:border-neutral-600 hover:shadow-xl hover:shadow-neutral-200/50 dark:hover:shadow-black/40"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">{post.project}</p>
      <h3 className="mt-2 text-2xl font-bold text-balance text-neutral-900 dark:text-white group-hover:underline underline-offset-4 decoration-2">
        {post.title}
      </h3>
      <p className="mt-3 mb-6 leading-relaxed text-neutral-600 dark:text-neutral-300">
        {post.summary}
      </p>
      <p className="mt-auto text-sm text-neutral-500 dark:text-neutral-400">
        <time dateTime={post.date}>{formatDate(post.date)}</time>, {readingMinutes(post)} min read
      </p>
    </Link>
  );
}
