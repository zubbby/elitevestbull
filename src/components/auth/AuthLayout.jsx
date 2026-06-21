import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from '../Logo';
import { fadeUp } from '../../lib/motion';
import { MARKETING_IMAGES } from '../../content/company';

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-split">
      <div className="auth-split__visual" aria-hidden="true">
        <div
          className="auth-split__visual-bg"
          style={{ backgroundImage: `url(${MARKETING_IMAGES.home.hero[0]})` }}
        />
        <div className="auth-split__visual-overlay" />
        <div className="auth-split__visual-content">
          <h2>Invest with clarity and confidence</h2>
          <p>
            Structured programmes across forex, agriculture, real estate, oil &amp; gas, and private
            equity — with published terms and a secure client portal.
          </p>
        </div>
      </div>

      <div className="auth-split__form">
        <motion.div className="auth-card" {...fadeUp}>
          <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
            <Link to="/" style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Logo size={36} variant="icon" />
            </Link>
            <h2>{title}</h2>
            {subtitle ? <p className="auth-card__subtitle">{subtitle}</p> : null}
          </div>
          {children}
          {footer}
        </motion.div>
      </div>
    </div>
  );
}

export default AuthLayout;
