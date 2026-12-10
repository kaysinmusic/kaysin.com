# Kaysin Website Editing Guide

A practical guide to updating your website with an AI coding assistant.

**Prepared by Sifat Bhatia · December 2026**

## Before you start

Your website is built with Astro and React and hosted using Cloudflare. It is a custom website, not a Squarespace site. An AI coding assistant can help make changes to the source files, but it needs a copy of the GitHub repository and a working development environment.

The public site is [kaysin.com](https://kaysin.com/). Changes to a local copy do not publish by themselves. GitHub is connected to the deployment workflow, so confirm which branch triggers deployment before pushing or merging changes.

**Protect your accounts:** never paste API keys, passwords, Cloudflare tokens, or the contents of an `.env` file into an AI chat. Ask the site maintainer for help if a change requires credentials or account settings.

## The simplest way to request an edit

1. Open the website project in your chosen coding assistant.
2. Give it this guide and describe one specific change. Supply the exact new wording, link, or image.
3. Ask it to preserve the existing design and not publish anything.
4. Review the change in a local preview. Test the affected link or control, and check it on both a narrow and a wide screen.
5. Ask the assistant to run the production build and report what it actually tested. A successful build does not replace looking at the page.
6. Approve the change before it is published. Confirm the exact website address and deployment target with the maintainer.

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

> Update the About section of the Kaysin website. Replace the second paragraph in `src/data/about.js` with the text below. Leave the other paragraphs, design and press-kit link unchanged. Show me the change in a local preview and run `npm run build`. Do not publish.
>
> [Paste the approved paragraph here.]

### Change a link or email

> Update the booking email in `src/data/site.js` to [new email address]. Check that the footer and navigation use the correct address. Preserve the rest of the site, preview the result and run `npm run build`. Do not publish.

### Replace your press kit

> Update the visible press-kit link in `src/data/about.js` to [new link]. Check that the About section opens the new press kit. Do not change the biography or publish the site.

### Replace a photo

> Replace [describe the existing photo] with the image at [file path]. Keep the existing layout and crop as close as possible. Check the result on mobile and desktop, run `npm run build`, and do not publish.

### Change a music link

> The correct Spotify link for [exact release title] is [exact Spotify URL]. Check the existing release data and catalog rules before changing anything. Update only the matching release, verify that the title and artists still match, and show me the result. Do not publish.

### Make a small design adjustment

> On [page and section], change [specific spacing, text size, colour or placement]. Keep the rest of the site unchanged, including the hero, mobile menu, music players and newsletter. Show before-and-after previews at mobile and desktop sizes and run `npm run build`. Do not publish.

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
- Preserve the review site's search-engine restrictions. Production metadata and indexing must be checked separately.

## Previewing and building

From a properly set up copy of the project:

```sh
npm run dev
```

Open `http://127.0.0.1:4300/` to review the site locally. To check that the project builds:

```sh
npm run build
```

A development preview can show saved catalog data rather than the live Spotify catalog. That is not by itself proof that the live integration has failed.

**Publishing changes:** GitHub is connected to the deployment workflow. Confirm the production branch and Cloudflare target before pushing or merging, and check the live site after deployment. This repository does not provide an `npm run deploy` command.

## Support and outside services

The original project includes three months of post-launch support, with up to two small edit requests per month. New pages, major redesigns, replacing an entire animation and new functionality are separate work. Fixes for issues with the original delivered website do not count toward the edit limit.

Spotify, Apple Music, Bandsintown, YouTube, Mailchimp and Cloudflare are third-party services. Their availability, account permissions, limits and fees can change. AI subscriptions or usage charges are separate.

For updates involving domain settings, account access, billing, credentials or a public launch, contact the site maintainer rather than sharing sensitive information with an AI assistant.
