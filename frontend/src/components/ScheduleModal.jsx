import { useState } from 'react';
import api from '../services/api';

export default function ScheduleModal({ request, onClose }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState(60);
  const [meetingLink, setMeetingLink] = useState('');
  const [status, setStatus] = useState('');

  const submit = async () => {
    if (!date || !time) { setStatus('Please choose a date and time.'); return; }
    try {
      await api.post('/sessions', { requestId: request._id, date, time, duration, meetingLink });
      setStatus('Session scheduled!');
      setTimeout(onClose, 900);
    } catch (err) {
      setStatus(err.response?.data?.message || 'Failed to schedule');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }} onClick={onClose}>
      <div className="card" style={{ width: 400, background: '#fff' }} onClick={e => e.stopPropagation()}>
        <p className="card-title">Schedule Learning Session</p>
        <label>Date</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <label>Time</label>
        <input type="time" value={time} onChange={e => setTime(e.target.value)} />
        <label>Duration (minutes)</label>
        <input type="number" value={duration} onChange={e => setDuration(e.target.value)} min={15} step={15} />
        <label>Meeting Link (optional — e.g. Google Meet/Zoom link)</label>
        <input value={meetingLink} onChange={e => setMeetingLink(e.target.value)} placeholder="https://meet.google.com/..." />
        {status && <p className={status.includes('scheduled') ? 'success-text' : 'error-text'}>{status}</p>}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={submit}>Schedule</button>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
