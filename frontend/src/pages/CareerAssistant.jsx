import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const QUICK_QUESTIONS = [
  'What skills should I learn?',
  'Why am I not getting job recommendations?',
  'What should I learn next?',
  'Which jobs should I apply for?',
  'Which peers can mentor me?'
];

export default function CareerAssistant() {
  const [role, setRole] = useState('');
  const [meta, setMeta] = useState(null);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi! I'm your Career Assistant. Set your career goal below (or on your Profile page) and ask me anything about your skill gap, learning path, or job matches." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    api.get('/users/meta').then(res => setMeta(res.data));
    api.get('/auth/me').then(res => setRole(res.data.careerGoal || ''));
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (text) => {
    const question = text || input;
    if (!question.trim()) return;
    setMessages(m => [...m, { from: 'user', text: question }]);
    setInput('');
    setLoading(true);
    try {
      const res = await api.post('/assistant/ask', { message: question, role });
      setMessages(m => [...m, { from: 'bot', text: res.data.reply, summary: res.data.summary }]);
    } catch (err) {
      setMessages(m => [...m, { from: 'bot', text: err.response?.data?.message || 'Something went wrong.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="topbar"><h1>🤖 AI Career Assistant</h1></div>

      {meta && (
        <div className="card">
          <label>Analyzing career goal:</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="">Select a role...</option>
            {Object.keys(meta.ROLE_REQUIREMENTS).map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
      )}

      <div className="card">
        <div style={{ maxHeight: 440, overflowY: 'auto', marginBottom: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ marginBottom: 12, textAlign: m.from === 'user' ? 'right' : 'left' }}>
              <div className={`chat-bubble ${m.from === 'user' ? 'mine' : 'theirs'}`} style={{ display: 'inline-block', maxWidth: '85%', textAlign: 'left' }}>
                {m.text}
              </div>
              {m.summary?.matchingPath && (
                <p style={{ margin: '6px 0 0', fontSize: 13 }}>
                  <Link to={`/learning/${m.summary.matchingPath._id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>Open {m.summary.matchingPath.title} →</Link>
                </p>
              )}
            </div>
          ))}
          {loading && <p style={{ color: '#6b7280', fontSize: 13 }}>Thinking...</p>}
          <div ref={bottomRef} />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          {QUICK_QUESTIONS.map(q => (
            <button key={q} className="btn small secondary" onClick={() => send(q)} disabled={loading}>{q}</button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask about your skills, learning path, or job matches..." style={{ marginBottom: 0 }} />
          <button className="btn" onClick={() => send()} disabled={loading}>Ask</button>
        </div>
      </div>
    </>
  );
}
