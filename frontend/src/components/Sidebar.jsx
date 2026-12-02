import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SECTIONS = [
  {
    label: 'Main',
    links: [
      { to: '/dashboard', label: '🏠 Dashboard' },
      { to: '/profile', label: '👤 Profile' },
      { to: '/assistant', label: '🤖 Career Assistant' },
    ]
  },
  {
    label: 'Learning & Skills',
    links: [
      { to: '/skills', label: '🧩 My Skills' },
      { to: '/skill-gap', label: '📊 Skill Gap' },
      { to: '/learning', label: '📚 Learning Paths' },
      { to: '/certificates', label: '📜 Certificates' },
    ]
  },
  {
    label: 'Peer Network',
    links: [
      { to: '/search', label: '🔍 Search' },
      { to: '/recommendations', label: '✨Suggested Peers' },
      { to: '/requests', label: '🤝 Requests' },
      { to: '/sessions', label: '📅 Sessions' },
      { to: '/chat', label: '💬 Chat' },
      { to: '/leaderboard', label: '🏅 Leaderboard' },
    ]
  },
  {
    label: 'Projects & Showcase',
    links: [
      { to: '/projects', label: '👥 Projects' },
      { to: '/portfolio', label: '🏆 Portfolio' }
    ]
  },
  {
    label: 'Career & Jobs',
    links: [
      { to: '/resume', label: '📄 Resume Builder' },
      { to: '/jobs/recommended', label: '💼 Job Recommendations' },
      { to: '/applications', label: '📋 Applications' }
    ]
  }
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };


  const handleLinkClick = () => onClose();

  return (
    <div className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h2>SkillExchange</h2>
        <button className="sidebar-close-btn" onClick={onClose} aria-label="Close menu">✕</button>
      </div>
      <nav>
        {SECTIONS.map((section, idx) => (
          <div key={idx} style={{ marginBottom: 10 }}>
            {section.label && (
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6b7280', margin: '10px 12px 4px' }}>
                {section.label}
              </p>
            )}
            {section.links.map(l => (
              <NavLink key={l.to} to={l.to} onClick={handleLinkClick} className={({ isActive }) => isActive ? 'active' : ''}>
                {l.label}
              </NavLink>
            ))}
          </div>
        ))}

        {user?.role === 'admin' && (
          <div style={{ marginBottom: 10 }}>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6b7280', margin: '10px 12px 4px' }}>
              Admin
            </p>
            <NavLink to="/admin" onClick={handleLinkClick} className={({ isActive }) => isActive ? 'active' : ''}>🛠 Admin</NavLink>
          </div>
        )}

        <button onClick={handleLogout} style={{ marginTop: 8, color: '#f87171' }}>
          🚪 Logout
        </button>
      </nav>
    </div>
  );
}
