function Body({ text }) {
  const blocks = text.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
  return blocks.map((block, i) => {
    const lines = block.split('\n').map(l => l.trim());
    if (lines.every(l => l.startsWith('- '))) {
      return <ul key={i}>{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>;
    }
    return <p key={i}>{lines.join(' ')}</p>;
  });
}

export default function StudyMaterial({ sections }) {
  if (!sections || sections.length === 0) return null;

  const words = sections.reduce((n, s) => n + (s.body || '').split(/\s+/).length, 0);
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <div className="study">
      <div className="study-head">
        <h2>Study material</h2>
        <span>{sections.length} sections · about {minutes} min read</span>
      </div>
      {sections.map((s, i) => (
        <section className="study-section" key={i}>
          <h3><span className="study-num">{i + 1}</span>{s.heading}</h3>
          {s.body && <Body text={s.body} />}
          {s.code && <pre className="study-code"><code>{s.code}</code></pre>}
        </section>
      ))}
    </div>
  );
}
