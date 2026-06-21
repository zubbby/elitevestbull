import PageHero from '../components/marketing/PageHero';
import { COMPANY } from '../content/company';

const TermsOfService = () => (
  <div className="mkt-page">
    <PageHero
      eyebrow="Legal"
      breadcrumb="Terms of Service"
      title="Terms of service"
      subtitle={`Legal terms governing use of the ${COMPANY.legalName} platform.`}
    />

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-card mkt-legal-doc" style={{ padding: '3rem' }}>
          <div className="mkt-legal-doc__section">
            <h2>1. Agreement</h2>
            <p>
              By accessing or using services provided by {COMPANY.legalName}, a company incorporated
              in {COMPANY.jurisdiction}, you agree to these Terms of Service and our Risk Disclosure.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>2. Eligibility</h2>
            <p>
              You must be at least 18 years of age and legally permitted to use investment services
              in your jurisdiction. We may refuse or terminate accounts that do not meet verification
              or compliance requirements.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>3. Investment plans</h2>
            <p>
              Plan assignment, terms, lock-in periods, and projected benefits for participation in forex
              trading, agricultural extension, and real estate development programmes are disclosed on
              the platform at activation. Published daily credits are guaranteed per plan terms.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>4. Deposits &amp; withdrawals</h2>
            <p>
              Transactions are processed according to published procedures and review timelines.
              We may request additional verification before releasing funds. Fees or penalties, if
              any, are disclosed before they apply.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>5. Limitation of liability</h2>
            <p>
              To the fullest extent permitted by New York law, {COMPANY.legalName} is not liable
              for indirect or consequential loss arising from platform use, market movements, or
              third-party service failures.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>6. Governing law</h2>
            <p>
              These terms are governed by the laws of New York. Disputes are subject to the
              exclusive jurisdiction of New York courts unless mandatory consumer law provides
              otherwise.
            </p>
          </div>

          <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
            <p className="text-secondary text-sm">
              Questions:{' '}
              <a href={`mailto:${COMPANY.email.legal}`} style={{ color: 'var(--mkt-accent)' }}>
                {COMPANY.email.legal}
              </a>
              . Last updated: May 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default TermsOfService;
