import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';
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

  return (
    <AuthLayout
      title={
        isLoading
          ? accountCreated
            ? 'Creating your account…'
            : 'Verifying your email…'
          : isSuccess
            ? accountCreated
              ? 'Account created'
              : 'Email verified'
            : 'Verification failed'
      }
      subtitle={isLoading ? 'Please wait a moment.' : message}
      footer={
        !isLoading && !isSuccess ? (
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <Link to="/register" className="mkt-btn mkt-btn--primary" style={{ width: '100%' }}>
              Back to registration <ArrowRight size={18} />
            </Link>
          </div>
        ) : null
      }
    >
      <div style={{ textAlign: 'center' }}>
        {isLoading ? (
          <Loader2
            size={40}
            className="animate-spin"
            style={{ margin: '0 auto', color: 'var(--mkt-accent)' }}
          />
        ) : (
          <>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                margin: '0 auto 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isSuccess ? 'rgba(16,185,129,0.12)' : 'rgba(220,38,38,0.08)',
                color: isSuccess ? 'var(--success-color)' : 'var(--danger-color)',
              }}
            >
              {isSuccess ? <CheckCircle size={28} /> : <AlertCircle size={28} />}
            </div>
            {isSuccess && (
              <button
                type="button"
                onClick={() => navigate(accountCreated ? '/dashboard' : '/login')}
                className="mkt-btn mkt-btn--primary"
                style={{ width: '100%' }}
              >
                {accountCreated ? 'Go to dashboard' : 'Sign in'}
                <ArrowRight size={18} />
              </button>
            )}
          </>
        )}
      </div>
    </AuthLayout>
  );
};

export default VerifyEmail;
