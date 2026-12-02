import { useEffect, useState } from 'react';
import api from '../services/api';
import StarRating from '../components/StarRating';
import RequestModal from '../components/RequestModal';

export default function Search() {
  const [meta, setMeta] = useState(null);
  const [filters, setFilters] = useState({ skill: '', category: '', level: '', availability: '' });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [target, setTarget] = useState(null);

  useEffect(() => { api.get('/users/meta').then(res => setMeta(res.data)); }, []);

  const search = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const params = {};
      Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });
      const res = await api.get('/users/search', { params });
      setResults(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (!meta) return <p>Loading...</p>;

  return (
    <>
      <div className="topbar"><h1>Search Students</h1></div>
      <form className="card" onSubmit={search}>
        <div className="grid-2">
          <div><label>Skill</label><input value={filters.skill} onChange={e => setFilters({ ...filters, skill: e.target.value })} placeholder="e.g. Python" /></div>
          <div>
            <label>Category</label>
            <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
              <option value="">Any</option>
              {Object.keys(meta.SKILL_CATEGORIES).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid-2">
          <div>
            <label>Level</label>
            <select value={filters.level} onChange={e => setFilters({ ...filters, level: e.target.value })}>
              <option value="">Any</option>
              {meta.EXPERIENCE_LEVELS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label>Availability</label>
            <select value={filters.availability} onChange={e => setFilters({ ...filters, availability: e.target.value })}>
              <option value="">Any</option>
              {meta.AVAILABILITY_SLOTS.map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>
        <button className="btn" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
      </form>

      {results.map(u => (
        <div className="card" key={u._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ fontWeight: 600, marginBottom: 2 }}>{u.name} <span style={{ fontWeight: 400, color: '#6b7280', fontSize: 13 }}>@{u.username}</span></p>
            <p style={{ margin: '4px 0' }}>{u.skillsTeach.map(s => <span key={s.name} className="badge blue">{s.name} · {s.level}</span>)}</p>
            <StarRating value={u.ratingAvg} count={u.ratingCount} />
          </div>
          <button className="btn small" onClick={() => setTarget(u)}>Send Request</button>
        </div>
      ))}
      {results.length === 0 && <p className="empty-state">Search for students by skill, category, level or availability.</p>}

      {target && <RequestModal receiver={target} onClose={() => setTarget(null)} />}
    </>
  );
}
