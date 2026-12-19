'use client';
import { useEffect, useRef, useState } from 'react';

// Replays a recorded run (REQ-GAL-005, REQ-CHS-091). No demo calls a live endpoint.
// While a cookbook has no recorded run, the player only runs a fixture that is
// flagged on screen as a placeholder: it shows how a replay will look and is not a result.
export default function ReplayPlayer({ replay }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const t = useRef(null);
  const steps = replay?.steps || [];

  useEffect(() => {
    if (!playing) return;
    if (i >= steps.length) { setPlaying(false); return; }
    t.current = setTimeout(() => setI((x) => x + 1), 700);
    return () => clearTimeout(t.current);
  }, [playing, i, steps.length]);

  if (!replay) {
    return (
      <div className="replay">
        <span className="replay-flag">No recorded run yet</span>
        <p className="small muted">The demo replays a recorded run once one exists. Nothing on this page calls a live model.</p>
      </div>
    );
  }

  return (
    <div className="replay">
      {replay.mock && <span className="replay-flag">{replay.note}</span>}
      {replay.placeholder && (
        <span className="replay-flag">Placeholder fixture: shows the replay format only. No model was called and nothing here is a result.</span>
      )}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn btn-primary copy" onClick={() => { if (i >= steps.length) setI(0); setPlaying(!playing); }}>
          {playing ? 'Pause' : i >= steps.length && i > 0 ? 'Replay again' : 'Play replay'}
        </button>
        <button className="btn btn-ghost copy" onClick={() => { setPlaying(false); setI(0); }}>Reset</button>
        <span className="tiny" style={{ alignSelf: 'center' }}>{Math.min(i, steps.length)} of {steps.length} steps</span>
      </div>
      <div className="replay-log" aria-live="polite">
        {steps.slice(0, i).map((s, k) => (
          <div className="row" key={k}><b>{s.stage}</b> {s.text}</div>
        ))}
      </div>
    </div>
  );
}
