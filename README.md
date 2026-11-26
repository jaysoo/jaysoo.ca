# jaysoo.ca

Personal blog of Jack Hsu, built with [Astro](https://astro.build/) and [Pagefind](https://pagefind.app/), ready to deploy on [Cloudflare Pages](https://pages.cloudflare.com/) ($0/month).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

To build the production site (including the Pagefind search index) and preview it locally:

```bash
npm run build
npm run preview
```

## Writing a New Post

Add a new Markdown file under `src/content/blog/` named `YYYY-MM-DD-your-post-slug.md`:

```markdown
---
title: "Your Post Title"
pubDate: "2026-11-26T12:00:00Z"
description: "Optional short summary shown on the post banner, homepage, and RSS feed."
tags: ["javascript", "architecture"]
image: "/images/optional-cover.png"
imageCaption: "Optional caption"
---

Write your post in standard Markdown here.
```

The post will automatically publish at `/YYYY/MM/DD/your-post-slug/`, appear on the homepage, archive, RSS feed (`/feed.xml`), tag pages (`/tags/<tag>/`), and full-text search (`/search/`).

## Deploying to Cloudflare Workers (Static Assets, Free)

1. Push this repository to GitHub.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/), go to **Workers & Pages** &rarr; **Create** &rarr; **Import a repository**.
3. Select this repository (`jaysoo.ca`) and configure the commands:
   * **Build command:** `npm run build`
   * **Deploy command:** `npx wrangler deploy`
   * **Preview command:** `npx wrangler versions upload`
4. Click **Deploy**. Cloudflare automatically builds and deploys on every push to `master`, with preview URLs for branches/pull requests.
5. **Custom Domain (`jaysoo.ca`):**
   * In your Worker project, open **Settings** &rarr; **Domains & Routes** &rarr; **Add** &rarr; **Custom domain** &rarr; enter `jaysoo.ca` (and optionally `www.jaysoo.ca`).
   * Point your domain's DNS to Cloudflare. HTTPS certificates are provisioned automatically.
   * All legacy redirects (`/archive.html`, `/tags.html`, `/search.html`, `/atom.xml`, and old post URLs) are handled automatically via `public/_redirects`.
