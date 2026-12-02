import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function LearningPathDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [path, setPath] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  const load = async () => {
    const pathRes = await api.get(`/learning/paths/${id}`);
    setPath(pathRes.data);
    try {
      const progRes = await api.get(`/learning/progress/${id}`);
      setProgress(progRes.data);
    } catch {
      setProgress(null);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, [id]);

  const start = async () => {
    setStarting(true);
    try {
      await api.post(`/learning/start/${id}`);
      await load();
    } finally {
      setStarting(false);
    }
  };

  const statusFor = (moduleId) => {
    if (!progress) return 'locked';
    const mp = progress.modules.find(m => String(m.moduleId) === String(moduleId));
    return mp ? mp.status : 'locked';
  };
  const progressFor = (moduleId) => {
    if (!progress) return 0;
    const mp = progress.modules.find(m => String(m.moduleId) === String(moduleId));
    return mp ? mp.progress : 0;
  };

  if (loading || !path) return <p>Loading...</p>;

  const sortedModules = [...path.modules].sort((a, b) => a.order - b.order);

  const icon = (status) => status === 'completed' ? '✓' : status === 'in_progress' ? '→' : '○';
  const badgeClass = (status) => status === 'completed' ? 'green' : status === 'in_progress' ? 'blue' : 'gray';

  return (
    <>
      <div className="topbar">
        <div>
          <h1>{path.title}</h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280' }}>{path.description}</p>
        </div>
      </div>

      {!progress ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>You haven't started this path yet.</p>
          <button className="btn" onClick={start} disabled={starting}>{starting ? 'Starting...' : 'Start This Learning Path'}</button>
        </div>
      ) : (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="card-title" style={{ marginBottom: 0 }}>Overall Progress</span>
            <span>{progress.overallProgress}%</span>
          </div>
          <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${progress.overallProgress}%` }} /></div>
          {progress.completedAt && <p className="success-text" style={{ marginTop: 10 }}>🎉 Path completed!</p>}
        </div>
      )}

      {sortedModules.map((m, idx) => {
        const status = statusFor(m._id);
        return (
          <div className="card" key={m._id} style={{ opacity: status === 'locked' ? 0.6 : 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, margin: '0 0 4px' }}>
                  {icon(status)} Step {idx + 1}: {m.title} <span className={`badge ${badgeClass(status)}`}>{status.replace('_', ' ')}</span>
                </p>
                <p style={{ margin: '0 0 6px', fontSize: 13, color: '#6b7280' }}>{m.description}</p>
                <p style={{ margin: 0, fontSize: 12, color: '#6b7280' }}>Estimated: {m.estimatedHours}h · Skill: {m.skill}</p>
                {status !== 'locked' && progressFor(m._id) > 0 && progressFor(m._id) < 100 && (
                  <div className="progress-bar-bg" style={{ marginTop: 8, height: 6 }}>
                    <div className="progress-bar-fill" style={{ width: `${progressFor(m._id)}%` }} />
                  </div>
                )}
              </div>
              {status !== 'locked' && (
                <Link to={`/learning/${id}/module/${m._id}`} className="btn small" style={{ marginLeft: 16 }}>
                  {status === 'completed' ? 'Review' : 'Continue'}
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
