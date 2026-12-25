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
| Jobs and skills | `lib/experience.ts` |
| Products and open-source work | `lib/projects.ts` |
| Expensify pull requests in the chart | `lib/pull-requests.ts` |
| CV | `public/Etotaziba-Olei-CV.pdf` |

The contact form uses Netlify Forms. Form detection has to be on in the Netlify project, under Forms, and Netlify reads the fields from `public/__forms.html`. Keep that file in step with `components/contact-form.tsx`.

To add an image, put the original in a folder outside the repository and run `node scripts/optimize-images.mjs <folder>`. It writes three WebP sizes to `public/images` and removes camera data such as location. Then use the file name without its extension as the `src` of a `next/image`.
