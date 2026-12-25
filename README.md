# eto.me

The source of [eto.netlify.app](https://eto.netlify.app), the personal site of Eto Olei.

Built with Next.js (App Router, static export), React, TypeScript and Tailwind CSS. Netlify builds it with the settings in `netlify.toml`.

## Run it

You need Node 22 or later.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ locally
npm run lint
npm run typecheck
```

## Change the content

| What | Where |
| --- | --- |
| Name, email, social links | `lib/site.ts` |
| Story chapters on the home page | `lib/story.ts` |
| Pop-up scenes | `components/story/scenes.tsx` |
| Jobs and skills | `lib/experience.ts` |
| Projects | `lib/projects.ts` |
| Expensify pull requests (the 29 windows) | `lib/pull-requests.ts` |
| CV | `public/Etotaziba-Olei-CV.pdf` |

## How the storybook works

Each chapter is a spread: a scene made of flat SVG layers that stands on a printed page. `StoryMotion` marks the spread in view with `data-open`, and the CSS in `app/globals.css` stands its layers up. Every colour is a `light-dark()` pair, so day and night share one drawing. All motion hangs off the `motion` class, which is left out for readers who prefer reduced motion.

## Add an image

To add an image, put the original in a folder outside the repository and run `node scripts/optimize-images.mjs <folder>`. It writes three WebP sizes to `public/images` and removes camera data such as location. Then use the file name without its extension as the `src` of a `next/image`.
