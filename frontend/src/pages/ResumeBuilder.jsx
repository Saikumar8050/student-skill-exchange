import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ResumeBuilder() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { api.get('/resume').then(res => setResume(res.data)).finally(() => setLoading(false)); }, []);

  const download = async () => {
    const res = await api.get('/resume/pdf', { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  if (loading || !resume) return <p>Building your resume...</p>;

  return (
    <>
      <div className="topbar">
        <h1>Resume Builder</h1>
        <button className="btn" onClick={download}>Download Resume PDF</button>
      </div>

      <div className="card" style={{ maxWidth: 700 }}>
        <h2 style={{ margin: '0 0 4px' }}>{resume.name}</h2>
        <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>
          {[resume.email, resume.mobileNumber, resume.college].filter(Boolean).join(' · ')}
        </p>

        {resume.careerGoal && (
          <>
            <p className="card-title" style={{ marginTop: 16 }}>Career Objective</p>
            <p>Aspiring {resume.careerGoal} with hands-on experience gained through the Student Skill Exchange platform.</p>
          </>
        )}

        <p className="card-title" style={{ marginTop: 16 }}>Education</p>
        <p>{resume.course}{resume.year ? `, Year ${resume.year}` : ''}<br />{resume.college}</p>

        <p className="card-title" style={{ marginTop: 16 }}>Technical Skills</p>
        <div>{resume.skillsTeach.map(s => <span key={s.name} className="badge blue">{s.name} ({s.level})</span>)}</div>
        {resume.skillsTeach.length === 0 && <p className="empty-state">No skills added yet — visit My Skills.</p>}

        {resume.skillsLearn?.length > 0 && (
          <>
            <p className="card-title" style={{ marginTop: 16 }}>Currently Learning</p>
            <div>{resume.skillsLearn.map(s => <span key={s.name} className="badge yellow">{s.name} ({s.level})</span>)}</div>
          </>
        )}

        {resume.certificates?.length > 0 && (
          <>
            <p className="card-title" style={{ marginTop: 16 }}>Certifications</p>
            {resume.certificates.map(c => <p key={c._id} style={{ margin: '2px 0' }}>🏆 {c.title} — Certificate ID: {c.certificateId}</p>)}
          </>
        )}

        {resume.projects?.length > 0 && (
          <>
            <p className="card-title" style={{ marginTop: 16 }}>Projects</p>
            {resume.projects.map(p => <p key={p._id} style={{ margin: '2px 0' }}>• {p.title} — {p.description}</p>)}
          </>
        )}

        <p className="card-title" style={{ marginTop: 16 }}>Achievements</p>
        <p>{resume.completedSessions} peer sessions completed · {resume.badges.length} badges earned · Level {resume.level} ({resume.points} XP)</p>
      </div>
    </>
  );
}
