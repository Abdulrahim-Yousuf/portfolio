# Abdulrahim Yousuf — Portfolio

Next.js 16 (App Router) · TypeScript · plain CSS · fully static.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Edit content

All copy lives in **`src/content.ts`**: hero, projects, skills, experience, contact links.
You shouldn't need to touch the components to update the site.

Before going live:
1. Set `links.email` in `src/content.ts` (the contact row shows a placeholder until you do).
2. Add your CV as `public/cv.pdf`.
3. If you move to your own domain, change `site.url` in `src/content.ts` (used for canonical, OG, sitemap).

## Structure

```
src/
  content.ts              ← all text and links
  app/
    layout.tsx            ← fonts, metadata, theme script, Person schema
    page.tsx              ← section order
    globals.css           ← design tokens + section styles
    opengraph-image.tsx   ← generated share image (1200×630)
    sitemap.ts, robots.ts, icon.svg
    fonts/                ← self-hosted variable fonts (Space Grotesk, Inter, JetBrains Mono)
  components/             ← one component per section; ThemeToggle is the only client component
```

## Deploy

Push to GitHub and import into Vercel (framework preset: Next.js), or run `npx vercel --prod`.
