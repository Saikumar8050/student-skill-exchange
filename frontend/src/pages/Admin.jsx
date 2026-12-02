import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('overview');
  const [paths, setPaths] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState(null);

  const [newJob, setNewJob] = useState({
    title: '', company: '', location: '', jobType: 'Full Time', experience: '0-1 Years',
    requiredSkillsCsv: '', preferredSkillsCsv: '', relatedRole: '', description: '', applicationUrl: ''
  });
  const [jobMsg, setJobMsg] = useState('');

  const emptyModule = () => ({ title: '', skill: '', description: '', estimatedHours: 5, objectivesCsv: '', practiceTask: '', material: '' });

  const parseMaterial = (text) => {
    const sections = [];
    let current = null;
    text.split('\n').forEach(line => {
      if (line.startsWith('## ')) {
        current = { heading: line.slice(3).trim(), body: '' };
        sections.push(current);
      } else if (line.trim() || current) {
        if (!current) { current = { heading: 'Overview', body: '' }; sections.push(current); }
        current.body += line + '\n';
      }
    });
    return sections.map(sec => ({ heading: sec.heading, body: sec.body.trim() })).filter(sec => sec.heading);
  };
  const [newPath, setNewPath] = useState({ title: '', description: '', category: 'Web Development', targetRole: '', modules: [emptyModule()] });
  const [pathMsg, setPathMsg] = useState('');
  const [showPathForm, setShowPathForm] = useState(false);

  const load = () => {
    api.get('/admin/stats').then(res => setStats(res.data));
    api.get('/admin/users').then(res => setUsers(res.data));
    api.get('/learning/paths').then(res => setPaths(res.data));
    api.get('/jobs', { params: { all: true } }).then(res => setJobs(res.data));
    api.get('/users/meta').then(res => setMeta(res.data));
  };
  useEffect(() => { load(); }, []);

  const toggleBlock = async (id) => {
    await api.put(`/admin/users/${id}/toggle-block`);
    load();
  };
  const deleteUser = async (id) => {
    if (!confirm('Remove this student permanently?')) return;
    await api.delete(`/admin/users/${id}`);
    load();
  };

  const deletePath = async (id) => {
    if (!confirm('Delete this learning path? Student progress on it will remain but become orphaned.')) return;
    await api.delete(`/learning/paths/${id}`);
    load();
  };

  const updateModuleField = (idx, field, value) => {
    const modules = [...newPath.modules];
    modules[idx] = { ...modules[idx], [field]: value };
    setNewPath({ ...newPath, modules });
  };
  const addModuleRow = () => setNewPath({ ...newPath, modules: [...newPath.modules, emptyModule()] });
  const removeModuleRow = (idx) => setNewPath({ ...newPath, modules: newPath.modules.filter((_, i) => i !== idx) });

  const createPath = async (e) => {
    e.preventDefault();
    setPathMsg('');
    try {
      const modules = newPath.modules
        .filter(m => m.title && m.skill)
        .map((m, idx) => ({
          title: m.title,
          skill: m.skill,
          description: m.description,
          order: idx + 1,
          estimatedHours: Number(m.estimatedHours) || 5,
          objectives: m.objectivesCsv.split(',').map(o => o.trim()).filter(Boolean),
          practiceTask: m.practiceTask,
          content: parseMaterial(m.material)
        }));
      if (!newPath.title || !newPath.targetRole || modules.length === 0) {
        setPathMsg('Title, target role, and at least one module (with title + skill) are required.');
        return;
      }
      await api.post('/learning/paths', { title: newPath.title, description: newPath.description, category: newPath.category, targetRole: newPath.targetRole, modules });
      setPathMsg('Learning path created!');
      setNewPath({ title: '', description: '', category: 'Web Development', targetRole: '', modules: [emptyModule()] });
      setShowPathForm(false);
      load();
    } catch (err) {
      setPathMsg(err.response?.data?.message || 'Failed to create learning path');
    }
  };

  const toggleJobActive = async (id) => {
    await api.put(`/jobs/${id}/toggle-active`);
    load();
  };

  const createJob = async (e) => {
    e.preventDefault();
    setJobMsg('');
    try {
      const requiredSkills = newJob.requiredSkillsCsv.split(',').map(s => s.trim()).filter(Boolean).map(name => ({ name, level: 'Beginner' }));
      const preferredSkills = newJob.preferredSkillsCsv.split(',').map(s => s.trim()).filter(Boolean);
      await api.post('/jobs', {
        title: newJob.title, company: newJob.company, location: newJob.location, jobType: newJob.jobType,
        experience: newJob.experience, requiredSkills, preferredSkills, relatedRole: newJob.relatedRole,
        description: newJob.description, applicationUrl: newJob.applicationUrl
      });
      setJobMsg('Job created!');
      setNewJob({ title: '', company: '', location: '', jobType: 'Full Time', experience: '0-1 Years', requiredSkillsCsv: '', preferredSkillsCsv: '', relatedRole: '', description: '', applicationUrl: '' });
      load();
    } catch (err) {
      setJobMsg(err.response?.data?.message || 'Failed to create job');
    }
  };

  if (!stats) return <p>Loading admin dashboard...</p>;

  return (
    <>
      <div className="topbar"><h1>Admin Dashboard</h1></div>

      <div style={{ marginBottom: 16 }}>
        {['overview', 'students', 'learning', 'jobs'].map(t => (
          <button key={t} className={`btn small ${tab === t ? '' : 'secondary'}`} style={{ marginRight: 8, textTransform: 'capitalize' }} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid-3">
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.totalStudents}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Total Students</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.activeRequests}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Active Collaborations</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.totalSessions}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Total Sessions</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.completedSessions}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Completed Sessions</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.totalFeedback}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Reviews Given</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.activeLearningPaths}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Active Learning Paths</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.completedPaths}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Paths Completed by Students</p></div>
          <div className="card" style={{ textAlign: 'center' }}><p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{stats.totalJobs}</p><p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Active Job Listings</p></div>
        </div>
      )}

      {tab === 'students' && (
        <div className="card">
          <p className="card-title">Manage Students</p>
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>College</th><th>Sessions</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.mobileNumber}</td>
                  <td>{u.college}</td>
                  <td>{u.completedSessions}</td>
                  <td>{u.ratingAvg} ({u.ratingCount})</td>
                  <td>{u.isBlocked ? <span className="badge red">Blocked</span> : <span className="badge green">Active</span>}</td>
                  <td>
                    <button className="btn small secondary" onClick={() => toggleBlock(u._id)}>{u.isBlocked ? 'Unblock' : 'Block'}</button>{' '}
                    <button className="btn small danger" onClick={() => deleteUser(u._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'learning' && (
        <>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p className="card-title" style={{ marginBottom: 0 }}>Add a New Course / Learning Path</p>
              <button className="btn small" onClick={() => setShowPathForm(!showPathForm)}>{showPathForm ? 'Cancel' : '+ New Learning Path'}</button>
            </div>

            {showPathForm && (
              <form onSubmit={createPath} style={{ marginTop: 16 }}>
                <div className="grid-2">
                  <div><label>Course / Path Title</label><input value={newPath.title} onChange={e => setNewPath({ ...newPath, title: e.target.value })} placeholder="e.g. UI/UX Design Fundamentals" required /></div>
                  <div>
                    <label>Target Career Role</label>
                    <input value={newPath.targetRole} onChange={e => setNewPath({ ...newPath, targetRole: e.target.value })} placeholder="e.g. UI/UX Designer" required />
                  </div>
                </div>
                <div className="grid-2">
                  <div>
                    <label>Category</label>
                    {meta && (
                      <select value={newPath.category} onChange={e => setNewPath({ ...newPath, category: e.target.value })}>
                        {Object.keys(meta.SKILL_CATEGORIES).map(c => <option key={c}>{c}</option>)}
                      </select>
                    )}
                  </div>
                  <div><label>Description</label><input value={newPath.description} onChange={e => setNewPath({ ...newPath, description: e.target.value })} placeholder="Short summary of this course" /></div>
                </div>

                <p className="card-title" style={{ marginTop: 16 }}>Modules / Learning Content</p>
                {newPath.modules.map((m, idx) => (
                  <div key={idx} className="card" style={{ background: '#fafafa' }}>
                    <div className="grid-2">
                      <div><label>Module Title</label><input value={m.title} onChange={e => updateModuleField(idx, 'title', e.target.value)} placeholder="e.g. Wireframing Basics" /></div>
                      <div><label>Skill it teaches</label><input value={m.skill} onChange={e => updateModuleField(idx, 'skill', e.target.value)} placeholder="e.g. UI/UX" /></div>
                    </div>
                    <label>Module Description / Content</label>
                    <textarea rows={2} value={m.description} onChange={e => updateModuleField(idx, 'description', e.target.value)} placeholder="What this module covers..." />
                    <div className="grid-2">
                      <div><label>Learning Objectives (comma-separated)</label><input value={m.objectivesCsv} onChange={e => updateModuleField(idx, 'objectivesCsv', e.target.value)} placeholder="Wireframes, Prototyping, User flows" /></div>
                      <div><label>Estimated Hours</label><input type="number" min={1} value={m.estimatedHours} onChange={e => updateModuleField(idx, 'estimatedHours', e.target.value)} /></div>
                    </div>
                    <label>Practice Task</label>
                    <input value={m.practiceTask} onChange={e => updateModuleField(idx, 'practiceTask', e.target.value)} placeholder="e.g. Wireframe a mobile app screen" />
                    <label>Study material (optional)</label>
                    <textarea rows={6} value={m.material} onChange={e => updateModuleField(idx, 'material', e.target.value)} placeholder={'## First topic\nExplain the concept here.\n\nLeave a blank line between paragraphs.\n\n## Second topic\n...'} />
                    {newPath.modules.length > 1 && <button type="button" className="btn small danger" onClick={() => removeModuleRow(idx)}>Remove Module</button>}
                  </div>
                ))}
                <button type="button" className="btn small secondary" onClick={addModuleRow}>+ Add Another Module</button>

                {pathMsg && <p className={pathMsg.includes('created') ? 'success-text' : 'error-text'} style={{ marginTop: 12 }}>{pathMsg}</p>}
                <div style={{ marginTop: 12 }}>
                  <button className="btn">Create Learning Path</button>
                </div>
                <p style={{ fontSize: 12, color: '#6b7280', marginTop: 8 }}>
                  Quiz questions can't be edited here yet, so these modules have no quiz. To add a quiz, use the <code>PUT /api/learning/paths/:id</code> API or add the module under <code>backend/data</code>.
                </p>
              </form>
            )}
          </div>

          <div className="card">
            <p className="card-title">Existing Learning Paths</p>
            <table>
              <thead><tr><th>Title</th><th>Target Role</th><th>Category</th><th>Modules</th><th>Actions</th></tr></thead>
              <tbody>
                {paths.map(p => (
                  <tr key={p._id}>
                    <td>{p.title}</td>
                    <td>{p.targetRole}</td>
                    <td>{p.category}</td>
                    <td>{p.modules?.length || 0}</td>
                    <td><button className="btn small danger" onClick={() => deletePath(p._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'jobs' && (
        <>
          <div className="card">
            <p className="card-title">Post a New Job</p>
            <form onSubmit={createJob}>
              <div className="grid-2">
                <div><label>Job Title</label><input value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} required /></div>
                <div><label>Company</label><input value={newJob.company} onChange={e => setNewJob({ ...newJob, company: e.target.value })} required /></div>
              </div>
              <div className="grid-3">
                <div><label>Location</label><input value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} /></div>
                <div>
                  <label>Job Type</label>
                  <select value={newJob.jobType} onChange={e => setNewJob({ ...newJob, jobType: e.target.value })}>
                    {['Full Time', 'Part Time', 'Internship', 'Contract'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div><label>Experience</label><input value={newJob.experience} onChange={e => setNewJob({ ...newJob, experience: e.target.value })} /></div>
              </div>
              <label>Required Skills (comma-separated)</label>
              <input value={newJob.requiredSkillsCsv} onChange={e => setNewJob({ ...newJob, requiredSkillsCsv: e.target.value })} placeholder="Java, SQL, Git" />
              <label>Preferred Skills (comma-separated)</label>
              <input value={newJob.preferredSkillsCsv} onChange={e => setNewJob({ ...newJob, preferredSkillsCsv: e.target.value })} placeholder="Spring Boot, REST API" />
              {meta && (
                <>
                  <label>Related Career Role</label>
                  <select value={newJob.relatedRole} onChange={e => setNewJob({ ...newJob, relatedRole: e.target.value })}>
                    <option value="">None</option>
                    {Object.keys(meta.ROLE_REQUIREMENTS).map(r => <option key={r}>{r}</option>)}
                  </select>
                </>
              )}
              <label>Description</label>
              <textarea rows={3} value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} />
              <label>Application URL</label>
              <input value={newJob.applicationUrl} onChange={e => setNewJob({ ...newJob, applicationUrl: e.target.value })} placeholder="https://..." />
              {jobMsg && <p className={jobMsg.includes('created') ? 'success-text' : 'error-text'}>{jobMsg}</p>}
              <button className="btn">Post Job</button>
            </form>
          </div>

          <div className="card">
            <p className="card-title">Manage Jobs</p>
            <table>
              <thead><tr><th>Title</th><th>Company</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {jobs.map(j => (
                  <tr key={j._id}>
                    <td>{j.title}</td>
                    <td>{j.company}</td>
                    <td>{j.location}</td>
                    <td>{j.active ? <span className="badge green">Active</span> : <span className="badge gray">Inactive</span>}</td>
                    <td><button className="btn small secondary" onClick={() => toggleJobActive(j._id)}>{j.active ? 'Deactivate' : 'Activate'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
