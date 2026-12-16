// The eight cookbooks (PRD v1.0.3 §6, research-report order).
//
// Card rules (REQ-GAL-003/004, B-09):
// - `measured` holds figures copied from a run record and nothing else. While it is
//   null the card shows "Recorded runs pending" and no figures.
// - Research volume estimates are never shown on cards.
// - `passMarks` are G1 targets (PROPOSED-PO), shown on the detail panel as targets,
//   never as results.
// - `model` names the model under test; placeholders from the Gallery Reference are
//   not used (REQ-GAL-011).

export const cookbooks = [
  {
    id: 'cb-01',
    n: 1,
    title: 'Batch classification and enrichment',
    category: 'Batch',
    blurb:
      'Label and enrich thousands of feedback records, tickets or reviews: topic, sentiment, priority, a one-line summary and a suggested action, with doubtful items routed to review.',
    bestFor: 'Ops and product teams sitting on a backlog of unstructured text.',
    unit: '1,000 records',
    launchSet: true,
    model: 'gpt-oss-120b',
    interactive: false,
    inside: [
      'Batch runner with checkpoint and resume',
      'Schema validation with a repair loop',
      'Exception file for low-confidence items',
      'Eval harness with a different-family judge',
      'Cost report per item and per run',
    ],
    sample: 'Synthetic customer feedback for a fictional B2B SaaS startup',
    passMarks: [
      ['Topic accuracy', '≥ 90%'],
      ['Sentiment accuracy', '≥ 90%'],
      ['Priority accuracy', '≥ 85%'],
      ['Schema-valid outputs', '100%'],
      ['Exceptions', '≤ 10%'],
      ['Judge score, summary and action', '≥ 4.0 / 5'],
    ],
    measured: null,
  },
  {
    id: 'cb-02',
    n: 2,
    title: 'Document extraction to JSON',
    category: 'Documents',
    blurb:
      'Turn supplier invoices into validated JSON, check the arithmetic and duplicates, route doubtful invoices to a person and propose ledger entries.',
    bestFor: 'SMB finance teams keying invoices into an accounting system by hand.',
    unit: '1,000 invoices',
    launchSet: true,
    model: 'gpt-oss-120b',
    modelNote: 'Text mode. Image mode uses a vision model named once measured.',
    interactive: false,
    inside: [
      'Text-layer PDF parsing, run locally',
      'Field-level confidence and validation checks',
      'Review queue and exception file',
      'Proposed journal entries for a mock accounting API',
      'Cost per invoice and per 1,000',
    ],
    sample: 'Synthetic invoices from 20 fictional suppliers',
    passMarks: [
      ['Header fields exact match', '≥ 95%'],
      ['Line items F1', '≥ 90%'],
      ['Auto-approval precision', '≥ 99%'],
      ['Planted defects caught', '100%'],
      ['Duplicates detected', '100%'],
      ['GL account, top-1', '≥ 80%'],
    ],
    measured: null,
  },
  {
    id: 'cb-03',
    n: 3,
    title: 'Support triage and grounded replies',
    category: 'Support',
    blurb:
      'Triage each ticket, retrieve the right help-centre articles and draft a cited reply for an agent to send. Sensitive or unanswerable tickets go straight to a person.',
    bestFor: 'Small support teams answering the same questions from a help centre.',
    unit: '1,000 tickets',
    launchSet: false,
    model: 'gpt-oss-120b',
    modelNote: 'Embeddings run outside the endpoint.',
    interactive: true,
    inside: [
      'Help-centre index with a local embedding model',
      'Triage on the CB-01 label set',
      'Grounded drafts with citations',
      'Handoff rules for sensitive topics',
      'Cost and time per ticket',
    ],
    sample: 'Synthetic help centre of about 150 articles and synthetic tickets',
    passMarks: [
      ['Retrieval, gold article in top 5', '≥ 90%'],
      ['Grounded statements', '≥ 95%'],
      ['Answer quality (judge)', '≥ 4.0 / 5'],
      ['Sensitive tickets handed off', '100%'],
      ['Unnecessary handoffs', '≤ 15%'],
      ['Unsupported promises', '0'],
    ],
    measured: null,
  },
  {
    id: 'cb-04',
    n: 4,
    title: 'Catalogue enrichment',
    category: 'Batch',
    blurb:
      'Fill gaps in product catalogues: attributes, categories and clean descriptions, generated in bulk and validated against your schema.',
    bestFor: 'E-commerce and marketplace teams with thin product data.',
    unit: '1,000 products',
    launchSet: false,
    model: null,
    interactive: false,
    inside: ['Sample code; one-pager in progress'],
    passMarks: [],
    measured: null,
  },
  {
    id: 'cb-05',
    n: 5,
    title: 'Meeting and call transcripts to CRM',
    category: 'Documents',
    blurb:
      'Turn call transcripts into structured CRM updates: contacts, next steps and deal signals, proposed for a person to apply.',
    bestFor: 'Sales and success teams logging calls by hand.',
    unit: '1,000 transcripts',
    launchSet: false,
    model: null,
    interactive: false,
    inside: ['Sample code; one-pager in progress'],
    passMarks: [],
    measured: null,
  },
  {
    id: 'cb-06',
    n: 6,
    title: 'PR and code review',
    category: 'Engineering',
    blurb:
      'A first-pass review on every pull request: anchored comments on bugs and security issues, and a person approves which ones get posted.',
    bestFor: 'Engineering teams of 5 to 50 who want review coverage without per-seat pricing.',
    unit: 'pull request',
    launchSet: true,
    model: 'gpt-oss-120b',
    interactive: true,
    inside: [
      'Diff splitting by file and hunk, nothing silently truncated',
      'Comments anchored to lines in the head revision',
      'Approval file; only approved comments are posted',
      'Recall and precision eval on planted defects',
      'Cost and wall-clock time per PR',
    ],
    sample: 'Synthetic PRs on a written-for-purpose Python service',
    passMarks: [
      ['Recall, high-severity defects', '≥ 85%'],
      ['Recall, all defects', '≥ 70%'],
      ['Comment precision', '≥ 60%'],
      ['High-severity noise per clean PR', '≤ 0.1'],
      ['Comments anchored to real lines', '100%'],
      ['Posted without approval', '0'],
    ],
    measured: null,
  },
  {
    id: 'cb-07',
    n: 7,
    title: 'LLM-as-judge evaluation',
    category: 'Engineering',
    blurb:
      'Score model outputs at scale with a calibrated judge from a different model family, so quality is measured, not guessed.',
    bestFor: 'Teams shipping LLM features who need repeatable quality checks.',
    unit: '1,000 judgements',
    launchSet: false,
    model: null,
    interactive: false,
    inside: ['Sample code; one-pager in progress'],
    passMarks: [],
    measured: null,
  },
  {
    id: 'cb-08',
    n: 8,
    title: 'Content moderation with human review',
    category: 'Support',
    blurb:
      'Flag user-generated content against a written policy and route borderline items to a human reviewer.',
    bestFor: 'Community and marketplace platforms.',
    unit: '1,000 items',
    launchSet: false,
    held: 'Held until a safeguard model is hosted',
    model: null,
    interactive: false,
    inside: ['Sample code; held until a safeguard model is hosted'],
    passMarks: [],
    measured: null,
  },
];

// Shape of `measured`, filled only from a run record (REQ-CHS-090/091):
// {
//   runRecord: 'cb-01/golden-v1/2027-01-08T10:00Z',  // id of the replayable run record
//   measuredOn: 'argus-gw via DeepInfra',            // endpoint and serving provider
//   accuracy: { label: 'Topic accuracy', value: '93.1%' },
//   throughput: '1,850 records / min',
//   latency: null,                                     // interactive cookbooks only
//   tokensPerUnit: { inputTokens: 412000, outputTokens: 168000 },  // per `unit`
// }
// Cost per unit is computed from tokensPerUnit and the pricing snapshot, never typed in.
