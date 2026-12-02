import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import StudyMaterial from '../components/StudyMaterial';

export default function LearningModule() {
  const { id: pathId, moduleId } = useParams();
  const navigate = useNavigate();
  const [path, setPath] = useState(null);
  const [moduleDef, setModuleDef] = useState(null);
  const [readProgress, setReadProgress] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/learning/paths/${pathId}`).then(res => {
      setPath(res.data);
      const m = res.data.modules.find(mod => mod._id === moduleId);
      setModuleDef(m);
    });
  }, [pathId, moduleId]);

  const markStudied = async (pct) => {
    setReadProgress(pct);
    await api.put(`/learning/module/${moduleId}/progress`, { pathId, progress: pct });
  };

  const submitCompletion = async () => {
    setError('');
    setSaving(true);
    try {
      const quizAnswers = moduleDef.quiz.map((_, i) => answers[i] ?? -1);
      const res = await api.post(`/learning/module/${moduleId}/complete`, { pathId, quizAnswers: moduleDef.quiz.length ? quizAnswers : undefined });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete module');
    } finally {
      setSaving(false);
    }
  };

  if (!path || !moduleDef) return <p>Loading module...</p>;

  return (
    <>
      <div className="topbar">
        <div>
          <h1>{moduleDef.title}</h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280' }}>Part of <Link to={`/learning/${pathId}`} style={{ color: 'var(--primary)' }}>{path.title}</Link></p>
        </div>
      </div>

      <div className="card">
        <p className="card-title">Description</p>
        <p>{moduleDef.description}</p>

        {moduleDef.objectives?.length > 0 && (
          <>
            <p className="card-title" style={{ marginTop: 16 }}>Learning Objectives</p>
            <ul>{moduleDef.objectives.map(o => <li key={o}>{o}</li>)}</ul>
          </>
        )}

        {moduleDef.videoUrl && (
          <p><a href={moduleDef.videoUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>📺 Watch video material</a></p>
        )}
        {moduleDef.referenceUrl && (
          <p><a href={moduleDef.referenceUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>📖 Reference material</a></p>
        )}
        {moduleDef.practiceTask && (
          <>
            <p className="card-title" style={{ marginTop: 16 }}>Practice Task</p>
            <p>{moduleDef.practiceTask}</p>
          </>
        )}
      </div>

      <StudyMaterial sections={moduleDef.content} />

      <div className="card">
        <p className="card-title">Mark your study progress</p>
        <div style={{ display: 'flex', gap: 8 }}>
          {[25, 50, 75, 100].map(pct => (
            <button key={pct} className={`btn small ${readProgress >= pct ? '' : 'secondary'}`} onClick={() => markStudied(pct)}>{pct}%</button>
          ))}
        </div>
      </div>

      {!result && moduleDef.quiz?.length > 0 && (
        <div className="card">
          <p className="card-title">Assessment ({moduleDef.quiz.length} questions, pass mark {moduleDef.passMarkPercent}%)</p>
          {moduleDef.quiz.map((q, qi) => (
            <div key={qi} style={{ marginBottom: 16 }}>
              <p style={{ fontWeight: 600, marginBottom: 8 }}>{qi + 1}. {q.question}</p>
              {q.options.map((opt, oi) => (
                <label key={oi} style={{ display: 'block', fontWeight: 400, marginBottom: 4 }}>
                  <input
                    type="radio"
                    name={`q${qi}`}
                    style={{ width: 'auto', marginRight: 8 }}
                    checked={answers[qi] === oi}
                    onChange={() => setAnswers({ ...answers, [qi]: oi })}
                  />
                  {opt}
                </label>
              ))}
            </div>
          ))}
          {error && <p className="error-text">{error}</p>}
          <p style={{ fontSize: 13, color: '#6b7280' }}>Answered {Object.keys(answers).length} of {moduleDef.quiz.length}</p>
          <button className="btn" onClick={submitCompletion} disabled={saving}>{saving ? 'Submitting...' : 'Submit & Complete Module'}</button>
        </div>
      )}

      {!result && !moduleDef.quiz?.length && (
        <div className="card">
          {error && <p className="error-text">{error}</p>}
          <button className="btn" onClick={submitCompletion} disabled={saving}>{saving ? 'Completing...' : 'Mark Module Completed'}</button>
        </div>
      )}

      {result && (
        <div className="card" style={{ borderColor: 'var(--success)', textAlign: 'center' }}>
          <p style={{ fontSize: 32 }}>✅</p>
          <p className="card-title">Module Completed!</p>
          {result.score !== null && result.score !== undefined && <p>Quiz score: {result.score}%</p>}
          {result.pathCompleted && <p className="success-text">🎉 You completed the entire learning path! A badge was added to your Portfolio.</p>}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
            <button className="btn" onClick={() => navigate(`/learning/${pathId}`)}>Back to Path</button>
            <button className="btn secondary" onClick={() => navigate('/jobs/recommended')}>Check Job Matches</button>
          </div>
        </div>
      )}
    </>
  );
}
