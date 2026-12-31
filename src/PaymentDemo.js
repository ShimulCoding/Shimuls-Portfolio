import React, { useState } from 'react';

const KEYS = ['7F3A', 'C41E', '09BD', 'E852', '3A6F'];

export default function PaymentDemo() {
  const [requests, setRequests] = useState([0, 0, 0]);
  const payment = requests[requests.length - 1];
  const saved = new Set(requests).size;
  const show = requests.slice(-6);
  const firstShown = requests.length - show.length;

  return (
    <div className="payment">
      <div className="demo-side">
        <p>Someone on a slow connection presses the button again. Each payment carries its own key, so the repeat is recognised and nothing is saved twice. This is a simplified picture of the idea.</p>
        <div className="buttons">
          <button type="button" onClick={() => setRequests((r) => [...r, payment])}>Send the same payment again</button>
          <button type="button" onClick={() => setRequests((r) => [...r, payment + 1])}>Send a new payment</button>
        </div>
      </div>
      <div className="ledger" aria-live="polite">
        <p className="totals"><strong>{requests.length}</strong> requests received, <strong>{saved}</strong> {saved === 1 ? 'entry' : 'entries'} saved</p>
        <ol start={firstShown + 1}>
          {show.map((p, i) => {
            const index = firstShown + i;
            const isNew = requests.indexOf(p) === index;
            return (
              <li key={index} className={isNew ? 'is-new' : 'is-repeat'}>
                <span>Payment key {KEYS[p % KEYS.length]}</span>
                <span>{isNew ? 'Saved' : 'Repeat, not saved'}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
