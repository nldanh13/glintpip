# glintpip

Website of the game Wings to Light by Glintpip. The pages and one `assets` folder inside `public` are served by Cloudflare as they are. Only the beta sign-up runs code: `worker/index.js`.

## Change a link or setting

Edit `public/assets/config.js` only. An empty value shows "coming soon" instead of a dead link.

| Setting | What it does |
|---|---|
| `betaOpen` | `true` switches the site from "opening soon" to "now open" |
| `look` | `"dark"` or `"light"` |
| `discord`, `googleGroup`, `playOptIn`, `playStore`, `studioUrl` | Links |
| `signupOpen` | `true` accepts beta sign-ups. Needs the database and `supportEmail` first |
| `trailer` | YouTube video id; replaces the short gameplay loop |
| `supportEmail` | Shown on every page. It must be a mailbox you can open |

## After changing a page

If you add or remove a Tailwind class in an HTML file, rebuild the style file and commit it: `cd src && npm install && npm run css`. Changing words, links or pictures needs nothing.

The names, families and lines in "Meet all thirty dragons" come from the game's `Client/data/catalog.json` and `voices.json`; the pictures in `assets/dragons` are drawn from the game's own models. If a dragon changes in the game, change it here too.

`public/_headers` lists the outside services the pages may talk to (YouTube, Cloudflare). Add the address there before using another one, or the browser blocks it.

## Hosting

Cloudflare Workers serves the `public` folder at https://wtl.glintpip.com (`wrangler.jsonc`). Once the repository is connected in Cloudflare, every merge into `main` goes live by itself.

If the address changes, change it in `wrangler.jsonc` and in the `<head>` of every page, `robots.txt` and `sitemap.xml`.

## Beta sign-ups

Saved in a Cloudflare D1 database in the studio's own account: email, device brand and time, nothing else. The table is created with the first sign-up. Connect the database once in `wrangler.jsonc`:

`"d1_databases": [{ "binding": "DB", "database_name": "glintpip", "database_id": "..." }]`

To read the list, open the database in the Cloudflare dashboard, then Console:

- Everyone: `SELECT * FROM signups ORDER BY created_at;`
- Remove one person who asks: `DELETE FROM signups WHERE email = 'name@gmail.com';`
- When the beta ends, as the privacy policy promises: `DELETE FROM signups;`

## Before the beta opens

1. Create the support address, send it a test message, then put it in `supportEmail`. The site must not open to testers without it.
2. Read the three legal pages again and compare them with the released game.
3. The package name in `privacy.html` must match the app on Google Play.

## See it on your computer

Run `npx wrangler dev` and open the address it prints.

Fonts: Baloo 2 and Nunito, SIL Open Font License (`public/assets/fonts`).
