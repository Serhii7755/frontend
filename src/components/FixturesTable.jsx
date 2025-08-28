import React, { useState } from 'react';
import { api } from '../api.js';

export default function FixturesTable({ fixtures }) {
  const [drawer, setDrawer] = useState(null);

  const viewOdds = async (f) => {
    const data = await api.odds(f.id);
    setDrawer({ fixture: f, data });
  };

  return (
    <div>
      <table>
        <thead><tr><th>Kickoff</th><th>Fixture</th><th>xG (H–A)</th><th></th></tr></thead>
        <tbody>
          {fixtures.map(f => (
            <tr key={f.id}>
              <td>{new Date(f.commence_time).toLocaleString()}</td>
              <td>{f.home} vs {f.away}</td>
              <td>{f.xgHome.toFixed(2)} — {f.xgAway.toFixed(2)}</td>
              <td><button className="btn" onClick={()=>viewOdds(f)}>View odds</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {drawer && (
        <>
          <div className="overlay" onClick={()=>setDrawer(null)}></div>
          <div className="drawer">
            <h3 style={{marginTop:0}}>Markets</h3>
            <div className="muted" style={{marginBottom:8}}>{drawer.fixture.home} vs {drawer.fixture.away}</div>
            {(drawer.data.bookmakers||[]).map(b => (
              <div key={b.key} style={{marginBottom:10}}>
                <div style={{fontWeight:600}}>{b.title || b.key}</div>
                {(b.markets||[]).map(m => (
                  <div key={m.key} className="muted">
                    {m.key}: {(m.outcomes||[]).map(o => `${o.name}:${o.price}`).join(' | ')}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
