import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'];

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get('/applications').then(res => setApps(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/applications/${id}`, { status });
    load();
  };

  const updateInterviewDate = async (id, date) => {
    await api.put(`/applications/${id}`, { interviewDate: date });
    load();
  };

  const updateNotes = async (id, notes) => {
    await api.put(`/applications/${id}`, { notes });
  };

  const remove = async (id) => {
    if (!confirm('Remove this application from your tracker?')) return;
    await api.delete(`/applications/${id}`);
    load();
  };

  if (loading) return <p>Loading applications...</p>;

  const statusColor = { Applied: 'blue', Assessment: 'yellow', Interview: 'yellow', Selected: 'green', Rejected: 'red' };

  return (
    <>
      <div className="topbar"><h1>Job Application Tracker</h1></div>
      {apps.length === 0 && (
        <p className="empty-state">No applications yet. Go to a job's details page and click "Apply" to start tracking it here.</p>
      )}

      {apps.map(app => (
        <div className="card" key={app._id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, margin: '0 0 4px' }}>
                <Link to={`/jobs/${app.jobId._id}`} style={{ color: 'inherit' }}>{app.jobId.title}</Link> — {app.jobId.company}
              </p>
              <p style={{ margin: '0 0 6px', fontSize: 13, color: '#6b7280' }}>Applied: {new Date(app.appliedDate).toLocaleDateString()}</p>
              <span className={`badge ${statusColor[app.status]}`}>{app.status}</span>
            </div>
            <button className="btn small danger" onClick={() => remove(app._id)}>Remove</button>
          </div>

          <div className="grid-2" style={{ marginTop: 12 }}>
            <div>
              <label>Update Status</label>
              <select value={app.status} onChange={e => updateStatus(app._id, e.target.value)}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label>Interview Date</label>
              <input type="date" value={app.interviewDate ? app.interviewDate.slice(0, 10) : ''} onChange={e => updateInterviewDate(app._id, e.target.value)} />
            </div>
          </div>
          <label>Notes</label>
          <textarea rows={2} defaultValue={app.notes} onBlur={e => updateNotes(app._id, e.target.value)} placeholder="Interview feedback, contacts, next steps..." />
        </div>
      ))}
    </>
  );
}
