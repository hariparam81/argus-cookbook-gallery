'use client';
import { useEffect, useState } from 'react';
import { cookbooks } from '../data/cookbooks';
import { pricingLabel, unitCost } from '../data/pricing';
import { bookCallHref } from '../data/site';
import ReplayPlayer from './ReplayPlayer';
import cb01Replay from '../fixtures/replays/cb-01.placeholder.json';

const replays = { 'cb-01': cb01Replay };
const cats = ['All', ...Array.from(new Set(cookbooks.map((c) => c.category)))];

function Metrics({ c }) {
  const m = c.measured;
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
            <b>{v || 'Pending'}</b>
          </div>
        ))}
      </div>
      <p className="pending">
        {m
          ? `Measured on ${m.measuredOn}. ${pricingLabel()}. Run ${m.runRecord}.`
          : c.held || 'Recorded runs pending. Figures appear only from a measured run.'}
      </p>
    </>
  );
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
                {c.held ? <span className="badge held">Held</span>
                  : c.launchSet ? <span className="badge launch">Proposed launch set</span>
                  : <span className="badge">Sample code</span>}
              </div>
              <h3>{c.title}</h3>
              <p className="blurb">{c.blurb}</p>
              <p className="tiny">Model under test: {c.model || 'named once measured'}{c.modelNote ? `. ${c.modelNote}` : ''}</p>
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
