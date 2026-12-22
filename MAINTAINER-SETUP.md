# Setup and Resources

Maintainer-only reference for local setup and official documentation.
This file is not part of the published site.

## Quick setup

Needs Node 22.23.4 or newer (CI uses 24) and pnpm (version pinned in `package.json`).

```bash
corepack enable
pnpm install
pnpm dev
```

Useful commands:

- `pnpm dev` - local dev server with live reload (search needs one `pnpm build` first)
- `pnpm build` - type check, build into `dist/`, index search with Pagefind
- `pnpm preview` - serve the built `dist/`
- `docker build -t blog .` - nginx image from an existing `dist/`

## Where things live

- Pages: `src/content/pages/` (`home.md`, `notes.md` intro, `about.md`, `projects.md`, `contact.md`)
- Notes: `src/content/notes/*.md`, published at `/notes/<file name>/`. Required frontmatter: `title`, `description`, `pubDatetime`.
- Site settings: `astro-paper.config.ts`
- Navigation: `src/components/Header.astro`

## Theme resources

- [AstroPaper](https://github.com/satnaing/astro-paper), copied from version 7.2.1 (commit `217c4e3`), MIT license in `LICENSE.astro-paper`
- [Astro documentation](https://docs.astro.build/)

## Notes for this site

- Current theme: AstroPaper (Astro)
- Hosting: Cloudflare Workers static assets (Worker `palgogo-blog`), configured in `cloudflare.config.ts`
- Manual deploy: `cf auth login` once, then `pnpm build && pnpm run deploy`
- Workers Builds (dashboard: Workers > palgogo-blog > Settings > Builds): build command `pnpm run build`, deploy command `pnpm run deploy`
- GitHub Actions only builds the nginx image and pushes it to GHCR
- Canonical public URL: `https://blog.palgogo.com/`; `https://palgogo.com/` redirects there
- `workers.dev` address: `https://palgogo-blog.dev-6f1.workers.dev`
