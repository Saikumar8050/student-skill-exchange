import { useEffect, useState } from 'react';
import api from '../services/api';
import ScheduleModal from '../components/ScheduleModal';

export default function Requests() {
  const [data, setData] = useState({ sent: [], received: [] });
  const [tab, setTab] = useState('received');
  const [scheduleFor, setScheduleFor] = useState(null);

  const load = () => api.get('/requests').then(res => setData(res.data));
  useEffect(() => { load(); }, []);

  const respond = async (id, action) => {
    await api.put(`/requests/${id}/respond`, { action });
    load();
  };
  const cancel = async (id) => {
    await api.put(`/requests/${id}/cancel`);
    load();
  };

  const statusBadge = (status) => {
    const map = { PENDING: 'yellow', ACCEPTED: 'green', REJECTED: 'red', CANCELLED: 'gray' };
    return <span className={`badge ${map[status]}`}>{status}</span>;
  };

  const list = tab === 'received' ? data.received : data.sent;

  return (
    <>
      <div className="topbar"><h1>Exchange Requests</h1></div>
      <div style={{ marginBottom: 16 }}>
        <button className={`btn small ${tab === 'received' ? '' : 'secondary'}`} onClick={() => setTab('received')} style={{ marginRight: 8 }}>Received</button>
        <button className={`btn small ${tab === 'sent' ? '' : 'secondary'}`} onClick={() => setTab('sent')}>Sent</button>
      </div>

      {list.length === 0 && <p className="empty-state">No {tab} requests yet.</p>}

      {list.map(r => (
        <div className="card" key={r._id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontWeight: 600, marginBottom: 4 }}>
                {tab === 'received' ? r.sender.name : r.receiver.name}
                <span style={{ fontWeight: 400, fontSize: 12, color: '#6b7280' }}> · {r.matchScore}% match</span>
              </p>
              <p style={{ margin: '2px 0', fontSize: 14 }}>
                {tab === 'received'
                  ? <>Wants to learn <b>{r.learnSkill}</b> from you, offers to teach <b>{r.teachSkill}</b></>
                  : <>You want to learn <b>{r.learnSkill}</b>, offering to teach <b>{r.teachSkill}</b></>}
              </p>
              {r.message && <p style={{ fontSize: 13, color: '#6b7280', fontStyle: 'italic' }}>"{r.message}"</p>}
            </div>
            <div style={{ textAlign: 'right' }}>{statusBadge(r.status)}</div>
          </div>

          <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
            {tab === 'received' && r.status === 'PENDING' && (
              <>
                <button className="btn small success" onClick={() => respond(r._id, 'accept')}>Accept</button>
                <button className="btn small danger" onClick={() => respond(r._id, 'reject')}>Reject</button>
              </>
            )}
            {tab === 'sent' && r.status === 'PENDING' && (
              <button className="btn small secondary" onClick={() => cancel(r._id)}>Cancel</button>
            )}
            {r.status === 'ACCEPTED' && (
              <button className="btn small" onClick={() => setScheduleFor(r)}>Schedule Session</button>
            )}
          </div>
        </div>
      ))}

      {scheduleFor && <ScheduleModal request={scheduleFor} onClose={() => setScheduleFor(null)} />}
    </>
  );
}
