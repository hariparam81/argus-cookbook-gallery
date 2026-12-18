# Collegium Machina Labs company site and cookbook gallery

Public name **Collegium Machina Labs** (Human decision 2026-12-18); "Argus" stays the internal code name in repos and code.

The Collegium Machina Labs company page (company, how we work, team) and the cookbook gallery, published as **NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs**. Next.js, exported as a static site for GitHub Pages. Nothing on the site calls a live model.

Status: **private preview, not published.** Publishing is the Human's action at G4.

## Pages

| Path | What it is |
|---|---|
| `/` | Collegium Machina Labs: what the company is, how it works, the team of AI employees, what it is building |
| `/cookbooks/` | The gallery (REQ-GAL-002): hero, eight cookbook cards, how it works, models, pricing, NeoCloudz strips, book a call |

## Where things live

| File | Holds |
|---|---|
| `app/globals.css` | Obsidian Copper design tokens (REQ-GAL-010). A palette change is a token edit. |
| `data/cookbooks.js` | The eight cookbooks. `measured` is `null` until a run record exists; the card then shows "Recorded runs pending". |
| `data/pricing.js` | NeoCloudz Token Factory rates for gpt-oss-120b, labelled "Provisional pricing" until confirmed rates are supplied. |
| `data/team.js` | Positions from role definitions v1.1. |
| `data/site.js` | Brand line, domain, book-a-call URL (empty until set). |
| `fixtures/replays/` | Demo replays. `cb-01.placeholder.json` is a labelled placeholder, replaced by a captured run record. |
| `scripts/check-cards.mjs` | Card honesty check, run before every build. |

## Card rules

- Figures come only from a run record: accuracy, throughput, latency for interactive cookbooks, cost per unit and the endpoint. No research estimates on cards (B-09).
- Cost per unit is computed from measured token counts and the pricing snapshot, never typed in, and names the snapshot date.
- Prices are labelled "Provisional pricing" until confirmed rates replace them.
- **CB-01 shows a recorded mock run**, framed and stamped MOCK RUN: a zero-spend run of the CB-01 repo against its local keyword-rule mock endpoint. No model was called, so the figures test the pipeline, not a model; throughput, latency and cost are not shown. `measured` stays `null`. Import a fresh mock run with `node scripts/import-mock-run.mjs <cb-01 repo>/runs/<run_id>` (it refuses non-mock runs). Provenance copies sit in `fixtures/runs/cb-01-mock/`.
- **Every other card is labelled Planned**, with no figures. Any cost for a planned cookbook is an estimate from the estimator, labelled as one.

## Run it

```
npm ci
npm run dev        # http://localhost:3000
npm run build      # card check + static export to out/
npm run preview    # export with relative paths, openable from any folder
```

Hosting plan: see [HOSTING.md](HOSTING.md).
