import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ skill: '', location: '' });
  const [loading, setLoading] = useState(true);

  const load = () => {
    const params = {};
    if (filters.skill) params.skill = filters.skill;
    if (filters.location) params.location = filters.location;
    api.get('/jobs', { params }).then(res => setJobs(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const search = (e) => { e.preventDefault(); setLoading(true); load(); };

  return (
    <>
      <div className="topbar"><h1>Browse Jobs</h1></div>

      <form className="card grid-2" onSubmit={search} style={{ alignItems: 'end' }}>
        <div><label>Skill</label><input value={filters.skill} onChange={e => setFilters({ ...filters, skill: e.target.value })} placeholder="e.g. React" /></div>
        <div><label>Location</label><input value={filters.location} onChange={e => setFilters({ ...filters, location: e.target.value })} placeholder="e.g. Hyderabad" /></div>
        <div style={{ gridColumn: '1 / -1' }}><button className="btn">Search</button></div>
      </form>

      {loading && <p>Loading jobs...</p>}
      {!loading && jobs.length === 0 && <p className="empty-state">No jobs found.</p>}

      {jobs.map(job => (
        <div className="card" key={job._id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontWeight: 600, margin: '0 0 2px' }}>{job.title}</p>
              <p style={{ margin: '0 0 6px', color: '#6b7280', fontSize: 13 }}>{job.company} · {job.location} · {job.jobType}</p>
              <div>{job.requiredSkills.map(s => <span key={s.name} className="badge blue">{s.name}</span>)}</div>
            </div>
            <Link to={`/jobs/${job._id}`} className="btn small">View</Link>
          </div>
        </div>
      ))}
    </>
  );
}
