import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import PostCard from "@/components/blog/PostCard";
import { posts } from "@/data/blog";

export default function Blog() {
  return (
    <section id="blog" data-glow="sky" className="py-24 lg:py-32">
      <div className="wrap">
        <FadeIn className="mb-12">
          <h2 className="heading">What I learned from building with AI</h2>
          <p className="mt-5 text-lg text-quiet">Including the parts that went wrong.</p>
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
            className="inline-block mt-8 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
          >
            All posts
          </Link>
        )}
      </div>
    </section>
  );
}
