import PageHero from '../components/marketing/PageHero';
import { COMPANY } from '../content/company';

const RiskDisclosure = () => {
  return (
    <div className="mkt-page">
      <PageHero
        eyebrow="Legal"
        breadcrumb="Programme disclosure"
        title="Investment programme disclosure"
        subtitle={`How ${COMPANY.legalName} applies published plan terms, guaranteed returns, and client protections.`}
      />

      <section className="mkt-section">
        <div className="mkt-container max-w-4xl">
          <div className="mkt-card" style={{
            padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem',
            borderTop: '4px solid var(--mkt-accent)',
          }}>
            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>1. Guaranteed published returns</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                {COMPANY.legalName} assigns a plan tier from your balance at activation. Daily and term
                return rates shown for that plan are guaranteed and credited to your account balance every
                24 hours from activation, for the published duration of the programme.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>2. Balance & withdrawals</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                Your principal remains in your available balance while an investment is active. Withdrawals
                are paused during an active term so daily profit accrual stays aligned with your plan;
                you may withdraw again after the programme completes.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>3. Welcome bonus (one per account)</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                Eligible plans include a one-time welcome bonus on your first investment only, regardless
                of which tier you choose. The bonus amount follows the plan active at that first activation.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>4. Platform safeguards</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                We use TLS encryption, identity verification, and operational review on deposits and
                withdrawals. Amounts are recorded to two decimal places so entries such as $500.00 stay exact.
              </p>
            </div>

            <div>
              <h2 className="mkt-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>5. Your responsibilities</h2>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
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
};

export default RiskDisclosure;
