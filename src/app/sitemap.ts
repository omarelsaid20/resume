import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { SITE_URL } from "@/lib/site";

/** /frontend is left out: it is a variant of the home page and names "/" as its canonical page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/blog` },
    ...posts.map(({ slug, date }) => ({ url: `${SITE_URL}/blog/${slug}`, lastModified: date })),
  ];
}
