export default function StarRating({ value = 0, count }) {
  const full = Math.round(value);
  return (
    <span>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
      {typeof count === 'number' && <span style={{ color: '#6b7280', fontSize: 12 }}> ({value.toFixed ? value.toFixed(1) : value} · {count})</span>}
    </span>
  );
}
