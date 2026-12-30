import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PostBody from "@/components/blog/PostBody";
import PostFigure from "@/components/blog/PostFigure";
import { formatDate, getPost, posts, readingMinutes } from "@/data/blog";
import { SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};

  const { slug, title, searchTitle, summary: description, date } = post;
  return {
    title: `${searchTitle} | Omar Elsaid`,
    description,
    alternates: { canonical: `/blog/${slug}` },
    twitter: { card: "summary_large_image" },
    openGraph: { title, description, type: "article", publishedTime: date, authors: ["Omar Elsaid"] },
  };
}

const linkStyle =
  "underline underline-offset-4 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white";

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const others = posts.filter(({ slug }) => slug !== post.slug);

  return (
    <article className="max-w-4xl mx-auto">
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          url: `${SITE_URL}/blog/${post.slug}`,
          image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
          author: { "@type": "Person", name: "Omar Elsaid", url: SITE_URL },
        }}
      />
      <header className="max-w-2xl mx-auto mb-10">
        <Link href="/blog" className={linkStyle}>
          All posts
        </Link>
        <h1 className="mt-8 text-4xl sm:text-5xl font-bold leading-tight text-balance text-neutral-900 dark:text-white">
          {post.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-neutral-600 dark:text-neutral-300">
          {post.summary}
        </p>
        <p className="mt-5 text-neutral-500 dark:text-neutral-400">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {readingMinutes(post)} min read.{" "}
          <a href={post.repo} target="_blank" rel="noopener noreferrer" className={linkStyle}>
            See the code on GitHub
          </a>
        </p>
      </header>

      <PostFigure slug={post.slug} />

      <div className="max-w-2xl mx-auto mt-10">
        <PostBody text={post.body} />

        {others.length > 0 && (
          <nav
            aria-label="More posts"
            className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800"
          >
            <p className="mb-3 text-neutral-500 dark:text-neutral-400">Read next</p>
            <ul className="space-y-2">
              {others.map(({ slug, title }) => (
                <li key={slug}>
                  <Link
                    href={`/blog/${slug}`}
                    className="text-xl font-semibold text-neutral-900 dark:text-white hover:underline underline-offset-4"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </article>
  );
}
