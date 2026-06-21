import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { motion } from 'framer-motion';
import {
  User, Lock, Bell, Shield, Save, Eye, EyeOff,
  CheckCircle, AlertCircle, Globe, Phone, Landmark, Bitcoin,
} from 'lucide-react';
import { GlassCard } from '../components/ui';

const Section = ({ title, subtitle, children }) => (
  <GlassCard style={{ padding: 0, overflow: 'hidden', marginBottom: '1.5rem' }}>
    <div style={{ padding:'1.4rem 1.75rem', borderBottom:'1px solid var(--border-color)' }}>
      <h3 style={{ fontWeight:700, fontSize:'0.95rem', letterSpacing:'-0.02em', marginBottom:'0.2rem' }}>{title}</h3>
      {subtitle && <p style={{ fontSize:'0.8rem', color:'var(--text-secondary)' }}>{subtitle}</p>}
    </div>
    <div style={{ padding:'1.75rem' }}>{children}</div>
  </GlassCard>
);

const Field = ({ label, children }) => (
  <div style={{ marginBottom:'1.25rem' }}>
    <label style={{ display:'block', fontSize:'0.78rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-secondary)', marginBottom:'0.5rem' }}>
      {label}
    </label>
    {children}
  </div>
);

const Input = ({ icon, ...props }) => (
  <div style={{ display:'flex', alignItems:'center', gap:'0.65rem', background:'var(--bg-color)', border:'1px solid var(--border-color)', borderRadius:12, padding:'0.7rem 1rem', transition:'border-color 0.2s' }}
    onFocusCapture={e=>e.currentTarget.style.borderColor='#3b82f6'}
    onBlurCapture={e=>e.currentTarget.style.borderColor='var(--border-color)'}
  >
    {icon && <span style={{ color:'var(--text-secondary)', flexShrink:0 }}>{icon}</span>}
    <input {...props} style={{ background:'transparent', border:'none', outline:'none', fontSize:'0.875rem', color:'var(--text-primary)', width:'100%' }} />
  </div>
);

const Textarea = ({ icon, ...props }) => (
  <div style={{ display:'flex', alignItems:'flex-start', gap:'0.65rem', background:'var(--bg-color)', border:'1px solid var(--border-color)', borderRadius:12, padding:'0.7rem 1rem', transition:'border-color 0.2s' }}
    onFocusCapture={e=>e.currentTarget.style.borderColor='#3b82f6'}
    onBlurCapture={e=>e.currentTarget.style.borderColor='var(--border-color)'}
  >
    {icon && <span style={{ color:'var(--text-secondary)', flexShrink:0, marginTop:2 }}>{icon}</span>}
    <textarea {...props} style={{ background:'transparent', border:'none', outline:'none', fontSize:'0.875rem', color:'var(--text-primary)', width:'100%', resize:'vertical', minHeight:72, fontFamily:'inherit' }} />
  </div>
);

const Toggle = ({ label, desc, checked, onChange }) => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0.85rem 0', borderBottom:'1px solid var(--border-color)' }}>
    <div>
      <p style={{ fontWeight:600, fontSize:'0.875rem' }}>{label}</p>
      {desc && <p style={{ fontSize:'0.75rem', color:'var(--text-secondary)', marginTop:'0.15rem' }}>{desc}</p>}
    </div>
    <button
      onClick={() => onChange(!checked)}
      style={{
        width:44, height:24, borderRadius:9999, flexShrink:0, cursor:'pointer', border:'none',
        background: checked ? '#3b82f6' : 'var(--border-color)',
        position:'relative', transition:'background 0.25s'
      }}
    >
      <span style={{
        position:'absolute', top:2, left: checked ? 22 : 2,
        width:20, height:20, borderRadius:'50%', background:'#fff',
        transition:'left 0.25s', boxShadow:'0 1px 4px rgba(0,0,0,0.2)'
      }}/>
    </button>
  </div>
);

const Settings = ({ theme, toggleTheme }) => {
  const { user, refreshUser } = useAuth();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [resendingVerify, setResendingVerify] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type:'success'|'error', msg }

  const [profile, setProfile] = useState({ full_name:'', phone:'', country:'' });
  const [payout, setPayout] = useState({
    bank_name: '',
    account_number: '',
    account_holder_name: '',
    crypto_wallet_address: '',
    crypto_wallet_type: '',
  });
  const [passwords, setPasswords] = useState({ current:'', newPass:'', confirm:'' });
  const [showPw, setShowPw] = useState(false);
  const [notifs, setNotifs] = useState({
    email_notifications_enabled: true,
    email_deposit_updates: true,
    email_withdrawal_updates: true,
    email_investment_updates: true,
    email_profit_updates: true,
    email_referral_updates: false,
  });

  useEffect(() => {
    if (user) {
      setProfile({ full_name: user.full_name || '', phone: user.phone || '', country: user.country || '' });
      if (user.profile) {
        setNotifs(prev => ({
          ...prev,
          email_notifications_enabled: user.profile.email_notifications_enabled ?? true,
          email_deposit_updates:        user.profile.email_deposit_updates ?? true,
          email_withdrawal_updates:     user.profile.email_withdrawal_updates ?? true,
          email_investment_updates:     user.profile.email_investment_updates ?? true,
          email_profit_updates:         user.profile.email_profit_updates ?? true,
          email_referral_updates:       user.profile.email_referral_updates ?? false,
        }));
        setPayout({
          bank_name: user.profile.bank_name || '',
          account_number: user.profile.account_number || '',
          account_holder_name: user.profile.account_holder_name || '',
          crypto_wallet_address: user.profile.crypto_wallet_address || '',
          crypto_wallet_type: user.profile.crypto_wallet_type || '',
        });
      }
    }
  }, [user]);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t && ['profile', 'payout', 'security', 'notifs'].includes(t)) setTab(t);
  }, [searchParams]);

  const showFeedback = (type, msg) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 4000);
  };

  const resendVerification = async () => {
    setResendingVerify(true);
    try {
      await api.post('/resend-verification/');
      showFeedback('success', 'Verification email sent. Check your inbox.');
    } catch (err) {
      showFeedback('error', err.response?.data?.error || 'Could not send verification email.');
    } finally { setResendingVerify(false); }
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      await api.patch('/profile/', { full_name: profile.full_name, phone: profile.phone, country: profile.country });
      await refreshUser?.();
      showFeedback('success', 'Profile updated successfully.');
    } catch {
      showFeedback('error', 'Failed to update profile.');
    } finally { setSaving(false); }
  };

  const savePayout = async () => {
    setSaving(true);
    try {
      await api.patch('/profile/', {
        profile: {
          bank_name: payout.bank_name,
          account_number: payout.account_number,
          account_holder_name: payout.account_holder_name,
          crypto_wallet_address: payout.crypto_wallet_address,
          crypto_wallet_type: payout.crypto_wallet_type,
        },
      });
      await refreshUser?.();
      showFeedback('success', 'Withdrawal payout details saved.');
    } catch {
      showFeedback('error', 'Failed to save payout details.');
    } finally { setSaving(false); }
  };

  const savePassword = async () => {
    if (!passwords.current || !passwords.newPass || !passwords.confirm) {
      showFeedback('error', 'Please fill in all password fields.');
      return;
    }
    if (passwords.newPass !== passwords.confirm) {
      showFeedback('error', 'New passwords do not match.');
      return;
    }
    if (passwords.newPass.length < 8) {
      showFeedback('error', 'Password must be at least 8 characters.');
      return;
    }
    setSaving(true);
    try {
      await api.post('/auth/password/change/', {
        current_password: passwords.current,
        new_password: passwords.newPass,
        confirm_password: passwords.confirm,
      });
      setPasswords({ current: '', newPass: '', confirm: '' });
      showFeedback('success', 'Password updated. A confirmation email was sent.');
    } catch (err) {
      const msg = err.response?.data?.error
        || (typeof err.response?.data === 'object'
          ? Object.values(err.response.data).flat().join(' ')
          : null)
        || 'Failed to update password.';
      showFeedback('error', msg);
    } finally { setSaving(false); }
  };

  const saveNotifs = async () => {
    setSaving(true);
    try {
      await api.patch('/profile/', { profile: notifs });
      await refreshUser?.();
      showFeedback('success', 'Notification preferences saved.');
    } catch {
      showFeedback('error', 'Failed to update preferences.');
    } finally { setSaving(false); }
  };

  const tabs = [
    { id:'profile',  label:'Profile',       icon:<User size={16}/> },
    { id:'payout',   label:'Withdrawal',   icon:<Landmark size={16}/> },
    { id:'security', label:'Security',      icon:<Lock size={16}/> },
    { id:'notifs',   label:'Notifications', icon:<Bell size={16}/> },
  ];

  return (
    <DashboardLayout title="Account Settings" theme={theme} toggleTheme={toggleTheme}>
      <div className="dash-page">
      {/* Feedback toast */}
      {feedback && (
        <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}
          style={{
            position:'fixed', top:'5rem', right:'1.5rem', zIndex:999,
            display:'flex', alignItems:'center', gap:'0.65rem',
            padding:'0.85rem 1.25rem', borderRadius:14, boxShadow:'0 8px 32px rgba(0,0,0,0.15)',
            background: feedback.type==='success' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
            border: `1px solid ${feedback.type==='success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
            color: feedback.type==='success' ? '#10b981' : '#ef4444',
          }}>
          {feedback.type==='success' ? <CheckCircle size={18}/> : <AlertCircle size={18}/>}
          <span style={{ fontWeight:600, fontSize:'0.875rem' }}>{feedback.msg}</span>
        </motion.div>
      )}

      <div className="settings-shell">

        {/* Side tab nav */}
        <div className="settings-tabs-wrapper">
          <div className="settings-tabs-list">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`settings-tab-btn ${tab === t.id ? 'active' : ''}`}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Account info card */}
          <div className="settings-profile-card">
            <div className="settings-profile-card-avatar" style={{ width:56,height:56,borderRadius:'50%',background:'linear-gradient(135deg,#3b82f6,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'1.4rem',color:'#fff',margin:'0 auto 0.75rem', flexShrink:0 }}>
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontWeight:700, fontSize:'0.9rem', marginBottom:'0.2rem' }}>{user?.full_name}</p>
              <p style={{ fontSize:'0.72rem', color:'var(--text-secondary)', wordBreak:'break-all' }}>{user?.email}</p>
              <div style={{ marginTop:'0.5rem', display:'inline-flex', alignItems:'center', gap:'0.35rem', padding:'0.2rem 0.65rem', borderRadius:9999, background:user?.is_verified ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: user?.is_verified ? '#10b981' : '#f59e0b', fontSize:'0.72rem', fontWeight:700 }}>
                <Shield size={12}/>
                {user?.is_verified ? 'Verified' : 'Pending Verification'}
              </div>
              {!user?.is_verified && (
                <button type="button" onClick={resendVerification} disabled={resendingVerify}
                   style={{ marginTop:'0.5rem', width:'100%', padding:'0.5rem', borderRadius:10, border:'1px solid rgba(59,130,246,0.3)', background:'rgba(59,130,246,0.08)', color:'#3b82f6', fontWeight:600, fontSize:'0.75rem', cursor:'pointer' }}>
                  {resendingVerify ? 'Sending…' : 'Resend verification email'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main panel */}
        <div style={{ flex:1, minWidth:0 }}>

          {/* ── Profile Tab ── */}
          {tab === 'profile' && (
            <motion.div initial={{opacity:0,x:8}} animate={{opacity:1,x:0}}>
              <Section title="Personal Information" subtitle="Update your name, phone number, and country.">
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:'1.25rem' }}>
                  <Field label="Full Name">
                    <Input icon={<User size={16}/>} value={profile.full_name} onChange={e=>setProfile({...profile,full_name:e.target.value})} placeholder="John Doe"/>
                  </Field>
                  <Field label="Email Address">
                    <Input value={user?.email || ''} readOnly style={{ opacity:0.6, cursor:'not-allowed' }}/>
                  </Field>
                  <Field label="Phone Number">
                    <Input icon={<Phone size={16}/>} value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})} placeholder="+1 000 000 0000"/>
                  </Field>
                  <Field label="Country">
                    <Input icon={<Globe size={16}/>} value={profile.country} onChange={e=>setProfile({...profile,country:e.target.value})} placeholder="United States"/>
                  </Field>
                </div>
                <div style={{ display:'flex', justifyContent:'flex-end', marginTop:'0.5rem' }}>
                  <button onClick={saveProfile} disabled={saving}
                    style={{ display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.75rem 1.5rem',borderRadius:12,background:'#3b82f6',color:'#fff',border:'none',fontWeight:700,fontSize:'0.875rem',cursor:'pointer',opacity:saving?0.7:1 }}>
                    <Save size={16}/> {saving ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </Section>

              <Section title="Referral Code" subtitle="Share this code with friends to earn bonuses.">
                <div className="referral-container">
                  <div className="referral-display-box" style={{ borderColor: 'rgba(59,130,246,0.2)' }}>
                    <code style={{ fontSize:'1.2rem', fontWeight:800, letterSpacing:'0.1em', color:'#3b82f6', background:'transparent', border:'none', padding:0 }}>
                      {user?.referral_code || '—'}
                    </code>
                  </div>
                  <button
                    onClick={() => {
                      if (user?.referral_code) {
                        navigator.clipboard.writeText(user.referral_code);
                        showFeedback('success', 'Referral code copied!');
                      }
                    }}
                    className="referral-btn referral-btn-secondary"
                    style={{ borderColor: 'rgba(59,130,246,0.2)', color: '#3b82f6' }}
                  >
                    Copy
                  </button>
                </div>
              </Section>
            </motion.div>
          )}

          {/* ── Withdrawal / payout details (used by withdrawal requests) ── */}
          {tab === 'payout' && (
            <motion.div initial={{opacity:0,x:8}} animate={{opacity:1,x:0}}>
              <Section
                title="Bank transfer payouts"
                subtitle="Used when you choose bank transfer on the withdrawal page. Must match your bank account."
              >
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'1.25rem' }}>
                  <Field label="Bank name">
                    <Input icon={<Landmark size={16}/>} value={payout.bank_name} onChange={e=>setPayout({...payout,bank_name:e.target.value})} placeholder="e.g. Chase Bank" autoComplete="organization" />
                  </Field>
                  <Field label="Account holder name">
                    <Input icon={<User size={16}/>} value={payout.account_holder_name} onChange={e=>setPayout({...payout,account_holder_name:e.target.value})} placeholder="Legal name on the account" autoComplete="name" />
                  </Field>
                  <Field label="Account number">
                    <Input value={payout.account_number} onChange={e=>setPayout({...payout,account_number:e.target.value})} placeholder="Account or IBAN" autoComplete="off" />
                  </Field>
                </div>
              </Section>

              <Section
                title="Digital Wallet Payouts"
                subtitle="Used when you choose digital wallet withdrawal. Double-check the address — transfers cannot be reversed."
              >
                <Field label="Wallet type / network">
                  <Input icon={<Bitcoin size={16}/>} value={payout.crypto_wallet_type} onChange={e=>setPayout({...payout,crypto_wallet_type:e.target.value})} placeholder="e.g. USDT-TRC20, BTC Native" />
                </Field>
                <Field label="Wallet address">
                  <Textarea value={payout.crypto_wallet_address} onChange={e=>setPayout({...payout,crypto_wallet_address:e.target.value})} placeholder="Paste your receiving wallet address" rows={3} autoComplete="off" />
                </Field>
              </Section>

              <div style={{ display:'flex', justifyContent:'flex-end' }}>
                <button onClick={savePayout} disabled={saving}
                  style={{ display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.75rem 1.5rem',borderRadius:12,background:'#3b82f6',color:'#fff',border:'none',fontWeight:700,fontSize:'0.875rem',cursor:'pointer',opacity:saving?0.7:1 }}>
                  <Save size={16}/> {saving ? 'Saving…' : 'Save withdrawal details'}
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Security Tab ── */}
          {tab === 'security' && (
            <motion.div initial={{opacity:0,x:8}} animate={{opacity:1,x:0}}>
              <Section title="Change Password" subtitle="Use a strong password with at least 8 characters.">
                <Field label="Current Password">
                  <Input type={showPw?'text':'password'} value={passwords.current} onChange={e=>setPasswords({...passwords,current:e.target.value})} placeholder="••••••••"
                    icon={<button onClick={()=>setShowPw(!showPw)} style={{background:'none',border:'none',cursor:'pointer',color:'var(--text-secondary)',display:'flex'}}>{showPw?<EyeOff size={16}/>:<Eye size={16}/>}</button>}
                  />
                </Field>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'1.25rem' }}>
                  <Field label="New Password">
                    <Input type="password" value={passwords.newPass} onChange={e=>setPasswords({...passwords,newPass:e.target.value})} placeholder="••••••••"/>
                  </Field>
                  <Field label="Confirm Password">
                    <Input type="password" value={passwords.confirm} onChange={e=>setPasswords({...passwords,confirm:e.target.value})} placeholder="••••••••"/>
                  </Field>
                </div>
                <div style={{ display:'flex', justifyContent:'flex-end' }}>
                  <button onClick={savePassword} disabled={saving}
                    style={{ display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.75rem 1.5rem',borderRadius:12,background:'#3b82f6',color:'#fff',border:'none',fontWeight:700,fontSize:'0.875rem',cursor:'pointer',opacity:saving?0.7:1 }}>
                    <Lock size={16}/> {saving ? 'Updating…' : 'Update Password'}
                  </button>
                </div>
              </Section>

              <Section title="Account Security" subtitle="Manage your two-factor authentication and login sessions.">
                <Toggle label="Two-Factor Authentication" desc="Require a code when logging in from a new device." checked={false} onChange={()=>{}}/>
                <Toggle label="Login Email Alerts" desc="Get notified by email on every new login." checked={true} onChange={()=>{}}/>
                <div style={{ marginTop:'1.5rem', padding:'1rem', borderRadius:14, background:'rgba(245,158,11,0.06)', border:'1px solid rgba(245,158,11,0.2)' }}>
                  <p style={{ fontSize:'0.82rem', color:'#f59e0b', fontWeight:600 }}>⚠ Two-factor authentication is not yet enabled. Enable it to protect your account.</p>
                </div>
              </Section>
            </motion.div>
          )}

          {/* ── Notifications Tab ── */}
          {tab === 'notifs' && (
            <motion.div initial={{opacity:0,x:8}} animate={{opacity:1,x:0}}>
              <Section title="Email Notifications" subtitle="Choose which emails you want to receive from ElitevestBull.">
                <Toggle label="All Email Notifications" desc="Master switch for all email communications." checked={notifs.email_notifications_enabled} onChange={v=>setNotifs({...notifs,email_notifications_enabled:v})}/>
                <Toggle label="Deposit Updates"      desc="Receive emails when a deposit is processed."   checked={notifs.email_deposit_updates}        onChange={v=>setNotifs({...notifs,email_deposit_updates:v})}/>
                <Toggle label="Withdrawal Updates"   desc="Receive emails when a withdrawal is made."     checked={notifs.email_withdrawal_updates}     onChange={v=>setNotifs({...notifs,email_withdrawal_updates:v})}/>
                <Toggle label="Investment Updates"   desc="Receive emails about your investment status."  checked={notifs.email_investment_updates}     onChange={v=>setNotifs({...notifs,email_investment_updates:v})}/>
                <Toggle label="Daily Profit Credits" desc="Receive emails when daily profits are credited."checked={notifs.email_profit_updates}         onChange={v=>setNotifs({...notifs,email_profit_updates:v})}/>
                <Toggle label="Referral Bonuses"     desc="Get notified when a referral earns you a bonus."checked={notifs.email_referral_updates}       onChange={v=>setNotifs({...notifs,email_referral_updates:v})}/>
                <div style={{ display:'flex', justifyContent:'flex-end', marginTop:'1.5rem' }}>
                  <button onClick={saveNotifs} disabled={saving}
                    style={{ display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.75rem 1.5rem',borderRadius:12,background:'#3b82f6',color:'#fff',border:'none',fontWeight:700,fontSize:'0.875rem',cursor:'pointer',opacity:saving?0.7:1 }}>
                    <Save size={16}/> {saving?'Saving…':'Save Preferences'}
                  </button>
                </div>
              </Section>
            </motion.div>
          )}
        </div>
      </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;

