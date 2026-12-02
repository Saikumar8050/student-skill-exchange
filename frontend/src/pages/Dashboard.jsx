import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [recs, setRecs] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [myPaths, setMyPaths] = useState([]);
  const [jobRecs, setJobRecs] = useState([]);
  const [skillGap, setSkillGap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/auth/me'),
      api.get('/matching/recommendations'),
      api.get('/sessions'),
      api.get('/learning/my-paths'),
      api.get('/jobs/recommendations')
    ]).then(async ([meRes, recRes, sessRes, pathsRes, jobsRes]) => {
      setProfile(meRes.data);
      setRecs(recRes.data.slice(0, 3));
      setSessions(sessRes.data.filter(s => s.status === 'SCHEDULED').slice(0, 3));
      setMyPaths(pathsRes.data.filter(p => !p.completedAt).slice(0, 1));
      setJobRecs(jobsRes.data.slice(0, 3));

      if (meRes.data.careerGoal) {
        try {
          const gapRes = await api.get('/users/skill-gap', { params: { role: meRes.data.careerGoal } });
          setSkillGap(gapRes.data);
        } catch {  }
      }
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <>
      <div className="topbar">
        <h1>Welcome, {user?.name?.split(' ')[0]} 👋</h1>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span className="card-title" style={{ marginBottom: 0 }}>Profile Completion</span>
          <span>{profile?.profileCompletion || 0}%</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${profile?.profileCompletion || 0}%` }} />
        </div>
        {profile?.profileCompletion < 100 && (
          <p style={{ fontSize: 13, marginTop: 10, marginBottom: 0 }}>
            <Link to="/profile" style={{ color: 'var(--primary)', fontWeight: 600 }}>Complete your profile →</Link>
          </p>
        )}
      </div>

      {myPaths.length > 0 && (
        <div className="card">
          <p className="card-title">Learning Progress</p>
          {myPaths.map(({ path, overallProgress }) => (
            <div key={path._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span>{path.title}</span><span>{overallProgress}%</span>
              </div>
              <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${overallProgress}%` }} /></div>
              <p style={{ marginTop: 10 }}><Link to={`/learning/${path._id}`} className="btn small">Continue Learning</Link></p>
            </div>
          ))}
        </div>
      )}

      <div className="grid-2">
        <div className="card">
          <p className="card-title">Skills You Can Teach</p>
          {profile?.skillsTeach?.length
            ? profile.skillsTeach.map(s => <span key={s.name} className="badge blue">{s.name} · {s.level}</span>)
            : <p className="empty-state" style={{ padding: 10 }}>Add skills you can teach →</p>}
        </div>
        <div className="card">
          <p className="card-title">Skills You Want to Learn</p>
          {profile?.skillsLearn?.length
            ? profile.skillsLearn.map(s => <span key={s.name} className="badge yellow">{s.name} · {s.level}</span>)
            : <p className="empty-state" style={{ padding: 10 }}>Add skills you want to learn →</p>}
        </div>
      </div>

      <div className="card">
        <p className="card-title">Recommended Jobs</p>
        {jobRecs.length === 0 && <p className="empty-state">No job recommendations yet.</p>}
        {jobRecs.map(r => (
          <div key={r.job._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            <span>{r.job.title} — {r.job.company}</span>
            <span className="match-score">{r.score}%</span>
          </div>
        ))}
        <p style={{ marginTop: 10 }}><Link to="/jobs/recommended" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>View all job recommendations →</Link></p>
      </div>

      {skillGap && (
        <div className="card">
          <p className="card-title">Skill Gap — {skillGap.role}</p>
          {skillGap.gaps.length === 0
            ? <p className="success-text">You have all the required skills for this role!</p>
            : (
              <>
                <p style={{ marginTop: -6 }}>Missing:</p>
                {skillGap.gaps.map(g => <span key={g} className="badge red">{g}</span>)}
              </>
            )}
          <p style={{ marginTop: 10 }}><Link to="/skill-gap" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>Improve Skills →</Link></p>
        </div>
      )}

      <div className="card">
        <p className="card-title">Peer Recommendations</p>
        {recs.length === 0 && <p className="empty-state">No recommendations yet — add more skills to improve matching.</p>}
        {recs.map(r => (
          <div key={r.user._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            <span>{r.user.name} — {r.theyTeachYouWant.join(', ') || '—'}</span>
            <span className="match-score">{r.matchScore}% Match</span>
          </div>
        ))}
        <p style={{ marginTop: 10 }}><Link to="/recommendations" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>View all recommendations →</Link></p>
      </div>

      <div className="card">
        <p className="card-title">Upcoming Sessions</p>
        {sessions.length === 0 && <p className="empty-state">No sessions scheduled yet.</p>}
        {sessions.map(s => (
          <div key={s._id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            {s.skill} Session — {s.date} at {s.time}
          </div>
        ))}
        <p style={{ marginTop: 10 }}><Link to="/sessions" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>View all sessions →</Link></p>
      </div>
    </>
  );
}
