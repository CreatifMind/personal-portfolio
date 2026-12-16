# Chris Wong Lihong — Portfolio

Personal portfolio website for Chris Wong Lihong (Business & Data Analyst), built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 & shadcn/ui (`@base-ui/react` + `class-variance-authority`)
- **Animation & Theme:** Framer Motion (with reduced-motion support) & `next-themes`
- **Icons:** Lucide React

## Project Structure

- `src/app/` — Root layout (`layout.tsx`), global theme tokens (`globals.css`), main landing page (`page.tsx`), dynamic Open Graph card (`opengraph-image.tsx`), and app icons (`icon.svg`, `favicon.ico`)
- `src/components/` — Page sections (`navbar`, `hero`, `about`, `projects`, `experience`, `skills`, `contact`, `footer`) and providers (`theme-provider`, `theme-toggle`, `motion-provider`)
- `src/components/ui/` — Shared UI primitives (`button.tsx`)
- `src/lib/utils.ts` — `cn` class-name helper
- `public/resume.pdf` — Downloadable resume linked from the hero section

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the local development server
- `npm run lint` — Run ESLint
- `npm run build` — Create a production build
- `npm start` — Run the production server

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` *(optional)* — Canonical site URL used for Open Graph and Twitter metadata in `src/app/layout.tsx` (falls back to `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, or `http://localhost:3000`).
