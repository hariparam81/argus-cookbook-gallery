'use client';
import { useState } from 'react';
import { pricing, pricingLabel, unitCost } from '../data/pricing';

// Arithmetic on the visitor's own token counts and the provisional snapshot.
// It is an estimator, not a measured figure.
export default function CostCalculator() {
  const [inTok, setIn] = useState(400);
  const [outTok, setOut] = useState(200);
  const [items, setItems] = useState(1000);
  const [prov, setProv] = useState(pricing.cardProvider);
  const cost = unitCost({ inputTokens: inTok * items, outputTokens: outTok * items }, prov);
  const num = (f) => (e) => f(Math.max(0, Number(e.target.value) || 0));
  return (
    <div className="panel">
      <h3>Estimate a job</h3>
      <div className="calc">
        <label>Input tokens per item<input id="calc-in" type="number" inputMode="numeric" value={inTok} onChange={num(setIn)} /></label>
        <label>Output tokens per item<input id="calc-out" type="number" inputMode="numeric" value={outTok} onChange={num(setOut)} /></label>
        <label>Items<input id="calc-items" type="number" inputMode="numeric" value={items} onChange={num(setItems)} /></label>
        <label>Rates<select id="calc-prov" value={prov} onChange={(e) => setProv(e.target.value)}>
          {pricing.providers.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select></label>
      </div>
      <div>
        <div className="result">${cost < 1 ? cost.toFixed(4) : cost.toFixed(2)}</div>
        <p className="tiny">Your inputs × {pricingLabel(prov).toLowerCase()}. Reasoning tokens bill as output. An estimate, not a measured result.</p>
      </div>
    </div>
  );
}
