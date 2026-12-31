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
    <div>
      <h1 className="heading">What I learned from building with AI</h1>
      <p className="mt-5 mb-12 text-lg text-quiet">
        Including the parts that went wrong.
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
