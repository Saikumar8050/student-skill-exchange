import { useEffect, useRef, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Chat() {
  const { user } = useAuth();
  const [inbox, setInbox] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  const loadInbox = () => api.get('/messages/inbox').then(res => setInbox(res.data));
  useEffect(() => { loadInbox(); }, []);

  useEffect(() => {
    if (!active) return;
    const load = () => api.get(`/messages/${active._id}`).then(res => setMessages(res.data));
    load();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, [active]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!text.trim()) return;
    await api.post('/messages', { receiverId: active._id, text });
    setText('');
    const res = await api.get(`/messages/${active._id}`);
    setMessages(res.data);
    loadInbox();
  };

  return (
    <>
      <div className="topbar"><h1>Chat</h1></div>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <p className="card-title">Conversations</p>
          {inbox.length === 0 && <p className="empty-state">Accept a request to start chatting with your learning partner.</p>}
          {inbox.map(c => (
            <div key={c.user._id} onClick={() => setActive(c.user)}
              style={{ padding: '10px 6px', cursor: 'pointer', borderBottom: '1px solid var(--border)', background: active?._id === c.user._id ? '#eef2ff' : 'transparent', borderRadius: 6 }}>
              <p style={{ fontWeight: 600, margin: 0 }}>{c.user.name} {c.unread && <span className="badge red">new</span>}</p>
              <p style={{ margin: 0, fontSize: 13, color: '#6b7280' }}>{c.lastMessage}</p>
            </div>
          ))}
        </div>

        <div className="card">
          {!active ? <p className="empty-state">Select a conversation to start chatting.</p> : (
            <>
              <p className="card-title">{active.name}</p>
              <div className="chat-window">
                {messages.map(m => (
                  <div key={m._id} className={`chat-bubble ${String(m.sender) === String(user._id) ? 'mine' : 'theirs'}`}>
                    {m.text}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Type a message..." style={{ marginBottom: 0 }} />
                <button className="btn" onClick={send}>Send</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
