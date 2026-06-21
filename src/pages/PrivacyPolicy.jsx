import PageHero from '../components/marketing/PageHero';
import { COMPANY } from '../content/company';

const PrivacyPolicy = () => (
  <div className="mkt-page">
    <PageHero
      eyebrow="Legal"
      breadcrumb="Privacy Policy"
      title="Privacy policy"
      subtitle={`How ${COMPANY.legalName} collects, uses, and protects personal information under ${COMPANY.jurisdiction} law.`}
    />

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-card mkt-legal-doc" style={{ padding: '3rem' }}>
          <div className="mkt-legal-doc__section">
            <h2>1. Introduction</h2>
            <p>
              {COMPANY.legalName} ({COMPANY.jurisdiction}) respects your privacy. This policy
              describes the personal information we collect when you use our website and client
              portal, how we use it, and the choices available to you.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>2. Information we collect</h2>
            <p>
              We may collect identity and contact details, account credentials, transaction
              records, communications with client services, and technical data such as IP address
              and device information required for security and fraud prevention.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>3. How we use information</h2>
            <p>
              Information is used to operate the platform, verify identity where required,
              process deposits and withdrawals, comply with applicable law, improve our services,
              and communicate with you about your account.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>4. Disclosure</h2>
            <p>
              We do not sell personal information. We may share data with service providers who
              assist with hosting, verification, or payment processing under contractual
              confidentiality obligations, or when required by law.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>5. New York privacy rights</h2>
            <p>
              You may request access to or correction of personal information we hold about you,
              subject to applicable exceptions under the Privacy Laws (New York). Contact{' '}
              <a href={`mailto:${COMPANY.email.privacy}`} style={{ color: 'var(--mkt-accent)' }}>
                {COMPANY.email.privacy}
              </a>
              .
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>6. Security &amp; retention</h2>
            <p>
              We implement administrative and technical safeguards appropriate to the nature of the
              data. We retain information only as long as necessary for the purposes described or
              as required by law.
            </p>
          </div>

          <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
            <p className="text-secondary text-sm">
              Registered office: {COMPANY.registeredOffice}. Last updated: May 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default PrivacyPolicy;
