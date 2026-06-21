import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Field, Input, Button, AlertBanner } from '../components/ui';
import api from '../api/axios';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const uid = searchParams.get('uid') || '';
  const token = searchParams.get('token') || '';
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const linkInvalid = !uid || !token;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/password/reset/confirm/', {
        uid,
        token,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      setSuccess(data.message || 'Your password has been reset.');
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      const data = err.response?.data;
      if (data?.error) {
        setError(data.error);
      } else if (typeof data === 'object') {
        setError(Object.values(data).flat().join(' ') || 'Reset failed.');
      } else {
        setError('Reset failed. Please request a new link.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="Use at least 8 characters"
      footer={
        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem' }}>
          <Link to="/login" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>Back to sign in</Link>
        </div>
      }
    >
      {linkInvalid && (
        <AlertBanner variant="error">
          This reset link is invalid.{' '}
          <Link to="/forgot-password" style={{ color: 'inherit', fontWeight: 700 }}>Request a new one</Link>.
        </AlertBanner>
      )}
      {error && <div style={{ marginBottom: '1rem' }}><AlertBanner variant="error">{error}</AlertBanner></div>}
      {success && <div style={{ marginBottom: '1rem' }}><AlertBanner variant="success">{success}</AlertBanner></div>}

      {!linkInvalid && !success && (
        <form onSubmit={handleSubmit}>
          <Field label="New password">
            <div style={{ position: 'relative' }}>
              <Input
                type={showPw ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
                style={{ paddingRight: '2.75rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="btn-icon"
                style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}
                aria-label="Toggle password"
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </Field>
          <Field label="Confirm password">
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
            />
          </Field>
          <Button type="submit" variant="accent" fullWidth loading={isLoading} style={{ borderRadius: '9999px' }}>
            Update password <ArrowRight size={18} />
          </Button>
        </form>
      )}
    </AuthLayout>
  );
};

export default ResetPassword;
