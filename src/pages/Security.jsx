import { ShieldCheck, Lock, Server, Key, FileSearch, UserCheck, Fingerprint } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MarketingHero } from '../components/marketing/PageHero';
import ComplianceDocuments from '../components/ComplianceDocuments';
import CtaBand, { ScrollReveal, TrustStrip } from '../components/marketing/CtaBand';
import { COMPANY } from '../content/company';
import { SECURITY_LAYERS } from '../content/company';
import { MARKETING_IMAGES } from '../content/company';

const securityFeatures = [
  { icon: Lock, title: 'Encrypted communications', desc: 'TLS protection for data in transit. Credentials stored with strong encryption and access controls.' },
  { icon: Key, title: 'Account authentication', desc: 'Robust sign-in practices and multi-factor options where enabled.' },
  { icon: UserCheck, title: 'Verification & onboarding', desc: 'Identity checks completed per published policies before full access.' },
  { icon: Server, title: 'Infrastructure resilience', desc: 'Managed hosting with monitoring, patching, and incident response.' },
  { icon: FileSearch, title: 'Operational oversight', desc: 'Deposits, withdrawals, and changes subject to internal review workflows.' },
  { icon: ShieldCheck, title: 'Documented policies', desc: 'Privacy, terms, and risk disclosures published in plain language.' },
];

const Security = () => (
  <div className="mkt-page">
    <MarketingHero
      eyebrow="Trust & verification"
      breadcrumb="Security"
      title="Enterprise-grade protection for your capital and data"
      subtitle={`How ${COMPANY.legalName} safeguards client information, secures accounts, and publishes verifiable records from ${COMPANY.jurisdiction}.`}
      image={MARKETING_IMAGES.security.hero}
      imageAlt="Cybersecurity and data protection"
    />

    <section className="mkt-section" style={{ paddingTop: '2.5rem' }}>
      <div className="mkt-container">
        <TrustStrip />
      </div>
    </section>

    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Protection layers</span>
            <h2 className="mkt-title">Defence in depth</h2>
            <p className="mkt-lead" style={{ margin: '0 auto' }}>
              Multiple independent controls work together to protect your account—from encryption
              to operational review.
            </p>
          </div>
        </ScrollReveal>
        <div className="mkt-security-grid" style={{ marginTop: '2.5rem' }}>
          {securityFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <ScrollReveal key={f.title} delay={i * 0.05}>
                <article className="mkt-card mkt-glass">
                  <div className="mkt-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3>{f.title}</h3>
                  <p style={{ marginTop: '0.5rem' }}>{f.desc}</p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-split">
          <ScrollReveal>
            <div className="mkt-split__image">
              <img
                src={MARKETING_IMAGES.security.encryption}
                alt="Encryption and secure systems"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div>
              <span className="mkt-eyebrow">Our commitment</span>
              <h2 className="mkt-title">Security without compromise</h2>
              <p className="mkt-lead">
                We treat financial and personal data with the seriousness it deserves—employing
                encryption, verification protocols, and continuous monitoring so you can focus on
                your investment strategy.
              </p>
              <ul className="mkt-service-row__benefits" style={{ marginTop: '1.5rem' }}>
                {SECURITY_LAYERS.map((layer) => (
                  <li key={layer.title}>
                    <strong style={{ color: 'var(--text-primary)' }}>{layer.title}:</strong>{' '}
                    {layer.desc}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container">
        <div className="mkt-split mkt-service-row--reverse">
          <ScrollReveal>
            <div>
              <span className="mkt-eyebrow">Compliance</span>
              <h2 className="mkt-title">Regulated operations, transparent records</h2>
              <p className="mkt-lead">
                {COMPANY.legalName} operates from {COMPANY.jurisdiction} with published corporate
                registration, risk disclosures, and privacy policies. Due diligence materials are
                available before you commit capital.
              </p>
              <div className="flex flex-wrap gap-4" style={{ marginTop: '2rem' }}>
                <Link to="/privacy-policy" className="mkt-btn mkt-btn--outline">
                  Privacy Policy
                </Link>
                <Link to="/risk-disclosure" className="mkt-btn mkt-btn--outline">
                  Risk Disclosure
                </Link>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mkt-split__image">
              <img
                src={MARKETING_IMAGES.security.infrastructure}
                alt="Secure infrastructure"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container mkt-container--narrow">
        <ScrollReveal>
          <div className="mkt-glass mkt-card--flat" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <Fingerprint size={32} style={{ color: 'var(--mkt-accent)', margin: '0 auto 1rem' }} />
            <h2 className="mkt-title" style={{ fontSize: '1.5rem' }}>Fraud prevention</h2>
            <p className="mkt-lead" style={{ margin: '0 auto' }}>
              We monitor for unusual account activity and never request passwords or payment card
              details via email. Report suspicious contact to{' '}
              <a href={`mailto:${COMPANY.email.support}`} style={{ color: 'var(--mkt-accent)' }}>
                {COMPANY.email.support}
              </a>
              .
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <ComplianceDocuments className="mkt-section mkt-section--alt" />

    <CtaBand
      title="Questions about compliance?"
      description="Request documentation or speak with client services during business hours."
      primaryLabel="Contact us"
      primaryTo="/contact"
    />
  </div>
);

export default Security;
