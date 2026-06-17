import { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import api from '../api/axios';
import { motion } from 'framer-motion';
import {
  ArrowDownLeft, ArrowUpRight, TrendingUp, RefreshCw,
  Search, Filter, AlertCircle,
} from 'lucide-react';
import { GlassCard, Spinner } from '../components/ui';
import { fmt } from '../lib/format';

const typeConfig = {
  deposit:    { label: 'Deposit',    color: '#10b981', bg: 'rgba(16,185,129,0.08)',  icon: <ArrowDownLeft size={14}/> },
  withdrawal: { label: 'Withdrawal', color: '#ef4444', bg: 'rgba(239,68,68,0.08)',   icon: <ArrowUpRight size={14}/> },
  profit:     { label: 'Profit',     color: '#3b82f6', bg: 'rgba(59,130,246,0.08)',  icon: <TrendingUp size={14}/> },
  bonus:      { label: 'Bonus',      color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)',  icon: <TrendingUp size={14}/> },
  referral:   { label: 'Referral',   color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)',  icon: <TrendingUp size={14}/> },
  refund:     { label: 'Refund',     color: '#f59e0b', bg: 'rgba(245,158,11,0.08)',  icon: <RefreshCw size={14}/> },
};

const statusColor = {
  completed: '#10b981',
  pending:   '#f59e0b',
  approved:  '#3b82f6',
  processing: '#3b82f6',
  rejected:  '#ef4444',
  failed:    '#ef4444',
  cancelled: '#ef4444',
};

const Transactions = ({ theme, toggleTheme }) => {
  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered]         = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState('');
  const [search, setSearch]             = useState('');
  const [typeFilter, setTypeFilter]     = useState('all');

  const loadTransactions = async () => {
    try {
      const res = await api.get('/transactions/', { params: { _: Date.now() } });
      const data = Array.isArray(res.data) ? res.data : (res.data?.results || []);
      setTransactions(data);
      setFiltered(data);
      setError('');
    } catch {
      setError('Failed to load transactions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') loadTransactions();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  useEffect(() => {
    let data = transactions;
    if (typeFilter !== 'all') {
      data = data.filter((t) => {
        const ty = t.transaction_type === 'referral_bonus' ? 'referral' : t.transaction_type;
        if (typeFilter === 'referral') return ty === 'referral' || t.transaction_type === 'referral_bonus';
        return ty === typeFilter;
      });
    }
    if (search) data = data.filter(t =>
      t.reference?.toLowerCase().includes(search.toLowerCase()) ||
      t.transaction_type?.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(data);
  }, [search, typeFilter, transactions]);

  const totalIn  = transactions.filter(t => {
    const ty = t.transaction_type === 'referral_bonus' ? 'referral' : t.transaction_type;
    return ['deposit','profit','bonus','refund','referral'].includes(ty);
  }).reduce((s,t) => s + parseFloat(t.amount||0), 0);
  const totalOut = transactions.filter(t => t.transaction_type === 'withdrawal').reduce((s,t) => s + parseFloat(t.amount||0), 0);

  return (
    <DashboardLayout title="Transaction History" theme={theme} toggleTheme={toggleTheme}>
      <div className="dash-page">
      <div className="dash-stats-grid" style={{ marginBottom: 0 }}>
        {[
          { label:'Total Inflows',     value:`$${totalIn.toFixed(2)}`,  color:'#10b981', bg:'rgba(16,185,129,0.08)',  icon:<ArrowDownLeft size={18}/> },
          { label:'Total Outflows',    value:`$${totalOut.toFixed(2)}`, color:'#ef4444', bg:'rgba(239,68,68,0.08)',   icon:<ArrowUpRight size={18}/> },
          { label:'Total Transactions',value:transactions.length,       color:'#3b82f6', bg:'rgba(59,130,246,0.08)',  icon:<RefreshCw size={18}/> },
        ].map((s, i) => (
          <motion.div key={i} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}
            className="ui-glass-card"
            style={{ display:'flex', alignItems:'center', gap:'1rem', padding: '1.35rem' }}>
            <div style={{ width:46,height:46,borderRadius:12,background:s.bg,color:s.color,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
              {s.icon}
            </div>
            <div>
              <p style={{ fontSize:'0.72rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:'var(--text-secondary)',marginBottom:'0.25rem' }}>{s.label}</p>
              <h3 style={{ fontSize:'1.5rem',fontWeight:800,letterSpacing:'-0.03em' }}>{s.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Table card */}
      <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:0.25}}
        className="ui-glass-card"
        style={{ overflow:'hidden', padding:0 }}>

        {/* Toolbar */}
        <div className="transactions-toolbar">
          {/* Search */}
          <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', background:'var(--bg-color)', border:'1px solid var(--border-color)', borderRadius:10, padding:'0.5rem 0.85rem', flex:1, minWidth:180 }}>
            <Search size={15} style={{ color:'var(--text-secondary)', flexShrink:0 }}/>
            <input
              placeholder="Search by reference…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ background:'transparent', border:'none', outline:'none', fontSize:'0.85rem', color:'var(--text-primary)', width:'100%' }}
            />
          </div>
          {/* Filter pills */}
          <div className="pills-scroll-container">
            {['all','deposit','withdrawal','profit','bonus','referral'].map(t => (
              <button key={t} onClick={() => setTypeFilter(t)}
                style={{
                  padding:'0.35rem 0.85rem', borderRadius:9999, fontSize:'0.75rem', fontWeight:700,
                  border:'1px solid var(--border-color)', cursor:'pointer', textTransform:'capitalize',
                  background: typeFilter===t ? '#3b82f6' : 'transparent',
                  color:      typeFilter===t ? '#fff'    : 'var(--text-secondary)',
                  borderColor: typeFilter===t ? '#3b82f6' : 'var(--border-color)',
                }}
              >{t}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ padding:'4rem', display:'flex', justifyContent:'center' }}>
            <div style={{ width:36,height:36,borderRadius:'50%',border:'3px solid var(--border-color)',borderTopColor:'#3b82f6',animation:'spin 0.8s linear infinite' }}/>
          </div>
        ) : error ? (
          <div style={{ padding:'2rem', display:'flex', alignItems:'center', gap:'0.75rem', color:'#ef4444' }}>
            <AlertCircle size={18}/> {error}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding:'4rem', textAlign:'center', color:'var(--text-secondary)' }}>No transactions found.</div>
        ) : (
          <div className="dash-table-wrapper">
            <div className="dash-table-min-width-md">
              {/* Table header */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr 1.5fr', gap:'1rem', padding:'0.75rem 1.75rem', background:'var(--bg-color)', borderBottom:'1px solid var(--border-color)' }}>
                {['Type','Amount','Status','Reference','Date'].map(h => (
                  <span key={h} style={{ fontSize:'0.7rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:'var(--text-secondary)' }}>{h}</span>
                ))}
              </div>

              {filtered.map((tx, idx) => {
                const effType = tx.transaction_type === 'referral_bonus' ? 'referral' : tx.transaction_type;
                const cfg = typeConfig[effType] || { label: tx.transaction_type, color:'#a1a1aa', bg:'rgba(161,161,170,0.08)', icon:null };
                const sc  = statusColor[tx.status] || '#a1a1aa';
                const isCredit = ['deposit','profit','bonus','refund','referral'].includes(effType);
                return (
                  <div key={tx.id}
                    style={{
                      display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr 1.5fr',
                      gap:'1rem', padding:'1.1rem 1.75rem', alignItems:'center',
                      borderBottom: idx < filtered.length-1 ? '1px solid var(--border-color)' : 'none',
                      transition:'background 0.15s'
                    }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--bg-color)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                  >
                    {/* Type */}
                    <span style={{ display:'inline-flex',alignItems:'center',gap:'0.4rem',padding:'0.25rem 0.65rem',borderRadius:9999,background:cfg.bg,color:cfg.color,fontSize:'0.75rem',fontWeight:700 }}>
                      {cfg.icon} {cfg.label}
                    </span>
                    {/* Amount */}
                    <span style={{ fontWeight:700,fontSize:'0.9rem',color: isCredit ? '#10b981' : '#ef4444' }}>
                      {isCredit ? '+' : '-'}{fmt(tx.amount)}
                    </span>
                    {/* Status */}
                    <span style={{ fontSize:'0.8rem',fontWeight:700,color:sc,textTransform:'capitalize' }}>
                      {tx.status}
                    </span>
                    {/* Reference */}
                    <span style={{ fontSize:'0.78rem',color:'var(--text-secondary)',fontFamily:'monospace' }}>
                      {tx.reference || '—'}
                    </span>
                    {/* Date */}
                    <span style={{ fontSize:'0.8rem',color:'var(--text-secondary)' }}>
                      {new Date(tx.created_at).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'})}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Transactions;
