import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import Logo from '../components/Logo';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { completeVerificationLogin } = useAuth();
  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');
  const [accountCreated, setAccountCreated] = useState(false);

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Verification link is invalid or missing a token.');
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const { data } = await api.get('/verify/', { params: { token } });
        if (cancelled) return;
        setStatus('success');
        setMessage(data.message || 'Email verified successfully!');
        setAccountCreated(Boolean(data.account_created));

        if (data.token && data.user) {
          completeVerificationLogin(data.token, data.user);
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setMessage(
            err.response?.data?.error ||
              'Verification failed. The link may be invalid or expired.',
          );
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, completeVerificationLogin]);

  const isSuccess = status === 'success';
  const isLoading = status === 'loading';

  const successCta = () => {
    if (accountCreated) {
      return (
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          style={{
            display: 'inline-block',
            padding: '0.85rem 1.5rem',
            borderRadius: 12,
            background: 'var(--accent-color)',
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.9rem',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Go to dashboard
        </button>
      );
    }
    return (
      <Link
        to="/login"
        style={{
          display: 'inline-block',
          padding: '0.85rem 1.5rem',
          borderRadius: 12,
          background: 'var(--accent-color)',
          color: '#fff',
          fontWeight: 700,
          fontSize: '0.9rem',
          textDecoration: 'none',
        }}
      >
        Sign in
      </Link>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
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
        style={{
          width: '100%',
          maxWidth: 420,
          position: 'relative',
          background: 'var(--surface-color)',
          border: '1px solid var(--border-color)',
          borderRadius: 20,
          padding: '2.5rem',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
          textAlign: 'center',
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: isSuccess
              ? 'linear-gradient(90deg, #059669, #10b981)'
              : 'linear-gradient(90deg, #2563eb, #7c3aed)',
          }}
        />

        <Link to="/" style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <Logo size={36} variant="icon" />
        </Link>

        {isLoading && (
          <>
            <Loader2
              size={40}
              style={{
                margin: '0 auto 1rem',
                color: 'var(--accent-color)',
                animation: 'spin 1s linear infinite',
              }}
            />
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              {accountCreated ? 'Creating your account…' : 'Verifying your email…'}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Please wait a moment.</p>
          </>
        )}

        {!isLoading && (
          <>
            <motion.div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isSuccess ? 'rgba(16,185,129,0.12)' : 'rgba(220,38,38,0.08)',
                color: isSuccess ? '#10b981' : 'var(--danger-color)',
              }}
            >
              {isSuccess ? <CheckCircle size={28} /> : <AlertCircle size={28} />}
            </motion.div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              {isSuccess
                ? accountCreated
                  ? 'Account created'
                  : 'Email verified'
                : 'Verification failed'}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {message}
            </p>
            {isSuccess ? (
              successCta()
            ) : (
              <Link
                to="/register"
                style={{
                  display: 'inline-block',
                  padding: '0.85rem 1.5rem',
                  borderRadius: 12,
                  background: 'var(--accent-color)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                }}
              >
                Back to registration
              </Link>
            )}
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

export default VerifyEmail;
