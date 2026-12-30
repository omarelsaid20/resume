import type { Metadata } from "next";
import PostCard from "@/components/blog/PostCard";
import { posts } from "@/data/blog";

const title = "AI Engineering Blog | Omar Elsaid";
const description = "Posts by Omar Elsaid about building with AI: what worked, what went wrong, and the test results behind each project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, type: "website", images: "/opengraph-image" },
};

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white">Blog</h1>
      <p className="mt-4 mb-12 text-neutral-600 dark:text-neutral-300">
        What I learned from building with AI, including the parts that went wrong.
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
