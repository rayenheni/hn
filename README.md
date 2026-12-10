# Cabinet Hanen Sayari

React/Vite site with Cloudflare Pages Functions, D1 shared content and an inbox. This requires Cloudflare Pages; a static-only deployment cannot provide the API.

## Deployment

1. Create a D1 database and apply `migrations/0001_initial.sql` to it (for example, `npx wrangler d1 execute DATABASE_NAME --remote --file=migrations/0001_initial.sql`). In Pages settings bind the database as `DB` for **each** deployment environment.
2. Configure the Pages build command `npm run build` and output directory `dist`. Deploy this repository; Pages automatically deploys `functions/` alongside the static assets. Use a custom domain or Pages domain consistently.
3. In Cloudflare Zero Trust, configure an Access self-hosted application covering `https://YOUR_DOMAIN/api/admin/*`, with an allow policy restricted to the firm's administrators and a suitable identity provider. Ensure all other access is denied. Set the Pages environment variables `ACCESS_TEAM_DOMAIN` to the team domain hostname (for example `example.cloudflareaccess.com`, **without** `https://` or a trailing slash), and `ACCESS_AUD` to this Access application's audience tag. Redeploy. The Function independently verifies the signed Access JWT, issuer, audience and expiry; requests without a valid token are rejected even if the Access policy is misconfigured. Do not reuse an audience from another application.
4. Open `/#/admin`; when prompted use the login link, authenticate with Access and return to `/#/admin`. Logout uses Cloudflare Access logout. Test in a private browser that `/api/admin/messages` and writes are denied without authentication. Do this for production and preview deployments separately; protect or disable preview deployments if not configured.
5. Configure Cloudflare WAF rate limiting / bot protection for `POST /api/messages` before opening the site to the public, and monitor D1 usage. The form has no CAPTCHA or built-in distributed rate limiting. No notification email is sent: staff must check the inbox. Establish backups, message retention and incident procedures.
6. Replace demo images and verify all content, contact information, hosting details and professional/legal notices with the firm. The legal pages are templates and must be reviewed for applicable law, data transfers, retention and actual practices before publication. Do not use for sensitive documents without an appropriate security review.

A new database uses the bundled default content until an administrator saves it. Content changes are stored in D1, shared with visitors, and limited to 2 MB in total; uploaded images are embedded, so use small images or hosted image URLs. Content editing is last-write-wins: avoid simultaneous admin edits. Exports include messages; handle them as confidential. Import restores content only; reset restores content only and does not delete messages. Previous browser-local demo data can be exported from the old version and imported as content.

## Development and checks

`npm ci`, `npm run build`, `npx tsc --noEmit`, `npm test`. Local Vite alone does not run Pages Functions: use Wrangler Pages dev with a locally migrated D1 binding and test Access on a configured deployment. Avoid using production data locally.

## Netlify client preview (visual only)

Netlify can host a **static client preview**, not the production Cloudflare API. The included `netlify.toml` sets `VITE_PREVIEW_MODE=true`, builds to `dist`, and requests search engines not to index the site. In this mode the app uses bundled default content and clearly disables the contact form and admin; no submissions or edits are saved. Do not use this preview to collect real client information. Noindex is not access control: use Netlify password protection if available or share the URL privately.

Connect this repository and the intended branch to Netlify, or upload a locally built `dist` folder. The included configuration supplies the build settings for Git deployments. For a manual upload build with `VITE_PREVIEW_MODE=true npm run build` before uploading `dist`; otherwise the site will expect the Cloudflare API. Client-side hash routes work on Netlify. This preview does not replace the Cloudflare production deployment steps above.
