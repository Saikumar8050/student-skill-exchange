import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProjectDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState('');
  const [assignTo, setAssignTo] = useState('');

  const load = () => api.get(`/projects/${id}`).then(res => setProject(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, [id]);

  if (loading || !project) return <p>Loading project...</p>;

  const isCreator = String(project.creator._id) === String(user._id);
  const isMember = project.members.some(m => String(m.user._id) === String(user._id) && m.status === 'accepted');
  const acceptedMembers = project.members.filter(m => m.status === 'accepted');
  const pendingMembers = project.members.filter(m => m.status === 'pending');

  const respond = async (userId, action) => {
    await api.put(`/projects/${id}/members/${userId}/respond`, { action });
    load();
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    await api.post(`/projects/${id}/tasks`, { title: newTask, assignedTo: assignTo || null });
    setNewTask('');
    setAssignTo('');
    load();
  };

  const updateTaskStatus = async (taskId, status) => {
    await api.put(`/projects/${id}/tasks/${taskId}`, { status });
    load();
  };

  const completeProject = async () => {
    if (!confirm('Mark this project as completed? All accepted members will earn XP and a badge.')) return;
    await api.put(`/projects/${id}/complete`);
    load();
  };

  const statusBadge = (status) => {
    const map = { todo: 'gray', in_progress: 'blue', done: 'green' };
    return <span className={`badge ${map[status]}`}>{status.replace('_', ' ')}</span>;
  };

  return (
    <>
      <div className="topbar">
        <div>
          <h1>{project.title}</h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280' }}>{project.description}</p>
        </div>
        {isCreator && project.status !== 'completed' && (
          <button className="btn success" onClick={completeProject}>Mark Project Completed</button>
        )}
      </div>

      <div className="card">
        <p className="card-title">Required Skills</p>
        {project.requiredSkills.map(s => <span key={s} className="badge blue">{s}</span>)}
        <p style={{ marginTop: 10, marginBottom: 0, fontSize: 13, color: '#6b7280' }}>Team: {acceptedMembers.length}/{project.teamSize} · Status: {project.status.replace('_', ' ')}</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <p className="card-title">Team Members</p>
          {acceptedMembers.map(m => (
            <div key={m.user._id} style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
              {m.user.name} <span className="badge gray">{m.role}</span>
            </div>
          ))}
        </div>

        {isCreator && (
          <div className="card">
            <p className="card-title">Pending Join Requests</p>
            {pendingMembers.length === 0 && <p className="empty-state">No pending requests.</p>}
            {pendingMembers.map(m => (
              <div key={m.user._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                <span>{m.user.name} <span className="badge gray">{m.role}</span></span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn small success" onClick={() => respond(m.user._id, 'accept')}>Accept</button>
                  <button className="btn small danger" onClick={() => respond(m.user._id, 'reject')}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isMember && (
        <div className="card">
          <p className="card-title">Tasks</p>
          {project.tasks.length === 0 && <p className="empty-state">No tasks yet.</p>}
          {project.tasks.map(t => (
            <div key={t._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
              <span>{t.title} {t.assignedTo && <span style={{ color: '#6b7280', fontSize: 12 }}>→ {t.assignedTo.name}</span>}</span>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                {statusBadge(t.status)}
                <select value={t.status} onChange={e => updateTaskStatus(t._id, e.target.value)} style={{ marginBottom: 0, padding: '4px 6px', fontSize: 12 }}>
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
          ))}

          <form onSubmit={addTask} style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="New task title..." style={{ marginBottom: 0, flex: 2 }} />
            <select value={assignTo} onChange={e => setAssignTo(e.target.value)} style={{ marginBottom: 0, flex: 1 }}>
              <option value="">Unassigned</option>
              {acceptedMembers.map(m => <option key={m.user._id} value={m.user._id}>{m.user.name}</option>)}
            </select>
            <button className="btn small">Add Task</button>
          </form>
        </div>
      )}
    </>
  );
}
