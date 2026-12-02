

function evaluate(password = '') {
  const rules = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&#^()_\-+=]/.test(password)
  };
  const passedCount = Object.values(rules).filter(Boolean).length;
  const label = passedCount <= 2 ? 'Weak' : passedCount <= 4 ? 'Medium' : 'Strong';
  const color = passedCount <= 2 ? 'var(--danger)' : passedCount <= 4 ? 'var(--warning)' : 'var(--success)';
  return { rules, passedCount, label, color };
}

export default function PasswordStrengthMeter({ password }) {
  const { rules, passedCount, label, color } = evaluate(password);

  return (
    <div style={{ marginTop: -8, marginBottom: 14 }}>
      <div className="progress-bar-bg" style={{ height: 6, marginBottom: 6 }}>
        <div className="progress-bar-fill" style={{ width: `${(passedCount / 5) * 100}%`, background: color }} />
      </div>
      <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 600, color }}>{password ? label : ''}</p>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', fontSize: 11, color: '#6b7280', display: 'flex', flexWrap: 'wrap', gap: '4px 10px' }}>
        <li style={{ color: rules.length ? 'var(--success)' : '#9ca3af' }}>{rules.length ? '✓' : '○'} 8+ characters</li>
        <li style={{ color: rules.uppercase ? 'var(--success)' : '#9ca3af' }}>{rules.uppercase ? '✓' : '○'} Uppercase</li>
        <li style={{ color: rules.lowercase ? 'var(--success)' : '#9ca3af' }}>{rules.lowercase ? '✓' : '○'} Lowercase</li>
        <li style={{ color: rules.number ? 'var(--success)' : '#9ca3af' }}>{rules.number ? '✓' : '○'} Number</li>
        <li style={{ color: rules.special ? 'var(--success)' : '#9ca3af' }}>{rules.special ? '✓' : '○'} Special character</li>
      </ul>
    </div>
  );
}
