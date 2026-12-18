# Hosting plan

Nothing here is switched on before the Principal's G4 go.

## Target

- **Site:** argus.harishparam.com, served by GitHub Pages from this repo.
- **harishparam.com:** stays as it is. It already serves the personal site from the `hariparam81.github.io` repo, so it is not redirected to Argus.

## Steps at G4

1. **Repo visibility.** Pages from a private repo needs GitHub Pro (about $4/month). Free option: make this repo public. The site is public either way.
2. **Pages source.** Settings > Pages > Source: GitHub Actions.
3. **Custom domain.** Add `public/CNAME` containing `argus.harishparam.com`, and set the same domain in Settings > Pages. Tick "Enforce HTTPS" once the certificate is issued.
4. **DNS (Cloudflare, see below).** One record: `argus  CNAME  hariparam81.github.io`, proxy off (DNS only). No cost.
5. **Verify the domain** for the GitHub account (Settings > Pages > Verified domains) so no one else can claim it. Held until G4 (see below).
6. **Deploy.** Actions > Deploy to GitHub Pages > Run workflow.
7. **No apex redirect.** harishparam.com and www are the personal site. Link to argus.harishparam.com from it if wanted.
8. **Before publishing:** set `site.preview = false`, set `site.bookCallUrl`, remove the `robots` noindex in `app/layout.js`, confirm NeoCloudz sign-off on brand use (REQ-GAL-009) and confirmed NeoCloudz rates in `data/pricing.js`.

## Cloudflare (DNS for harishparam.com)

Checked 2026-12-18 against public DNS. Cloudflare is the DNS host (marek/linda.ns.cloudflare.com).

| Name | Type | Content | Proxy |
|---|---|---|---|
| harishparam.com | A ×4 | 185.199.108–111.153 (GitHub Pages) | DNS only |
| www | CNAME | hariparam81.github.io | DNS only |
| argus | none | | |
| CAA, MX | none | | |

Changes, in order:

1. **At G4, first (exposes nothing; held until G4 by decision of 2026-12-18):** add `TXT  _github-pages-challenge-hariparam81  <code from github.com/settings/pages>`, TTL Auto, then press Verify on GitHub. Keep the record afterwards. It covers argus and every other subdomain, and closes the takeover gap the apex already has by pointing at GitHub.
2. **At G4, after Pages has the custom domain set:** add `CNAME  argus  hariparam81.github.io`, **DNS only (grey cloud)**, TTL Auto. GitHub then issues the certificate; tick Enforce HTTPS.
3. **Do not proxy (orange cloud) argus.** If it is ever proxied, set SSL/TLS to Full (strict), never Flexible, or the site loops on redirects.
4. **CAA:** none today, which is fine. If one is ever added, it must allow `letsencrypt.org` for GitHub's certificate.
5. **No redirect rules** for harishparam.com or www.

To take it down: delete the `argus` CNAME. The verification TXT can stay.

## Until then

hariparam81.github.io/argus-cookbook-gallery/ is not used: anything on Pages is public. Review happens on the private preview.
