import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const { user } = useAuth();
  const [board, setBoard] = useState([]);
  const [myStats, setMyStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/gamification/leaderboard'), api.get('/gamification/me')])
      .then(([boardRes, meRes]) => { setBoard(boardRes.data); setMyStats(meRes.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading leaderboard...</p>;

  const medal = (rank) => rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;

  return (
    <>
      <div className="topbar"><h1>🏅 Leaderboard</h1></div>

      {myStats && (
        <div className="card" style={{ borderColor: 'var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p className="card-title" style={{ marginBottom: 4 }}>Your Progress</p>
              <p style={{ margin: 0 }}>Level {myStats.level} · {myStats.badges.length} badges</p>
            </div>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{myStats.points} XP</p>
          </div>
          <div className="progress-bar-bg" style={{ marginTop: 10 }}>
            <div className="progress-bar-fill" style={{ width: `${myStats.xpIntoLevel}%` }} />
          </div>
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 4, marginBottom: 0 }}>{myStats.xpIntoLevel}/{myStats.xpForNextLevel} XP to Level {myStats.level + 1}</p>
        </div>
      )}

      <div className="card">
        <table>
          <thead><tr><th>Rank</th><th>Name</th><th>Level</th><th>XP</th><th>Badges</th><th>Sessions</th></tr></thead>
          <tbody>
            {board.map(b => (
              <tr key={b._id} style={{ background: String(b._id) === String(user._id) ? '#eef2ff' : 'transparent' }}>
                <td>{medal(b.rank)}</td>
                <td>{b.name} {String(b._id) === String(user._id) && <span className="badge blue">You</span>}</td>
                <td>{b.level}</td>
                <td>{b.points}</td>
                <td>{b.badgeCount}</td>
                <td>{b.completedSessions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
