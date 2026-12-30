# Hosting

## Current state

- **Site source:** `site/` (static HTML, `CNAME`, `robots.txt`). This is the CM Labs mock.
- **Deploy:** GitHub Pages, published by `.github/workflows/deploy.yml` on every push to `main` (or by hand from Actions > Deploy to GitHub Pages > Run workflow). The workflow uploads `site/` as-is and does not run a build.
- **Access:** gated by Cloudflare Access in front of `cmlabs.harishparam.com`. Email one-time code, 24 hour session, owner only for now (`harishparam@icloud.com`). Logged-out requests redirect to the Access login.
- **Indexing:** `site/index.html` carries `<meta name="robots" content="noindex, nofollow">` and `site/robots.txt` disallows all. Keep both.
- **Premise and copy:** `docs/cmlabs/premise-package-2026-12-30.md` and `docs/cmlabs/site-copy-2026-12-30.md`.
- **Rates in the mock:** gathered market rates dated 30 December 2026. They must be replaced with NeoCloudz actuals before any public launch.
- **`app/`:** the Next.js cookbook gallery. It is kept in the repo but is **not** what deploys. The Pages workflow no longer runs `npm run build`.

## Pages setup

- Settings > Pages > Source: GitHub Actions.
- Custom domain: `cmlabs.harishparam.com`, which comes from `site/CNAME`.
- Repo visibility: Pages from a private repo needs GitHub Pro. Check this before enabling Pages.

## Cloudflare (DNS for harishparam.com)

Cloudflare is the DNS host (marek/linda.ns.cloudflare.com).

| Name | Type | Content | Proxy |
|---|---|---|---|
| harishparam.com | A ×4 | 185.199.108–111.153 (GitHub Pages) | DNS only |
| www | CNAME | hariparam81.github.io | DNS only |
| cmlabs | CNAME | hariparam81.github.io | Proxied (Access gate live) |
| _github-pages-challenge-hariparam81 | TXT | GitHub verification code | n/a |

Rules:

1. **Proxied is required for the gate.** Cloudflare Access only works while `cmlabs` is proxied. If it is ever set to DNS only, the gate is bypassed.
2. **SSL/TLS must be Full (strict).** Never Flexible, or the site loops on redirects.
3. **Keep the `_github-pages-challenge-hariparam81` TXT record.** It verifies harishparam.com for GitHub Pages and covers all subdomains.
4. **No redirect rules** for harishparam.com or www. The apex and www are the personal site.

To take it down: delete the `cmlabs` CNAME, or remove the Access application. The verification TXT can stay.

## Before any public launch

Replace the placeholder rates with NeoCloudz actuals, confirm sign-off on brand use, and make the copy changes the owner approves. Remove the `noindex` and the Access gate only with owner approval.
