import { useState } from 'react';
import api from '../services/api';

export default function FeedbackModal({ session, toUserId, toUserName, onClose }) {
  const [teachingRating, setTeachingRating] = useState(5);
  const [communicationRating, setCommunicationRating] = useState(5);
  const [knowledgeRating, setKnowledgeRating] = useState(5);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('');

  const StarPicker = ({ value, onChange }) => (
    <div style={{ marginBottom: 14 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} onClick={() => onChange(n)} style={{ cursor: 'pointer', fontSize: 22, color: n <= value ? '#f59e0b' : '#d1d5db' }}>★</span>
      ))}
    </div>
  );

  const submit = async () => {
    try {
      await api.post('/feedback', {
        sessionId: session._id, toUserId, teachingRating, communicationRating, knowledgeRating, comment
      });
      setStatus('Feedback submitted!');
      setTimeout(onClose, 900);
    } catch (err) {
      setStatus(err.response?.data?.message || 'Failed to submit feedback');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }} onClick={onClose}>
      <div className="card" style={{ width: 400, background: '#fff' }} onClick={e => e.stopPropagation()}>
        <p className="card-title">Rate your session with {toUserName}</p>
        <label>Teaching Quality</label>
        <StarPicker value={teachingRating} onChange={setTeachingRating} />
        <label>Communication</label>
        <StarPicker value={communicationRating} onChange={setCommunicationRating} />
        <label>Knowledge</label>
        <StarPicker value={knowledgeRating} onChange={setKnowledgeRating} />
        <label>Comment</label>
        <textarea rows={3} value={comment} onChange={e => setComment(e.target.value)} placeholder="Very good explanation..." />
        {status && <p className={status.includes('submitted') ? 'success-text' : 'error-text'}>{status}</p>}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={submit}>Submit Feedback</button>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
