# Vsapi

Personal creator site for [Vsapi](https://vsapi.ru/), built with [Astro](https://astro.build) on top of the [Fuwari](https://github.com/saicaca/fuwari) template.

## Tech stack

- Astro 5
- Tailwind CSS
- Svelte 5
- Pagefind (static search)
- Expressive Code
- Deployed on Vercel

## Development

Requires Node.js 22.x and pnpm 9.14.4.

```bash
pnpm install
pnpm dev
```

The local dev server runs at `http://localhost:4321`.

## Build and checks

```bash
pnpm check       # Astro type/diagnostic check
pnpm lint        # Format/lint with Biome
pnpm type-check  # TypeScript check
pnpm build       # Build the site and Pagefind search index into dist/
pnpm preview     # Preview the production build locally
```

## Content

- `src/config.ts` — site title, description, banner, navigation, profile, and license settings.
- `src/content/posts/` — blog posts.
- `src/content/spec/about.md` — About page content.
- `src/assets/images/` — source images optimized by Astro.
- `public/` — static files such as favicons, `og-image.jpg`, and `robots.txt`.

Create a new post with:

```bash
pnpm new-post my-new-post
```

## Deployment

The site is deployed to GitHub Pages from the `main` branch via `.github/workflows/deploy.yml`.

1. Make sure the repository is public (or use a GitHub plan that supports Pages in private repositories).
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` or run the **Deploy to GitHub Pages** workflow manually.
4. In **Settings → Pages → Custom domain**, set `vsapi.ru` and enable **Enforce HTTPS**.

The workflow runs `pnpm check`, `pnpm type-check`, and `pnpm build` before uploading `dist/`. `pnpm build` runs both `astro build` and `pagefind --site dist`, so the search index is included in the deployment.

DNS records for Selectel:

```text
A      @    185.199.108.153
A      @    185.199.109.153
A      @    185.199.110.153
A      @    185.199.111.153
CNAME  www  vsapi-mp4.github.io
```

`public/CNAME` and `public/.nojekyll` are included in the build output.

## License

MIT. Based on [Fuwari](https://github.com/saicaca/fuwari) by [saicaca](https://github.com/saicaca).
