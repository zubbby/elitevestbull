export function EmptyState({ icon, title, message }) {
  return (
    <div className="ui-empty">
      {icon ? <div style={{ marginBottom: '0.75rem', opacity: 0.4 }}>{icon}</div> : null}
      {title ? <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>{title}</p> : null}
      {message ? <p style={{ fontSize: '0.9rem', maxWidth: 360, margin: '0 auto' }}>{message}</p> : null}
    </div>
  );
}

export default EmptyState;
