import React from 'react';

const FIRST = 2018;
const LAST = 2027;
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);

export default function Timeline({ groups }) {
  return (
    <div className="timeline">
      <div className="years" aria-hidden="true">
        {YEARS.map((y) => <span key={y}>{y}</span>)}
      </div>
      {groups.map((g) => (
        <section key={g.heading} className={`ink-${g.ink}`}>
          <h3>{g.heading}</h3>
          <ul>
            {g.rows.map((r) => (
              <li key={r.title + r.from}>
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.when}. {r.text}</p>
                </div>
                <div className="track" aria-hidden="true">
                  <span className="bar" style={{ gridColumn: `${r.from - FIRST + 1} / ${(r.to || r.from) - FIRST + 2}` }} />
                  {r.expected && <span className="bar expected" style={{ gridColumn: `${r.expected - FIRST + 1} / ${r.expected - FIRST + 2}` }} />}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
