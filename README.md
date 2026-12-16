# Tom Sparrow, AI Champion.

Personal blog and app showcase. Built with [Eleventy](https://www.11ty.dev/), hosted free on GitHub Pages.

## Run it locally

```
npm install
npm start        # opens a preview at http://localhost:8080
```

## Write a post

Add a Markdown file to `src/posts/`, named `YYYY-MM-DD-short-title.md`:

```
---
title: My post title
date: 2026-12-20
category: ai-news        # ai-news, sales-tech, build-logs or opinion
summary: One line that shows in the post list.
---

Your post goes here.
```

Add `draft: true` to keep a post off the live site. Delete the two placeholder posts when you're ready.

## Add photos and screenshots

Every grey striped box on the site tells you the file name it's waiting for, for example `src/img/tom-portrait.jpg`. Save an image with that name and it replaces the box on the next build. In a post you can add one with:

```
{% shot "Caption for the image", "4/3", "img/my-screenshot.jpg" %}
```

The second value is the shape (4/3 for iPad landscape, 4/5 for a portrait photo, 3/2 for a wide photo).

## Add another app

Copy `src/projects/ipad-call-listener.md`, change the details, and set `order` to control where it sits.

## Settings

Name, tagline, LinkedIn, email and categories live in `src/_data/site.js`.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, go to Settings → Pages and set Source to "GitHub Actions".
3. Every push to `main` rebuilds the site. Set `url` in `src/_data/site.js` to the live address so the RSS feed links work.
