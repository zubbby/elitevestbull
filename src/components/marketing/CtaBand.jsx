import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Icon } from '@iconify/react';
import { motion, useReducedMotion } from 'framer-motion';
import { easeOut } from '../../lib/motion';
import { INVESTMENT_SECTORS } from '../../content/company';

const TRUST_BADGES = [
  { label: 'New York registered', icon: 'mdi:map-marker-check' },
  { label: 'Published risk disclosure', icon: 'mdi:file-document-check-outline' },
  { label: 'Secure client portal', icon: 'mdi:shield-lock-outline' },
  { label: 'TLS encrypted', icon: 'mdi:lock-check' },
];

export function MktIcon({ icon, size = 22, className = '', style }) {
  return <Icon icon={icon} width={size} height={size} className={className} style={style} aria-hidden="true" />;
}

export function SectorIconRail() {
  return (
    <div className="mkt-sector-rail" role="list" aria-label="Investment sectors">
      {INVESTMENT_SECTORS.map((sector) => (
        <Link
          key={sector.key}
          to="/services"
          className="mkt-sector-rail__item"
          role="listitem"
          style={{ '--sector-accent': sector.accent }}
        >
          <span className="mkt-sector-rail__icon">
            <MktIcon icon={sector.icon} size={26} />
          </span>
          <span className="mkt-sector-rail__label">{sector.title}</span>
        </Link>
      ))}
    </div>
  );
}

export function ScrollReveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export function TrustStrip({ badges = TRUST_BADGES }) {
  return (
    <div className="mkt-trust-strip" aria-label="Trust indicators">
      {badges.map((badge) => (
        <span key={badge.label} className="mkt-trust-strip__badge">
          <MktIcon icon={badge.icon} size={16} />
          {badge.label}
        </span>
      ))}
    </div>
  );
}

export function StatsBand({ stats }) {
  return (
    <ScrollReveal>
      <div className="mkt-stats-band" role="list">
        {stats.map((s) => (
          <div key={s.label} className="mkt-stats-band__item" role="listitem">
            <p className="mkt-stats-band__value">{s.value}</p>
            <p className="mkt-stats-band__label">{s.label}</p>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}

export function FaqSection({ items, title = 'Frequently asked questions', lead }) {
  return (
    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container mkt-container--narrow">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">FAQ</span>
            <h2 className="mkt-title">{title}</h2>
            {lead ? <p className="mkt-lead" style={{ margin: '0 auto' }}>{lead}</p> : null}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <div className="mkt-faq">
            {items.map((item) => (
              <details key={item.q} className="mkt-faq__item">
                <summary className="mkt-faq__question">
                  {item.q}
                  <ChevronDown size={18} aria-hidden="true" style={{ flexShrink: 0, opacity: 0.5 }} />
                </summary>
                <p className="mkt-faq__answer">{item.a}</p>
              </details>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

const CtaBand = ({
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
}) => (
  <section className="mkt-cta-band">
    <div className="mkt-container">
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="mkt-cta-band__actions">
        <Link to={primaryTo} className="mkt-btn mkt-btn--primary">
          {primaryLabel}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        {secondaryLabel && secondaryTo && (
          <Link to={secondaryTo} className="mkt-btn mkt-btn--outline-light">
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  </section>
);

export default CtaBand;
