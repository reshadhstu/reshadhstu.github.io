# Reshad Bin Kibria — Portfolio

Neon, game-tech portfolio of **Reshad Bin Kibria** — Technical Director & Lead Unity Developer.

**Live:** https://reshadhstu.github.io

Plain static HTML/CSS/JS — no build step, no framework. GitHub Pages serves the `main` branch directly.

## Pages
| File | Page |
|---|---|
| `index.html` | Home — hero, stats, Tic Tac Toe vs AI, shipped games, career, skills |
| `works.html` | Game library — 61 projects, categories, search, screenshots, YouTube videos |
| `blog.html` | Dev log — list of posts |
| `post-*.html` | Blog posts |
| `contact.html` | Contact |
| `footer.html` | Shared footer (loaded in an iframe by every page) |

## Editing
- Project list: the `var D=[...]` array inside `works.html` (one object per project: `t` title, `cl` client, `c` category, `yt` YouTube id, `img` thumbnail).
- Text: edit the HTML of each page directly on GitHub — the site updates about a minute after you commit.

Note: the profile photo and some thumbnails load from Wix's image CDN.
