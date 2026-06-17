import { CheckCircle } from 'lucide-react';
import { Badge } from '../ui';
import { fmt, fmtDate } from '../../lib/format';

const statusVariant = (s) => {
  const map = { active: 'success', completed: 'info', pending: 'warning', cancelled: 'danger' };
  return map[String(s).toLowerCase()] || 'neutral';
};

export function InvestmentProgressCard({ investment }) {
  const inv = investment;
  const totalDays = inv.total_payout_cycles ?? inv.plan?.duration_days ?? 0;
  const earnedDays = inv.payouts_completed ?? Math.floor(parseFloat(inv.days_elapsed || 0));
  const progress = inv.progress_percentage ?? 0;
  const daily = inv.daily_earning ?? inv.daily_return;

  return (
    <div className="dash-investment-item">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <CheckCircle size={18} style={{ color: 'var(--success-color)', flexShrink: 0 }} />
          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
            {inv.plan?.name || 'Investment plan'}
          </span>
        </div>
        <Badge variant={statusVariant(inv.status)}>
          {String(inv.status || '').toUpperCase()}
        </Badge>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div
          style={{
            height: 8,
            borderRadius: 9999,
            background: 'var(--surface-elevated)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${Math.min(100, progress)}%`,
              borderRadius: 9999,
              background: 'var(--gradient-accent)',
              transition: 'width 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: '0.85rem',
          display: 'grid',
          gap: '0.35rem',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
        }}
      >
        <p>
          <strong style={{ color: 'var(--text-primary)' }}>Capital:</strong> {fmt(inv.amount)}
        </p>
        <p>
          <strong style={{ color: 'var(--text-primary)' }}>Daily earning:</strong> {fmt(daily)}
        </p>
        <p>
          <strong style={{ color: 'var(--text-primary)' }}>Invested on:</strong>{' '}
          {fmtDate(inv.start_date || inv.created_at)}
        </p>
        <p>
          <strong style={{ color: 'var(--text-primary)' }}>Earned:</strong>{' '}
          {earnedDays} of {totalDays} days
          {inv.remaining_payout_cycles != null && inv.status === 'active' ? (
            <span> · {inv.remaining_payout_cycles} remaining</span>
          ) : null}
        </p>
        {inv.next_payout_at && inv.status === 'active' ? (
          <p style={{ fontSize: '0.78rem' }}>
            Next payout: {new Date(inv.next_payout_at).toLocaleString()}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default InvestmentProgressCard;
