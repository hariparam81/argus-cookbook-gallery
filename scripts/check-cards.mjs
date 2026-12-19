// Card honesty check (REQ-GAL-003/004, B-09). Fails the build if a card carries a
// figure without a run record, or if pricing is provisional without its label inputs.
import { cookbooks } from '../data/cookbooks.js';
import { pricing } from '../data/pricing.js';

const errors = [];
for (const c of cookbooks) {
  const m = c.measured;
  if (!m) continue;
  if (!m.runRecord) errors.push(`${c.id}: measured figures without a runRecord`);
  if (!m.measuredOn) errors.push(`${c.id}: measured figures without measuredOn`);
  if (!c.model) errors.push(`${c.id}: measured card must name its model (REQ-GAL-011)`);
  if (c.interactive && !m.latency) errors.push(`${c.id}: interactive card needs measured latency`);
  for (const k of Object.keys(m)) if (/estimate|volume/i.test(k)) errors.push(`${c.id}: research estimates never appear on cards (B-09)`);
}
// A recorded mock run may appear on a card only as MOCK: it must come from a mock endpoint,
// carry its run id and blockers, and never sit in `measured`.
import { readFileSync } from 'node:fs';
const mock = JSON.parse(readFileSync(new URL('../fixtures/runs/cb-01-mock.json', import.meta.url), 'utf8'));
if (mock.kind !== 'mock' || !/mock/i.test(mock.endpoint)) errors.push('cb-01 mock run: not from a mock endpoint');
if (mock.estimatedRunCost != null && mock.costEstimated !== true) errors.push('cb-01 mock run: cost must be marked ESTIMATED');
if (!mock.runId || !mock.repoCommit) errors.push('cb-01 mock run: no run id or commit');
if (!(mock.acceptanceBlockers || []).some((b) => /mock/i.test(b))) errors.push('cb-01 mock run: missing mock blocker');
if (cookbooks.find((c) => c.id === 'cb-01').measured) errors.push('cb-01: measured set while showing a mock run');
if (!pricing.asOf) errors.push('pricing snapshot has no date (B-10(d))');
if (!(pricing.input > 0 && pricing.output > 0)) errors.push('pricing rates missing');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Card check passed: ${cookbooks.length} cookbooks, ${cookbooks.filter((c) => c.measured).length} measured, pricing ${pricing.status} as of ${pricing.asOf}.`);
