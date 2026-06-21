import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Field, Input, Button, AlertBanner } from '../components/ui';
import api from '../api/axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const { data } = await api.post('/auth/password/reset/', { email: email.trim() });
      setSuccess(data.message || 'If an account exists for this email, password reset instructions have been sent.');
    } catch (err) {
      const msg = err.response?.data;
      if (typeof msg === 'object' && msg.email) {
        setError(Array.isArray(msg.email) ? msg.email.join(' ') : String(msg.email));
      } else {
        setError('Could not send reset email. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Reset password"
      subtitle="Enter your email and we'll send reset instructions"
      footer={
        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem' }}>
          <Link to="/login" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>Back to sign in</Link>
        </div>
      }
    >
      {error && <div style={{ marginBottom: '1rem' }}><AlertBanner variant="error">{error}</AlertBanner></div>}
      {success && (
        <div style={{ marginBottom: '1rem' }}>
          <AlertBanner variant="success">
            <CheckCircle size={18} style={{ display: 'inline', marginRight: 6 }} />
            {success}
          </AlertBanner>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <Field label="Email address">
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={!!success}
          />
        </Field>
        <Button type="submit" variant="accent" fullWidth loading={isLoading} disabled={!!success} style={{ borderRadius: '9999px' }}>
          Send reset link <ArrowRight size={18} />
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
