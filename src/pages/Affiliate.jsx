import { useEffect, useState, useMemo } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { motion } from 'framer-motion';
import {
  Users, Copy, CheckCircle, Gift, TrendingUp,
  Share2, Link2,
} from 'lucide-react';
import { GlassCard, Spinner, StatCard, AlertBanner, CopyField } from '../components/ui';
import { fmtMoney, buildReferralRegisterUrl } from '../lib/format';

const Affiliate = ({ theme, toggleTheme }) => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listLoading, setListLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const referralCode = stats?.referral_code || user?.referral_code || '';

  const shareUrl = useMemo(
    () => buildReferralRegisterUrl(referralCode),
    [referralCode],
  );

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/referrals/stats/');
        if (!cancelled) setStats(res.data);
      } catch {
        if (!cancelled) {
          setError('Could not load affiliate stats.');
          setStats(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadList = async () => {
      setListLoading(true);
      try {
        const res = await api.get('/referrals/');
        const rows = Array.isArray(res.data) ? res.data : (res.data?.results || []);
        if (!cancelled) setReferrals(rows);
      } catch {
        if (!cancelled) setReferrals([]);
      } finally {
        if (!cancelled) setListLoading(false);
      }
    };
    loadList();
    return () => { cancelled = true; };
  }, []);

  const copyShare = async () => {
    const text = shareUrl;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const copyCode = async () => {
    if (!referralCode) return;
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const statCards = stats
    ? [
        {
          title: 'Total sign-ups',
          value: stats.total_referrals,
          sub: 'All-time referrals',
          icon: <Users size={20} />,
          color: '#3b82f6',
          bg: 'rgba(59,130,246,0.08)',
        },
        {
          title: 'Active',
          value: stats.active_referrals,
          sub: 'Currently active',
          icon: <TrendingUp size={20} />,
          color: '#10b981',
          bg: 'rgba(16,185,129,0.08)',
        },
        {
          title: 'Bonus earned',
          value: fmtMoney(stats.total_bonus_earned),
          sub: 'From referral program',
          icon: <Gift size={20} />,
          color: '#8b5cf6',
          bg: 'rgba(139,92,246,0.08)',
        },
        {
          title: 'Awaiting first bonus',
          value: stats.awaiting_bonus_count ?? 0,
          sub: 'Referred users who have not yet triggered a 5% invest bonus',
          icon: <Gift size={20} />,
          color: '#f59e0b',
          bg: 'rgba(245,158,11,0.08)',
        },
      ]
    : [];

  return (
    <DashboardLayout title="Affiliate program" theme={theme} toggleTheme={toggleTheme}>
      {loading && !stats ? (
        <Spinner fullPage />
      ) : (
        <div className="dash-page">
          {error && <AlertBanner variant="error">{error}</AlertBanner>}

          {stats && (
            <div className="dash-stats-grid">
              {statCards.map((s, i) => (
                <StatCard
                  key={s.title}
                  index={i}
                  title={s.title}
                  value={s.value}
                  change={s.sub}
                  icon={s.icon}
                  accentColor={s.color}
                />
              ))}
            </div>
          )}

          {/* Affiliate link */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="ui-glass-card"
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, background: 'rgba(139,92,246,0.1)',
                color: '#8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Share2 size={22} />
              </div>
              <div>
                <h2 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem', letterSpacing: '-0.02em' }}>
                  Your affiliate link
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Anyone who registers through this link is credited to you. Share it on social, email, or your website.
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                Referral code
              </p>
              <div className="referral-container">
                <div className="referral-display-box" style={{ padding: '0.65rem 1rem' }}>
                  <code style={{
                    fontSize: '1.05rem', fontWeight: 800, letterSpacing: '0.12em', color: '#8b5cf6', background: 'transparent', border: 'none', padding: 0
                  }}>
                    {referralCode || '—'}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  disabled={!referralCode}
                  className="referral-btn referral-btn-secondary"
                  style={{ opacity: referralCode ? 1 : 0.5 }}
                >
                  {copiedCode ? <CheckCircle size={16} style={{ color: '#10b981' }} /> : <Copy size={16} />}
                  Copy code
                </button>
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                Full registration URL
              </p>
              <div className="referral-container">
                <div className="referral-display-box">
                  <Link2 size={16} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                  <span className="referral-url-text">
                    {shareUrl || '—'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyShare}
                  disabled={!shareUrl}
                  className="referral-btn referral-btn-primary"
                  style={{ opacity: shareUrl ? 1 : 0.5 }}
                >
                  {copiedLink ? <CheckCircle size={16} /> : <Copy size={16} />} {copiedLink ? 'Copied!' : 'Copy link'}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Referrals table */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="dash-card"
            style={{ overflow: 'hidden', padding: 0 }}
          >
            <div style={{ padding: '1.25rem 1.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Your referrals</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                People who joined using your link or code.
              </p>
            </div>

            {listLoading ? (
              <div style={{ padding: '3rem', display: 'flex', justifyContent: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  border: '3px solid var(--border-color)', borderTopColor: '#3b82f6',
                  animation: 'spin 0.8s linear infinite',
                }} />
              </div>
            ) : referrals.length === 0 ? (
              <div style={{ padding: '2.75rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                No referrals yet. Share your link to get started.
              </div>
            ) : (
              <div className="dash-table-wrapper">
                <div className="dash-table-min-width-md">
                  <div style={{
                    display: 'grid', gridTemplateColumns: '1.1fr 1.3fr 0.95fr 0.85fr 1.1fr',
                    gap: '0.75rem', padding: '0.65rem 1.75rem', background: 'var(--bg-color)',
                    borderBottom: '1px solid var(--border-color)',
                  }}>
                    {['Name', 'Email', 'Bonus', 'Status', 'Joined'].map((h) => (
                      <span key={h} style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
                        {h}
                      </span>
                    ))}
                  </div>
                  {referrals.map((r, idx) => (
                    <div
                      key={r.id}
                      style={{
                        display: 'grid', gridTemplateColumns: '1.1fr 1.3fr 0.95fr 0.85fr 1.1fr',
                        gap: '0.75rem', padding: '1rem 1.75rem', alignItems: 'center',
                        borderBottom: idx < referrals.length - 1 ? '1px solid var(--border-color)' : 'none',
                        fontSize: '0.82rem',
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{r.referred_user_name || '—'}</span>
                      <span style={{ color: 'var(--text-secondary)', wordBreak: 'break-all' }}>{r.referred_user_email}</span>
                      <span style={{ fontWeight: 700, color: '#8b5cf6' }}>{fmtMoney(r.bonus_earned)}</span>
                      <span style={{
                        fontWeight: 700, fontSize: '0.75rem', textTransform: 'capitalize',
                        padding: '0.25rem 0.55rem', borderRadius: 9999, width: 'fit-content',
                        background: r.is_active ? 'rgba(16,185,129,0.1)' : 'rgba(161,161,170,0.12)',
                        color: r.is_active ? '#10b981' : 'var(--text-secondary)',
                      }}>
                        {r.is_active ? 'active' : 'inactive'}
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {r.created_at ? new Date(r.created_at).toLocaleString() : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </DashboardLayout>
  );
};

export default Affiliate;
