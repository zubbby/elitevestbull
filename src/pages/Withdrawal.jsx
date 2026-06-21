import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Info, Eye, EyeOff, AlertCircle, CheckCircle,
} from 'lucide-react';
import { GlassCard, Spinner, Field, Input, Select, Button, AlertBanner } from '../components/ui';
import { fmt, roundMoneyInput } from '../lib/format';

const WITHDRAWAL_METHODS = [
  { value: 'bank_transfer', label: 'Bank transfer' },
  { value: 'crypto', label: 'Digital Wallets' },
  { value: 'other', label: 'Other (contact you for details)' },
];

const Withdrawal = ({ theme, toggleTheme }) => {
  const { user, refreshUser } = useAuth();
  const [siteInfo, setSiteInfo] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listLoading, setListLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [showPw, setShowPw] = useState(false);

  const [amount, setAmount] = useState('');
  const [withdrawalMethod, setWithdrawalMethod] = useState('bank_transfer');
  const [password, setPassword] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [cryptoWalletType, setCryptoWalletType] = useState('');
  const [cryptoWalletAddress, setCryptoWalletAddress] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [infoRes, statsRes] = await Promise.all([
          api.get('/public-info/'),
          api.get('/dashboard/stats/'),
        ]);
        setSiteInfo(infoRes.data);
        setDashboardStats(statsRes.data);
      } catch {
        setSiteInfo(null);
        setDashboardStats(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const loadList = async () => {
    try {
      const res = await api.get('/withdrawals/');
      const rows = Array.isArray(res.data) ? res.data : (res.data?.results || []);
      setWithdrawals(rows);
    } catch {
      setWithdrawals([]);
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    loadList();
  }, []);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState !== 'visible') return;
      loadList();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const applySavedPayoutFromProfile = () => {
    const p = user?.profile;
    if (!p) return;
    setBankName(p.bank_name || '');
    setAccountNumber(p.account_number || '');
    setAccountHolderName(p.account_holder_name || '');
    setCryptoWalletType(p.crypto_wallet_type || '');
    setCryptoWalletAddress(p.crypto_wallet_address || '');
  };

  useEffect(() => {
    applySavedPayoutFromProfile();
  }, [user, withdrawalMethod]);

  const minWithdraw = siteInfo?.financial?.minimum_withdrawal ?? '0';
  const procDays = siteInfo?.financial?.withdrawal_processing_days;
  const withdrawalsEnabled = siteInfo?.features?.enable_withdrawals !== false;
  const hasActiveInvestment = (dashboardStats?.active_investments ?? 0) > 0;
  const canSubmitWithdrawal = withdrawalsEnabled && !hasActiveInvestment;
  const activeInvestmentMessage =
    'Withdrawals are unavailable while you have an active investment. Please wait until your investment term completes.';

  const destinationError = () => {
    if (withdrawalMethod === 'bank_transfer') {
      if (!bankName.trim()) return 'Enter the bank name for this withdrawal.';
      if (!accountNumber.trim()) return 'Enter the account number for this withdrawal.';
      if (!accountHolderName.trim()) return 'Enter the account holder name for this withdrawal.';
    }
    if (withdrawalMethod === 'crypto') {
      if (!cryptoWalletType.trim()) return 'Enter wallet type or network (e.g. USDT-TRC20).';
      if (!cryptoWalletAddress.trim()) return 'Enter the wallet address for this withdrawal.';
    }
    return null;
  };

  const statusStyle = (s) => {
    if (s === 'completed') return { bg: 'rgba(16,185,129,0.1)', color: '#10b981' };
    if (s === 'rejected' || s === 'failed') return { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' };
    if (s === 'approved' || s === 'processing') return { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' };
    return { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b' };
  };

  const flattenErrors = (errObj) => {
    if (!errObj || typeof errObj !== 'object') return [];
    const lines = [];
    Object.entries(errObj).forEach(([k, v]) => {
      if (Array.isArray(v)) lines.push(`${k}: ${v.join(' ')}`);
      else if (typeof v === 'object' && v !== null) lines.push(...flattenErrors(v).map((x) => `${k}: ${x}`));
      else lines.push(`${k}: ${v}`);
    });
    return lines;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    const destErr = destinationError();
    if (destErr && (withdrawalMethod === 'bank_transfer' || withdrawalMethod === 'crypto')) {
      setFeedback({ type: 'error', msg: destErr });
      return;
    }
    if (!withdrawalsEnabled) {
      setFeedback({ type: 'error', msg: 'Withdrawals are temporarily disabled.' });
      return;
    }
    if (hasActiveInvestment) {
      setFeedback({ type: 'error', msg: activeInvestmentMessage });
      return;
    }

    setSubmitting(true);
    try {
      const body = {
        amount: roundMoneyInput(amount) || amount,
        withdrawal_method: withdrawalMethod,
        password,
        bank_name: bankName,
        account_number: accountNumber,
        account_holder_name: accountHolderName,
        crypto_wallet_address: cryptoWalletAddress,
        crypto_wallet_type: cryptoWalletType,
      };
      const res = await api.post('/withdrawals/create/', body);
      setFeedback({ type: 'success', msg: res.data?.message || 'Withdrawal submitted.' });
      setAmount('');
      setPassword('');
      await refreshUser?.();
      applySavedPayoutFromProfile();
      const listRes = await api.get('/withdrawals/');
      const rows = Array.isArray(listRes.data) ? listRes.data : (listRes.data?.results || []);
      setWithdrawals(rows);
    } catch (err) {
      const data = err.response?.data;
      let msg = 'Could not submit withdrawal.';
      if (typeof data === 'string') msg = data;
      else if (data?.error) msg = data.error;
      else if (data?.detail) msg = data.detail;
      else if (data && typeof data === 'object') msg = flattenErrors(data).join(' ') || msg;
      setFeedback({ type: 'error', msg });
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: 12,
    background: 'var(--bg-color)', border: '1px solid var(--border-color)',
    color: 'var(--text-primary)', fontSize: '0.9rem', outline: 'none',
  };

  const textareaStyle = {
    ...inputStyle, minHeight: 88, resize: 'vertical', fontFamily: 'inherit',
  };

  return (
    <DashboardLayout title="Withdraw funds" theme={theme} toggleTheme={toggleTheme}>
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '3px solid var(--border-color)', borderTopColor: '#3b82f6',
            animation: 'spin 0.8s linear infinite',
          }} />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {!withdrawalsEnabled && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.65rem',
              padding: '1rem 1.25rem', borderRadius: 14,
              background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', color: '#f59e0b',
            }}>
              <AlertCircle size={18} /> Withdrawals are currently disabled. Please try again later or contact support.
            </div>
          )}

          {hasActiveInvestment && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '0.65rem',
              padding: '1rem 1.25rem', borderRadius: 14,
              background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', color: '#f59e0b',
              fontSize: '0.88rem', lineHeight: 1.5,
            }}>
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {activeInvestmentMessage}{' '}
                <Link to="/dashboard/investments" style={{ color: '#3b82f6', fontWeight: 600 }}>
                  View your investments
                </Link>
              </span>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="dash-card"
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, background: 'rgba(59,130,246,0.1)',
                color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <ArrowUpRight size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem', letterSpacing: '-0.02em' }}>
                  Request a withdrawal
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Available balance: <strong style={{ color: 'var(--text-primary)' }}>{fmt(user?.balance)}</strong>.
                  Minimum withdrawal: <strong style={{ color: 'var(--text-primary)' }}>{fmt(minWithdraw)}</strong>
                  {procDays != null && ` · Typical processing: ${procDays} business day${procDays === 1 ? '' : 's'}`}.
                  Choose where this withdrawal should be sent — you can use your saved payout details or enter a different account.
                </p>
              </div>
            </div>

            <div className="withdrawal-payout-box">
              <div className="withdrawal-payout-box-content">
                <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  You pick the destination for each request. Save defaults under{' '}
                  <Link to="/dashboard/settings?tab=payout" style={{ color: '#3b82f6', fontWeight: 600 }}>Settings → Withdrawal</Link>
                  {' '}and use the button below to copy them into this form.
                </span>
              </div>
              <button
                type="button"
                onClick={applySavedPayoutFromProfile}
                disabled={!user?.profile}
                className="withdrawal-payout-box-btn"
                style={{ opacity: user?.profile ? 1 : 0.5 }}
              >
                Use saved payout details
              </button>
            </div>

            {feedback && (
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '1rem',
                padding: '0.85rem 1rem', borderRadius: 12,
                background: feedback.type === 'success' ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
                border: `1px solid ${feedback.type === 'success' ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.2)'}`,
                color: feedback.type === 'success' ? '#10b981' : '#ef4444', fontSize: '0.85rem',
              }}>
                {feedback.type === 'success' ? <CheckCircle size={18} style={{ flexShrink: 0 }} /> : <AlertCircle size={18} style={{ flexShrink: 0 }} />}
                <span>{feedback.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <Field label="Amount (USD)">
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  disabled={!canSubmitWithdrawal}
                  placeholder={`At least ${minWithdraw}`}
                  style={{
                    width: '100%', padding: '0.75rem 1rem', borderRadius: 12,
                    background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)', fontSize: '0.9rem', outline: 'none',
                  }}
                />
              </Field>

              <Field label="Method">
                <select
                  value={withdrawalMethod}
                  onChange={(e) => setWithdrawalMethod(e.target.value)}
                  disabled={!canSubmitWithdrawal}
                  style={{
                    width: '100%', padding: '0.75rem 1rem', borderRadius: 12,
                    background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)', fontSize: '0.9rem', outline: 'none', cursor: 'pointer',
                  }}
                >
                  {WITHDRAWAL_METHODS.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </Field>

              {withdrawalMethod === 'bank_transfer' && (
                <>
                  <Field label="Bank name">
                    <input value={bankName} onChange={(e) => setBankName(e.target.value)} disabled={!canSubmitWithdrawal} placeholder="Receiving bank" style={inputStyle} autoComplete="organization" />
                  </Field>
                  <Field label="Account holder name">
                    <input value={accountHolderName} onChange={(e) => setAccountHolderName(e.target.value)} disabled={!canSubmitWithdrawal} placeholder="Name on the account" style={inputStyle} autoComplete="name" />
                  </Field>
                  <Field label="Account number">
                    <input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} disabled={!canSubmitWithdrawal} placeholder="Account or IBAN" style={inputStyle} autoComplete="off" />
                  </Field>
                </>
              )}

              {withdrawalMethod === 'crypto' && (
                <>
                  <Field label="Wallet type / network">
                    <input value={cryptoWalletType} onChange={(e) => setCryptoWalletType(e.target.value)} disabled={!canSubmitWithdrawal} placeholder="e.g. USDT-TRC20, BTC" style={inputStyle} />
                  </Field>
                  <Field label="Wallet address">
                    <textarea value={cryptoWalletAddress} onChange={(e) => setCryptoWalletAddress(e.target.value)} disabled={!canSubmitWithdrawal} placeholder="Receiving wallet address" rows={3} style={textareaStyle} />
                  </Field>
                </>
              )}

              {withdrawalMethod === 'other' && (
                <div style={{ marginBottom: '1rem', padding: '0.85rem 1rem', borderRadius: 12, background: 'var(--bg-color)', border: '1px solid var(--border-color)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Our team will contact you using your account email to arrange this withdrawal.
                </div>
              )}

              <Field label="Confirm password">
                <div style={{ position: 'relative' }}>
                  <input
                    required
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={!canSubmitWithdrawal}
                    autoComplete="current-password"
                    placeholder="Your account password"
                    style={{
                      width: '100%', padding: '0.75rem 2.75rem 0.75rem 1rem', borderRadius: 12,
                      background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)', fontSize: '0.9rem', outline: 'none',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    style={{
                      position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)',
                      padding: 4, display: 'flex', alignItems: 'center',
                    }}
                  >
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </Field>

              <button
                type="submit"
                disabled={submitting || !canSubmitWithdrawal}
                style={{
                  marginTop: '0.5rem', width: '100%', padding: '0.9rem 1rem', borderRadius: 12, border: 'none',
                  fontWeight: 700, fontSize: '0.9rem', cursor: submitting || !canSubmitWithdrawal ? 'not-allowed' : 'pointer',
                  background: canSubmitWithdrawal ? '#3b82f6' : 'var(--border-color)', color: '#fff',
                  opacity: submitting ? 0.75 : 1,
                }}
              >
                {submitting ? 'Submitting…' : 'Submit withdrawal request'}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="dash-card"
            style={{ overflow: 'hidden', padding: 0 }}
          >
            <div style={{ padding: '1.25rem 1.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Your withdrawals</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Balance is reserved when you submit a request. If a request is rejected, funds return to your balance.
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
            ) : withdrawals.length === 0 ? (
              <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                No withdrawals yet.
              </div>
            ) : (
              <div className="dash-table-wrapper">
                <div className="dash-table-min-width-md">
                  <div style={{
                    display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1.2fr',
                    gap: '0.75rem', padding: '0.65rem 1.75rem', background: 'var(--bg-color)',
                    borderBottom: '1px solid var(--border-color)',
                  }}>
                    {['Reference', 'Amount', 'Method', 'Status', 'Submitted'].map((h) => (
                      <span key={h} style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
                        {h}
                      </span>
                    ))}
                  </div>
                  {withdrawals.map((w, idx) => {
                    const st = statusStyle(w.status);
                    return (
                      <div
                        key={w.id}
                        style={{
                          display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1.2fr',
                          gap: '0.75rem', padding: '1rem 1.75rem', alignItems: 'center',
                          borderBottom: idx < withdrawals.length - 1 ? '1px solid var(--border-color)' : 'none',
                          fontSize: '0.82rem',
                        }}
                      >
                        <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{w.reference}</span>
                        <span style={{ fontWeight: 700 }}>{fmt(w.amount)}</span>
                        <span style={{ textTransform: 'capitalize', color: 'var(--text-secondary)' }}>
                          {String(w.withdrawal_method || '').replace(/_/g, ' ')}
                        </span>
                        <span style={{
                          fontWeight: 700, fontSize: '0.75rem', textTransform: 'capitalize',
                          padding: '0.25rem 0.55rem', borderRadius: 9999, width: 'fit-content',
                          background: st.bg, color: st.color,
                        }}>
                          {w.status}
                        </span>
                        <span style={{ color: 'var(--text-secondary)' }}>
                          {w.created_at ? new Date(w.created_at).toLocaleString() : '—'}
                        </span>
                      </div>
                    );
                  })}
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

export default Withdrawal;
