# Nailah Afri Ramadhani: portfolio

Personal portfolio in English (`/`) and Indonesian (`/id`). Every page is prerendered as static HTML, with no backend or database.

Next.js 16, TypeScript, Tailwind CSS 4, Lucide and Simple Icons.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Edit the content

All text lives in `content/`. Every string has an `en` and an `id` version, and TypeScript reports a missing one.

| File | What it holds |
| --- | --- |
| `content/profile.ts` | Email, links, CV path, portrait |
| `content/projects.ts` | Projects. Each entry becomes a page at `/projects/<slug>` and `/id/projects/<slug>` |
| `content/experience.ts` | Roles and committees |
| `content/journey.ts` | Timeline |
| `content/skills.ts` | Skills, with logos from `simple-icons` |
| `content/ui.ts` | Navigation, headings, hero, about and contact copy |

Common changes:

- **Project screenshots:** put them in `public/images` (16:10 works best) and list them under `images` in `content/projects.ts`, for example `images: [shot("pplk-home.png", "English description", "Deskripsi Indonesia")]`. The first one appears in the carousel and replaces the diagram. If the size is not 1360×850, set `width` and `height` too.
- **Portrait:** put the file in `public/images` and fill in `photo` in `content/profile.ts`. It appears in the About section.
- **Repository made public:** set `isPublic: true` in `content/projects.ts`. The page then shows a working link.
- **New CV:** replace `public/Nailah-Afri-Ramadhani-CV.pdf`. The current file has the phone number removed, so check the new one before publishing.
- **Colours:** the variables at the top of `app/globals.css`.

## Design notes

- Light is the default theme; the toggle remembers a visitor's choice.
- The names typed in the hero are the `names` list in `components/TypingName.tsx`.
- The project carousel follows the order of `content/projects.ts`. Each slide stays 7 seconds; change it in `.slide-timer` in `app/globals.css`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repository and choose Deploy. The defaults are correct.
3. The site gets a free `*.vercel.app` address.

No environment variables are required. For a custom domain, set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).
