# Eval report

Run `20261218T231506Z-121d63` on `local-mock`, golden set `gs-cb01-v0.1` (provisional), 300 items: 198 results, 102 exceptions.

**Not an acceptance run:** mock endpoint (development only); golden set gs-cb01-v0.1 is provisional; not started as a measured run.

| # | Criterion | Measured | Pass mark | Verdict |
|---|---|---|---|---|
| AC-01 | Topic accuracy (exact match, items not exception-routed) | 82.3% | >= 90% | fail |
| AC-02 | Sentiment accuracy | 58.6% | >= 90% | fail |
| AC-03 | Priority accuracy | 80.8% | >= 85% | fail |
| AC-04 | Schema-valid outputs in the results file | 100.0% | 100%; every failure repaired or exception-routed | pass |
| AC-05 | Exception rate (confidence below threshold or unrepairable) | 34.0% | <= 10% | fail |
| AC-06 | Enrichment quality (judge on >= 50-row subset; judge agrees with human calibration) | n/a | mean >= 4.0/5; agreement >= 80% | not_assessed (judge not configured: needs a pinned judge model from a different family and the human calibration scores for the 60 judge_subset rows (pending)) |
| AC-07 | Resume: killed mid-run and restarted | n/a | zero items processed twice; identical output | not_assessed (assessed by the resume test (make resume-test / tests/test_resume.py), not by a single run) |
| AC-08 | Cost report reconciles with the gateway usage log | n/a | exact token match | not_assessed (needs the gateway's spend log for this run; run `cb01 reconcile` with it) |
| AC-09 | Card renders from measured figures only | n/a | no modelled number on the card | not_assessed (assessed by `cb01 card` (refuses runs without a complete record) and its tests) |
| AC-10 | Clean checkout | n/a | README run passes on a fresh machine | not_assessed (verified by Veritas on a fresh machine) |

Diagnostics:
- Topic accuracy on ambiguous rows: 63.2% (19 rows)
- Topic accuracy counting the alternative topic: 84.9%

Pass/fail on the one-pager is owned by Veritas (TEST-CB01). These verdicts are this harness's reading.
