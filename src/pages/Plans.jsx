import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { MarketingHero } from '../components/marketing/PageHero';
import PlanCard from '../components/marketing/PlanCard';
import CtaBand, { ScrollReveal, FaqSection } from '../components/marketing/CtaBand';
import { COMPANY } from '../content/company';
import { PLANS_FAQ } from '../content/company';
import { MARKETING_IMAGES } from '../content/company';
import api from '../api/axios';

const COMPARE_ROWS = [
  { feature: 'Balance-based qualification', detail: 'Your account balance at activation determines plan tier' },
  { feature: 'Published lock-in term', detail: 'Fixed duration disclosed before you participate' },
  { feature: 'Guaranteed returns', detail: 'Published daily credits applied to your balance on schedule' },
  { feature: 'Welcome bonus', detail: 'Applied where published on eligible activations' },
  { feature: 'Principal at term end', detail: 'Returns to balance per published platform rules' },
];

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await api.get('/plans/');
        const data = Array.isArray(response.data) ? response.data : response.data?.results || [];
        setPlans(data);
      } catch (error) {
        console.error('Failed to fetch plans', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="mkt-page">
      <MarketingHero
        eyebrow="Capital allocation"
        breadcrumb="Plans"
        title="Investment plans built on published terms"
        subtitle={`Structured programmes across ${COMPANY.sectorNames}. Review balance ranges, lock-in periods, and guaranteed daily credits before you activate.`}
        image={MARKETING_IMAGES.plans.hero}
        imageAlt="Investment analytics and growth charts"
      />

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="mkt-split">
            <ScrollReveal>
              <div className="mkt-glass" style={{ padding: '2.5rem' }}>
                <span className="mkt-eyebrow">How it works</span>
                <h2 className="mkt-title" style={{ fontSize: '1.75rem' }}>
                  Plan allocation process
                </h2>
                <ol className="mkt-numbered-list">
                  <li>Fund your account until your balance falls within a published plan range.</li>
                  <li>
                    Open <strong>Dashboard → Investments</strong> to activate participation in our sector programmes.
                  </li>
                  <li>The platform assigns the matching plan, applies any disclosed welcome bonus, and records the term.</li>
                  <li>At term end, principal returns to your balance per published platform rules.</li>
                </ol>
                <div className="flex flex-wrap gap-4" style={{ marginTop: '2rem' }}>
                  <Link to="/register" className="mkt-btn mkt-btn--primary">
                    Begin onboarding <ChevronRight size={18} />
                  </Link>
                  <Link to="/login" className="mkt-btn mkt-btn--outline">
                    Client login
                  </Link>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="mkt-split__image">
                <img
                  src={MARKETING_IMAGES.plans.growth}
                  alt="Financial growth planning"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center">
              <span className="mkt-eyebrow">Understanding returns</span>
              <h2 className="mkt-title">Guaranteed returns, clearly stated</h2>
              <p className="mkt-lead" style={{ margin: '0 auto' }}>
                Published daily and term credits are guaranteed for your assigned plan tier. Benefits are
                credited to your balance every 24 hours from activation for the full programme duration.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="mkt-compare-wrap" style={{ marginTop: '2.5rem' }}>
              <table className="mkt-compare">
                <thead>
                  <tr>
                    <th scope="col">Element</th>
                    <th scope="col">What it means for you</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td>
                        <span className="flex items-center gap-2 font-semibold">
                          <CheckCircle2 size={16} style={{ color: 'var(--mkt-accent)' }} aria-hidden="true" />
                          {row.feature}
                        </span>
                      </td>
                      <td className="text-secondary">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header">
              <span className="mkt-eyebrow">Available now</span>
              <h2 className="mkt-title">Published plans</h2>
              <p className="mkt-lead">
                Select a tier that matches your balance. All terms are visible before activation.
              </p>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary-color" />
            </div>
          ) : plans.length > 0 ? (
            <div
              className="mkt-grid-3"
              style={{ marginTop: '2rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
            >
              {plans.map((plan, i) => (
                <ScrollReveal key={plan.id} delay={i * 0.05}>
                  <PlanCard plan={plan} showCta compact featured={i === Math.floor(plans.length / 2)} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="mkt-card mkt-card--flat text-center py-12 text-secondary">
              No plans are published yet. Please check back later or contact client services.
            </div>
          )}

          <p className="text-secondary text-sm text-center" style={{ marginTop: '2rem', maxWidth: '40rem', marginInline: 'auto' }}>
            Review programme terms in our{' '}
            <Link to="/risk-disclosure" style={{ color: 'var(--mkt-accent)' }}>Investment programme disclosure</Link>{' '}
            before participating.
          </p>
        </div>
      </section>

      <FaqSection items={PLANS_FAQ} title="Plan questions answered" />

      <CtaBand
        title="Ready to review your options?"
        description="Open an account to access published tiers and professional client services."
        primaryLabel="Create account"
        primaryTo="/register"
        secondaryLabel="Contact support"
        secondaryTo="/contact"
      />
    </div>
  );
};

export default Plans;
