'use client';
import { useEffect, useState } from 'react';
import { cookbooks } from '../data/cookbooks';
import { pricingLabel, unitCost } from '../data/pricing';
import { bookCallHref } from '../data/site';
import ReplayPlayer from './ReplayPlayer';
import cb01Replay from '../fixtures/replays/cb-01.mock.json';
import cb01Mock from '../fixtures/runs/cb-01-mock.json';

const replays = { 'cb-01': cb01Replay };
// Recorded mock runs: zero-spend runs against a local mock endpoint. Shown as MOCK, never as measured.
const mockRuns = { 'cb-01': cb01Mock };
const verdictText = { pass: 'pass', fail: 'below target', not_assessed: 'not assessed' };
const cats = ['All', ...Array.from(new Set(cookbooks.map((c) => c.category)))];

function MockMetrics({ run }) {
  return (
    <div className="mock">
      <div className="mock-head">
        <span className="badge mock-stamp">MOCK RUN</span>
        <span className="tiny">No live inference. Provisional GS-CB01 v0.1 synthetic dataset. Costs ESTIMATED. Not formal acceptance or G4.</span>
      </div>
      <div className="metrics">
        {run.figures.map(([k, v, verdict]) => (
          <div className="metric has" key={k}>
            <span>{k}</span>
            <b>{v ?? 'Not assessed'}</b>
            {v != null && <em className={`verdict ${verdict}`}>{verdictText[verdict] || verdict}</em>}
          </div>
        ))}
      </div>
      <p className="pending">
        Recorded on a local keyword-rule mock endpoint: {run.items} examples processed, {run.results} classified, {run.exceptionsRouted} exceptions, golden set {run.goldenSet}. These figures test the pipeline, not a model. Run cost ${run.estimatedRunCost.toFixed(6)} ESTIMATED from mock token counts at {run.pricing}. Run <code>{run.runId}</code>, commit <code>{run.repoCommit.slice(0, 7)}</code>.
      </p>
      <p className="pending">Not shown: {run.notShown}</p>
    </div>
  );
}

function Metrics({ c }) {
  const m = c.measured;
  if (!m && mockRuns[c.id]) return <MockMetrics run={mockRuns[c.id]} />;
  const rows = [
    ['Accuracy', m?.accuracy ? `${m.accuracy.value} ${m.accuracy.label.toLowerCase()}` : null],
    ['Throughput', m?.throughput],
    ...(c.interactive ? [['Latency', m?.latency]] : []),
    [`Cost per ${c.unit}`, m?.tokensPerUnit ? `$${unitCost(m.tokensPerUnit).toFixed(4)}` : null],
  ];
  return (
    <>
      <div className="metrics">
        {rows.map(([k, v]) => (
          <div className={`metric${v ? ' has' : ''}`} key={k}>
            <span>{k}</span>
            <b>{v || 'Not yet run'}</b>
          </div>
        ))}
      </div>
      <p className="pending">
        {m
          ? `Measured on ${m.measuredOn}. ${pricingLabel()}. Run ${m.runRecord}.`
          : c.held || 'Planned. No run recorded yet. Costs for planned cookbooks are estimates from the estimator below; figures appear here only from a recorded run.'}
      </p>
    </>
  );
}

function status(c) {
  if (c.measured) return <span className="badge launch">Measured</span>;
  if (mockRuns[c.id]) return <span className="badge mock-stamp">Recorded mock run</span>;
  if (c.held) return <span className="badge held">Held</span>;
  return <span className="badge">{c.launchSet ? 'Planned · launch set' : 'Planned'}</span>;
}

export default function Gallery() {
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);

  // A cookbook can be linked directly as #cb-01 and so on.
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      if (cookbooks.some((c) => c.id === h)) { setOpen(h); setCat('All'); }
    };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);

  function toggle(id) {
    const next = open === id ? null : id;
    setOpen(next);
    history.replaceState(null, '', next ? `#${next}` : '#cookbooks');
  }

  const list = cookbooks.filter((c) => cat === 'All' || c.category === cat);
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by use case">
        {cats.map((c) => (
          <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((c) => {
          const isOpen = open === c.id;
          return (
            <article key={c.id} id={c.id} className={`card${isOpen ? ' open' : ''}`}>
              <div className="card-top">
                <span className="num">CB-0{c.n} · {c.category}</span>
                {status(c)}
              </div>
              <h3>{c.title}</h3>
              <p className="blurb">{c.blurb}</p>
              <p className="tiny">Model under test: {c.model || 'named once measured'}{c.modelNote ? `. ${c.modelNote}` : ''}{!c.measured && mockRuns[c.id] ? '. Not called in the mock run.' : ''}</p>
              <Metrics c={c} />
              {isOpen && (
                <div className="detail">
                  <div>
                    <h4>What's inside</h4>
                    <ul>{c.inside.map((x) => <li key={x}>{x}</li>)}</ul>
                    <p className="small muted" style={{ marginTop: 14 }}><b style={{ color: 'var(--ink)' }}>Best for:</b> {c.bestFor}</p>
                    {c.sample && <p className="tiny" style={{ marginTop: 8 }}>Sample data: {c.sample}. Synthetic, no real personal data.</p>}
                  </div>
                  {c.passMarks.length > 0 && (
                    <div>
                      <h4>Pass marks it must meet</h4>
                      <table>
                        <thead><tr><th>Check</th><th>Target</th></tr></thead>
                        <tbody>{c.passMarks.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody>
                      </table>
                      <p className="tiny" style={{ marginTop: 8 }}>Targets, not results. Verified independently before launch.</p>
                    </div>
                  )}
                  <div>
                    <h4>Demo</h4>
                    <ReplayPlayer replay={replays[c.id]} />
                  </div>
                </div>
              )}
              <div className="card-actions">
                <button className="btn btn-ghost" aria-expanded={isOpen} onClick={() => toggle(c.id)}>
                  {isOpen ? 'Close' : "What's inside"}
                </button>
                <a className="btn btn-primary" href={bookCallHref(c.id)} data-cookbook={c.id}>Book a call</a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
