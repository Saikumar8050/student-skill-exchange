import { useEffect, useState } from 'react';
import api from '../services/api';

export default function RequestModal({ receiver, onClose }) {
  const [me, setMe] = useState(null);
  const [teachSkill, setTeachSkill] = useState('');
  const [learnSkill, setLearnSkill] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => { api.get('/auth/me').then(res => setMe(res.data)); }, []);

  const send = async () => {
    if (!teachSkill || !learnSkill) { setStatus('Please choose both skills.'); return; }
    try {
      await api.post('/requests', { receiverId: receiver._id, teachSkill, learnSkill, message });
      setStatus('Request sent!');
      setTimeout(onClose, 900);
    } catch (err) {
      setStatus(err.response?.data?.message || 'Failed to send request');
    }
  };

  if (!me) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }} onClick={onClose}>
      <div className="card" style={{ width: 420, background: '#fff' }} onClick={e => e.stopPropagation()}>
        <p className="card-title">Send Skill Exchange Request to {receiver.name}</p>
        <label>You want to learn (from {receiver.name})</label>
        <select value={learnSkill} onChange={e => setLearnSkill(e.target.value)}>
          <option value="">Select...</option>
          {receiver.skillsTeach?.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
        </select>
        <label>You can teach (in return)</label>
        <select value={teachSkill} onChange={e => setTeachSkill(e.target.value)}>
          <option value="">Select...</option>
          {me.skillsTeach?.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
        </select>
        <label>Message</label>
        <textarea rows={3} value={message} onChange={e => setMessage(e.target.value)} placeholder={`Hi ${receiver.name}, I'd like to learn ${learnSkill || '...'}`} />
        {status && <p className={status.includes('sent') ? 'success-text' : 'error-text'}>{status}</p>}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={send}>Send Request</button>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
