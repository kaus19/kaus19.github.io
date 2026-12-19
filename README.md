# kaus19.github.io

Personal site of Kaustubh Maloo, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321 (drafts visible)
npm run build    # static output in dist/
npm run preview
```

## Where things live

| What | Where |
| --- | --- |
| Tech posts | `src/content/writing/*.md(x)` (`draft: true` hides a post in production) |
| Life posts (Japan, running, volunteering) | `src/content/life/*.md(x)` |
| Experience, skills, publication | `src/data/experience.ts` |
| Race log | `src/data/races.ts` |
| Name, tagline, social links, GA id | `src/consts.ts` |
| Styles | `src/styles/global.css` |

Images go in `src/assets/` and are referenced relatively from posts so Astro optimizes them.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repo, set **Settings → Pages → Source** to **GitHub Actions**.
