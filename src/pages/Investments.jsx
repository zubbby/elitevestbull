import { useCallback, useEffect, useRef, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Clock, CheckCircle, XCircle, Wallet, ChevronRight,
  Zap, AlertCircle, Sparkles, Shield, MapPin, BadgeCheck, RefreshCw, Mail,
} from 'lucide-react';
import { COMPANY } from '../content/company';
import { GlassCard, Spinner, AlertBanner } from '../components/ui';
import { fmt } from '../lib/format';

const statusConfig = {
  active: { label: 'Active', color: '#10b981', bg: 'rgba(16,185,129,0.08)', icon: <TrendingUp size={14} /> },
  completed: { label: 'Completed', color: '#3b82f6', bg: 'rgba(59,130,246,0.08)', icon: <CheckCircle size={14} /> },
  cancelled: { label: 'Cancelled', color: '#ef4444', bg: 'rgba(239,68,68,0.08)', icon: <XCircle size={14} /> },
  pending: { label: 'Pending', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', icon: <Clock size={14} /> },
};

const TRUST_POINTS = [
  { icon: <MapPin size={16} />, text: `Registered office: ${COMPANY.addressDisplay}` },
  { icon: <BadgeCheck size={16} />, text: `${COMPANY.legalName} — incorporated in ${COMPANY.jurisdiction}` },
  { icon: <Clock size={16} />, text: COMPANY.businessHours },
  { icon: <Shield size={16} />, text: 'Transparent terms with no hidden withdrawal charges' },
  { icon: <Mail size={16} />, text: `Investor support: ${COMPANY.email.support}` },
  { icon: <TrendingUp size={16} />, text: `${COMPANY.sectorNames} — consistent reporting and daily payouts` },
];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function planQualificationMessage(plan) {
  if (!plan) return '';
  const name = plan.name || '';
  const pct = parseFloat(plan.daily_return_percent || 0).toFixed(1);
  const bonus = parseFloat(plan.welcome_bonus_amount || 0);
  if (bonus > 0) {
    return `Your balance qualifies for the ${name} with ${pct}% daily returns and a $${bonus.toFixed(0)} welcome bonus.`;
  }
  return `Your balance qualifies for the ${name} with ${pct}% daily returns.`;
}

const Investments = ({ theme, toggleTheme }) => {
  const { user, refreshUser } = useAuth();
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [flowPreview, setFlowPreview] = useState(null);
  const [flowOpen, setFlowOpen] = useState(false);
  const [flowStep, setFlowStep] = useState(0);
  const [flowDone, setFlowDone] = useState(false);
  const [flowError, setFlowError] = useState('');
  const [activating, setActivating] = useState(false);
  const flowAbort = useRef(false);

  const loadInvestments = useCallback(async () => {
    try {
      await refreshUser();
      const res = await api.get('/investments/');
      const data = Array.isArray(res.data) ? res.data : (res.data?.results || []);
      setInvestments(data);
      setError('');
    } catch {
      setError('Failed to load investments.');
    } finally {
      setLoading(false);
    }
  }, [refreshUser]);

  useEffect(() => {
    loadInvestments();
  }, [loadInvestments]);

  const active = investments.filter((i) => i.status === 'active');
  const completed = investments.filter((i) => i.status === 'completed');
  const hasActive = active.length > 0;
  const balanceNum = parseFloat(user?.balance || 0);
  const [previewHint, setPreviewHint] = useState(null);

  useEffect(() => {
    if (hasActive || balanceNum < 5) {
      setPreviewHint(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const pv = await api.get('/investments/preview/');
        if (!cancelled) setPreviewHint(pv.data);
      } catch {
        if (!cancelled) setPreviewHint(null);
      }
    })();
    return () => { cancelled = true; };
  }, [hasActive, balanceNum]);

  const canAutoInvest = !hasActive && previewHint?.eligible === true;

  const fetchPreview = async () => {
    const res = await api.get('/investments/preview/');
    return res.data;
  };

  const runActivationFlow = async () => {
    flowAbort.current = false;
    setFlowError('');
    setFlowDone(false);
    setFlowStep(0);
    setActivating(true);
    let pv;
    try {
      pv = await fetchPreview();
      setFlowPreview(pv);
    } catch {
      setFlowError('Could not load investment preview.');
      setActivating(false);
      return;
    }
    if (!pv.eligible) {
      setFlowError(pv.message || 'You are not eligible to invest right now.');
      setActivating(false);
      return;
    }

    const steps = [
      { text: 'Analyzing available account balance…', ms: 1600 },
      { text: 'Matching your balance to the most profitable eligible investment plan…', ms: 1800 },
      { text: planQualificationMessage(pv.plan), ms: 2200 },
      { text: 'Preparing full-balance investment…', ms: 1400 },
      {
        text:
          parseFloat(pv.welcome_bonus_amount) > 0
            ? 'Applying welcome bonus…'
            : 'Confirming plan benefits (no welcome bonus on this tier)…',
        ms: 1500,
      },
    ];

    for (let i = 0; i < steps.length; i++) {
      if (flowAbort.current) return;
      setFlowStep(i);
      await delay(steps[i].ms);
    }
    if (flowAbort.current) return;
    setFlowStep(steps.length);
    try {
      const createRes = await api.post('/investments/create/', {});
      if (createRes.data?.email_notifications?.some((n) => !n.ok)) {
        console.warn(
          '[Email] Investment was created but one or more notification emails failed. See grouped errors above.',
        );
      }
      await refreshUser();
      await loadInvestments();
      setFlowDone(true);
    } catch (err) {
      const d = err.response?.data;
      const msg =
        typeof d === 'string'
          ? d
          : d?.error || d?.detail || (d && typeof d === 'object' ? JSON.stringify(d) : 'Activation failed.');
      setFlowError(msg);
    } finally {
      setActivating(false);
    }
  };

  const openFlow = () => {
    setFlowOpen(true);
    setFlowPreview(null);
    setFlowError('');
    setFlowDone(false);
    setFlowStep(0);
    runActivationFlow();
  };

  const closeFlow = () => {
    flowAbort.current = true;
    setFlowOpen(false);
    setActivating(false);
    setFlowDone(false);
    setFlowStep(0);
    setFlowError('');
    setFlowPreview(null);
  };

  const totalDeployed = active.reduce((s, i) => s + parseFloat(i.amount), 0);
  const totalEarned = investments.reduce((s, i) => s + parseFloat(i.total_earned || 0), 0);

  const progressPct = flowDone
    ? 100
    : activating
      ? Math.min(95, ((flowStep + 0.4) / 6) * 100)
      : flowError && !flowPreview?.eligible
        ? 0
        : Math.min(90, (flowStep / 5) * 88);

  return (
    <DashboardLayout title="My Investments" theme={theme} toggleTheme={toggleTheme}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        {/* Hero + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.1) 100%)',
            border: '1px solid var(--border-color)',
            borderRadius: 20,
            padding: '1.5rem 1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div style={{ flex: '1 1 280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Sparkles size={18} style={{ color: '#8b5cf6' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)' }}>
                Automated deployment
              </span>
            </div>
            <h2 style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.02em', marginBottom: '0.45rem' }}>
              Full-balance intelligent investing
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55, maxWidth: 560 }}>
              Your balance is matched to the highest qualifying plan without being deducted. The system assigns Silver, Diamond, Gold, or Mercury from your capital, applies any welcome bonus, and credits daily profit to your balance every 24 hours from activation.
            </p>
          </div>
          <div style={{ textAlign: 'right', minWidth: 200 }}>
            <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>Available balance</p>
            <p style={{ fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.03em' }}>{fmt(user?.balance)}</p>
            <button
              type="button"
              onClick={openFlow}
              disabled={!canAutoInvest}
              style={{
                marginTop: '0.85rem',
                width: '100%',
                maxWidth: 280,
                padding: '0.85rem 1.1rem',
                borderRadius: 12,
                border: 'none',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: canAutoInvest ? 'pointer' : 'not-allowed',
                background: canAutoInvest ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'var(--border-color)',
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
              }}
            >
              {completed.length > 0 && canAutoInvest ? (
                <>
                  <RefreshCw size={17} /> Reinvest earnings
                </>
              ) : (
                <>
                  <Zap size={17} /> Start automated investment
                </>
              )}
            </button>
            {!canAutoInvest && (
              <p style={{ fontSize: '0.72rem', color: '#f59e0b', marginTop: '0.5rem', maxWidth: 280, marginLeft: 'auto' }}>
                {hasActive
                  ? 'Wait until your active strategy matures, then reinvest in one tap.'
                  : (previewHint?.message || 'Checking eligibility…')}
              </p>
            )}
          </div>
        </motion.div>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
          {[
            { label: 'Active strategies', value: active.length, icon: <Zap size={18} />, color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)' },
            { label: 'Capital deployed', value: fmt(totalDeployed), icon: <Wallet size={18} />, color: '#3b82f6', bg: 'rgba(59,130,246,0.08)' },
            { label: 'Total earned', value: fmt(totalEarned), icon: <TrendingUp size={18} />, color: '#10b981', bg: 'rgba(16,185,129,0.08)' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                borderRadius: 18,
                padding: '1.35rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 12, background: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {s.icon}
              </div>
              <div>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{s.label}</p>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.03em' }}>{s.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Portfolio table */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 20, overflow: 'hidden' }}
        >
          <div style={{ padding: '1.35rem 1.75rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>Portfolio</h3>
            <Link to="/plans" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#3b82f6', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Plan tiers (info) <ChevronRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div style={{ padding: '4rem', display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', border: '3px solid var(--border-color)', borderTopColor: '#3b82f6', animation: 'invSpin 0.8s linear infinite' }} />
            </div>
          ) : error ? (
            <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#ef4444' }}>
              <AlertCircle size={18} /> {error}
            </div>
          ) : investments.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <Wallet size={40} style={{ color: 'var(--text-secondary)', opacity: 0.35, margin: '0 auto 1rem' }} />
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No investments yet.</p>
              <button
                type="button"
                onClick={openFlow}
                disabled={!canAutoInvest}
                style={{
                  padding: '0.65rem 1.35rem',
                  borderRadius: 12,
                  border: 'none',
                  fontWeight: 700,
                  background: canAutoInvest ? '#3b82f6' : 'var(--border-color)',
                  color: '#fff',
                  cursor: canAutoInvest ? 'pointer' : 'not-allowed',
                }}
              >
                Run automated investment
              </button>
            </div>
          ) : (
            <div className="dash-table-wrapper">
              <div className="dash-table-min-width-lg">
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 100px', gap: '0.75rem', padding: '0.75rem 1.75rem', background: 'var(--bg-color)', borderBottom: '1px solid var(--border-color)' }}>
                  {['Plan', 'Principal', 'Daily', 'Welcome bonus', 'Earned', 'Progress', 'Status'].map((h) => (
                    <span key={h} style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
                      {h}
                    </span>
                  ))}
                </div>
                {investments.map((inv, idx) => {
                  const cfg = statusConfig[inv.status] || statusConfig.pending;
                  const pct = inv.progress_percentage || 0;
                  const wb = parseFloat(inv.welcome_bonus_applied || 0);
                  return (
                    <div
                      key={inv.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 100px',
                        gap: '0.75rem',
                        padding: '1.05rem 1.75rem',
                        alignItems: 'center',
                        borderBottom: idx < investments.length - 1 ? '1px solid var(--border-color)' : 'none',
                        fontSize: '0.82rem',
                      }}
                    >
                      <div>
                        <p style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.15rem' }}>{inv.plan?.name}</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{inv.plan?.duration_days}d term · {inv.plan?.daily_return_percent}% / day</p>
                      </div>
                      <span style={{ fontWeight: 700 }}>{fmt(inv.amount)}</span>
                      <span style={{ fontWeight: 600, color: '#10b981' }}>{fmt(inv.daily_return)}</span>
                      <span style={{ fontWeight: 600 }}>{wb > 0 ? fmt(wb) : '—'}</span>
                      <span style={{ fontWeight: 700 }}>{fmt(inv.total_earned)}</span>
                      <div>
                        <div style={{ height: 6, borderRadius: 9999, background: 'var(--border-color)', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)', borderRadius: 9999, transition: 'width 0.8s ease' }} />
                        </div>
                        <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                          {pct}% · {inv.payouts_completed ?? 0}/{inv.total_payout_cycles ?? inv.plan?.duration_days ?? '—'} days
                        </p>
                      </div>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.22rem 0.55rem', borderRadius: 9999, background: cfg.bg, color: cfg.color, fontSize: '0.72rem', fontWeight: 700 }}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        {/* Trust */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'var(--surface-color)',
            border: '1px solid var(--border-color)',
            borderRadius: 20,
            padding: '1.5rem 1.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Shield size={20} style={{ color: '#3b82f6' }} />
            <h3 style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>Platform trust & transparency</h3>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
            {TRUST_POINTS.map((t, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <span style={{ color: '#10b981', flexShrink: 0, marginTop: 2 }}>{t.icon}</span>
                <span>{t.text}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>

      {/* Activation overlay */}
      <AnimatePresence>
        {flowOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(0,0,0,0.55)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: 460,
                borderRadius: 22,
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                boxShadow: '0 25px 80px rgba(0,0,0,0.35)',
                padding: '1.75rem',
                position: 'relative',
              }}
            >
              <button
                type="button"
                onClick={closeFlow}
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '1.25rem',
                  lineHeight: 1,
                }}
                aria-label="Close"
              >
                ×
              </button>

              {!flowDone && !flowError && (
                <>
                  <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Processing</p>
                  <div style={{ height: 6, borderRadius: 9999, background: 'var(--border-color)', overflow: 'hidden', marginBottom: '1.25rem' }}>
                    <motion.div
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.45 }}
                      style={{ height: '100%', borderRadius: 9999, background: 'linear-gradient(90deg,#3b82f6,#8b5cf6,#10b981)' }}
                    />
                  </div>
                </>
              )}

              {flowError && (
                <div style={{ textAlign: 'center', padding: '0.5rem 0 1rem' }}>
                  <AlertCircle size={40} style={{ color: '#ef4444', margin: '0 auto 0.75rem' }} />
                  <p style={{ color: '#ef4444', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem' }}>{flowError}</p>
                  <button type="button" onClick={closeFlow} style={{ padding: '0.6rem 1.25rem', borderRadius: 10, border: 'none', background: '#3b82f6', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                    Close
                  </button>
                </div>
              )}

              {flowDone && (
                <div style={{ textAlign: 'center', padding: '0.25rem 0 0.5rem' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                    <CheckCircle size={32} />
                  </div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.35rem' }}>Investment active</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                    Investment successfully activated. Daily profit will accrue according to your assigned plan.
                  </p>
                  <button type="button" onClick={closeFlow} style={{ padding: '0.7rem 1.5rem', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg,#10b981,#059669)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
                    Done
                  </button>
                </div>
              )}

              {!flowDone && !flowError && activating && !flowPreview && (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', border: '3px solid var(--border-color)', borderTopColor: '#3b82f6', animation: 'invSpin 0.8s linear infinite', margin: '0 auto 1rem' }} />
                  Preparing your investment preview…
                </div>
              )}

              {!flowDone && !flowError && flowPreview?.eligible && (
                <div style={{ minHeight: 120 }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={flowStep}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p style={{ fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.55, color: 'var(--text-primary)' }}>
                        {(() => {
                          const fp = flowPreview;
                          if (!fp?.eligible) return 'Preparing…';
                          const lines = [
                            'Analyzing available account balance…',
                            'Matching your balance to the most profitable eligible investment plan…',
                            planQualificationMessage(fp.plan),
                            'Preparing full-balance investment…',
                            parseFloat(fp.welcome_bonus_amount) > 0
                              ? 'Applying welcome bonus…'
                              : 'Confirming plan benefits (no welcome bonus on this tier)…',
                            'Finalizing allocation…',
                          ];
                          return lines[Math.min(flowStep, lines.length - 1)] || '';
                        })()}
                      </p>
                      {flowPreview?.plan && flowStep >= 1 && (
                        <div style={{ marginTop: '1.1rem', padding: '1rem', borderRadius: 14, background: 'var(--bg-color)', border: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1rem' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>Balance</span>
                            <span style={{ fontWeight: 700 }}>{fmt(flowPreview.balance)}</span>
                            <span style={{ color: 'var(--text-secondary)' }}>Assigned plan</span>
                            <span style={{ fontWeight: 700 }}>{flowPreview.plan.name}</span>
                            <span style={{ color: 'var(--text-secondary)' }}>Daily ROI</span>
                            <span style={{ fontWeight: 700 }}>{flowPreview.plan.daily_return_percent}%</span>
                            <span style={{ color: 'var(--text-secondary)' }}>Welcome bonus</span>
                            <span style={{ fontWeight: 700 }}>{parseFloat(flowPreview.welcome_bonus_amount) > 0 ? fmt(flowPreview.welcome_bonus_amount) : 'None'}</span>
                            <span style={{ color: 'var(--text-secondary)' }}>Expected daily</span>
                            <span style={{ fontWeight: 700, color: '#10b981' }}>{fmt(flowPreview.expected_daily_earnings)}</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`@keyframes invSpin{to{transform:rotate(360deg)}}`}</style>
    </DashboardLayout>
  );
};

export default Investments;
