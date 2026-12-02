import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';

export default function Portfolio() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    api.get('/auth/me').then(res => {
      setProfile(res.data);
      api.get(`/feedback/${res.data._id}`).then(fRes => setFeedback(fRes.data));
    });
  }, []);

  if (!profile) return <p>Loading...</p>;


  const earnedBadges = [];
  if (profile.completedSessions >= 1) earnedBadges.push('🏆 First Skill Exchange');
  if (profile.completedSessions >= 10) earnedBadges.push('🏆 10 Sessions Completed');
  if (profile.ratingAvg >= 4.5 && profile.ratingCount >= 3) earnedBadges.push('🏆 5-Star Mentor');
  if (profile.skillsTeach.length >= 3) earnedBadges.push('🏆 Multi-Skilled Mentor');

  return (
    <>
      <div className="topbar"><h1>My Portfolio</h1></div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: '0 0 4px' }}>{profile.name}</h2>
          <p style={{ margin: 0, color: '#6b7280' }}>{profile.course} · {profile.college}</p>
          <div style={{ marginTop: 8 }}><StarRating value={profile.ratingAvg} count={profile.ratingCount} /></div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--primary)' }}>{profile.points}</p>
          <p style={{ margin: 0, fontSize: 12, color: '#6b7280' }}>Points</p>
        </div>
      </div>

      <div className="grid-3">
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{profile.completedSessions}</p>
          <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Sessions Completed</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{profile.skillsTeach.length}</p>
          <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Skills Taught</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{feedback.length}</p>
          <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>Reviews Received</p>
        </div>
      </div>

      <div className="card">
        <p className="card-title">Skills</p>
        {profile.skillsTeach.map(s => (
          <span key={s.name} className="badge blue">{s.name} · {s.level} {s.verified && '✓'}</span>
        ))}
      </div>

      <div className="card">
        <p className="card-title">Badges & Achievements</p>
        {earnedBadges.length === 0 && <p className="empty-state">Complete sessions and get great ratings to earn badges.</p>}
        {earnedBadges.map(b => <span key={b} className="badge yellow">{b}</span>)}
      </div>

      <div className="card">
        <p className="card-title">Recent Feedback</p>
        {feedback.length === 0 && <p className="empty-state">No feedback yet.</p>}
        {feedback.slice(0, 5).map(f => (
          <div key={f._id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{f.fromUser.name} <span style={{ fontWeight: 400, fontSize: 12, color: '#6b7280' }}>rated you</span></p>
            <p style={{ margin: '2px 0' }}>
              <StarRating value={(f.teachingRating + f.communicationRating + f.knowledgeRating) / 3} />
            </p>
            {f.comment && <p style={{ margin: 0, fontStyle: 'italic', fontSize: 13 }}>"{f.comment}"</p>}
          </div>
        ))}
      </div>
    </>
  );
}
