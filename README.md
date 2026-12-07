# Edwin Baeza — Personal Engineering Site

Static personal portfolio and engineering notes built with Astro 7, TypeScript, Tailwind CSS v4, and MDX, deployed to GitHub Pages via GitHub Actions.

## Stack

- **Framework:** Astro 7 (`output: 'static'`, zero-JS-by-default with targeted vanilla TS interactions)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + self-hosted Fontsource variable fonts (`Inter`, `Space Grotesk`, `JetBrains Mono`)
- **Content:** Astro Content Layer (`src/content/writing/{en,es}/*.mdx`) with Shiki dual-theme syntax highlighting and RSS (`/rss.xml`)
- **i18n:** Bilingual EN (`/blog/`) and ES (`/blog/es/`)
- **Testing & Checks:** `astro check`, `tsc --noEmit`, Vitest

## Commands

```bash
npm ci           # Install lockfile dependencies
npm run dev      # Start local dev server at http://localhost:4321/blog/
npm run check    # Run Astro + TypeScript checks
npm run test     # Run Vitest unit tests
npm run build    # Build production static site into ./dist
npm run preview  # Preview production build locally
```

## Updating Content

- **Profile, experience, capabilities & blueprint:** Edit `src/data/profile.ts`
- **UI copy (EN/ES):** Edit `src/i18n/translations.ts`
- **Engineering notes:** Add matching MDX files under `src/content/writing/en/` and `src/content/writing/es/` with the same `noteSlug`

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` runs typecheck, unit tests, and production build on pushes to `master`, then deploys `./dist` via `actions/deploy-pages`.

Ensure repository **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
