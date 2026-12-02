import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function LearningPaths() {
  const [allPaths, setAllPaths] = useState([]);
  const [myPaths, setMyPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startingId, setStartingId] = useState(null);

  const load = () => Promise.all([
    api.get('/learning/paths'),
    api.get('/learning/my-paths')
  ]).then(([allRes, myRes]) => {
    setAllPaths(allRes.data);
    setMyPaths(myRes.data);
  }).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const myPathIds = new Set(myPaths.map(p => p.path._id));

  const start = async (pathId) => {
    setStartingId(pathId);
    try {
      await api.post(`/learning/start/${pathId}`);
      await load();
    } finally {
      setStartingId(null);
    }
  };

  if (loading) return <p>Loading learning paths...</p>;

  return (
    <>
      <div className="topbar"><h1>Learning Paths</h1></div>

      {myPaths.length > 0 && (
        <>
          <p className="card-title">Continue Learning</p>
          {myPaths.map(({ path, overallProgress, completedAt }) => (
            <div className="card" key={path._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, margin: '0 0 6px' }}>{path.title} {completedAt && <span className="badge green">Completed 🎉</span>}</p>
                  <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${overallProgress}%` }} /></div>
                </div>
                <Link to={`/learning/${path._id}`} className="btn small" style={{ marginLeft: 16 }}>
                  {completedAt ? 'Review' : 'Continue'}
                </Link>
              </div>
            </div>
          ))}
        </>
      )}

      <p className="card-title" style={{ marginTop: 20 }}>All Learning Paths</p>
      {allPaths.map(path => (
        <div className="card" key={path._id}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontWeight: 600, margin: '0 0 4px' }}>{path.title}</p>
              <p style={{ margin: 0, fontSize: 13, color: '#6b7280' }}>{path.description}</p>
              <span className="badge blue">{path.category}</span>
              <span className="badge gray">{path.modules?.length || 0} modules</span>
            </div>
            {myPathIds.has(path._id) ? (
              <Link to={`/learning/${path._id}`} className="btn small secondary">View</Link>
            ) : (
              <button className="btn small" onClick={() => start(path._id)} disabled={startingId === path._id}>
                {startingId === path._id ? 'Starting...' : 'Start Path'}
              </button>
            )}
          </div>
        </div>
      ))}
      {allPaths.length === 0 && <p className="empty-state">No learning paths available yet.</p>}
    </>
  );
}
