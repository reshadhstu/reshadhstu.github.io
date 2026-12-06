# Reshad Bin Kibria — Portfolio

Neon, game-tech portfolio of **Reshad Bin Kibria** — Technical Director & Lead Unity Developer.

**Live:** https://reshadhstu.github.io

Plain HTML/CSS/JS. No build step, no framework, no Wix. GitHub Pages serves the `main` branch as-is, so **every commit is live in about a minute**. Everything you edit can be edited right here on github.com (open the file → ✏️ pencil → *Commit changes*).

## Folder map
| Path | What it is |
|---|---|
| `index.html` | Home page |
| `works.html` | Game library page (reads `data/projects.js`) |
| `blog.html` | Blog list (reads `data/posts.js`) |
| `post.html` | Blog post page — shows `posts/<slug>.md` |
| `contact.html` | Contact page |
| `assets/layout.js` | **Header + footer for every page, plus your email/phone/social links** |
| `assets/site.css` | Header + footer styles |
| `data/projects.js` | **All projects** |
| `data/posts.js` | **List of blog posts** |
| `posts/*.md` | **Blog post text (Markdown)** |
| `images/` | All images |

## Add a new project
1. Upload a screenshot to `images/` (≈800×400, `.webp` or `.jpg`). *Optional — a YouTube id also gives a thumbnail.*
2. Open `data/projects.js`, copy any line, paste it at the **top** of `PROJECTS`, edit it:
   ```js
   {c: "live", t: "My New Game", cl: "Client name", e: "Unity", p: "Android · iOS", tg: "Architecture, Optimization", s: "One-line description.", yt: "YouTubeId", img: "images/my-new-game.webp", gl: "🎮"},
   ```
   Categories: `live` `casual` `hyper` `xr` `apps` `interactive` `embedded`. The counters update automatically.

## Write a new blog post
1. Create `posts/my-post-slug.md` and write in Markdown (`## Heading`, lists, ```` ``` ```` code blocks, tables, `![alt](images/pic.webp)`).
2. Open `data/posts.js` and add at the **top**:
   ```js
   { slug: "my-post-slug", title: "Post title", subtitle: "One line", date: "2026-12-05", read: "4 min read", tags: ["Unity"], cover: "images/my-cover.webp" },
   ```

## Update your info
- Email, phone, location, LinkedIn/GitHub/YouTube, menu → `assets/layout.js` (top of file).
- Bio, stats, career, skills, featured games → edit the text in `index.html`.

## Speed
Static files on GitHub's CDN, local WebP images, lazy-loaded thumbnails, no iframes, no framework — pages load instantly.

## Google search (SEO)
- `sitemap.xml` lists every page — **when you add a blog post, add its URL there too** (`https://reshadhstu.github.io/post.html?p=<slug>`).
- `robots.txt` points Google to the sitemap.
- Each page has its own title, description and social-preview image (`images/og-card.jpg`); the home page has structured data (Person) linking LinkedIn, GitHub, Stack Overflow and YouTube.

## Copy protection
- `LICENSE` — all rights reserved (this is not open source).
- Footer shows "© year Reshad Bin Kibria. All rights reserved." on every page.
- If the site is ever served from another domain, a pink banner links visitors back to the original (`assets/layout.js`, `home:` setting).
- Images can't be right-click-saved or dragged out; project screenshots carry a small `reshadhstu.github.io` watermark.
- Save page / view source / DevTools shortcuts are blocked; long text copied from the site gets a credit line; the site refuses to show inside another site's iframe.
- Each page has a hidden fingerprint comment (`RBK-PF-7f3a9c2e`) — search for it to prove a copy came from here.
