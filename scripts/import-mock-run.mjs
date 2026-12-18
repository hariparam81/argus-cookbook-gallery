// Imports a CB-01 mock run record into the gallery (zero spend, no model called).
// Usage: node scripts/import-mock-run.mjs <path to argus-cookbook-batch-classification/runs/<run_id>>
//
// Writes:
//   fixtures/runs/cb-01-mock/   copies of the run's eval, cost and manifest reports (provenance for review)
//   fixtures/runs/cb-01-mock.json  the figures the card shows, copied from those reports, never typed in
//   fixtures/replays/cb-01.mock.json  a replay built from the run's own results, exceptions and usage log
// The card renders these as a MOCK run. `measured` stays null until a real measured run exists.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const runDir = process.argv[2];
if (!runDir) { console.error('usage: node scripts/import-mock-run.mjs <runDir>'); process.exit(1); }
const j = (f) => JSON.parse(readFileSync(join(runDir, f), 'utf8'));
const jl = (f) => readFileSync(join(runDir, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));

const m = j('manifest.json'), ev = j('eval-report.json'), cost = j('cost-report.json');
if (m.run_id !== ev.run_id || m.run_id !== cost.run_id) throw new Error('reports are from different runs');
if (m.measured !== false || !/mock/i.test(m.endpoint_name)) throw new Error('this importer takes mock runs only');

const crit = Object.fromEntries(ev.criteria.map((c) => [c.id, c]));
const pct = (x) => (x == null ? null : `${(x * 100).toFixed(1)}%`);
const out = 'fixtures/runs/cb-01-mock';
mkdirSync(out, { recursive: true });
for (const f of ['eval-report.md', 'cost-report.md', 'eval-report.json', 'cost-report.json']) copyFileSync(join(runDir, f), join(out, f));
// Manifest without the per-call id list and local paths.
const { response_ids, input, ...manifest } = m;
writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

const summary = {
  kind: 'mock',
  runId: m.run_id,
  finishedAt: m.finished_at,
  endpoint: m.endpoint_name,
  repoCommit: m.repo_commit,
  goldenSet: `${m.golden_set_version} (${m.golden_set_status})`,
  promptVersion: m.prompt_version,
  items: cost.items,
  results: m.items_recorded - m.exceptions,
  exceptionsRouted: m.exceptions,
  acceptanceBlockers: m.acceptance_blockers,
  estimatedRunCost: cost.cost,
  costEstimated: cost.estimated,
  pricing: `${cost.pricing_label.toLowerCase()} snapshot ${cost.pricing_snapshot_date}`,
  figures: [
    ['Schema-valid results', pct(crit['AC-04'].measured), crit['AC-04'].verdict],
    ['Exception rate', pct(crit['AC-05'].measured), crit['AC-05'].verdict],
    ['Topic accuracy', pct(crit['AC-01'].measured), crit['AC-01'].verdict],
    ['Sentiment accuracy', pct(crit['AC-02'].measured), crit['AC-02'].verdict],
    ['Priority accuracy', pct(crit['AC-03'].measured), crit['AC-03'].verdict],
    ['Judge score', null, crit['AC-06'].verdict],
  ],
  notShown: 'Throughput, latency and cost per 1,000 on the card: a local mock answers in milliseconds and its token counts are synthetic, so these say nothing about a real endpoint.',
};
writeFileSync('fixtures/runs/cb-01-mock.json', JSON.stringify(summary, null, 2) + '\n');

// Replay: a few real steps from this run.
const results = jl('results.jsonl'), exc = jl('exceptions.jsonl'), usage = jl('usage.jsonl');
const ok = results.find((r) => r.attempts === 1);
const repaired = results.find((r) => r.attempts > 1);
const low = exc[0];
const limited = usage.find((u) => u.status === 429);
const lab = (l) => `topic ${l.topic}, sentiment ${l.sentiment}, priority ${l.priority}`;
const steps = [
  { stage: 'load', text: `input.jsonl: ${cost.items} records, golden set ${m.golden_set_version}` },
  { stage: 'call', text: `${ok.id} → local mock (no model called)` },
  { stage: 'validate', text: `${ok.id} schema ok: ${lab(ok.labels)}` },
  ...(limited ? [{ stage: 'retry', text: `${limited.item_id} mock returned 429, retried with backoff` }] : []),
  { stage: 'repair', text: `${repaired.id} schema failed once, repaired on attempt ${repaired.attempts}` },
  { stage: 'route', text: `${low.item_id} ${low.detail.join(', ')} confidence ${low.proposed.confidence[low.detail[0]]} below 0.70 → exceptions.jsonl` },
  { stage: 'report', text: `${summary.results} results, ${summary.exceptionsRouted} exceptions, eval report and cost report written` },
];
writeFileSync('fixtures/replays/cb-01.mock.json', JSON.stringify({
  cookbook: 'cb-01', mock: true, runId: m.run_id,
  note: `MOCK RUN. Replayed from run ${m.run_id} on ${m.endpoint_name}, a keyword-rule mock endpoint. No model was called; figures are not model results.`,
  steps,
}, null, 2) + '\n');
console.log(`Imported mock run ${m.run_id}: ${steps.length} replay steps.`);
