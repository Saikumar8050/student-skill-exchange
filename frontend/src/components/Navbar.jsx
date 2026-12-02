import NotificationBell from './NotificationBell';

export default function Navbar({ onToggleSidebar }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="navbar-hamburger" onClick={onToggleSidebar} aria-label="Toggle menu">
          ☰
        </button>
        <span className="navbar-title">SkillExchange</span>
      </div>
      <NotificationBell />
    </header>
  );
}
