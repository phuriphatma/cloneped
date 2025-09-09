# PedTools Static Clone

Static snapshot suitable for GitHub Pages.

## Structure
- `docs/` contains the site (set Pages source to `docs/` in repository settings)
- `404.html` handles clean URL redirects (`/child` -> `child.html` etc.)

## Deployment Steps
1. Commit and push:
```
git add .
git commit -m "Prepare GitHub Pages deployment"
git push origin master
```
2. In GitHub repo Settings -> Pages:
   - Source: `Deploy from a branch`
   - Branch: `master` (or `main`) / folder: `/docs`
3. Wait for build, then open the Pages URL.

## Adding Missing PDFs
Place any required PDF directly inside `docs/`.

## Notes
This is a static export of a Next.js site; streaming/React Flight data remains but functions for simple usage. Clean URLs are simulated via `404.html` script; direct linking to `/child` works after initial load via 404 fallback.

## Local Test
```
npm install -g serve
serve docs
```
Open http://localhost:3000

