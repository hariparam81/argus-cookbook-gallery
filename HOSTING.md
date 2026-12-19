# Hosting plan

Nothing here is switched on before the Human's G4 go.

## Target

- **Site:** cmlabs.harishparam.com, served by GitHub Pages from this repo.
- **harishparam.com:** stays as it is. It already serves the personal site from the `hariparam81.github.io` repo, so it is not redirected to Argus.

## Steps at G4

1. **Repo visibility.** Pages from a private repo needs GitHub Pro (about $4/month). Free option: make this repo public. The site is public either way.
2. **Pages source.** Settings > Pages > Source: GitHub Actions.
3. **Custom domain.** Add `public/CNAME` containing `cmlabs.harishparam.com`, and set the same domain in Settings > Pages. Tick "Enforce HTTPS" once the certificate is issued.
4. **DNS (Cloudflare, see below).** Done: `cmlabs  CNAME  hariparam81.github.io`, DNS only.
5. **Verify the domain** for the GitHub account. Done 2026-12-19.
6. **Deploy.** Automatic on every push to main (`public/CNAME` is in place); or Actions > Deploy to GitHub Pages > Run workflow.
7. **No apex redirect.** harishparam.com and www are the personal site. Link to cmlabs.harishparam.com from it if wanted.
8. **Before publishing:** set `site.preview = false`, set `site.bookCallUrl`, remove the `robots` noindex in `app/layout.js`, confirm NeoCloudz sign-off on brand use (REQ-GAL-009) and confirmed NeoCloudz rates in `data/pricing.js`.

## Cloudflare (DNS for harishparam.com)

Updated 2026-12-19, after the records below were added. Cloudflare is the DNS host (marek/linda.ns.cloudflare.com).

| Name | Type | Content | Proxy |
|---|---|---|---|
| harishparam.com | A ×4 | 185.199.108–111.153 (GitHub Pages) | DNS only |
| www | CNAME | hariparam81.github.io | DNS only |
| cmlabs | CNAME | hariparam81.github.io | DNS only |
| _github-pages-challenge-hariparam81 | TXT | GitHub verification code | n/a |
| CAA, MX | none | | |

Changes, in order:

1. **Done 2026-12-19:** `TXT  _github-pages-challenge-hariparam81` added and harishparam.com verified on GitHub. Keep the record. It covers cmlabs and every other subdomain, and closes the takeover gap the apex already has by pointing at GitHub.
2. **Done 2026-12-19:** `CNAME  cmlabs  hariparam81.github.io`, DNS only, TTL Auto. Remaining at GitHub: set the custom domain in Pages, then tick Enforce HTTPS once the certificate is issued.
3. **Do not proxy (orange cloud) cmlabs.** If it is ever proxied, set SSL/TLS to Full (strict), never Flexible, or the site loops on redirects.
4. **CAA:** none today, which is fine. If one is ever added, it must allow `letsencrypt.org` for GitHub's certificate.
5. **No redirect rules** for harishparam.com or www.

To take it down: delete the `cmlabs` CNAME. The verification TXT can stay.

## Until then

The Pages site at cmlabs.harishparam.com is the working preview, redeployed on every push to main. `robots` noindex and the preview banner stay on, so search engines skip it, but anyone with the URL can open it.
