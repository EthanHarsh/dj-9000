## Hi there 👋

<!--
**EthanHarsh/ethanharsh** is a ✨ _special_ ✨ repository because its `README.md` (this file) appears on your GitHub profile.

Here are some ideas to get you started:

- 🔭 I’m currently working on ...
- 🌱 I’m currently learning ...
- 👯 I’m looking to collaborate on ...
- 🤔 I’m looking for help with ...
- 💬 Ask me about ...
- 📫 How to reach me: ...
- 😄 Pronouns: ...
- ⚡ Fun fact: ...
-->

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
npm run cf:build
npm run cf:dev
```

### Deploy to Cloudflare Pages

```bash
npm run build
npm run cf:build
npm run cf:deploy
```

### Testing

- Unit/Component: Vitest + Testing Library
- E2E: Playwright

```bash
# Unit tests with coverage
npm run test
npm run test:watch

# E2E tests (builds and starts server automatically)
npm run e2e
```
