# Umang Baldaniya — Portfolio

React + Vite portfolio site. All content lives in `src/data.js` — edit that one file to update the site.

## Local development

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # outputs to dist/
npm run preview # serve the production build
```

## Deploy to Vercel

### Option A — GitHub + Vercel (recommended, gives auto-deploy on push)

```bash
git init
git add -A
git commit -m "Portfolio site"
gh repo create umang-portfolio --public --source=. --push
```

Then on [vercel.com/new](https://vercel.com/new), import the repo. Vercel reads `vercel.json`
and uses framework `vite`, build `npm run build`, output `dist`. Every push to `main`
redeploys automatically.

### Option B — Vercel CLI

```bash
npx vercel          # preview deploy
npx vercel --prod   # production deploy
```

## Structure

```
index.html        page shell, fonts, meta tags
src/main.jsx      React entry point
src/App.jsx       all sections + animation hooks
src/data.js       ← all content: profile, stats, experience, projects, skills
src/styles.css    design system and layout
vercel.json       Vercel build config
```
