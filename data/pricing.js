// Pricing snapshot used for every cost figure on the site.
//
// PROVISIONAL (Principal's decision, 2026-12-16): these are the working
// NeoCloudz Token Factory rates until confirmed rates are supplied, then
// replaced here. The inference endpoint is NeoCloudz everywhere on the site.
// Every figure derived from them is labelled "Provisional pricing".

export const pricing = {
  status: 'provisional',
  asOf: '2026-12-11',
  model: 'gpt-oss-120b',
  endpoint: 'NeoCloudz Token Factory',
  unit: 'USD per 1M tokens',
  // Stand-in rates (Human decision 2026-12-16): DeepInfra's published gpt-oss-120b rate,
  // from the getdeploying.com price list updated 2026-12-11 (ARG-16 evidence).
  source: 'DeepInfra rate',
  sourceNote: "DeepInfra's published gpt-oss-120b rate (getdeploying.com price list)",
  input: 0.037,
  output: 0.17,
};

export function pricingLabel() {
  return `Provisional pricing, DeepInfra rates as of ${pricing.asOf}`;
}

// Cost of a unit of work from token counts (reasoning tokens bill as output). Returns USD.
export function unitCost({ inputTokens, outputTokens }) {
  return (inputTokens * pricing.input + outputTokens * pricing.output) / 1e6;
}
