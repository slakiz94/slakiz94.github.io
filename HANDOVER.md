# Handover: Tom Sparrow's blog

This is for a new Claude session picking up the blog. Read it before changing anything.

Note: this repository is public. Don't add anything here that shouldn't be public: no secrets, no raw or unapproved photos, and no private notes.

## What it is and why

A personal blog plus a small showcase of the apps Tom builds in his own time. The title is "Tom Sparrow, AI Champion." and the tagline is "Notes on AI, sales, and the things I build." The point is a fast, minimal, premium-looking place to write about AI and sales tech and to show side projects. It's hosted free on GitHub Pages.

- Live site: https://slakiz94.github.io/
- Repo: https://github.com/slakiz94/slakiz94.github.io (public)
- Stack: Eleventy 3 (static site generator), Markdown posts, Nunjucks layouts, plain CSS, and self-hosted fonts (Instrument Serif for headings, Inter for body text). There's no JavaScript framework and no heavy animation.

## What's done (all live)

- Home page: hero with Tom's photo, "Things I've built" cards, latest posts, and an About band.
- Blog with four categories: AI news, Sales tech, Build logs, Opinion. There's an Atom feed at `/feed.xml`.
- About page (`src/about.md`): a personal intro, not a CV. It mentions a farm in Devon, London now, cricket in summer, his work history and the AI work he does. It has a "Where I've worked" list, his LinkedIn and his public email.
- Showcase pages (`src/projects/`):
  - `tell.md` at `/built/tell/`: Tell, a live call assistant (Deepgram transcription, Claude suggestions, battle cards, MEDDICC tiles).
  - `tell-crm.md` at `/built/tell-crm/`: Tell CRM, a CRM that fills itself in from calls.
  - `/built/call-copilot/` redirects to `/built/tell/` (the app's old name).
- Posts in `src/posts/`:
  - A finished piece comparing OpenAI and Anthropic.
  - Two placeholder posts: a Tell build log and "why this site". They still need real text.
- Photos: the hero (an AI-made speaking shot), the About headshot (AI-made, navy studio) and the desk photos (retouched). Tom approved all of these.

## In progress, or waiting on Tom

- The app name. The Tell app's code (in Tom's private `call-listener` repo) now shows the name "talkerby". Ask Tom whether the site should say Tell or talkerby before renaming anything.
- The CRM sample data in the Tell CRM screenshots is made up, but its theme (banks, fraud checks, compliance) sits close to his day-job market. Tom was offered a swap to a different industry and hasn't answered yet.
- The two placeholder posts need writing.
- Domain: Tom likes sparrowbuilds.com but hasn't bought it. Once it's bought, add a CNAME file in `src/static/` (copied to the site root; create the folder if it does not exist), set the custom domain in the repo's Pages settings, and update `url` in `src/_data/site.js`.
- Tom has GitHub Pro now and asked about making the blog private. Repo private (site stays up) and site unpublished are different things, and he hasn't said which he wants. Check before pushing to `main`.

## Rules Tom has set (important)

- Never say or imply on the site that he uses his tools on real sales calls at work, or that they were built for or at an employer. He has tested Tell himself, but not on real work calls. Write the project pages as personal side projects, using "you" for how the app works.
- Never put screenshots on the site that show an employer's products, battle cards or customer data. The Tell screenshots were removed for this reason. If new ones are needed, use a neutral content pack and a made-up company.
- It's a blog, not a CV. Don't add quota percentages, targets or sales awards. Job titles and employers are fine.
- Personal facts are limited to what Tom has given: grew up on a farm in Devon, lives in London, plays cricket in summer. Don't invent more.
- All prose gets a Humanizer pass (https://github.com/blader/humanizer) so it sounds like Tom: British English, plain paragraphs, little or no bold, no bold-lead lists.
- Posts are reflective and reporting, not know-it-all. Hedge verdicts ("it seems", "many commentators thought"), avoid tabloid phrasing, and don't pitch Tom's apps inside analysis posts.
- Post images are real public photos (for example Wikimedia Commons, hotlinked via `Special:FilePath/<file>?width=1000`) with a credit caption. No AI images in posts.
- Raw or unapproved photos of Tom must never be committed. This repo is public and git history is permanent.
- Tom prefers changes to go straight to `main` so they go live, but always show him wording changes about his job or his tools first.

## How it's built

- `src/_data/site.js`: title, tagline, live URL, LinkedIn, email, categories.
- `src/_includes/`: `base.njk` (shell), `post.njk`, `project.njk` (hero figure from `shots[0]`, facts table, prose), `postlist.njk`.
- `eleventy.config.js`:
  - A `rel` filter makes every link relative and ending in `index.html`, so the site works on Pages and in file previews.
  - A `{% shot "label","ratio","img/file" %}` shortcode shows a striped placeholder until the image file exists.
  - Collections: `posts` and `projects` (sorted by `order`).
  - Posts with `draft: true` are hidden in production builds.
- Images live in `src/img/` as WebP: 1600px wide for screenshots, 960x1200 for portraits.
- Writing a post: see `README.md`.

## Run and test on Windows

1. Install Node.js 22 LTS from https://nodejs.org/ (it includes npm). Install Git for Windows if you don't have it.
2. In PowerShell:
   ```
   git clone https://github.com/slakiz94/slakiz94.github.io.git
   cd slakiz94.github.io
   npm install
   npm start
   ```
3. Open http://localhost:8080. It reloads as you edit.
4. `npm run build` writes the finished site to `_site/`. A clean build with no errors is the test. There's no test suite. To see drafts, run `$env:SHOW_DRAFTS=1; npm start`.

## Deployment

- `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (or by a manual run). Other branches don't deploy.
- Repo Settings → Pages → Source is set to "GitHub Actions".
- Check a deploy in the repo's Actions tab.
- Several Claude sessions have pushed to this repo. Pull before you push.

## Outside services

- GitHub Pages and GitHub Actions: hosting and deploys. No secrets needed.
- Wikimedia Commons: hotlinked post images.
- OpenAI Images API: only used to make the AI photos of Tom, outside this repo. Not needed to build or run the site.
- The showcase describes Tom's separate apps (private repo `slakiz94/call-listener`, which uses Deepgram, Anthropic and Supabase). The blog doesn't call any of them.

## Secrets and environment variables

The blog itself needs none.

| Name | Needed for | Where to get it |
|---|---|---|
| `OPENAI_API_KEY` | Only for making new AI photos (not part of this repo) | Tom's own key at https://platform.openai.com/api-keys. The old key was pasted in a chat, so revoke it and make a new one. Never commit it. |
| `SHOW_DRAFTS` (optional) | Showing draft posts locally | Not a secret. Set it to `1`. |

## Known problems

- The two placeholder posts are live with placeholder text.
- Some older notes say the call app was called "Call Copilot". It's Tell now (or maybe talkerby, see above).
- `README.md` mentions `src/projects/ipad-call-listener.md`. Copy `src/projects/tell.md` instead.
