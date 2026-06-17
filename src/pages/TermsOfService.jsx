import PageHero from '../components/marketing/PageHero';
import { COMPANY } from '../content/company';

const TermsOfService = () => {
  return (
    <div className="mkt-page">
      <PageHero
        eyebrow="Legal"
        breadcrumb="Terms of Service"
        title="Terms of service"
        subtitle={`Legal terms governing use of the ${COMPANY.legalName} platform.`}
      />

      <section className="mkt-section">
        <div className="mkt-container max-w-4xl">
          <div className="mkt-card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>1. Agreement</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                By accessing or using services provided by {COMPANY.legalName}, a company incorporated
                in {COMPANY.jurisdiction}, you agree
                to these Terms of Service and our Risk Disclosure.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>2. Eligibility</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                You must be at least 18 years of age and legally permitted to use investment services
                in your jurisdiction. We may refuse or terminate accounts that do not meet verification
                or compliance requirements.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>3. Investment plans</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                Plan assignment, terms, lock-in periods, and projected returns for participation in crypto
                mining, agricultural extension, and real estate development programmes are disclosed on
                the platform at activation. Published daily returns are guaranteed and credited per plan terms.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>4. Deposits & withdrawals</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                Transactions are processed according to published procedures and review timelines.
                We may request additional verification before releasing funds. Fees or penalties, if
                any, are disclosed before they apply.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>5. Limitation of liability</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                To the fullest extent permitted by New Zealand law, {COMPANY.legalName} is not liable
                for indirect or consequential loss arising from platform use, market movements, or
                third-party service failures.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>6. Governing law</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                These terms are governed by the laws of New Zealand. Disputes are subject to the
                exclusive jurisdiction of New Zealand courts unless mandatory consumer law provides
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
};

export default TermsOfService;
