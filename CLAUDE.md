# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio/resume website built with Next.js 16.1.1, React 19, TypeScript, Tailwind CSS v4, and Framer Motion. The site showcases professional experience, skills, and projects with smooth animations and a dark/light theme toggle.

## Development Commands

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Architecture

### Data-Driven Content
All resume content (personal info, skills, experience, education, etc.) is centralized in `src/data/resume.ts`. This is a **single source of truth** for portfolio content - update this file to change displayed information across all sections.

### Component Structure
- **Layout Components** (`src/components/layout/`): Sidebar navigation with theme toggle
- **Section Components** (`src/components/sections/`): Each major section (Hero, About, Skills, Experience, Contact) is a standalone component that imports data from `resume.ts`
- **Animation System** (`src/components/animations/index.tsx`): Reusable Framer Motion animation components:
  - `FadeIn`: Scroll-triggered fade animations with directional support
  - `StaggerContainer` / `StaggerItem`: Sequential animations for lists
  - `Counter`: Animated number counting
  - `HoverScale` / `HoverLift`: Interactive hover effects

### AI Chat Agent
A floating chat widget lets visitors ask questions about the resume. It is built on the Vercel AI SDK (`ai`, `@ai-sdk/openai`, `@ai-sdk/react`) and runs on `gpt-6-luna` with low reasoning effort.

- **Route handler**: `src/app/api/chat/route.ts` — it rate-limits by IP, validates the body with zod, trims the history (`src/lib/chat-history.ts`), builds the instructions, and streams via `streamText().toUIMessageStreamResponse()`.
- **Grounding**: the entire resume is serialized into the system prompt by `buildResumeContext()` in `src/lib/resume-context.ts`. There is no RAG layer and none is needed — resume facts must always come from `src/data/*`, never be hardcoded in the prompt or the tools.
- **Server tools** (`execute` in the route): `getExperience`, `getSkills`, `getContactInfo`, `captureLead`.
- **Tool schemas**: do not use `z.email()` (or any regex with lookaheads) in an `inputSchema` — OpenAI then fails every request, because all tools are sent with each message. Validate in `execute` instead.
- **Client tools** (no `execute`; handled by `onToolCall` in the widget): `navigateToSection`, `downloadResume`.
- **Widget**: `src/components/chat/ChatWidget.tsx`, mounted per page so it answers from the matching resume variant (`position="fullstack"` on `/`, `"frontend"` on `/frontend`).
- **Lead capture**: `captureLead` emails the visitor's details to `personalInfo.email` through Resend's REST API (`src/lib/leads.ts`, server-only). Only an email address is required, and the bot sends it as soon as a visitor gives one, unless they say not to. It uses the shared `onboarding@resend.dev` sender, which only delivers to the address the Resend account was created with; verify a domain to change that. Nothing is stored in a database.
- **Env**: `OPENAI_API_KEY`, `RESEND_API_KEY` — see `.env.example`. Without the Resend key the lead tool reports failure instead of throwing, and the bot gives out the email address.

### Contact Form
`src/components/sections/ContactForm.tsx` (inside the Contact section) posts to `src/app/api/contact/route.ts`, which validates with zod, drops bots through a hidden `trap` field, allows 5 messages per hour per IP, and emails the message with the same `sendLead()` helper as the chat agent.

### Blog
Posts live in `src/data/blog/`, one file per post (Markdown body plus title, summary, date and repo), listed in `index.ts`. The home section (`src/components/sections/Blog.tsx`), `/blog` and `/blog/[slug]` all read from there.
- **Add a post**: create the file and add it to `posts` in `index.ts`. An opening figure is optional: map the slug to a client component in `src/components/blog/PostFigure.tsx`.
- **Figures** use the projects' real recorded results. Do not invent numbers or quotes.
- **Chat**: `src/lib/blog-context.ts` puts every post in the chat's system prompt.
- **Sidebar**: on `/blog` pages its items link back to the home page sections.

### Search Engines (SEO)
- `src/lib/site.ts` holds the public address. Change it there if the site gets its own domain.
- `src/app/sitemap.ts` lists the home page, `/blog` and every post. `/frontend` is left out and names `/` as its canonical page.
- Each post has a `searchTitle` for Google, separate from the title on the page.

### Theme System
The app uses a custom `ThemeProvider` (client component) that:
- Persists theme preference in localStorage
- Defaults to dark mode
- Applies theme class to document root
- Provides `useTheme()` hook for accessing/toggling theme

Theme classes are applied via Tailwind's custom `dark` variant (configured in `globals.css` with `@custom-variant`).

### Styling Approach
- **Tailwind CSS v4** with PostCSS plugin (`@tailwindcss/postcss`)
- Custom CSS variables for background/foreground colors in `globals.css`
- Responsive design with mobile-first approach
- Glassmorphism effects and gradient backgrounds for visual interest

### TypeScript Configuration
- Path alias `@/*` maps to `./src/*` for clean imports
- Strict mode enabled
- JSX transform: `react-jsx` (no React import needed in components)

## File Organization

```
src/
├── app/               # Next.js App Router
│   ├── layout.tsx     # Root layout with metadata and theme provider
│   ├── page.tsx       # Home page (composes all sections)
│   └── globals.css    # Global styles, theme variables, Tailwind imports
│   └── api/           # Route handlers: chat (AI agent) and contact (contact form)
├── components/
│   ├── animations/    # Framer Motion animation wrappers
│   ├── chat/          # Floating AI chat widget + its inline icons
│   ├── layout/        # Sidebar navigation
│   ├── sections/      # Page sections (Hero, About, Skills, etc.)
│   └── ThemeProvider.tsx  # Client-side theme management
├── lib/               # Server-side helpers (resume context, rate limit, chat history, lead emails)
└── data/
    ├── blog/          # Blog posts
    └── resume.ts      # All portfolio content (export const objects)
```

## Key Patterns

### Adding New Content
To update portfolio information, modify the exported objects in `src/data/resume.ts`. The section components automatically reflect these changes.

### Creating New Sections
1. Create component in `src/components/sections/`
2. Import data from `@/data/resume`
3. Wrap content with animation components from `@/components/animations`
4. Add to `src/app/page.tsx` in desired order

### Animation Usage
Section components use `FadeIn`, `StaggerContainer`, and other animation components to create scroll-triggered effects. Example pattern:
```tsx
<FadeIn direction="up" delay={0.2}>
  <h2>Section Title</h2>
</FadeIn>
```

### Theme-Aware Styling
Use Tailwind's `dark:` prefix for dark mode variants:
```tsx
className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white"
```

## Notes

- This is a single-page application with smooth scrolling navigation
- All external icons are inline SVG components (no icon libraries)
- PDF resume available in `public/resume.pdf`
- Inter font loaded via `next/font/google` in layout
