import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Field, Input, Button, AlertBanner } from '../components/ui';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your ElitevestBull account"
      footer={
        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Don&apos;t have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>Create one</Link>
        </div>
      }
    >
      {error && <div style={{ marginBottom: '1.25rem' }}><AlertBanner variant="error">{error}</AlertBanner></div>}

      <form onSubmit={handleSubmit}>
        <Field label="Email address">
          <Input
            type="email"
            id="login-email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>

        <Field
          label={
            <span style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <span>Password</span>
              <Link to="/forgot-password" style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>
                Forgot password?
              </Link>
            </span>
          }
        >
          <div style={{ position: 'relative' }}>
            <Input
              type={showPw ? 'text' : 'password'}
              id="login-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ paddingRight: '2.75rem' }}
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="btn-icon"
              style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </Field>

        <Button type="submit" variant="accent" fullWidth loading={isLoading} style={{ marginTop: '0.5rem', borderRadius: '9999px' }}>
          Sign in <ArrowRight size={18} />
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Login;

