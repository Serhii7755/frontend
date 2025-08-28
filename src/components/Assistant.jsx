import React, { useState } from 'react';
import { api } from '../api.js';

export default function Assistant() {
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState('give me 6 games across Europe this Saturday that will be over 2.5 goals and EV');

  const ask = async () => {
    const res = await api.assistant(query);
    setRows(res.items || res.picks || []);
  };

  return (
    <div>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input style={{flex:1}} value={query} onChange={e=>setQuery(e.target.value)} />
        <button className="btn" onClick={ask}>Ask</button>
        <button className="btn" onClick={()=>api.s_over25({date:'saturday', limit:6}).then(d=>setRows(d.items))}>6 x O2.5 Saturday</button>
        <button className="btn" onClick={()=>api.s_under15({limit:5}).then(d=>setRows(d.items))}>Top 5 U1.5 UK</button>
        <button className="btn" onClick={()=>api.s_bttsWin({limit:10}).then(d=>setRows(d.items))}>Top 10 BTTS&Win</button>
        <button className="btn" onClick={()=>api.recommend({bankroll:2000, risk:'medium'}).then(setRows)}>Stake rec</button>
      </div>
      <pre>{JSON.stringify(rows, null, 2)}</pre>
    </div>
  );
}
