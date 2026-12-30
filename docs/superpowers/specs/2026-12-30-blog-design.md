# Blog section: design and plan

Approved in chat on 2026-12-30.

**Why:** show recruiters real AI work, which the resume only mentions briefly.

## What visitors get
- A "Blog" section on `/` and `/frontend`, between Experience and Contact, with one card per post.
- "Blog" in the side menu. On blog pages the other menu items lead back to the home page sections.
- `/blog` lists the posts. `/blog/<slug>` is one post, with its own title and description for sharing.
- Two posts, about 3 minutes each: Clinical Note to FHIR, and the handover note.
- Each post opens with a small interactive figure built from the project's own recorded results.
- The chat assistant can answer questions about the posts and link to them.

## Honesty rules
- FHIR: 66 of 66 comes from 10 short, invented notes, written by the same AI that built the app.
- Handover: course practice; v3 missed its target; v0 ran on another model; Claude scored the facts, not a person.

## Approaches
1. **Posts as files in `src/data/blog` (chosen).** Fits the "content lives in `src/data`" rule and needs no new package.
2. MDX: allows components inside text, but adds packages and build setup for two posts.
3. Blog service or database: editing without a deploy, but far too much for two posts.

## Plan
1. `src/data/blog/`: `Post` type, two posts, `posts`, `getPost(slug)`, `readingMinutes(post)`.
2. `src/components/blog/`: post text, card, the two figures. `src/components/sections/Blog.tsx`.
3. `src/app/blog/`: layout, list page, `[slug]` page (static, unknown slugs give 404).
4. Side menu works from blog pages.
5. Chat: `src/lib/blog-context.ts` in the prompt, `blog` as a section, and a link when a section is on another page.
6. Check: lint, types, build, then both themes, phone width, reduced motion and links in the browser.
