import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { GlassCard, EmptyState } from '../ui';
import { InvestmentProgressCard } from './InvestmentProgressCard';

export function ActiveInvestmentsList({ investments, loading }) {
  const items = (investments || []).slice(0, 5);

  return (
    <GlassCard>
      <div className="dash-section-header">
        <h3 className="text-title">Active investments</h3>
        <Link
          to="/dashboard/investments"
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--accent-color)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem',
            textDecoration: 'none',
          }}
        >
          View all <ChevronRight size={14} />
        </Link>
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Loading investments…</p>
      ) : items.length === 0 ? (
        <EmptyState message="No investments yet. Deposit funds to get started." />
      ) : (
        items.map((inv) => (
          <InvestmentProgressCard key={inv.id} investment={inv} />
        ))
      )}
    </GlassCard>
  );
}

export default ActiveInvestmentsList;
