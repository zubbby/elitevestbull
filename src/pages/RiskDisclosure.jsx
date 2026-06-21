import PageHero from '../components/marketing/PageHero';
import { COMPANY } from '../content/company';

const RiskDisclosure = () => (
  <div className="mkt-page">
    <PageHero
      eyebrow="Legal"
      breadcrumb="Programme disclosure"
      title="Investment programme disclosure"
      subtitle={`How ${COMPANY.legalName} applies published plan terms, guaranteed benefits, and client protections.`}
    />

    <section className="mkt-section">
      <div className="mkt-container">
        <div
          className="mkt-card mkt-legal-doc"
          style={{ padding: '3rem', borderTop: '4px solid var(--mkt-accent)' }}
        >
          <div className="mkt-legal-doc__section">
            <h2>1. Guaranteed published benefits</h2>
            <p>
              {COMPANY.legalName} assigns a plan tier from your balance at activation. Daily and term
              credits shown for that plan are guaranteed and applied to your account balance every
              24 hours from activation, for the published duration of the programme.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>2. Balance &amp; withdrawals</h2>
            <p>
              Your principal remains in your available balance while an investment is active. Withdrawals
              are paused during an active term so daily profit accrual stays aligned with your plan;
              you may withdraw again after the programme completes.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>3. Welcome bonus (one per account)</h2>
            <p>
              Eligible plans include a one-time welcome bonus on your first investment only, regardless
              of which tier you choose. The bonus amount follows the plan active at that first activation.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>4. Platform safeguards</h2>
            <p>
              We use TLS encryption, identity verification, and operational review on deposits and
              withdrawals. Amounts are recorded to two decimal places so entries such as $500.00 stay exact.
            </p>
          </div>

          <div className="mkt-legal-doc__section">
            <h2>5. Your responsibilities</h2>
            <p>
              Review plan terms before activating. Ensure use of the platform is permitted in your
              jurisdiction. Contact client services during {COMPANY.businessHours} for any questions.
            </p>
          </div>

          <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              By using {COMPANY.legalName}, you confirm that you have read and understood this disclosure.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default RiskDisclosure;
