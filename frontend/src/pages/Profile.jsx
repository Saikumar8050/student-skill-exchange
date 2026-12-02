import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Profile() {
  const [form, setForm] = useState(null);
  const [meta, setMeta] = useState(null);
  const [msg, setMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/auth/me'), api.get('/users/meta')]).then(([meRes, metaRes]) => {
      setForm(meRes.data);
      setMeta(metaRes.data);
    });
  }, []);

  const toggleAvailability = (slot) => {
    setForm(f => {
      const has = f.availability.includes(slot);
      return { ...f, availability: has ? f.availability.filter(a => a !== slot) : [...f.availability, slot] };
    });
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const res = await api.put('/users/profile', {
        name: form.name, college: form.college, course: form.course, year: form.year,
        bio: form.bio, availability: form.availability, careerGoal: form.careerGoal
      });
      setForm(res.data);
      setMsg('Profile saved successfully.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (!form || !meta) return <p>Loading profile...</p>;

  return (
    <>
      <div className="topbar"><h1>My Profile</h1></div>

      <form onSubmit={save}>
        <div className="card">
          <p className="card-title">Personal Information</p>
          <div className="grid-2">
            <div><label>Full Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div><label>Username</label><input value={form.username} disabled /></div>
          </div>
          <div className="grid-3">
            <div><label>College</label><input value={form.college || ''} onChange={e => setForm({ ...form, college: e.target.value })} /></div>
            <div><label>Course</label><input value={form.course || ''} onChange={e => setForm({ ...form, course: e.target.value })} /></div>
            <div><label>Year/Semester</label><input value={form.year || ''} onChange={e => setForm({ ...form, year: e.target.value })} /></div>
          </div>
          <label>Bio</label>
          <textarea rows={3} value={form.bio || ''} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Tell others about yourself..." />
        </div>

        <div className="card">
          <p className="card-title">Career Goal</p>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: -8 }}>Drives your Skill Gap, Learning Path, and Job Recommendation results.</p>
          <select value={form.careerGoal || ''} onChange={e => setForm({ ...form, careerGoal: e.target.value })}>
            <option value="">Not set — choose a target role</option>
            {Object.keys(meta.ROLE_REQUIREMENTS).map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div className="card">
          <p className="card-title">Availability</p>
          <div>
            {meta.AVAILABILITY_SLOTS.map(slot => (
              <label key={slot} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginRight: 16, fontWeight: 400 }}>
                <input type="checkbox" style={{ width: 'auto', marginBottom: 0 }} checked={form.availability.includes(slot)} onChange={() => toggleAvailability(slot)} />
                {slot}
              </label>
            ))}
          </div>
        </div>

        {msg && <p className={msg.includes('success') ? 'success-text' : 'error-text'}>{msg}</p>}
        <button className="btn" disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</button>
      </form>
    </>
  );
}
