import { posts } from "@/data/blog";

/** Every blog post as Markdown for the chat's system prompt. Two short posts, so no retrieval. */
export function buildBlogContext(): string {
  return posts
    .map((post) =>
      [
        `## ${post.title}`,
        `- Project: ${post.project}`,
        `- Link: /blog/${post.slug}`,
        `- Code: ${post.repo}`,
        // One level down, so the post's own headings stay inside it.
        post.body.trim().replace(/^## /gm, "### "),
      ].join("\n"),
    )
    .join("\n\n");
}
