import axios from 'axios';
const base = 'http://localhost:3000/api';

export const api = {
  leagues: () => axios.get(base + '/leagues').then(r => r.data),
  fixtures: (params={}) => axios.get(base + '/fixtures', { params }).then(r => r.data),
  odds: (eventId) => axios.get(base + '/odds', { params: { eventId, markets: 'h2h,over_under,btts' } }).then(r => r.data),
  valueBets: (body) => axios.post(base + '/value-bets', body).then(r => r.data),
  s_over25: (q) => axios.get(base + '/search/over25', { params: q }).then(r => r.data),
  s_under15: (q) => axios.get(base + '/search/under15', { params: q }).then(r => r.data),
  s_bttsWin: (q) => axios.get(base + '/search/btts-win', { params: q }).then(r => r.data),
  recommend: (q) => axios.get(base + '/recommend/stake', { params: q }).then(r => r.data),
  assistant: (query) => axios.post(base + '/assistant', { query }).then(r => r.data),
};
