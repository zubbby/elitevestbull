import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from '../Logo';
import { fadeUp } from '../../lib/motion';

export function AuthLayout({ title, subtitle, children, footer }) {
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
        className="ui-glass-card"
        style={{ width: '100%', maxWidth: 440, position: 'relative', overflow: 'hidden' }}
        {...fadeUp}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'var(--gradient-accent)',
          }}
        />
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link to="/" style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Logo size={36} variant="icon" />
          </Link>
          <h2 className="text-display" style={{ fontSize: '1.65rem', marginBottom: '0.5rem' }}>
            {title}
          </h2>
          {subtitle ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{subtitle}</p>
          ) : null}
        </div>
        {children}
        {footer}
      </motion.div>
    </div>
  );
}

export default AuthLayout;
