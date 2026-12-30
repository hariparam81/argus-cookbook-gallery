# CM Labs launch website: premise package

Date: 30 December 2026. Status: for Harish review. No mock rebuild until approved.

## 1. Premise

CM Labs is the mock launch website to present to the CTO. It must read as a real, mature inference and AI solutions provider. Argus is the mock company and agentic system that builds the cookbooks and solutions. NeoCloudz is the final company where this gets deployed.

Customer sequence: first startups and product teams buying inference, then partners and MSPs who resell the accelerators, then mid-market and enterprise operations teams once the business has maturity, support and proof.

Offer structure follows an inference provider: serverless API in Standard, Flex-Batch and Priority modes, a named model catalogue, dedicated endpoints, reserved throughput, private deployment, cookbooks, Business Solution Accelerators, Prove, migration and optimisation.

Message leads with solutions. The reason to choose this provider over Baseten, Fireworks or Together is that a customer starts from a working cookbook, proves it on their own data, and scales it as an accelerator, instead of starting from a bare endpoint.

Full portfolio shown with complete customer facing wording and a call to action on most offers. No internal status labels, no process language, no proof fragments. Brand on the page is CM Labs. Rates are gathered market rates in the mock, replaced with actuals on the live site. Call to action: request access for serverless, book a call for dedicated, accelerators and Prove. Two doors: Cookbooks and Studio. Advisor later, once benchmarked configurations exist.

## 2. Naming: Business Solution Accelerators

Oracle pattern, from https://www.oracle.com/artificial-intelligence/ai-accelerator-packs/ : family name packs platform, technology, promise and form. Individual packs name the business job in plain words, for example Enterprise knowledge chat agent and Vehicle route optimizer. Contents list repeats across the page: application, models, infrastructure, evaluation frameworks. Deployment boundary is stated: in your tenancy, under your control. No process language, no status vocabulary, no superlatives.

Recommendation: family label **Business Solution Accelerators**, shortened to Accelerators after first use. Do not use Accelerator Packs, which is Oracle product naming for the same category. Ladder: Cookbooks to run, Business Solution Accelerators to deploy, Studio to adapt and operate.

Individual names, business object then task, no model names, no internal codes:

- Document Classification and Routing
- Invoice and Document Extraction
- Customer Support Resolution
- Conversation Summary and Quality Review
- Enterprise Knowledge Search
- Code Review and Modernization

Copy rule: borrow Oracle structure, add the specificity Oracle omits. Input format, output format, model configuration, evaluation method, cost basis, deployment boundary, what is not included.

### Section copy skeleton

**Business Solution Accelerators**

Prebuilt AI solutions for specific business problems, deployed on CM Labs inference. Each accelerator arrives assembled with the application, model configuration, evaluation set, and deployment configuration for the workload. Your team tailors it to your data and systems, proves quality and cost on your own samples, and scales from serverless endpoints to dedicated capacity without changing the application.

**Document Classification and Routing.** Classify high volumes of documents, tickets, and messages into your own categories, with low confidence items routed to human review. Included: classification application and API; model configuration for serverless and batch modes; evaluation set structure and scoring report; confidence thresholds and review queue design; deployment configuration and cost controls. Call to action: Book a call.

**Invoice and Document Extraction.** Extract structured fields from invoices and business documents, validate each field against your rules, and send exceptions to review with the source document attached. Designed to complement the accounts payable and document systems you already run. Included: document intake and extraction application; vision and text model configuration; field schema, validation rules, and exception handling; evaluation set structure and accuracy report; integration points for finance and operations systems. Call to action: Book a call.

**Customer Support Resolution.** Answer customer questions from your approved knowledge base, cite the source for every answer, and hand off to your support team when confidence is low or the request needs a person. Designed to work alongside your existing support platform. Included: support application with cited answers; knowledge base indexing and retrieval configuration; handoff rules and conversation logging; evaluation set structure and quality report; deployment configuration for serverless or dedicated endpoints. Call to action: Book a call.

Closing line: Start with a cookbook to run the workload yourself, or book a call to deploy the accelerator with our team. Partners can deliver accelerators to their clients under the same evaluation and deployment standard.

## 3. Model catalogue and placeholder rates

Access date 30 December 2026. USD per 1M tokens. Gathered market rates for the mock, replaced with NeoCloudz actuals before any live site. Sources: Together AI https://docs.together.ai/docs/serverless/models , Fireworks AI https://docs.fireworks.ai/serverless/pricing , DeepInfra https://deepinfra.com/pricing , Nebius model pages, Baseten https://docs.baseten.co/deployment/resources , Groq https://console.groq.com/docs/models

| Role | Model | Context served | Modes | Standard input / output | Flex-Batch input / output |
|---|---|---:|---|---:|---:|
| Flagship reasoning | Kimi K3 | 1M | Serverless, dedicated | $3.00 / $15.00 | $1.50 / $7.50 |
| Flagship coding and agents | Kimi K3.1 Pro | 1M | Serverless, dedicated | $2.00 / $10.00 | $1.00 / $5.00 |
| Flagship reasoning | DeepSeek V4 Pro 0813 | 1M | Serverless, dedicated | $1.32 / $3.96 | $0.66 / $1.98 |
| General and coding | GLM-5.3 | 1M | Serverless, dedicated | $1.40 / $4.40 | $0.70 / $2.20 |
| Fast general, multimodal | DeepSeek V4.1 Flash | 1M | Serverless | $0.30 / $1.20 | $0.15 / $0.60 |
| Fast general | GLM-5.3 Flash | 1M | Serverless, dedicated | $0.15 / $0.50 | $0.075 / $0.25 |
| Fast coding and agents | MiniMax M3.1 Flash | 1M | Serverless, dedicated | $0.15 / $0.60 | $0.075 / $0.30 |
| Coding and vision | Qwen3.8 27B | 256K | Serverless, dedicated | $0.45 / $3.00 | $0.225 / $1.50 |
| Small vision and classification | Qwen3.5 9B | 256K | Serverless, dedicated | $0.17 / $0.25 | $0.085 / $0.125 |
| Vision and documents | Nemotron 3.5 Super VL | 256K served | Serverless, dedicated | $0.15 / $0.50 | $0.075 / $0.25 |
| Fast small text | Nemotron 3.5 Lightning 30B A3B | 256K served | Serverless, dedicated | $0.05 / $0.20 | $0.025 / $0.10 |
| Open reasoning | gpt-oss-120b | 128K | Serverless, dedicated | $0.15 / $0.60 | $0.075 / $0.30 |
| General chat | Llama 3.3 70B Instruct Turbo | 128K | Serverless, dedicated | $0.10 / $0.32 | $0.05 / $0.16 |
| Embeddings | Qwen3 Embedding 8B | 32K | Serverless, dedicated | $0.01 input | n/a |
| Rerank | Qwen3 Reranker 8B | 32K | Serverless, dedicated | $0.05 per 1M | n/a |
| Speech to text | Whisper large-v3 | Audio | Serverless, dedicated | $0.0015 per minute | $0.00075 per minute |

Mode rules for the mock: Flex-Batch at 50% of Standard, following the published Fireworks Flex rule, slower with separate model IDs. Priority at 1.25x to 1.5x Standard by model, matching checked Fireworks examples and DeepInfra 1.5x. Reserved throughput as custom quote with term commitment. Cached input prices published per model in the full rate card.

Dedicated GPU examples, mirroring Together and Baseten: L4 24GiB $1.70 per GPU-hour, A10G 24GiB $1.21, H100 80GB $5.49, H200 141GiB $7.50, B200 180GB $9.29, B300 by quote. Billing per minute per ready replica, scale to zero stops billing where offered. Idle billing and SLA boundary stated plainly, SLA terms routed to a call.

Caveats to carry into deployment: Kimi and MiniMax licences have revenue thresholds for model-as-a-service use. Llama and GLM licence terms need verification against the exact checkpoint. Served context can be shorter than native model context, publish only what NeoCloudz will serve. Passthrough models may not support zero data retention, so retention terms must not be implied uniform across the catalogue. Quantization differs by provider row, so price comparisons must name precision where it matters.

## 4. Design system

Keep Obsidian Copper. The palette is not the problem. Type ratio, weight, density and absence of product evidence are.

Findings across Baseten, Fireworks, Together, Modal, Fal, Nebius, DeepInfra, Crusoe, Oracle and AWS Bedrock:

- Mature sites use weight 400 or 500 headlines. Bold display type appears only at Nebius and DeepInfra, and both read louder for it.
- Restrained hero ratios are 2.5x to 3.75x body text at Modal, Fireworks, Oracle and AWS. Baseten and Fal run 6x to 7.5x and stay controlled through regular weight, tight tracking and disciplined pages. For a CTO facing mock, target the restrained band.
- One accent, rationed by rule. Copper fills the primary call to action, marks the active tab, and may colour one hero phrase. Nowhere else. No gradients, no glow.
- Mono is for labels, eyebrows, model IDs, prices and metadata. Never body copy.
- Mature heroes show product, code, price or proof. Abstract artwork only works when captioned as a diagram or when the product is visual.
- Pricing maturity is structure. Fireworks funnel of offers, then modes, then grouped tables is the model. Together table dump and Nebius hidden price list both read less mature.
- Carousels that hide price comparison are an immature signal. Tables and filterable grids read mature.
- Hairlines and flat colour blocks beat shadows, glass and gradient washes.
- Navigation parity for Models, Pricing and Docs beside Cookbooks and Studio, following the AWS pattern. No floating pill nav.

Specification:

- Fonts: IBM Plex Sans plus IBM Plex Mono, SIL OFL 1.1, self hosted. Weights 400, 500, 600 only. Sentence case. Headline tracking minus 0.02em. Labels mono uppercase, tracking 0.08em.
- Type scale: hero 56px desktop, 36px mobile, weight 500, line height 1.05. Page title 40/30px. Section head 32/26px. Subsection 22/20px. Card title 17px. Lead 18px. Body 16px. Table 14px with 12px mono headers, tabular numbers. Labels 11px mono. Code 13.5px mono. Buttons 14.5px weight 500, no uppercase. Hard limit: no text above 56px anywhere.
- Colour: ground #0C0A09, raised panel #161210, hairline #2A2320, text #F2EDE8, secondary #B8ABA0, copper #C2703D, copper bright #D97742 for hover and one hero phrase. Light band #F5F1EC for pricing and catalogue sections.
- Spacing: 8px base, content max width 1200px, section padding 96px desktop and 64px mobile, hero padding 72px top and 64px bottom so product evidence starts above the fold. Card radius 6px, button radius 4px, 1px hairlines, no card shadows. Homepage 7 to 9 sections, one claim and one evidence block per section.
- Hero: split layout. Left, mono eyebrow, two line headline with one copper phrase maximum, two sentence lead, Request access and Explore cookbooks, one line of specific facts. Right, one product panel with endpoint label, Standard/Flex/Priority mode switch that changes prices shown, six to eight lines of OpenAI compatible code, three model rows with context and prices, dated rate note and pricing link.
- Navigation: fixed bar, 64px, hairline bottom border. Cookbooks, Studio, Models, Pricing, Docs. Right side Sign in text link and Request access copper button. Footer four columns, Argus link under Company, no giant wordmark.
- Pricing page order: four offer cards (Serverless, Dedicated endpoints, Reserved throughput, Private deployment), mode table stating what each mode gives up, model rate table grouped by role with role and mode filters, dedicated GPU table with idle billing stated, accelerator pricing note with call to action, questions covering retention, region, support boundary, SLA scope and rate date.
- Tables on light band, 44px minimum row height, hairline dividers, no zebra, no chips, deployment modes as plain text, rate date under each table.
- Cookbook and accelerator cards: three across, hairline border, mono category label, 17px title, two lines of outcome copy, hairline, three facts in table form, text link call to action. No cover art, no icon circles, no NEW badges.

Animation, basic only. Motion discloses content or confirms an action:

- Hero fade with 8px settle, 320ms, once. Section reveal fade with 12px settle, 360ms, once, threshold 15% visible.
- Hover background and underline transitions 120ms. No scale, no lift shadow.
- Tabs, filters and mode switch crossfade 160ms. Prices update instantly, never count.
- Accordion 200ms. Code panel static, optional one time highlight sweep. Cost bars animate width 600ms once with labels visible from the start.
- Never: parallax, scroll jacking, marquee, model or pricing carousels, animated gradients, glow pulsing, particle fields, counters, typing loops, hero video, hover tilt, magnetic buttons.
- Respect prefers-reduced-motion: disable reveal and bar animation, keep instant state changes.

## 5. What approval unlocks

On approval of this package: full site copy for homepage, Cookbooks, Studio, Models and Pricing, then mock rebuild to this design system, then review against the copy rules before any builder packet. Rates and model list remain placeholders until NeoCloudz actuals replace them at deployment.
