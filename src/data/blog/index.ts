import handoverNote from "./handover-note";
import noteToFhir from "./note-to-fhir";
import type { Post } from "./types";

export type { Post };

/** Shown in this order on the site. */
export const posts: Post[] = [noteToFhir, handoverNote];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

const WORDS_PER_MINUTE = 200;

export function readingMinutes({ body }: Post): number {
  return Math.ceil(body.trim().split(/\s+/).length / WORDS_PER_MINUTE);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" });
}
