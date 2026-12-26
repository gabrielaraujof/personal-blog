# gabrielaraujo.dev

Personal website and articles of Gabriel Araujo. Built with [Astro](https://astro.build) and hosted on Netlify.

## Run it

Needs Node 22.23.4 or later.

```sh
npm install
npm run dev      # local server, drafts included
npm run check    # type check
npm run build    # static site in dist/
```

## Publish an article

Add a Markdown file to `src/content/posts/`. The file name becomes the address: `my-article.md` is served at `/posts/my-article/`.

```md
---
title: My article
description: One sentence, used in lists, search results and link previews.
date: 2027-01-15
draft: true
---
```

Remove `draft: true` to publish. The home page, the article list, the RSS feed, the sitemap and the link preview image update by themselves.

Images go in `src/assets/posts/` and are referenced with a relative path, such as `../../assets/posts/diagram.png`.

## Edit the pages

- `src/site.ts`: contact links, menu labels and work entries, in English and Portuguese
- `src/views/`: home, work and about pages, with the text for both languages
- `src/styles/global.css`: colors, type and layout
