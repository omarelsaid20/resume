import { notFound } from "next/navigation";
import { getPost, posts } from "@/data/blog";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = "Title of the blog post";
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return shareImage(post.title, `Omar Elsaid | ${post.project}`);
}
