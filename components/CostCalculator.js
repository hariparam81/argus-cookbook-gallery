'use client';
import { useState } from 'react';
import { pricingLabel, unitCost } from '../data/pricing';

// Arithmetic on the visitor's own token counts and the provisional snapshot.
// It is an estimator, not a measured figure.
export default function CostCalculator() {
  const [inTok, setIn] = useState(400);
  const [outTok, setOut] = useState(200);
  const [items, setItems] = useState(1000);
  const cost = unitCost({ inputTokens: inTok * items, outputTokens: outTok * items });
  const num = (f) => (e) => f(Math.max(0, Number(e.target.value) || 0));
  return (
    <div className="panel">
      <h3>Estimate a job</h3>
      <div className="calc">
        <label>Input tokens per item<input id="calc-in" type="number" inputMode="numeric" value={inTok} onChange={num(setIn)} /></label>
        <label>Output tokens per item<input id="calc-out" type="number" inputMode="numeric" value={outTok} onChange={num(setOut)} /></label>
        <label>Items<input id="calc-items" type="number" inputMode="numeric" value={items} onChange={num(setItems)} /></label>
      </div>
      <div>
        <div className="result">${cost < 1 ? cost.toFixed(4) : cost.toFixed(2)}</div>
        <p className="tiny">Your inputs × NeoCloudz Token Factory rates ({pricingLabel().toLowerCase()}). Reasoning tokens bill as output. An estimate, not a measured result.</p>
      </div>
    </div>
  );
}
