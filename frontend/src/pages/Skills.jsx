import { useEffect, useState } from 'react';
import api from '../services/api';

const emptySkill = () => ({ name: '', category: '', level: 'Beginner' });

export default function Skills() {
  const [meta, setMeta] = useState(null);
  const [teach, setTeach] = useState([]);
  const [learn, setLearn] = useState([]);
  const [msg, setMsg] = useState('');
  const [assessSkill, setAssessSkill] = useState(null);
  const [assessResult, setAssessResult] = useState(null);

  useEffect(() => {
    Promise.all([api.get('/users/meta'), api.get('/auth/me')]).then(([metaRes, meRes]) => {
      setMeta(metaRes.data);
      setTeach(meRes.data.skillsTeach.length ? meRes.data.skillsTeach : [emptySkill()]);
      setLearn(meRes.data.skillsLearn.length ? meRes.data.skillsLearn : [emptySkill()]);
    });
  }, []);

  const allSkillNames = meta ? Object.entries(meta.SKILL_CATEGORIES).flatMap(([cat, skills]) => skills.map(s => ({ name: s, category: cat }))) : [];

  const updateRow = (list, setList, idx, field, value) => {
    const copy = [...list];
    copy[idx] = { ...copy[idx], [field]: value };
    if (field === 'name') {
      const found = allSkillNames.find(s => s.name === value);
      copy[idx].category = found ? found.category : 'Other';
    }
    setList(copy);
  };

  const removeRow = (list, setList, idx) => setList(list.filter((_, i) => i !== idx));
  const addRow = (list, setList) => setList([...list, emptySkill()]);

  const saveTeach = async () => {
    const clean = teach.filter(s => s.name);
    const res = await api.put('/users/skills/teach', { skills: clean });
    setTeach(res.data.length ? res.data : [emptySkill()]);
    setMsg('Skills you can teach were saved.');
  };

  const saveLearn = async () => {
    const clean = learn.filter(s => s.name);
    const res = await api.put('/users/skills/learn', { skills: clean });
    setLearn(res.data.length ? res.data : [emptySkill()]);
    setMsg('Skills you want to learn were saved.');
  };

  const runAssessment = async (skillName) => {


    const correct = Math.floor(Math.random() * 4) + 6;
    const res = await api.post('/users/skills/assessment', { skillName, correctAnswers: correct, totalQuestions: 10 });
    setAssessResult({ skillName, score: correct, level: res.data.level, verified: res.data.verified });
    const meRes = await api.get('/auth/me');
    setTeach(meRes.data.skillsTeach);
  };

  if (!meta) return <p>Loading...</p>;

  const renderList = (list, setList, save, showAssess) => (
    <div className="card">
      {list.map((s, idx) => (
        <div className="skill-row" key={idx}>
          <select style={{ flex: 2 }} value={s.name} onChange={e => updateRow(list, setList, idx, 'name', e.target.value)}>
            <option value="">Select skill...</option>
            {allSkillNames.map(sk => <option key={sk.name} value={sk.name}>{sk.name} ({sk.category})</option>)}
          </select>
          <select style={{ flex: 1 }} value={s.level} onChange={e => updateRow(list, setList, idx, 'level', e.target.value)}>
            {meta.EXPERIENCE_LEVELS.map(l => <option key={l}>{l}</option>)}
          </select>
          {showAssess && s.name && (
            <button type="button" className="btn secondary small" onClick={() => runAssessment(s.name)}>Take Assessment</button>
          )}
          <button type="button" className="btn danger small" onClick={() => removeRow(list, setList, idx)}>Remove</button>
        </div>
      ))}
      <button type="button" className="btn secondary small" onClick={() => addRow(list, setList)}>+ Add Skill</button>
      <div style={{ marginTop: 12 }}>
        <button type="button" className="btn" onClick={save}>Save</button>
      </div>
    </div>
  );

  return (
    <>
      <div className="topbar"><h1>My Skills</h1></div>
      {msg && <p className="success-text">{msg}</p>}

      <p className="card-title">Skills I Can Teach</p>
      {renderList(teach, setTeach, saveTeach, true)}

      {assessResult && (
        <div className="card" style={{ borderColor: 'var(--success)' }}>
          <p className="card-title">Assessment Result — {assessResult.skillName}</p>
          <p>Score: {assessResult.score}/10 &nbsp;|&nbsp; Estimated Level: <b>{assessResult.level}</b> &nbsp;|&nbsp; {assessResult.verified ? '✅ Verified' : 'Not verified (score too low)'}</p>
        </div>
      )}

      <p className="card-title">Skills I Want to Learn</p>
      {renderList(learn, setLearn, saveLearn, false)}
    </>
  );
}
