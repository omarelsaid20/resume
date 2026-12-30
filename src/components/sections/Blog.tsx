import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import PostCard from "@/components/blog/PostCard";
import { posts } from "@/data/blog";

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6 lg:px-16 bg-white dark:bg-neutral-950">
      <div className="max-w-5xl mx-auto">
        <FadeIn className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Blog
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300">
            What I learned from building with AI, including the parts that went wrong.
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-6 lg:grid-cols-2">
          {posts.slice(0, 2).map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <PostCard post={post} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {posts.length > 2 && (
          <Link
            href="/blog"
            className="inline-block mt-8 underline underline-offset-4 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white"
          >
            All posts
          </Link>
        )}
      </div>
    </section>
  );
}
