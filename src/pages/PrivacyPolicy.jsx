import PageHero from '../components/marketing/PageHero';
import { COMPANY } from '../content/company';

const PrivacyPolicy = () => {
  return (
    <div className="mkt-page">
      <PageHero
        eyebrow="Legal"
        breadcrumb="Privacy Policy"
        title="Privacy policy"
        subtitle={`How ${COMPANY.legalName} collects, uses, and protects personal information under ${COMPANY.jurisdiction} law.`}
      />

      <section className="mkt-section">
        <div className="mkt-container max-w-4xl">
          <div className="mkt-card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>1. Introduction</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                {COMPANY.legalName} ({COMPANY.jurisdiction}) respects your privacy. This policy
                describes the personal information we collect when you use our website and client
                portal, how we use it, and the choices available to you.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>2. Information we collect</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                We may collect identity and contact details, account credentials, transaction
                records, communications with client services, and technical data such as IP address
                and device information required for security and fraud prevention.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>3. How we use information</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                Information is used to operate the platform, verify identity where required,
                process deposits and withdrawals, comply with applicable law, improve our services,
                and communicate with you about your account.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>4. Disclosure</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                We do not sell personal information. We may share data with service providers who
                assist with hosting, verification, or payment processing under contractual
                confidentiality obligations, or when required by law.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>5. New Zealand privacy rights</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                You may request access to or correction of personal information we hold about you,
                subject to applicable exceptions under the Privacy Act 2020 (New Zealand). Contact{' '}
                <a href={`mailto:${COMPANY.email.privacy}`} style={{ color: 'var(--mkt-accent)' }}>
                  {COMPANY.email.privacy}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>6. Security & retention</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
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
};

export default PrivacyPolicy;
