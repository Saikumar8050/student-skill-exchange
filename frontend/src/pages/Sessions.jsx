import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import FeedbackModal from '../components/FeedbackModal';

export default function Sessions() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [feedbackTarget, setFeedbackTarget] = useState(null);

  const load = () => api.get('/sessions').then(res => setSessions(res.data));
  useEffect(() => { load(); }, []);

  const complete = async (id) => {
    await api.put(`/sessions/${id}/complete`, {});
    load();
  };
  const cancel = async (id) => {
    await api.put(`/sessions/${id}/cancel`);
    load();
  };

  const statusBadge = (status) => {
    const map = { SCHEDULED: 'blue', COMPLETED: 'green', CANCELLED: 'gray' };
    return <span className={`badge ${map[status]}`}>{status}</span>;
  };

  return (
    <>
      <div className="topbar"><h1>My Sessions</h1></div>
      {sessions.length === 0 && <p className="empty-state">No sessions yet. Accept a request and schedule one!</p>}
      {sessions.map(s => {
        const otherUser = String(s.mentor._id) === String(user._id) ? s.learner : s.mentor;
        const role = String(s.mentor._id) === String(user._id) ? 'Teaching' : 'Learning';
        return (
          <div className="card" key={s._id}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontWeight: 600, marginBottom: 4 }}>{s.skill} — {role} with {otherUser.name}</p>
                <p style={{ margin: '2px 0', fontSize: 14 }}>{s.date} at {s.time} · {s.duration} min</p>
                {s.meetingLink && <p style={{ fontSize: 13 }}><a href={s.meetingLink} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>Join meeting link</a></p>}
              </div>
              <div>{statusBadge(s.status)}</div>
            </div>
            {s.status === 'SCHEDULED' && (
              <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                <button className="btn small success" onClick={() => complete(s._id)}>Mark Completed</button>
                <button className="btn small danger" onClick={() => cancel(s._id)}>Cancel</button>
              </div>
            )}
            {s.status === 'COMPLETED' && (
              <div style={{ marginTop: 10 }}>
                <button className="btn small secondary" onClick={() => setFeedbackTarget({ session: s, toUserId: otherUser._id, toUserName: otherUser.name })}>
                  Rate & Give Feedback
                </button>
              </div>
            )}
          </div>
        );
      })}
      {feedbackTarget && (
        <FeedbackModal
          session={feedbackTarget.session}
          toUserId={feedbackTarget.toUserId}
          toUserName={feedbackTarget.toUserName}
          onClose={() => setFeedbackTarget(null)}
        />
      )}
    </>
  );
}
