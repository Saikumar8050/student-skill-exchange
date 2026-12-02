import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const load = () => api.get('/notifications').then(res => {
    setNotifications(res.data.notifications);
    setUnreadCount(res.data.unreadCount);
  });

  useEffect(() => {
    load();
    const interval = setInterval(load, 15000);
    return () => clearInterval(interval);
  }, []);

  const openNotif = async (n) => {
    if (!n.read) await api.put(`/notifications/${n._id}/read`);
    setOpen(false);
    load();
    if (n.link) navigate(n.link);
  };

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    load();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: 20, position: 'relative', color: 'var(--text)' }}
        aria-label="Notifications"
      >
        🔔
        {unreadCount > 0 && (
          <span style={{ position: 'absolute', top: -4, right: -6, background: 'var(--danger)', color: '#fff', borderRadius: '999px', fontSize: 10, padding: '1px 5px', fontWeight: 700 }}>
            {unreadCount}
          </span>
        )}
      </button>

      {open && (

        <div className="notification-overlay" onClick={() => setOpen(false)}>
          {}
          <div className="notification-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
              <strong style={{ fontSize: 16, color: '#111827' }}>Notifications</strong>
              <button onClick={() => setOpen(false)} aria-label="Close" style={{ background: 'transparent', border: 'none', fontSize: 20, cursor: 'pointer', color: '#6b7280', lineHeight: 1 }}>✕</button>
            </div>

            {notifications.length === 0 && (
              <p style={{ padding: 28, color: '#6b7280', fontSize: 13, textAlign: 'center' }}>No notifications yet.</p>
            )}

            {notifications.map(n => (
              <div key={n._id} onClick={() => openNotif(n)}
                style={{ padding: '12px 18px', borderBottom: '1px solid #f3f4f6', cursor: 'pointer', background: n.read ? '#fff' : '#eef2ff' }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#111827' }}>{n.title}</p>
                {n.message && <p style={{ margin: '2px 0 0', fontSize: 12, color: '#6b7280' }}>{n.message}</p>}
                <p style={{ margin: '4px 0 0', fontSize: 11, color: '#9ca3af' }}>{new Date(n.createdAt).toLocaleString()}</p>
              </div>
            ))}

            {unreadCount > 0 && (
              <div style={{ padding: '12px 18px', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <button onClick={markAllRead} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  Mark all read
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
