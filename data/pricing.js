// Pricing snapshot used for every cost figure on the gallery.
//
// PROVISIONAL (Human decision 2026-12-16T07:17Z, PRD v1.0.3 §9 3a):
// until NeoCloudz publishes or supplies its own rates, the rates of the hosted
// provider that serves argus-gw stand in for NeoCloudz pricing. Every figure
// derived from them carries `label` below. Before any public use (G4) NeoCloudz
// confirms or replaces them; a third-party rate is never shown as a NeoCloudz
// list price. Mercury verifies rates and dates when activated.

export const pricing = {
  status: 'provisional',
  asOf: '2026-12-11', // list date recorded in ARG-16 rev 2
  model: 'gpt-oss-120b',
  unit: 'USD per 1M tokens',
  providers: [
    { id: 'deepinfra', name: 'DeepInfra', role: 'Primary', input: 0.037, output: 0.17 },
    { id: 'together', name: 'Together AI', role: 'Fallback', input: 0.15, output: 0.6 },
  ],
  // The provider whose rates price the cards. Must match the provider pinned for
  // measured runs (REQ-GW-007).
  cardProvider: 'deepinfra',
};

export function pricingLabel(providerId = pricing.cardProvider) {
  const p = pricing.providers.find((x) => x.id === providerId);
  return `Provisional pricing, ${p.name} rates as of ${pricing.asOf}`;
}

// Cost of one unit of work from token counts (reasoning tokens bill as output,
// REQ-GW-010). Returns USD.
export function unitCost({ inputTokens, outputTokens }, providerId = pricing.cardProvider) {
  const p = pricing.providers.find((x) => x.id === providerId);
  return (inputTokens * p.input + outputTokens * p.output) / 1e6;
}
