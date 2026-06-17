import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Icon } from '@iconify/react';
import Logo from './Logo';
import { COMPANY, INVESTMENT_SECTORS, LEGAL_FOOTER } from '../content/company';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-glow-1" />
      <div className="footer-glow-2" />

      <div className="footer-content">
        <div className="footer-main-grid">
          <div className="footer-tile brand-tile">
            <Logo size={34} variant="full" />
            <p className="brand-description">
              {COMPANY.legalName} operates from {COMPANY.jurisdiction} across{' '}
              {COMPANY.sectorNames.toLowerCase()}. Structured plans, transparent reporting, and
              professional client services.
            </p>
            <div className="mkt-footer-sectors">
              {INVESTMENT_SECTORS.map((sector) => (
                <span
                  key={sector.key}
                  className="mkt-footer-sectors__chip"
                  style={{ '--sector-accent': sector.accent }}
                >
                  <Icon icon={sector.icon} width={14} height={14} aria-hidden="true" />
                  {sector.title}
                </span>
              ))}
            </div>
          </div>

          <div className="footer-tile link-tile">
            <h4 className="tile-label">Company</h4>
            <ul className="tile-links">
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/plans">Plans</Link></li>
              <li><Link to="/security">Security & compliance</Link></li>
            </ul>
          </div>

          <div className="footer-tile link-tile">
            <h4 className="tile-label">Client support</h4>
            <ul className="tile-links">
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/testimonials">Client perspectives</Link></li>
              <li><Link to="/risk-disclosure">Risk disclosure</Link></li>
            </ul>
          </div>

          <div className="footer-tile contact-tile">
            <h4 className="tile-label">New Zealand office</h4>
            <div className="contact-details">
              <div className="contact-item">
                <MapPin size={15} style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
                <span>{COMPANY.addressDisplay}</span>
              </div>
              <div className="contact-item">
                <Mail size={15} style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
                <span>{COMPANY.email.general}</span>
              </div>
              <div className="contact-item">
                <Phone size={15} style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
                <a href={`tel:${COMPANY.phone}`}>{COMPANY.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="bottom-info">
            <div className="security-badge">
              <ShieldCheck size={15} style={{ color: 'var(--success-color)' }} />
              <span>{COMPANY.jurisdiction}</span>
            </div>
            <p className="copyright">{LEGAL_FOOTER.copyright(year)}</p>
            <p className="disclaimer">{LEGAL_FOOTER.shortDisclaimer}</p>
          </div>

          <div className="bottom-links">
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-of-service">Terms</Link>
            <Link to="/risk-disclosure">Risk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
