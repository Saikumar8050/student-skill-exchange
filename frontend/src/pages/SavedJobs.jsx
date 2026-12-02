import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get('/jobs/saved').then(res => setJobs(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const unsave = async (id) => {
    await api.delete(`/jobs/${id}/save`);
    load();
  };

  if (loading) return <p>Loading saved jobs...</p>;

  return (
    <>
      <div className="topbar"><h1>Saved Jobs</h1></div>
      {jobs.length === 0 && <p className="empty-state">You haven't saved any jobs yet.</p>}
      {jobs.map(job => (
        <div className="card" key={job._id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontWeight: 600, margin: '0 0 2px' }}>{job.title}</p>
              <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>{job.company} · {job.location}</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to={`/jobs/${job._id}`} className="btn small secondary">View</Link>
              <button className="btn small danger" onClick={() => unsave(job._id)}>Remove</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
