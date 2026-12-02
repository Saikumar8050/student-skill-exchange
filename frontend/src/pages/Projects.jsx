import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Projects() {
  const [tab, setTab] = useState('browse');
  const [allProjects, setAllProjects] = useState([]);
  const [myProjects, setMyProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', requiredSkillsCsv: '', teamSize: 4 });
  const [msg, setMsg] = useState('');

  const load = () => Promise.all([
    api.get('/projects'),
    api.get('/projects/mine')
  ]).then(([allRes, mineRes]) => {
    setAllProjects(allRes.data);
    setMyProjects(mineRes.data);
  }).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const requiredSkills = form.requiredSkillsCsv.split(',').map(s => s.trim()).filter(Boolean);
      await api.post('/projects', { title: form.title, description: form.description, requiredSkills, teamSize: Number(form.teamSize) });
      setForm({ title: '', description: '', requiredSkillsCsv: '', teamSize: 4 });
      setShowCreate(false);
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Failed to create project');
    }
  };

  const join = async (id) => {
    try {
      await api.post(`/projects/${id}/join`, { role: 'Member' });
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send join request');
    }
  };

  if (loading) return <p>Loading projects...</p>;

  const list = tab === 'browse' ? allProjects : myProjects;
  const myProjectIds = new Set(myProjects.map(p => p._id));

  const statusBadge = (status) => {
    const map = { open: 'green', in_progress: 'blue', completed: 'gray' };
    return <span className={`badge ${map[status]}`}>{status.replace('_', ' ')}</span>;
  };

  return (
    <>
      <div className="topbar">
        <h1>Project Collaboration</h1>
        <button className="btn" onClick={() => setShowCreate(!showCreate)}>{showCreate ? 'Cancel' : '+ Create Project'}</button>
      </div>

      {showCreate && (
        <form className="card" onSubmit={create}>
          <label>Project Title</label>
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <label>Description</label>
          <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="grid-2">
            <div><label>Required Skills (comma-separated)</label><input value={form.requiredSkillsCsv} onChange={e => setForm({ ...form, requiredSkillsCsv: e.target.value })} placeholder="React, Node.js, MongoDB, UI/UX" /></div>
            <div><label>Team Size</label><input type="number" min={2} max={10} value={form.teamSize} onChange={e => setForm({ ...form, teamSize: e.target.value })} /></div>
          </div>
          {msg && <p className="error-text">{msg}</p>}
          <button className="btn">Create Project</button>
        </form>
      )}

      <div style={{ marginBottom: 16 }}>
        <button className={`btn small ${tab === 'browse' ? '' : 'secondary'}`} style={{ marginRight: 8 }} onClick={() => setTab('browse')}>Browse All</button>
        <button className={`btn small ${tab === 'mine' ? '' : 'secondary'}`} onClick={() => setTab('mine')}>My Projects</button>
      </div>

      {list.length === 0 && <p className="empty-state">No projects here yet.</p>}

      {list.map(p => {
        const acceptedCount = p.members.filter(m => m.status === 'accepted').length;
        return (
          <div className="card" key={p._id}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, margin: '0 0 4px' }}>{p.title} {statusBadge(p.status)}</p>
                <p style={{ margin: '0 0 6px', fontSize: 13, color: '#6b7280' }}>{p.description}</p>
                <div>{p.requiredSkills.map(s => <span key={s} className="badge blue">{s}</span>)}</div>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: '#6b7280' }}>Team: {acceptedCount}/{p.teamSize} · Created by {p.creator?.name}</p>
              </div>
              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 6, marginLeft: 12 }}>
                <Link to={`/projects/${p._id}`} className="btn small secondary">View</Link>
                {tab === 'browse' && !myProjectIds.has(p._id) && p.status === 'open' && (
                  <button className="btn small" onClick={() => join(p._id)}>Request to Join</button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
