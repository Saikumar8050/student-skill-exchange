import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function JobRecommendations() {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/jobs/recommendations').then(res => setRecs(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Analyzing your profile and learning progress...</p>;

  return (
    <>
      <div className="topbar"><h1>Job Recommendations</h1></div>
      <div style={{ marginBottom: 12 }}>
        <Link to="/jobs" className="btn small secondary" style={{ marginRight: 8 }}>Browse All Jobs</Link>
        <Link to="/jobs/saved" className="btn small secondary">Saved Jobs</Link>
      </div>
      <p style={{ color: '#6b7280', marginTop: -8 }}>
        Based on your skills, learning progress, education and career goal — this is a rule-based match, not a black box.
      </p>

      {recs.length === 0 && <p className="empty-state">No jobs available yet. Check back soon.</p>}

      {recs.map(({ job, score, matchedSkills, missingSkills, reason }, i) => (
        <div className="card" key={job._id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, margin: '0 0 2px' }}>{i + 1}. {job.title}</p>
              <p style={{ margin: '0 0 6px', color: '#6b7280', fontSize: 13 }}>{job.company} · {job.location}</p>
              <p style={{ fontSize: 13, margin: '0 0 6px' }}>{reason}</p>
              <div>
                {matchedSkills.map(s => <span key={s} className="badge green">✓ {s}</span>)}
                {missingSkills.slice(0, 3).map(s => <span key={s} className="badge red">✗ {s}</span>)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="match-score">{score}%</p>
              <Link to={`/jobs/${job._id}`} className="btn small">View Job</Link>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
