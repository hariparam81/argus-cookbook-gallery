# Hosting plan

Nothing here is switched on before the Principal's G4 go.

## Target

- **Site:** argus.harishparam.com, served by GitHub Pages from this repo.
- **harishparam.com:** sends visitors to argus.harishparam.com.

## Steps at G4

1. **Repo visibility.** Pages from a private repo needs GitHub Pro (about $4/month). Free option: make this repo public. The site is public either way.
2. **Pages source.** Settings > Pages > Source: GitHub Actions.
3. **Custom domain.** Add `public/CNAME` containing `argus.harishparam.com`, and set the same domain in Settings > Pages. Tick "Enforce HTTPS" once the certificate is issued.
4. **DNS (at the harishparam.com DNS provider).** One record: `argus  CNAME  hariparam81.github.io.` No cost.
5. **Verify the domain** for the GitHub account (Settings > Pages > Verified domains) so no one else can claim it.
6. **Deploy.** Actions > Deploy to GitHub Pages > Run workflow.
7. **Apex redirect.** GitHub Pages does not redirect harishparam.com to a subdomain. Use either
   - URL forwarding at the registrar (harishparam.com and www to https://argus.harishparam.com, 301), or
   - a separate `hariparam81.github.io` repo on the apex domain whose page redirects to argus.harishparam.com.
8. **Before publishing:** set `site.preview = false`, set `site.bookCallUrl`, remove the `robots` noindex in `app/layout.js`, confirm NeoCloudz sign-off on brand use (REQ-GAL-009) and NeoCloudz confirmation or replacement of the provisional rates (PRD §9 3a).

## Until then

hariparam81.github.io/argus-cookbook-gallery/ is not used: anything on Pages is public. Review happens on the private preview.
