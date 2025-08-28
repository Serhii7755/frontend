import React, { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function ValueBets() {
  const [rows, setRows] = useState([]);
  const [threshold, setThreshold] = useState(0.05);

  const runScan = async () => {
    const data = await api.valueBets({ threshold });
    setRows(data);
  };

  useEffect(()=>{ runScan(); },[]);

  return (
    <div>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input type="number" step="0.01" value={threshold} onChange={e=>setThreshold(parseFloat(e.target.value||'0'))} />
        <button className="btn" onClick={runScan}>Scan value bets</button>
      </div>

      <table>
        <thead>
          <tr><th>Fixture</th><th>Kickoff</th><th>Market</th><th>Prob</th><th>Fair</th><th>Best</th><th>Edge</th></tr>
        </thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={r.fixtureId + '-' + r.market + '-' + i}>
              <td>{r.fixture}</td>
              <td>{new Date(r.kickoff).toLocaleString()}</td>
              <td>{r.market}</td>
              <td>{(r.prob*100).toFixed(1)}%</td>
              <td>{r.fair?.toFixed(2)}</td>
              <td>{r.bestBookmaker} {r.bestOdds ? r.bestOdds.toFixed(2) : '-'}</td>
              <td className={(r.edge||0)>0 ? 'green' : 'red'}>{((r.edge||0)*100).toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
