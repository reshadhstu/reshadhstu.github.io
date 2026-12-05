# Reshad Bin Kibria — Portfolio

Neon, game-tech portfolio of **Reshad Bin Kibria** — Technical Director & Lead Unity Developer.

**Live:** https://reshadhstu.github.io

Built with **React + Vite + Tailwind CSS + GSAP + Three.js**, deployed to **GitHub Pages** by GitHub Actions on every push to `main`.

## Features
- Interactive Three.js hero (neon core, orbit rings, particle galaxy that follows the pointer)
- GSAP scroll animations, animated counters and a scroll-drawn career timeline
- Skills radar chart + tech stack
- 61-project game library with categories, search, screenshots and in-page YouTube videos
- Playable Tic Tac Toe vs. AI
- Dev-log blog, contact form (opens the visitor's email app), downloadable CV
- Mobile-first, respects `prefers-reduced-motion`

## Edit content
| What | File |
|---|---|
| Bio, stats, featured games, career, skills, clients | `src/site.js` |
| Project library | `src/projects.js` |
| Blog posts | `src/posts.js` |
| CV PDF | `public/Reshad-Bin-Kibria-CV.pdf` |

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy
Push to `main` → the **Deploy to GitHub Pages** workflow builds and publishes.
One-time setup: *Settings → Pages → Source: GitHub Actions*.

Routes use the URL hash (`#/works`, `#/blog/<slug>`), so the site works on any static host with no server config.
