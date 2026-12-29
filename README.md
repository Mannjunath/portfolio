# Manjunath R S — Portfolio

Personal portfolio website showcasing my experience as a Principal Engineer, frontend architecture, product engineering, and selected work.

## Tech Stack

- **Nuxt 4** (`app/` directory convention, Vue 3, TypeScript)
- **Tailwind CSS v4** (via `@tailwindcss/vite` with CSS-first `@theme` design tokens)
- **Static Site Generation (SSG)** via `nuxt generate`

## Project Structure

- `app/assets/css/main.css` — Tailwind CSS v4 entry point, `@theme` tokens, base & reduced-motion styles
- `app/types/portfolio.ts` & `app/data/portfolio.ts` — Strongly typed portfolio content
- `app/composables/useMobileMenu.ts` — SSR-safe mobile navigation state and `Escape` key handler
- `app/components/` — Modular `layout/`, `sections/`, `ui/`, and `visuals/` Vue components
- `app/layouts/default.vue` & `app/pages/index.vue` — Page shell, sections composition, and SEO metadata
- `public/favicon.svg` — Site icon
- `docs/` — Migration plan, architecture, design system, and implementation checklist

## Run Locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run TypeScript type checking:

```bash
npm run typecheck
```

## Build & Hosting (Static)

Generate the static production site into `.output/public`:

```bash
npm run generate
```

Or build using Nuxt's GitHub Pages preset (also emits `.nojekyll`):

```bash
npm run build:gh-pages
```

Preview the generated static output locally:

```bash
npx serve .output/public
```

Deploy the `.output/public` directory to any static hosting provider such as GitHub Pages, Cloudflare Pages, Netlify, or Vercel.

## CI/CD & GitHub Pages

This repository uses GitHub Actions and Dependabot for automated validation, deployment, and dependency updates:

- **Pull Request & Dev CI** (`.github/workflows/ci.yml`): Runs `npm ci`, `npm run typecheck`, `npm run build:gh-pages`, and verifies generated artifacts on every push to `dev` and every PR targeting `main` or `dev`.
- **GitHub Pages Deployment** (`.github/workflows/deploy.yml`): Runs typecheck and static build on pushes to `main` (or manual `workflow_dispatch`) and deploys `.output/public` to GitHub Pages.
- **Weekly Automated Updates** (`.github/dependabot.yml`): Opens weekly Monday PRs for `npm` packages and `github-actions` updates.

### Enabling GitHub Pages

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` — the site publishes automatically to `https://manjunath-rs.github.io/portfolio/`.

### Switching to Custom Domain (`manjunathrs.dev`)

Both workflows automatically detect the base URL (`vars.NUXT_APP_BASE_URL` → `/` when `public/CNAME` exists → `/portfolio/` otherwise):

1. Purchase `manjunathrs.dev` and configure DNS records pointing to GitHub Pages.
2. Add `public/CNAME` containing `manjunathrs.dev` and push to `main`.
3. Enable **Enforce HTTPS** under **Settings → Pages**.
