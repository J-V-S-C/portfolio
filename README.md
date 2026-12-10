# João Cortabitart portfolio

Personal portfolio built with Next.js and TypeScript. Project content lives in `src/content/portfolio.ts`; cards and case studies read from the same data.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Verify

```bash
pnpm test:smoke
pnpm build
pnpm verify
```

## Content and deployment

- Add verified project details, media, and repository/demo links to `src/content/portfolio.ts`.
- MasterMe and Clinical Simulator currently use labeled visual placeholders because their assets and implementation details are not in this repository.
- Set `NEXT_PUBLIC_SITE_URL` to the production origin so canonical links, the sitemap, and structured data use the correct URL. On Vercel, `VERCEL_URL` is used when the explicit URL is absent.
- Development output uses `.next-dev` so a production build does not overwrite an active development server's files.
