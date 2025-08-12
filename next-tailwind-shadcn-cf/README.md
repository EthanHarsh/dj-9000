## Next.js + Tailwind + shadcn/ui on Cloudflare Workers

- Framework: Next.js (App Router)
- Styling: Tailwind CSS + shadcn/ui
- Platform: Cloudflare Pages (Workers runtime) via `@cloudflare/next-on-pages`

### Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Build and preview on Cloudflare

```bash
npm run build
npm run cf:dev
```

### Deploy to Cloudflare Pages

```bash
# First time will create the project if missing; change project-name as desired
npm run build
npm run cf:deploy
```

If you use a different Pages project, update the `--project-name` in `package.json` scripts.