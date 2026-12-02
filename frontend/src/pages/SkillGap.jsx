import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function SkillGap() {
  const navigate = useNavigate();
  const [meta, setMeta] = useState(null);
  const [role, setRole] = useState('');
  const [result, setResult] = useState(null);
  const [recs, setRecs] = useState([]);
  const [starting, setStarting] = useState(false);

  useEffect(() => { api.get('/users/meta').then(res => setMeta(res.data)); }, []);

  const analyze = async (r) => {
    setRole(r);
    const res = await api.get('/users/skill-gap', { params: { role: r } });
    setResult(res.data);
    if (res.data.gaps.length) {
      const recRes = await api.get('/matching/recommendations');
      const relevant = recRes.data.filter(rec =>
        rec.user.skillsTeach.some(s => res.data.gaps.map(g => g.toLowerCase()).includes(s.name.toLowerCase()))
      ).slice(0, 3);
      setRecs(relevant);
    } else {
      setRecs([]);
    }
  };

  const startLearning = async () => {
    if (!result?.matchingPath) return;
    setStarting(true);
    try {
      await api.post(`/learning/start/${result.matchingPath._id}`);
      navigate(`/learning/${result.matchingPath._id}`);
    } finally {
      setStarting(false);
    }
  };

  if (!meta) return <p>Loading...</p>;

  return (
    <>
      <div className="topbar"><h1>Skill Gap Analysis</h1></div>
      <div className="card">
        <p className="card-title">Choose a target role</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Object.keys(meta.ROLE_REQUIREMENTS).map(r => (
            <button key={r} className={`btn small ${role === r ? '' : 'secondary'}`} onClick={() => analyze(r)}>{r}</button>
          ))}
        </div>
      </div>

      {result && (
        <div className="card">
          <p className="card-title">Required skills for {result.role}</p>
          <table>
            <thead><tr><th>Skill</th><th>Status</th></tr></thead>
            <tbody>
              {result.breakdown.map(b => (
                <tr key={b.skill}>
                  <td>{b.skill}</td>
                  <td>{b.have ? <span className="badge green">✓ You have this</span> : <span className="badge red">✗ Gap</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {result && result.matchingPath && result.gaps.length > 0 && (
        <div className="card" style={{ borderColor: 'var(--primary)' }}>
          <p className="card-title">📚 Personalized Learning Path Available</p>
          <p style={{ marginTop: -4 }}>We built a step-by-step path covering exactly these gaps: <b>{result.matchingPath.title}</b></p>
          <button className="btn" onClick={startLearning} disabled={starting}>{starting ? 'Starting...' : 'Start Learning Path'}</button>
        </div>
      )}

      {result && result.gaps.length > 0 && (
        <div className="card">
          <p className="card-title">Recommended Mentors for Your Gaps</p>
          {recs.length === 0 && <p className="empty-state">No matching mentors found yet for these gap skills.</p>}
          {recs.map(r => (
            <div key={r.user._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span>{r.user.name} — teaches {r.theyTeachYouWant.join(', ')}</span>
              <span className="match-score">{r.matchScore}% Match</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
