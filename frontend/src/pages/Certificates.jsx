import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Certificates() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { api.get('/certificates').then(res => setCerts(res.data)).finally(() => setLoading(false)); }, []);

  const download = async (id, certificateId) => {
    const res = await api.get(`/certificates/${id}/pdf`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${certificateId}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  if (loading) return <p>Loading certificates...</p>;

  return (
    <>
      <div className="topbar"><h1>My Certificates</h1></div>

      {certs.length === 0 && (
        <p className="empty-state">Complete a Learning Path to earn your first certificate. Head to Learning Paths to get started.</p>
      )}

      {certs.map(c => (
        <div className="card" key={c._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderColor: 'var(--primary)' }}>
          <div>
            <p style={{ fontWeight: 700, fontSize: 18, margin: '0 0 4px' }}>🏆 {c.title}</p>
            <p style={{ margin: '0 0 6px', color: '#6b7280', fontSize: 13 }}>Certificate ID: {c.certificateId} · Issued {new Date(c.issuedAt).toLocaleDateString()}</p>
            <div>{c.skills.map(s => <span key={s} className="badge blue">{s}</span>)}</div>
          </div>
          <button className="btn small" onClick={() => download(c._id, c.certificateId)}>Download PDF</button>
        </div>
      ))}
    </>
  );
}
