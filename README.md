# sunwisp

Website of the game Wings to Light by Sunwisp Studio. Static: four HTML pages and one `assets` folder, no build step. Tailwind CSS comes from a CDN.

## Change a link or setting

Edit `assets/config.js` only. An empty value shows "coming soon" instead of a dead link.

| Setting | What it does |
|---|---|
| `betaOpen` | `true` switches the site from "opening soon" to "now open" |
| `look` | `"dark"` or `"light"` |
| `discord`, `googleGroup`, `playOptIn`, `playStore`, `studioUrl` | Links |
| `formEndpoint` | Formspree address for the beta sign-up |
| `trailer` | YouTube video id; replaces the short gameplay loop |
| `supportEmail` | Shown on every page. It must be a mailbox you can open |

## Before going live

1. Create the support mailbox, send it a test message, then put its address in `supportEmail`. The site must not go live for testers without it.
2. Replace `https://wtl.sunwisp.com` in the `<head>` of the four pages with the final address. Social networks read it for the preview picture.
3. When you own the domain, rename `CNAME.later` to `CNAME`. Do not rename it earlier: GitHub Pages would send visitors to an address that does not work.
4. Read `privacy.html`, `terms.html` and `delete-account.html` again and compare them with the released game.
5. The package name in `privacy.html` must match the app on Google Play.

## See it on your computer

Open `index.html` in a browser.

Fonts: Baloo 2 and Nunito, SIL Open Font License (`assets/fonts`).
