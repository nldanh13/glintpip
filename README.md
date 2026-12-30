# glintpip

Website of the game Wings to Light by Sunwisp Studio. Static: four HTML pages and one `assets` folder inside `public`, no build step. Tailwind CSS comes from a CDN.

## Change a link or setting

Edit `public/assets/config.js` only. An empty value shows "coming soon" instead of a dead link.

| Setting | What it does |
|---|---|
| `betaOpen` | `true` switches the site from "opening soon" to "now open" |
| `look` | `"dark"` or `"light"` |
| `discord`, `googleGroup`, `playOptIn`, `playStore`, `studioUrl` | Links |
| `formEndpoint` | Formspree address for the beta sign-up |
| `trailer` | YouTube video id; replaces the short gameplay loop |
| `supportEmail` | Shown on every page. It must be a mailbox you can open |

## Hosting

Cloudflare Workers serves the `public` folder at https://wtl.glintpip.com (`wrangler.jsonc`). Once the repository is connected in Cloudflare, every merge into `main` goes live by itself.

If the address changes, change it in `wrangler.jsonc` and in the `<head>` of the four pages.

## Before the beta opens

1. Create the support address, send it a test message, then put it in `supportEmail`. The site must not open to testers without it.
2. Read the three legal pages again and compare them with the released game.
3. The package name in `privacy.html` must match the app on Google Play.

## See it on your computer

Open `public/index.html` in a browser.

Fonts: Baloo 2 and Nunito, SIL Open Font License (`public/assets/fonts`).
