import { Link } from 'react-router-dom';

const swaps = ['Java ↔ Python', 'SQL ↔ React', 'Figma ↔ Node.js'];

function SwapArt() {
  return (
    <svg
      className="auth-swap"
      viewBox="0 0 440 290"
      role="img"
      aria-label="Priya teaches Java and SQL and wants Python. Arjun teaches Python and wants Java."
    >
      <rect x="0.5" y="10.5" width="190" height="150" rx="14" fill="#182847" stroke="#ffffff" strokeOpacity="0.14" />
      <circle cx="30" cy="42" r="14" fill="#f5b841" />
      <text x="30" y="47" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f1b33">P</text>
      <text x="52" y="47" fontSize="15" fontWeight="600" fill="#ffffff">Shivani</text>
      <text x="16" y="82" fontSize="10" letterSpacing="1.2" fill="#8ea2c8">TEACHES</text>
      <rect x="16" y="90" width="48" height="24" rx="12" fill="#ffffff" fillOpacity="0.1" />
      <text x="40" y="106" textAnchor="middle" fontSize="12" fill="#ffffff">Java</text>
      <rect x="70" y="90" width="48" height="24" rx="12" fill="#ffffff" fillOpacity="0.1" />
      <text x="94" y="106" textAnchor="middle" fontSize="12" fill="#ffffff">SQL</text>
      <text x="16" y="141" fontSize="10" letterSpacing="1.2" fill="#8ea2c8">WANTS</text>
      <rect x="70" y="124" width="64" height="24" rx="12" fill="none" stroke="#f5b841" />
      <text x="102" y="140" textAnchor="middle" fontSize="12" fill="#f5b841">Python</text>

      <rect x="250.5" y="120.5" width="190" height="150" rx="14" fill="#182847" stroke="#ffffff" strokeOpacity="0.14" />
      <circle cx="280" cy="152" r="14" fill="#f5b841" />
      <text x="280" y="157" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f1b33">A</text>
      <text x="302" y="157" fontSize="15" fontWeight="600" fill="#ffffff">Saikumar</text>
      <text x="266" y="192" fontSize="10" letterSpacing="1.2" fill="#8ea2c8">TEACHES</text>
      <rect x="266" y="200" width="64" height="24" rx="12" fill="#ffffff" fillOpacity="0.1" />
      <text x="298" y="216" textAnchor="middle" fontSize="12" fill="#ffffff">Python</text>
      <rect x="336" y="200" width="44" height="24" rx="12" fill="#ffffff" fillOpacity="0.1" />
      <text x="358" y="216" textAnchor="middle" fontSize="12" fill="#ffffff">ML</text>
      <text x="266" y="251" fontSize="10" letterSpacing="1.2" fill="#8ea2c8">WANTS</text>
      <rect x="320" y="234" width="50" height="24" rx="12" fill="none" stroke="#f5b841" />
      <text x="345" y="250" textAnchor="middle" fontSize="12" fill="#f5b841">Java</text>

      <path d="M191 88 Q220 88 220 118" fill="none" stroke="#f5b841" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M220 162 Q220 192 249 192" fill="none" stroke="#f5b841" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="220" cy="140" r="22" fill="#f5b841" />
      <g transform="translate(220 140)" stroke="#0f1b33" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-10 -5 H10 M6 -9 L10 -5 L6 -1" />
        <path d="M10 5 H-10 M-6 1 L-10 5 L-6 9" />
      </g>
    </svg>
  );
}

export default function AuthShell({ title, subtitle, tab, children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-art">
        <div className="auth-brand">Skill<span>Exchange</span></div>

        <div className="auth-art-main">
          <h2>Teach what you know.<br />Learn what you don't.</h2>
          <p>
            Swap skills with other students, follow a learning path at your own pace
            and see which jobs fit what you can already do.
          </p>
          <SwapArt />
        </div>

        <ul className="auth-swaps">
          {swaps.map(s => <li key={s}>{s}</li>)}
        </ul>
      </aside>

      <main className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">Skill<span>Exchange</span></div>

          {tab && (
            <div className="auth-tabs">
              <Link to="/login" className={tab === 'login' ? 'on' : ''}>Log in</Link>
              <Link to="/register" className={tab === 'register' ? 'on' : ''}>Sign up</Link>
            </div>
          )}

          <h1>{title}</h1>
          <p className="auth-sub">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
