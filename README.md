# CerebroSwift

**Creative intelligence. Smarter business.**

Website for CerebroSwift — a creative technology agency uniting Creative Studio production with Automation Studio systems.

## Tech Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- Three.js (WebGL sculptural artwork)
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploying to Vercel

This project is pre-configured for Vercel via `vercel.json` and `package.json`:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node.js Version**: `>=20.19.0` (Node 22.x recommended on Vercel)

### Option A — Deploy via Vercel CLI

```bash
npx vercel --prod
```

### Option B — Deploy via Git

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the Vercel Dashboard.
3. Vercel automatically detects `vercel.json` (`vite` framework, `npm run build`, `dist` output) and deploys.
