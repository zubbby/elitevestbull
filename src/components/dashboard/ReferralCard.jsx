import { Users, Gift } from 'lucide-react';
import { GlassCard, CopyField, Spinner } from '../ui';
import { fmt, buildReferralRegisterUrl } from '../../lib/format';

export function ReferralCard({ stats, loading }) {
  if (loading) {
    return (
      <GlassCard>
        <Spinner />
      </GlassCard>
    );
  }

  const count = stats?.total_referrals ?? 0;
  const link = buildReferralRegisterUrl(stats?.referral_code);
  const earned = stats?.total_bonus_earned ?? stats?.total_bonus ?? 0;

  return (
    <GlassCard>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: 'rgba(139,92,246,0.12)',
            color: '#8b5cf6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Users size={22} />
        </div>
        <div>
          <h3 className="text-title">Referral program</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {count} {count === 1 ? 'Person' : 'People'}
          </p>
        </div>
      </div>

      <CopyField value={link} label="Referral URL" />

      <p
        style={{
          marginTop: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.9rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
        }}
      >
        <Gift size={16} style={{ color: '#8b5cf6' }} />
        Earned: {fmt(earned)}
      </p>
    </GlassCard>
  );
}

export default ReferralCard;
