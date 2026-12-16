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
if (!pricing.asOf) errors.push('pricing snapshot has no date (B-10(d))');
if (!pricing.providers.some((p) => p.id === pricing.cardProvider)) errors.push('cardProvider not in providers');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Card check passed: ${cookbooks.length} cookbooks, ${cookbooks.filter((c) => c.measured).length} measured, pricing ${pricing.status} as of ${pricing.asOf}.`);
