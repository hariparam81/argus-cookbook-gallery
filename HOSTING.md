# Hosting plan

Nothing here is switched on before the Human's G4 go.

## Target

- **Site:** cmlabs.harishparam.com, served by GitHub Pages from this repo.
- **harishparam.com:** sends visitors to cmlabs.harishparam.com.

## Steps at G4

1. **Repo visibility.** Pages from a private repo needs GitHub Pro (about $4/month). Free option: make this repo public. The site is public either way.
2. **Pages source.** Settings > Pages > Source: GitHub Actions.
3. **Custom domain.** Add `public/CNAME` containing `cmlabs.harishparam.com`, and set the same domain in Settings > Pages. Tick "Enforce HTTPS" once the certificate is issued.
4. **DNS (at the harishparam.com DNS provider).** One record: `cmlabs  CNAME  hariparam81.github.io.` No cost.
5. **Verify the domain** for the GitHub account (Settings > Pages > Verified domains) so no one else can claim it.
6. **Deploy.** Automatic on every push to main (`public/CNAME` is in place); or Actions > Deploy to GitHub Pages > Run workflow.
7. **Apex redirect.** GitHub Pages does not redirect harishparam.com to a subdomain. Use either
   - URL forwarding at the registrar (harishparam.com and www to https://cmlabs.harishparam.com, 301), or
   - a separate `hariparam81.github.io` repo on the apex domain whose page redirects to cmlabs.harishparam.com.
8. **Before publishing:** set `site.preview = false`, set `site.bookCallUrl`, remove the `robots` noindex in `app/layout.js`, confirm NeoCloudz sign-off on brand use (REQ-GAL-009) and confirmed NeoCloudz rates in `data/pricing.js`.

## Until then

The Pages site at cmlabs.harishparam.com is the working preview, redeployed on every push to main. `robots` noindex and the preview banner stay on, so search engines skip it, but anyone with the URL can open it.
