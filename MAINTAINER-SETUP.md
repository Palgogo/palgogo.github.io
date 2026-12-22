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
- Current deploy model: GitHub Actions + Pages artifact deployment
- Canonical public URL: `https://blog.palgogo.com/`; `https://palgogo.com/` redirects there.
- Custom domain: the repository-root `CNAME` must contain exactly `blog.palgogo.com`. The deployment workflow copies it into the Pages artifact after the site builds.
- In GitHub Settings → Pages, keep the custom domain set to `blog.palgogo.com` and enable **Enforce HTTPS** only after GitHub has issued its certificate.
- In Cloudflare DNS, the `blog` CNAME target is `palgogo.github.io` and must remain **DNS only** while GitHub Pages validates and renews its certificate. Verify after changes with `curl -Iv https://blog.palgogo.com/`.
