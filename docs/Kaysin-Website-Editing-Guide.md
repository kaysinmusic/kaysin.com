# Kaysin Website Editing Guide

A practical guide to updating your website with an AI coding assistant.

**Prepared by Sifat Bhatia · December 2026**

## Before you start

Your website is built with Astro and React and hosted using Cloudflare. It is a custom website, not a Squarespace site. Your website repository is already on your laptop. Open that folder in your AI coding assistant when you want to make an update.

The public site is [kaysin.com](https://kaysin.com/). You do not need to install Node.js, npm, or other web-development tools to make routine edits. Your assistant can edit the files in the existing folder and push approved changes to GitHub. Cloudflare builds and deploys changes pushed to `main`.

**Protect your accounts:** never paste API keys, passwords, Cloudflare tokens, or the contents of an `.env` file into an AI chat. Ask the site maintainer for help if a change requires credentials or account settings.

## The simplest way to request an edit

1. Open the existing website folder in your coding assistant and ask it to read this guide and `docs/AI-EDITING-GUIDE.md`.
2. Tell it what you want changed. Provide the exact wording, link, or image and ask it to leave everything else alone.
3. Ask it to show you the changed text and files. There is no local website preview in this workflow, so a file review does not show exactly how the page will look.
4. When you are ready to publish, tell the assistant to commit the approved files and push to GitHub `main`. Pushing to `main` starts the Cloudflare build and can update the live site.
5. Ask the assistant to check the GitHub build status. Once deployment succeeds, open [kaysin.com](https://kaysin.com/) and check the actual change. For visual changes, look on your phone and laptop if possible.
6. If the build fails, or the live result is wrong, ask the assistant to report what happened. The last successful deployment may still be live. For a complicated visual or interactive change, contact the maintainer rather than relying on a blind edit.

AI can make mistakes or change more than requested. Keep a backup or version-controlled copy before editing, and review the result before publishing.

## Where things are managed

| What you want to update | Where it lives |
|---|---|
| Biography and press kit link | `src/data/about.js` |
| Booking and management emails, social links, Spotify playlist, navigation | `src/data/site.js` |
| Homepage release fallback and featured preview | `src/data/releases.json` |
| Latest releases and homepage player | `src/components/RecordShelf.jsx` |
| Music page, sorting and release cards | `src/pages/music.astro` |
| Tour dates | Bandsintown; the website displays the connected artist's events |
| Hero copy and video | `src/components/ArtistHero.jsx` and `public/videos/` |
| Newsletter copy and form | `src/components/Newsletter.jsx` and `src/components/Footer.jsx` |
| Images and fonts | `public/images/` and `public/fonts/` |
| Website colours and main styles | `src/globals.css`, `src/hybrid.css` and component styles |
| Spotify catalog and release rules | `worker/spotify.mjs` and `worker/catalog-policy.mjs` |

There is also an older bio and press-kit link in `src/data/site.js`; the visible About section uses `src/data/about.js`. Ask the assistant to check the actual component before editing.

## Example requests

Replace the text in brackets with the details you want to use.

### Update your biography

> Read the editing guides, then update the About section. Replace the second paragraph in `src/data/about.js` with the text below. Leave everything else unchanged. Show me the changed text and wait for my approval before pushing to GitHub. Do not install Node.js or npm.
>
> [Paste the approved paragraph here.]

### Change a link or email

> Update the booking email in `src/data/site.js` to [new email address]. Check the source for where it is used, preserve the rest of the site and show me the changes. Wait for my approval before pushing.

### Replace your press kit

> Update the visible press-kit link in `src/data/about.js` to [new link]. Check that the About section opens the new press kit. Do not change the biography or publish the site.

### Replace a photo

> Replace [describe the existing photo] with the image at [file path]. Keep the layout and crop as close as possible. Show me the changed files and wait for my approval before pushing. Tell me if you cannot check the appearance without a preview.

### Change a music link

> The correct Spotify link for [exact release title] is [exact Spotify URL]. Check the existing release data and catalog rules before changing anything. Update only the matching release, verify that the title and artists still match, and show me the result. Do not publish.

### Make a small design adjustment

> On [page and section], change [specific spacing, text size, colour or placement]. Keep the rest of the site unchanged. Show me the changed files and wait for my approval before pushing. Tell me what you cannot verify without a preview.

## Music and shows

The Music page uses a saved release catalog and checks for updates through a Spotify integration. When the available catalog changes, the page offers visitors an option to show updated releases. The homepage release section also checks the catalog. Spotify availability, caching, rate limits and the site's release rules can affect when a track appears; if Spotify is unavailable, the site can show saved data instead. Check a new release and its links rather than assuming it has appeared immediately.

Some releases and remix links have specific rules so the correct recordings appear. Do not have an assistant guess a track URL from a similar title. Provide the exact link and ask it to verify the title and artists.

Tour dates come from Bandsintown. Add or update an event there rather than asking an assistant to invent a date in the website code. The site includes a link to Bandsintown if the embedded list cannot load.

## What to preserve

- Keep the full-screen hero, its video/poster and existing menu behaviour unless a redesign is specifically requested.
- Keep the mobile menu usable with touch, keyboard and reduced-motion settings.
- Keep music previews coordinated so two tracks do not play at once.
- Keep the newsletter form and its dismissal behaviour. Signup delivery is handled by Mailchimp.
- Keep the existing colours, typography and responsive layout unless you approve a design change.
- Keep real artist credits, links and event information. Never add invented releases, dates or quotes.
- Do not change search-engine settings, production metadata, or domain settings as part of a routine edit.

## Publishing without a development setup

Your assistant works in the repository already on your laptop. It does not need to install Node.js, npm, dependencies, or a local preview server. After you approve a change, it can commit and push the approved files to GitHub `main`. Cloudflare then builds and deploys the site automatically. The push is the publishing step, not a separate draft or preview.

Ask the assistant to check whether the Cloudflare build succeeded, then check the change on [kaysin.com](https://kaysin.com/). It should never claim to have previewed or tested something it has not actually seen. If GitHub access is missing, a push is rejected, or the build fails, have it explain the problem rather than installing tools or guessing. If the change is risky or needs visual review before it goes live, contact the maintainer.

## Support and outside services

The original project includes three months of post-launch support, with up to two small edit requests per month. New pages, major redesigns, replacing an entire animation and new functionality are separate work. Fixes for issues with the original delivered website do not count toward the edit limit.

Spotify, Apple Music, Bandsintown, YouTube, Mailchimp and Cloudflare are third-party services. Their availability, account permissions, limits and fees can change. AI subscriptions or usage charges are separate.

For updates involving domain settings, account access, billing, credentials or a public launch, contact the site maintainer rather than sharing sensitive information with an AI assistant.
