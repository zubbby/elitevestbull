import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { AlertCircle, Eye, EyeOff, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '../components/Logo';

const Register = () => {
  const [step, setStep] = useState('form');
  const [pendingEmail, setPendingEmail] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    full_name: '',
    password: '',
    confirmPassword: '',
    referral_code: '',
  });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendMsg, setResendMsg] = useState('');

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref) {
      setFormData((prev) => ({ ...prev, referral_code: ref.trim() }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const { data } = await api.post('/auth/register/', {
        email: formData.email,
        full_name: formData.full_name,
        password: formData.password,
        confirm_password: formData.confirmPassword,
        referral_code: formData.referral_code || undefined,
      });
      setPendingEmail(data.email || formData.email);
      setStep('verify');
    } catch (err) {
      const serverErrors = err.response?.data;
      if (typeof serverErrors === 'object') {
        const errorMsg = Object.values(serverErrors).flat().join(' ');
        setError(errorMsg || 'Registration failed.');
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!pendingEmail) return;
    setResending(true);
    setResendMsg('');
    try {
      const { data } = await api.post('/auth/register/resend-verification/', {
        email: pendingEmail,
      });
      setResendMsg(data.message || 'Verification email sent.');
    } catch (err) {
      setResendMsg(
        err.response?.data?.error || 'Could not resend email. Try again later.',
      );
    } finally {
      setResending(false);
    }
  };

  if (step === 'verify') {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: '2rem 1.5rem',
          background: 'var(--bg-color)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            width: '100%',
            maxWidth: 440,
            background: 'var(--surface-color)',
            border: '1px solid var(--border-color)',
            borderRadius: 20,
            padding: '2.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              margin: '0 auto 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(37,99,235,0.1)',
              color: 'var(--accent-color)',
            }}
          >
            <Mail size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Verify your email
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            We sent a verification link to{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{pendingEmail}</strong>.
            Click the link in that email to create your account.
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Your account is not active until you verify. Check spam if you do not see the message.
          </p>
          {resendMsg && (
            <p
              style={{
                fontSize: '0.85rem',
                marginBottom: '1rem',
                color: resendMsg.includes('sent') ? '#059669' : 'var(--danger-color)',
              }}
            >
              {resendMsg}
            </p>
          )}
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            style={{
              width: '100%',
              padding: '0.85rem',
              borderRadius: 12,
              border: '1px solid var(--border-color)',
              background: 'transparent',
              fontWeight: 600,
              cursor: resending ? 'not-allowed' : 'pointer',
              marginBottom: '0.75rem',
            }}
          >
            {resending ? 'Sending…' : 'Resend verification email'}
          </button>
          <button
            type="button"
            onClick={() => setStep('form')}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: 12,
              border: 'none',
              background: 'transparent',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            Use a different email
          </button>
          <div style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Already verified?{' '}
            <Link to="/login" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>
              Sign in
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem 1.5rem',
        background: 'var(--bg-color)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%',
          maxWidth: 440,
          position: 'relative',
          background: 'var(--surface-color)',
          border: '1px solid var(--border-color)',
          borderRadius: 20,
          padding: '2.5rem',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(90deg, #2563eb, #7c3aed)',
          }}
        />

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link to="/" style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Logo size={36} variant="icon" />
          </Link>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
            Create your account
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Step 1: enter your details — we will email you a verification link
          </p>
        </div>

        {error && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.6rem',
              marginBottom: '1.25rem',
              padding: '0.85rem 1rem',
              borderRadius: 12,
              background: 'rgba(220,38,38,0.06)',
              border: '1px solid rgba(220,38,38,0.15)',
              color: 'var(--danger-color)',
              fontSize: '0.85rem',
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label" htmlFor="full_name">
              Full name
            </label>
            <input
              type="text"
              id="full_name"
              className="input-field"
              placeholder="John Doe"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="email">
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="input-field"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="input-group">
              <label className="input-label" htmlFor="password">
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  id="password"
                  className="input-field"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  style={{ paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{
                    position: 'absolute',
                    right: 8,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    padding: 4,
                  }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="confirmPassword">
                Confirm
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="input-field"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <label className="input-label" htmlFor="referral_code">
              Referral code (optional)
            </label>
            <input
              type="text"
              id="referral_code"
              className="input-field"
              placeholder="Leave blank if none"
              value={formData.referral_code}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.85rem',
              borderRadius: 12,
              border: 'none',
              background: 'var(--accent-color)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? 'Sending verification…' : 'Continue — verify email'}
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>
            Sign in
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
