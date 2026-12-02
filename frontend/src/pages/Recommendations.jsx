import { useEffect, useState } from 'react';
import api from '../services/api';
import StarRating from '../components/StarRating';
import RequestModal from '../components/RequestModal';

export default function Recommendations() {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState(null);

  useEffect(() => {
    api.get('/matching/recommendations').then(res => setRecs(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Finding your best matches...</p>;

  return (
    <>
      <div className="topbar"><h1>Recommended For You</h1></div>
      {recs.length === 0 && <p className="empty-state">No matches yet. Add skills you can teach and want to learn to get recommendations.</p>}
      {recs.map((r, i) => (
        <div className="card" key={r.user._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ fontWeight: 600, marginBottom: 2 }}>{i + 1}. {r.user.name} <span style={{ fontWeight: 400, color: '#6b7280', fontSize: 13 }}>@{r.user.username}</span></p>
            <p style={{ margin: '4px 0', fontSize: 13 }}>
              Can teach you: {r.theyTeachYouWant.length ? r.theyTeachYouWant.join(', ') : '—'}
              {r.youTeachTheyWant.length > 0 && <> &nbsp;|&nbsp; Wants to learn from you: {r.youTeachTheyWant.join(', ')}</>}
            </p>
            <StarRating value={r.user.ratingAvg} count={r.user.ratingCount} />
          </div>
          <div style={{ textAlign: 'right' }}>
            <p className="match-score">{r.matchScore}% Match</p>
            <button className="btn small" onClick={() => setTarget(r.user)}>Send Request</button>
          </div>
        </div>
      ))}
      {target && <RequestModal receiver={target} onClose={() => setTarget(null)} />}
    </>
  );
}
