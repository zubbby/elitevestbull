import clsx from 'clsx';

const presets = {
  success: { bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b' },
  danger: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' },
  info: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' },
  neutral: { bg: 'var(--surface-elevated)', color: 'var(--text-secondary)' },
};

export function Badge({ children, variant = 'neutral', className, style }) {
  const p = presets[variant] || presets.neutral;
  return (
    <span
      className={clsx('ui-badge', className)}
      style={{ background: p.bg, color: p.color, ...style }}
    >
      {children}
    </span>
  );
}

export function StatusPill({ status }) {
  const s = String(status || '').toLowerCase();
  const map = {
    active: 'success',
    completed: 'info',
    approved: 'success',
    pending: 'warning',
    rejected: 'danger',
    cancelled: 'danger',
    processing: 'warning',
  };
  return (
    <Badge variant={map[s] || 'neutral'}>
      {String(status || '').replace(/_/g, ' ')}
    </Badge>
  );
}

export default Badge;
