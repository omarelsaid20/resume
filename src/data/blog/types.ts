export interface Post {
  slug: string;
  title: string;
  /** What people would search for. Shown in Google and the browser tab, under about 48 characters. */
  searchTitle: string;
  summary: string;
  /** YYYY-MM-DD */
  date: string;
  project: string;
  repo: string;
  /** Markdown. Start headings at "##", the title is the page's only h1. */
  body: string;
}
