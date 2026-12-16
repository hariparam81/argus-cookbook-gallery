# Argus company site and cookbook gallery

The Argus company page (company, how we work, team) and the cookbook gallery, published as **NeoCloudz Token Factory Cookbooks, built by Argus**. Next.js, exported as a static site for GitHub Pages. Nothing on the site calls a live model.

Status: **private preview, not published.** Publishing is the Principal's action at G4.

## Pages

| Path | What it is |
|---|---|
| `/` | Argus: what the company is, how it works, the team of AI employees, what it is building |
| `/cookbooks/` | The gallery (REQ-GAL-002): hero, eight cookbook cards, how it works, models, pricing, NeoCloudz strips, book a call |

## Where things live

| File | Holds |
|---|---|
| `app/globals.css` | Obsidian Copper design tokens (REQ-GAL-010). A palette change is a token edit. |
| `data/cookbooks.js` | The eight cookbooks. `measured` is `null` until a run record exists; the card then shows "Recorded runs pending". |
| `data/pricing.js` | Pricing snapshot. Provisional: DeepInfra and Together AI rates for gpt-oss-120B as of 2026-12-11 stand in for NeoCloudz rates (PRD v1.0.3 §9 3a). |
| `data/team.js` | Positions from role definitions v1.1. |
| `data/site.js` | Brand line, domain, book-a-call URL (empty until set). |
| `fixtures/replays/` | Demo replays. `cb-01.placeholder.json` is a labelled placeholder, replaced by a captured run record. |
| `scripts/check-cards.mjs` | Card honesty check, run before every build. |

## Card rules

- Figures come only from a run record: accuracy, throughput, latency for interactive cookbooks, cost per unit, the endpoint and serving provider. No research estimates on cards (B-09).
- Cost per unit is computed from measured token counts and the pricing snapshot, never typed in, and names the snapshot date.
- Provisional prices are labelled "Provisional pricing, <provider> rates as of <date>" and never presented as a NeoCloudz list price.

## Run it

```
npm ci
npm run dev        # http://localhost:3000
npm run build      # card check + static export to out/
npm run preview    # export with relative paths, openable from any folder
```

Hosting plan: see [HOSTING.md](HOSTING.md).
