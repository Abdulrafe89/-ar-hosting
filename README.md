# AR HOSTING — Website Starter

A mobile-first static website prototype for an early-stage Minecraft server hosting brand.

## Important status
This is a **website prototype**, not a live hosting platform. It does not create Minecraft servers, accept payments, authenticate customers, or send waitlist submissions to a server.

The waitlist form saves entries in the visitor's browser using localStorage only. Those entries are not visible to the site owner and may be cleared by the browser. Before collecting real customer information, connect a secure backend and publish a privacy notice.

Plan prices and resource amounts are concept examples only. Do not advertise them as available until hosting capacity, performance, support, backups, and costs have been verified.

## Files
- `index.html` — website structure and content
- `style.css` — responsive dark gaming design
- `script.js` — mobile navigation, plan selection, local demo waitlist
- `assets/favicon.svg` — browser icon

## Publish free from Android using GitHub Pages
1. Extract `AR-HOSTING.zip` on your Android phone.
2. Open GitHub in Chrome and create a public repository named `ar-hosting`.
3. In the repository, use **Add file → Upload files**.
4. Upload `index.html`, `style.css`, `script.js`, the `assets` folder, and this README. Keep the folder structure.
5. Commit the files to the `main` branch.
6. Open repository **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch `main` and folder `/ (root)`, then Save.
9. Wait for GitHub Pages to publish. Your URL will look like `https://YOUR-USERNAME.github.io/ar-hosting/`.

No PC, paid domain, or payment card is required for this static site.

## Before taking orders
You will need:
- A reliable VPS/dedicated host with permission to run game servers
- Pterodactyl Panel and Wings correctly installed and secured
- A secure backend for accounts, orders, billing, and waitlist submissions
- A payment provider account with required verification
- Backups, monitoring, support, refund and privacy policies
- Compliance with Minecraft EULA and Usage Guidelines

Do not put API keys, passwords, payment secrets, or server credentials in frontend JavaScript or a public GitHub repository.


## Supabase-connected starter
See `SETUP-HINGLISH.txt` and `database-v2.sql`. Put only the Supabase Project URL and public anon/publishable key in `config.js`. Never commit a service_role key.
