import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import api from '../api/axios';
import { motion } from 'framer-motion';
import {
  AlertCircle, CheckCircle, Upload, Info, Copy, Wallet, Banknote,
} from 'lucide-react';
import {
  Button,
  GlassCard,
  Modal,
  Field,
  Input,
  Textarea,
  Spinner,
  AlertBanner,
  PageHeader,
  DataTable,
  DataTableRow,
  StatusPill,
} from '../components/ui';
import { fmt, roundMoneyInput } from '../lib/format';
import { fadeUp } from '../lib/motion';

const NETWORK_LABELS = {
  '': '',
  trc20: 'TRC20 (Tron)',
  erc20: 'ERC20 (Ethereum)',
  bep20: 'BEP20 (BSC)',
  polygon: 'Polygon',
  lightning: 'Bitcoin Lightning',
};

const METHOD_META = {
  usdt: { label: 'USDT', sub: 'TRC20', color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
  btc: { label: 'BITCOIN', sub: 'BTC', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
  eth: { label: 'ETHEREUM', sub: 'ETH', color: '#6366f1', bg: 'rgba(99,102,241,0.15)' },
  bank_transfer: { label: 'BANK', sub: 'Transfer', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
};

const isCrypto = (m) => ['usdt', 'btc', 'eth'].includes(m);

const isDestinationConfigured = (cfg, method) => {
  if (!cfg?.payment_details) return false;
  const d = cfg.payment_details;
  if (method === 'bank_transfer') {
    const hasCore = String(d.bank_name || '').trim() && String(d.account_number || '').trim();
    const hasAlt = String(d.address || '').trim() && !hasCore;
    return !!(hasCore || hasAlt);
  }
  return !!(d.address && String(d.address).trim());
};

async function copyText(text) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    /* ignore */
  }
}

const Deposit = ({ theme, toggleTheme }) => {
  const [step, setStep] = useState('methods');
  const [siteInfo, setSiteInfo] = useState(null);
  const [paymentConfigs, setPaymentConfigs] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listLoading, setListLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [copyHint, setCopyHint] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingMethod, setPendingMethod] = useState(null);

  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [network, setNetwork] = useState('');
  const [paymentNotes, setPaymentNotes] = useState('');
  const [proofFile, setProofFile] = useState(null);
  const [amountError, setAmountError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [infoRes, pmRes] = await Promise.all([
          api.get('/public-info/'),
          api.get('/payment-methods/'),
        ]);
        setSiteInfo(infoRes.data);
        const pm = Array.isArray(pmRes.data) ? pmRes.data : pmRes.data?.results || [];
        setPaymentConfigs(pm);
      } catch {
        setSiteInfo(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const loadDeposits = async () => {
      try {
        const res = await api.get('/deposits/');
        const rows = Array.isArray(res.data) ? res.data : res.data?.results || [];
        setDeposits(rows);
      } catch {
        setDeposits([]);
      } finally {
        setListLoading(false);
      }
    };
    loadDeposits();
  }, []);

  const minDeposit = parseFloat(siteInfo?.financial?.minimum_deposit ?? '0');
  const depositsEnabled = siteInfo?.features?.enable_deposits !== false;

  const methodConfig = paymentConfigs.find((c) => c.method === paymentMethod);
  const destinationReady = isDestinationConfigured(methodConfig, paymentMethod);

  useEffect(() => {
    if (!isCrypto(paymentMethod)) {
      setNetwork('');
      return;
    }
    const code = methodConfig?.network;
    if (code && NETWORK_LABELS[code]) setNetwork(NETWORK_LABELS[code]);
    else if (code) setNetwork(code);
  }, [paymentMethod, methodConfig?.network]);

  const activeMethods = paymentConfigs.filter((c) => isDestinationConfigured(c, c.method));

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

  const handleCopy = async (label, value) => {
    await copyText(value);
    setCopyHint(`${label} copied`);
    setTimeout(() => setCopyHint(''), 2000);
  };

  const openMethodModal = (method) => {
    setPendingMethod(method);
    setAmount('');
    setAmountError('');
    setModalOpen(true);
  };

  const confirmAmount = () => {
    const normalized = roundMoneyInput(amount);
    const num = parseFloat(normalized);
    if (!normalized || Number.isNaN(num) || num <= 0) {
      setAmountError('Enter a valid amount.');
      return;
    }
    if (num < minDeposit) {
      setAmountError(`Minimum deposit is ${fmt(minDeposit)}.`);
      return;
    }
    setAmount(normalized);
    setPaymentMethod(pendingMethod);
    setModalOpen(false);
    setStep('details');
    setFeedback(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!depositsEnabled) {
      setFeedback({ type: 'error', msg: 'Deposits are temporarily disabled.' });
      return;
    }
    if (!destinationReady) {
      setFeedback({
        type: 'error',
        msg: 'Deposit details for this method are not available. Choose another method or contact support.',
      });
      return;
    }

    setSubmitting(true);
    let succeeded = false;
    try {
      const fd = new FormData();
      fd.append('amount', roundMoneyInput(amount) || amount);
      fd.append('payment_method', paymentMethod);
      if (isCrypto(paymentMethod) && network.trim()) fd.append('network', network.trim());
      if (paymentNotes.trim()) fd.append('payment_notes', paymentNotes.trim());
      if (proofFile) fd.append('proof_of_payment', proofFile);

      const res = await api.post('/deposits/create/', fd, { timeout: 60000 });
      succeeded = true;
      setFeedback({
        type: 'success',
        msg: res.data?.message || 'Deposit request submitted successfully. It will be reviewed shortly.',
      });
      setAmount('');
      setNetwork('');
      setPaymentNotes('');
      setProofFile(null);
      setStep('methods');
      setPaymentMethod('');
    } catch (err) {
      const data = err.response?.data;
      let msg = 'Could not submit deposit.';
      if (typeof data === 'string') msg = data;
      else if (data?.detail) msg = data.detail;
      else if (data && typeof data === 'object') msg = flattenErrors(data).join(' ') || msg;
      else if (err.code === 'ECONNABORTED') {
        msg = 'The request took too long, but your deposit may still have been received. Check your deposit list below.';
      }
      setFeedback({ type: 'error', msg });
    } finally {
      setSubmitting(false);
    }

    if (succeeded) {
      try {
        const listRes = await api.get('/deposits/');
        const rows = Array.isArray(listRes.data) ? listRes.data : listRes.data?.results || [];
        setDeposits(rows);
      } catch {
        /* best-effort */
      }
    }
  };

  const methodLabel = (cfg) => {
    const meta = METHOD_META[cfg.method] || { label: cfg.display_name || cfg.method, sub: '' };
    const net = NETWORK_LABELS[cfg.network] || cfg.network;
    if (cfg.method === 'usdt' && net) return `${meta.label} (${net})`;
    return cfg.display_name || meta.label;
  };

  const renderDestination = () => {
    if (!methodConfig || !destinationReady) return null;

    if (paymentMethod === 'bank_transfer') {
      const d = methodConfig.payment_details || {};
      const row = (label, val, short) =>
        val ? (
          <div key={label} className="detail-row-responsive">
            <span className="detail-row-label">{label}</span>
            <div className="detail-row-content">
              <span className="detail-row-value">{val}</span>
              <button type="button" onClick={() => handleCopy(short, String(val))} className="detail-row-copy-btn">
                <Copy size={13} /> Copy
              </button>
            </div>
          </div>
        ) : null;
      return (
        <div>
          {row('Bank name', d.bank_name, 'Bank name')}
          {row('Account name', d.account_name, 'Account name')}
          {row('Account number', d.account_number, 'Account number')}
          {row('SWIFT / BIC', d.swift_code, 'SWIFT')}
          {row('Routing number', d.routing_number, 'Routing')}
          {row('Wire / transfer details', d.address, 'Wire details')}
        </div>
      );
    }

    if (isCrypto(paymentMethod)) {
      const d = methodConfig.payment_details || {};
      const addr = d.address;
      const netLabel = NETWORK_LABELS[methodConfig.network] || methodConfig.network || d.network;
      return (
        <div>
          {netLabel && (
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.65rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Network:</strong> {netLabel}
            </p>
          )}
          <div className="detail-row-responsive">
            <span className="detail-row-label">Address</span>
            <div className="detail-row-content">
              <span className="detail-row-value" style={{ fontFamily: 'monospace' }}>{addr}</span>
              <button type="button" onClick={() => handleCopy('Address', addr)} className="detail-row-copy-btn">
                <Copy size={13} /> Copy
              </button>
            </div>
          </div>
          {d.qr_code_url && (
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <p className="text-label" style={{ marginBottom: '0.5rem' }}>QR code</p>
              <img
                src={d.qr_code_url}
                alt="Payment QR"
                style={{ maxWidth: 200, borderRadius: 12, border: '1px solid var(--border-color)' }}
              />
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <DashboardLayout title="Deposit" theme={theme} toggleTheme={toggleTheme}>
      {loading ? (
        <Spinner fullPage />
      ) : (
        <div className="dash-page">
          <PageHeader
            title="DEPOSIT"
            backTo={step === 'methods' ? '/dashboard' : undefined}
            backLabel="← BACK"
            actions={
              step === 'details' ? (
                <Button variant="ghost" size="sm" type="button" onClick={() => setStep('methods')}>
                  ← BACK
                </Button>
              ) : null
            }
          />

          {!depositsEnabled && (
            <AlertBanner variant="warning">
              Deposits are currently disabled. Please try again later or contact support.
            </AlertBanner>
          )}

          {step === 'methods' && (
            <motion.div {...fadeUp}>
              <div className="dash-instruction-banner" style={{ marginBottom: '1.75rem' }}>
                <Info size={20} style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
                <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--text-primary)' }}>
                  Select any of the payment methods below to complete your payment
                </p>
              </div>

              {activeMethods.length === 0 ? (
                <AlertBanner variant="warning">
                  No payment methods are configured yet. Please contact support.
                </AlertBanner>
              ) : (
                <div className="dash-deposit-grid">
                  {activeMethods.map((cfg) => {
                    const meta = METHOD_META[cfg.method] || {
                      label: cfg.display_name || cfg.method,
                      sub: '',
                      color: '#3b82f6',
                      bg: 'rgba(59,130,246,0.12)',
                    };
                    const ready = isDestinationConfigured(cfg, cfg.method);
                    return (
                      <div key={cfg.method} className="dash-payment-card">
                        <div
                          className="dash-payment-icon"
                          style={{ background: meta.bg, color: meta.color }}
                        >
                          {cfg.method === 'bank_transfer' ? <Banknote size={24} /> : meta.sub || meta.label.slice(0, 3)}
                        </div>
                        <p style={{ fontWeight: 700, fontSize: '0.85rem', textAlign: 'center', marginBottom: '1.25rem' }}>
                          {methodLabel(cfg)}
                        </p>
                        <Button
                          variant="accent"
                          fullWidth
                          disabled={!depositsEnabled || !ready}
                          onClick={() => openMethodModal(cfg.method)}
                        >
                          SELECT
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {step === 'details' && (
            <motion.div {...fadeUp}>
              <GlassCard>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Wallet size={20} style={{ color: 'var(--success-color)' }} />
                  <h2 className="text-title">Payment details</h2>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Amount: <strong style={{ color: 'var(--text-primary)' }}>{fmt(amount)}</strong>
                  {' · '}
                  Method: <strong style={{ color: 'var(--text-primary)' }}>{methodConfig?.display_name || paymentMethod}</strong>
                </p>

                <div className="deposit-destination-box">
                  {!destinationReady ? (
                    <AlertBanner variant="warning">
                      Deposit address details are incomplete. Contact support or choose another method.
                    </AlertBanner>
                  ) : (
                    renderDestination()
                  )}
                </div>

                {copyHint && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--success-color)', fontWeight: 600, marginBottom: '0.65rem' }}>
                    {copyHint}
                  </p>
                )}

                {methodConfig?.instructions && (
                  <div
                    style={{
                      marginBottom: '1.25rem',
                      padding: '1rem',
                      borderRadius: 'var(--radius-control)',
                      background: 'var(--bg-color)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.82rem',
                      lineHeight: 1.55,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem', fontWeight: 600 }}>
                      <Info size={15} /> Instructions
                    </div>
                    <div style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>{methodConfig.instructions}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {feedback && (
                    <div style={{ marginBottom: '1rem' }}>
                      <AlertBanner variant={feedback.type === 'success' ? 'success' : 'error'}>
                        {feedback.msg}
                      </AlertBanner>
                    </div>
                  )}

                  {isCrypto(paymentMethod) && (
                    <Field label="Network (optional)">
                      <Input
                        type="text"
                        value={network}
                        onChange={(e) => setNetwork(e.target.value)}
                        disabled={!depositsEnabled}
                        placeholder="e.g. ERC-20, TRC-20"
                      />
                    </Field>
                  )}

                  <Field label="Payment notes (optional)">
                    <Textarea
                      value={paymentNotes}
                      onChange={(e) => setPaymentNotes(e.target.value)}
                      disabled={!depositsEnabled}
                      rows={3}
                      placeholder="Transaction ID, sender name, or other reference"
                    />
                  </Field>

                  <Field label="Proof of payment (optional)">
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        cursor: depositsEnabled ? 'pointer' : 'not-allowed',
                        padding: '0.85rem 1rem',
                        borderRadius: 'var(--radius-control)',
                        border: '1px dashed var(--border-color)',
                        background: 'var(--bg-color)',
                        color: 'var(--text-secondary)',
                        fontSize: '0.85rem',
                      }}
                    >
                      <Upload size={18} />
                      <span>{proofFile ? proofFile.name : 'PNG, JPG — receipt or screenshot'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={!depositsEnabled}
                        style={{ display: 'none' }}
                        onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                      />
                    </label>
                  </Field>

                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('methods')}
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      variant="success"
                      fullWidth
                      loading={submitting}
                      disabled={!depositsEnabled || !destinationReady}
                      style={{ flex: 1 }}
                    >
                      I have paid
                    </Button>
                  </div>
                </form>
              </GlassCard>
            </motion.div>
          )}

          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Deposit"
            footer={
              <>
                <Button variant="outline" type="button" onClick={() => setModalOpen(false)}>
                  Close
                </Button>
                <Button variant="accent" type="button" onClick={confirmAmount}>
                  CONFIRM
                </Button>
              </>
            }
          >
            <Field label="Amount" error={amountError}>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setAmountError('');
                }}
                placeholder="Enter amount"
                autoFocus
              />
            </Field>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Minimum deposit: {fmt(minDeposit)}
            </p>
          </Modal>

          <GlassCard style={{ overflow: 'hidden', padding: 0 }}>
            <div style={{ padding: '1.25rem 1.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 className="text-title">Your deposit requests</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Track status here or in{' '}
                <Link to="/dashboard/transactions" style={{ color: 'var(--accent-color)' }}>Transactions</Link>
              </p>
            </div>
            {listLoading ? (
              <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
                <Spinner />
              </div>
            ) : deposits.length === 0 ? (
              <p style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No deposits yet.</p>
            ) : (
              <DataTable
                minWidth={650}
                headers={[
                  { label: 'Reference', width: '1.2fr' },
                  { label: 'Amount', width: '1fr' },
                  { label: 'Method', width: '1fr' },
                  { label: 'Status', width: '1fr' },
                  { label: 'Submitted', width: '1.2fr' },
                ]}
              >
                {deposits.map((d, idx) => (
                  <DataTableRow
                    key={d.id}
                    isLast={idx === deposits.length - 1}
                    columns={[
                      { width: '1.2fr', content: <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{d.reference}</span> },
                      { width: '1fr', content: <span style={{ fontWeight: 700 }}>{fmt(d.amount)}</span> },
                      { width: '1fr', content: <span style={{ textTransform: 'capitalize', color: 'var(--text-secondary)' }}>{String(d.payment_method || '').replace(/_/g, ' ')}</span> },
                      { width: '1fr', content: <StatusPill status={d.status} /> },
                      { width: '1.2fr', content: <span style={{ color: 'var(--text-secondary)' }}>{d.created_at ? new Date(d.created_at).toLocaleString() : '—'}</span> },
                    ]}
                  />
                ))}
              </DataTable>
            )}
          </GlassCard>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Deposit;
