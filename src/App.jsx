import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api.js';
import FixturesTable from './components/FixturesTable.jsx';
import ValueBets from './components/ValueBets.jsx';
import Assistant from './components/Assistant.jsx';

export default function App() {
  const [tab, setTab] = useState('fixtures');
  const [filters, setFilters] = useState({ league: '', from: '', to: '' });
  const [leagues, setLeagues] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const activePills = useMemo(() => {
    const pills = [];
    if (filters.league) pills.push(filters.league);
    if (filters.from || filters.to) pills.push(`${filters.from||'today'} → ${filters.to||'3d'}`);
    return pills;
  }, [filters]);

  useEffect(()=>{ api.leagues().then(setLeagues); },[]);

  const loadFixtures = async () => {
    const { fixtures } = await api.fixtures(filters);
    setFixtures(fixtures);
  };

  return (
    <div>
      <div className="top">
        <div style={{fontWeight:700}}>FOOTSIE100</div>
        <button className={'tab ' + (tab==='fixtures'?'active':'')} onClick={()=>setTab('fixtures')}>Fixtures</button>
        <button className={'tab ' + (tab==='value'?'active':'')} onClick={()=>setTab('value')}>Value Bets</button>
        <button className={'tab ' + (tab==='assistant'?'active':'')} onClick={()=>setTab('assistant')}>Assistant</button>
      </div>

      <div className="wrap">
        {tab==='fixtures' && (
          <div>
            <div style={{display:'flex', gap:8, marginBottom:12}}>
              <select value={filters.league} onChange={e=>setFilters(f=>({...f, league:e.target.value}))}>
                <option value="">All leagues</option>
                {leagues.map(l=>(<option key={l.key} value={l.key}>{l.name}</option>))}
              </select>
              <input type="date" value={filters.from} onChange={e=>setFilters(f=>({...f, from:e.target.value}))} />
              <input type="date" value={filters.to} onChange={e=>setFilters(f=>({...f, to:e.target.value}))} />
              <button className="btn" onClick={loadFixtures}>Load Fixtures</button>
            </div>

            <div style={{marginBottom:8}}>
              {activePills.map((p,i)=>(<span className="pill" key={i}>{p}</span>))}
              {!activePills.length && <span className="muted">No filters (defaults to next 3 days, top leagues)</span>}
            </div>

            <FixturesTable fixtures={fixtures} />
          </div>
        )}

        {tab==='value' && <ValueBets />}

        {tab==='assistant' && <Assistant />}
      </div>
    </div>
  );
}
