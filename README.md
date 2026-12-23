# InvestoXpert Homepage
**Live demo:** https://investoxpert-home-ten.vercel.app/
Responsive homepage built from the InvestoXpert Figma design using **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**.

## Setup

```bash
git clone https://github.com/Gayatribhatnagar05/investoxpert-home.git
cd investoxpert-home
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

Requires Node.js 20 or higher.

## Tech stack

- Next.js (App Router) with TypeScript
- Tailwind CSS
- `next/font` (Poppins) and `next/image`

## Project structure

```
app/
  layout.tsx        # root layout, font, metadata
  page.tsx          # homepage: composes all sections
  globals.css       # Tailwind import and brand color tokens
components/
  Navbar.tsx, Hero.tsx, SearchBox.tsx
  DevelopersStrip.tsx
  FeaturedProjects.tsx, ProjectFilters.tsx
  Markets.tsx, MarketInsights.tsx
  Awards.tsx, ConsultationBanner.tsx, WhyInvestoXpert.tsx
  Presence.tsx, Testimonials.tsx, PastEvents.tsx
  Journey.tsx, Values.tsx, CtaBanner.tsx
  Faq.tsx, Footer.tsx
public/images/      # hero.jpg, logo.svg
```

## Implementation approach

- Each Figma section is its own component. `app/page.tsx` only composes them in order.
- Section data (projects, cities, offices, FAQs and so on) lives in typed arrays at the top of each component and is rendered with `.map()`, so content is easy to change.
- Colors and the font are defined once (CSS variables in `globals.css`, `next/font` in `layout.tsx`) and reused through Tailwind classes.
- Mobile-first responsive design using Tailwind breakpoints: one column on mobile, two on tablet (`sm`/`md`), the full grid on desktop (`lg`). Checked at 400px, 820px and 1440px.
- The FAQ uses the native `<details>` element, so it works without any JavaScript.

## Server-side rendering and the App Router (my understanding)

- In the App Router, every component is a **Server Component by default**. It runs on the server, and its HTML is sent to the browser already rendered. This gives faster first paint, better SEO, and less JavaScript sent to the client.
- A component becomes a **Client Component** only when it has `"use client"` at the top. This is needed for state, event handlers and browser APIs.
- In this project only three components need that: `SearchBox` (tabs, input, dropdown), `ProjectFilters` (active filter chip) and `MarketInsights` (carousel arrows). Everything else stays a Server Component.
- Keeping client components small and at the leaves of the tree means most of the page is plain server-rendered HTML. Client components are still pre-rendered on the server, then hydrated in the browser to become interactive.
- `app/layout.tsx` is the root layout shared by all routes. It loads the font with `next/font` (self-hosted, no layout shift) and exports `metadata` for the page title and description.
- `next/image` is used for the hero and logo, with `priority` on the hero because it is the largest image above the fold.
- The page has no data fetching yet, so it is statically rendered at build time. If the project data came from an API, the page could be an `async` Server Component that uses `fetch` directly, with no `useEffect`.

## Known limitations

- Photos on the project, city, article, award, event and journey cards are gradient placeholders. The hero image and logo are the real assets from Figma.
- Developer names in the trusted developers strip are styled text instead of logos.
- Buttons and links are not connected to real pages (no routing or backend).