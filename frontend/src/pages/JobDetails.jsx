import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [match, setMatch] = useState(null);
  const [saved, setSaved] = useState(false);
  const [application, setApplication] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get(`/jobs/${id}`).then(res => setJob(res.data));
    api.get(`/jobs/${id}/match`).then(res => setMatch(res.data));
    api.get('/jobs/saved').then(res => setSaved(res.data.some(j => j._id === id)));
    api.get('/applications').then(res => setApplication(res.data.find(a => a.jobId._id === id) || null));
  }, [id]);

  const toggleSave = async () => {
    if (saved) {
      await api.delete(`/jobs/${id}/save`);
      setSaved(false);
      setMsg('Removed from saved jobs.');
    } else {
      await api.post(`/jobs/${id}/save`);
      setSaved(true);
      setMsg('Job saved!');
    }
  };

  const apply = async () => {
    const res = await api.post('/applications', { jobId: id, status: 'Applied' });
    setApplication({ ...res.data, jobId: job });
    setMsg('Application tracked! Manage its status from the Applications page.');
  };

  if (!job || !match) return <p>Loading...</p>;

  return (
    <>
      <div className="topbar">
        <div>
          <h1>{job.title}</h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280' }}>{job.company} · {job.location} · {job.jobType} · {job.experience}</p>
        </div>
        <span className="match-score" style={{ fontSize: 24 }}>{match.score}% Match</span>
      </div>

      <div className="card">
        <p className="card-title">Description</p>
        <p>{job.description}</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <p className="card-title">✓ Skills You Have</p>
          {match.matchedSkills.length ? match.matchedSkills.map(s => <span key={s} className="badge green">{s}</span>) : <p className="empty-state">None yet</p>}
        </div>
        <div className="card">
          <p className="card-title">Missing Skills</p>
          {match.missingSkills.length ? match.missingSkills.map(s => <span key={s} className="badge red">{s}</span>) : <p className="empty-state">You meet all required skills!</p>}
        </div>
      </div>

      {job.preferredSkills?.length > 0 && (
        <div className="card">
          <p className="card-title">Preferred (Bonus) Skills</p>
          {job.preferredSkills.map(s => <span key={s} className="badge yellow">{s}</span>)}
        </div>
      )}

      <div className="card">
        <p className="card-title">Why this match score?</p>
        <p style={{ fontSize: 13, color: '#6b7280' }}>{match.reason}</p>
        <table>
          <tbody>
            <tr><td>Skill Match (50%)</td><td>{match.breakdown.skillScore}/50</td></tr>
            <tr><td>Learning Progress (20%)</td><td>{match.breakdown.progressScore}/20</td></tr>
            <tr><td>Experience (10%)</td><td>{match.breakdown.experienceScore}/10</td></tr>
            <tr><td>Education (10%)</td><td>{match.breakdown.educationScore}/10</td></tr>
            <tr><td>Interest (10%)</td><td>{match.breakdown.interestScore}/10</td></tr>
          </tbody>
        </table>
      </div>

      {msg && <p className="success-text">{msg}</p>}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn secondary" onClick={toggleSave}>{saved ? '★ Saved' : '☆ Save Job'}</button>
        {application ? (
          <>
            <span className="badge blue">Application: {application.status}</span>
            <Link to="/applications" className="btn secondary">Manage in Tracker</Link>
          </>
        ) : (
          <button className="btn" onClick={apply}>Apply Now</button>
        )}
        {job.applicationUrl && <a href={job.applicationUrl} target="_blank" rel="noreferrer" className="btn secondary">Open Company Listing</a>}
        {match.missingSkills.length > 0 && <Link to="/learning" className="btn secondary">Start Learning Missing Skills</Link>}
      </div>
    </>
  );
}
