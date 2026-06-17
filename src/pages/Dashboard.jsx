import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import {
  DollarSign, TrendingUp, Briefcase, ArrowUpRight,
  ArrowDownLeft, ChevronRight, ShieldCheck, Clock,
  Activity, Zap, BarChart2,
} from 'lucide-react';
import { COMPANY } from '../content/company';
import { StatCard, GlassCard, Spinner, AlertBanner } from '../components/ui';
import { BalanceHero } from '../components/dashboard/BalanceHero';
import { ActiveInvestmentsList } from '../components/dashboard/ActiveInvestmentsList';
import { ReferralCard } from '../components/dashboard/ReferralCard';
import { fmt, isToday } from '../lib/format';

const formatPendingCount = (n) => {
  const count = Number(n) || 0;
  if (count === 0) return 'None';
  if (count === 1) return '1 awaiting review';
  return `${count} awaiting review`;
};

const Dashboard = ({ theme, toggleTheme }) => {
  const { user, refreshUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [referralStats, setReferralStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [invLoading, setInvLoading] = useState(true);
  const [refLoading, setRefLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [statsRes, invRes, refRes, txRes] = await Promise.all([
          api.get('/dashboard/stats/'),
          api.get('/investments/'),
          api.get('/referrals/stats/').catch(() => ({ data: null })),
          api.get('/transactions/').catch(() => ({ data: [] })),
        ]);
        if (!cancelled) {
          setStats(statsRes.data);
          const inv = Array.isArray(invRes.data) ? invRes.data : invRes.data?.results || [];
          setInvestments(inv);
          setReferralStats(refRes.data);
          const tx = Array.isArray(txRes.data) ? txRes.data : txRes.data?.results || [];
          setTransactions(tx);
          await refreshUser();
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        if (!cancelled) {
          setLoading(false);
          setInvLoading(false);
          setRefLoading(false);
        }
      }
    })();
    return () => { cancelled = true; };
  }, [refreshUser]);

  const changePercent = useMemo(() => {
    if (!stats?.balance) return null;
    const balance = parseFloat(stats.balance) || 0;
    if (balance <= 0) return null;
    const todayProfit = transactions
      .filter((t) => t.transaction_type === 'profit' && t.status === 'completed' && isToday(t.created_at))
      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
    if (todayProfit === 0) return 0;
    return (todayProfit / balance) * 100;
  }, [stats, transactions]);

  const sortedInvestments = useMemo(() => {
    const order = { active: 0, pending: 1, completed: 2, cancelled: 3 };
    return [...investments].sort(
      (a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9),
    );
  }, [investments]);

  const statCards = stats
    ? [
        {
          title: 'Total Balance',
          value: fmt(stats.balance),
          change: 'Available funds',
          positive: null,
          icon: <DollarSign size={20} />,
          color: '#3b82f6',
        },
        {
          title: 'Total Earned',
          value: fmt(stats.total_earned),
          change: 'All-time returns',
          positive: true,
          icon: <TrendingUp size={20} />,
          color: '#10b981',
        },
        {
          title: 'Active Investments',
          value: String(stats.active_investments),
          change: 'Running strategies',
          positive: null,
          icon: <Briefcase size={20} />,
          color: '#8b5cf6',
        },
        {
          title: 'Total Withdrawn',
          value: fmt(stats.total_withdrawn),
          change: 'Approved, processing & completed',
          positive: null,
          icon: <ArrowUpRight size={20} />,
          color: '#f59e0b',
        },
      ]
    : [];

  const firstName = user?.full_name?.split(' ')[0] || 'Investor';

  return (
    <DashboardLayout
      title={`Good day, ${firstName}`}
      theme={theme}
      toggleTheme={toggleTheme}
    >
      {loading ? (
        <Spinner fullPage />
      ) : stats ? (
        <div className="dash-page">
          <BalanceHero
            balance={stats.balance}
            changePercent={changePercent}
            canWithdraw={stats.can_withdraw}
          />

          <div className="dash-stats-grid">
            {statCards.map((card, i) => (
              <StatCard
                key={card.title}
                index={i}
                title={card.title}
                value={card.value}
                change={card.change}
                positive={card.positive}
                icon={card.icon}
                accentColor={card.color}
              />
            ))}
          </div>

          <section>
            <h3 className="text-title" style={{ marginBottom: '1rem' }}>Quick actions</h3>
            <div className="dash-quick-grid">
              {[
                { label: 'Deposit', icon: <ArrowDownLeft size={22} />, path: '/deposit', color: '#10b981' },
                {
                  label: 'Withdraw',
                  icon: <ArrowUpRight size={22} />,
                  path: '/withdrawal',
                  color: '#3b82f6',
                  disabled: (stats.active_investments ?? 0) > 0,
                },
                { label: 'Investments', icon: <Zap size={22} />, path: '/dashboard/investments', color: '#8b5cf6' },
                { label: 'Analytics', icon: <BarChart2 size={22} />, path: '/analytics', color: '#f59e0b' },
              ].map((action) =>
                action.disabled ? (
                  <div
                    key={action.label}
                    className="dash-quick-card dash-quick-card--disabled"
                    title="Unavailable while an investment is active"
                  >
                    <span style={{ color: action.color }}>{action.icon}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{action.label}</span>
                  </div>
                ) : (
                  <Link key={action.label} to={action.path} className="dash-quick-card">
                    <span style={{ color: action.color }}>{action.icon}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{action.label}</span>
                  </Link>
                ),
              )}
            </div>
          </section>

          <ActiveInvestmentsList investments={sortedInvestments} loading={invLoading} />

          <ReferralCard stats={referralStats} loading={refLoading} />

          <div className="dashboard-middle-row">
            <GlassCard>
              <h3 className="text-title" style={{ marginBottom: '1.25rem' }}>Account status</h3>
              {[
                { label: 'Email Verification', status: user?.is_verified ? 'Verified' : 'Pending', ok: user?.is_verified, icon: <ShieldCheck size={16} /> },
                { label: 'Pending Deposits', status: formatPendingCount(stats.pending_deposits), ok: Number(stats.pending_deposits) === 0, icon: <Clock size={16} /> },
                { label: 'Pending Withdrawals', status: formatPendingCount(stats.pending_withdrawals), ok: Number(stats.pending_withdrawals) === 0, icon: <Activity size={16} /> },
                { label: 'Total Transactions', status: stats.total_transactions, ok: true, icon: <ArrowUpRight size={16} /> },
              ].map((item, i, arr) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '1rem',
                    borderBottom: i < arr.length - 1 ? '1px solid var(--border-color)' : 'none',
                    marginBottom: i < arr.length - 1 ? '0.5rem' : 0,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {item.icon}
                    {item.label}
                  </div>
                  <span
                    style={{
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.65rem',
                      borderRadius: '9999px',
                      background: item.ok ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                      color: item.ok ? '#10b981' : '#f59e0b',
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </GlassCard>

            <GlassCard>
              <div className="dash-section-header" style={{ marginBottom: '1rem' }}>
                <h3 className="text-title">Portfolio summary</h3>
                <Link
                  to="/analytics"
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
                  Full analytics <ChevronRight size={14} />
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                {[
                  { label: 'Total Invested', value: fmt(stats.total_invested), color: '#3b82f6' },
                  { label: 'Total Earned', value: fmt(stats.total_earned), color: '#10b981' },
                  { label: 'Net Withdrawn', value: fmt(stats.total_withdrawal_value), color: '#f59e0b' },
                  { label: 'Current Balance', value: fmt(stats.balance), color: '#8b5cf6' },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '1.15rem',
                      borderRadius: 'var(--radius-control)',
                      background: 'var(--bg-color)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <p className="text-label" style={{ marginBottom: '0.4rem' }}>{item.label}</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 800, color: item.color, letterSpacing: '-0.03em' }}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="dash-section-header">
              <h3 className="text-title">Contact & support</h3>
              <Link
                to="/contact"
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
                Contact form <ChevronRight size={14} />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{COMPANY.addressDisplay}</p>
              <a href={`mailto:${COMPANY.email.support}`} style={{ fontSize: '0.85rem', color: 'var(--accent-color)' }}>
                {COMPANY.email.support}
              </a>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{COMPANY.supportNote}</p>
          </GlassCard>
        </div>
      ) : (
        <AlertBanner variant="error">
          Failed to load dashboard data. Please refresh the page.
        </AlertBanner>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
