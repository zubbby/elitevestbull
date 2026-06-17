import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  BarChart3,
  Lock,
  ChevronRight,
  TrendingUp,
  FileText,
  Users,
} from 'lucide-react';
import HeroCarousel from '../components/HeroCarousel';
import SectorCards from '../components/marketing/SectorCards';
import PlanCard from '../components/marketing/PlanCard';
import CtaBand, {
  ScrollReveal,
  StatsBand,
  FaqSection,
  TrustStrip,
  SectorIconRail,
} from '../components/marketing/CtaBand';
import ComplianceDocuments from '../components/ComplianceDocuments';
import { COMPANY, SECTOR_COUNT } from '../content/company';
import {
  PLATFORM_STATS,
  WHY_CHOOSE,
  HOME_TESTIMONIALS,
  HOME_FAQ,
} from '../content/company';
import { MARKETING_IMAGES } from '../content/company';
import api from '../api/axios';

const Marketing = () => {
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
    <div className="mkt-page overflow-hidden">
      <HeroCarousel />

      <section className="mkt-section" style={{ paddingTop: '3rem' }}>
        <div className="mkt-container">
          <TrustStrip />
        </div>
      </section>

      <section className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '48rem' }}>
              <span className="mkt-eyebrow">Investment focus</span>
              <h2 className="mkt-title">{SECTOR_COUNT} sectors. One disciplined platform.</h2>
              <p className="mkt-lead" style={{ margin: '0 auto' }}>
                {COMPANY.focusStatement} Each sector is supported by structured plans, clear disclosure,
                and reporting you can review through your client dashboard.
              </p>
            </div>
          </ScrollReveal>
          <div style={{ marginTop: '3rem' }}>
            <SectorCards />
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="mkt-split">
            <ScrollReveal>
              <div>
                <span className="mkt-eyebrow">Platform overview</span>
                <h2 className="mkt-title">Capital allocation with institutional clarity</h2>
                <p className="mkt-lead">
                  {COMPANY.legalName} connects client capital to vetted programmes across{' '}
                  {COMPANY.sectorNames}. Governance, documentation, and reporting are designed for
                  investors who expect transparency—not marketing promises.
                </p>
                <p className="text-secondary" style={{ lineHeight: 1.7, marginTop: '1rem' }}>
                  Whether your allocation supports mining infrastructure, rural productivity, or
                  property development, you receive consistent communication and access to published
                  plan terms before activation.
                </p>
                <Link to="/about" className="mkt-btn mkt-btn--primary" style={{ marginTop: '2rem' }}>
                  About our firm <ChevronRight size={18} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="mkt-showcase">
                <img
                  src={MARKETING_IMAGES.home.analytics}
                  alt="Financial analytics dashboard"
                  loading="lazy"
                  width={1200}
                  height={750}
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
              <span className="mkt-eyebrow">Why ElitevestBull</span>
              <h2 className="mkt-title">Built for investors who read the fine print</h2>
            </div>
          </ScrollReveal>
          <div className="mkt-grid-3" style={{ marginTop: '2.5rem' }}>
            {WHY_CHOOSE.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.06}>
                <article className="mkt-card mkt-glass" style={{ height: '100%' }}>
                  <h3>{item.title}</h3>
                  <p style={{ marginTop: '0.75rem' }}>{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <StatsBand stats={PLATFORM_STATS} />
        </div>
      </section>

      <section className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <div className="mkt-split">
            <ScrollReveal>
              <div>
                <span className="mkt-eyebrow">Client portal</span>
                <h2 className="mkt-title">Your portfolio, one secure dashboard</h2>
                <ul className="mkt-portal-steps">
                  {[
                    { icon: <BarChart3 size={20} />, title: 'Account overview', desc: 'Balances, active plans, and scheduled distributions.' },
                    { icon: <TrendingUp size={20} />, title: 'Published plans', desc: `Capital allocated to programmes across our ${SECTOR_COUNT} core sectors.` },
                    { icon: <FileText size={20} />, title: 'Activity history', desc: 'Deposits, withdrawals, and transactions with clear timestamps.' },
                  ].map((step) => (
                    <li key={step.title} className="mkt-portal-steps__item">
                      <span className="mkt-portal-steps__icon">{step.icon}</span>
                      <div>
                        <h4>{step.title}</h4>
                        <p>{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link to="/register" className="mkt-btn mkt-btn--primary">
                  Request client access <ChevronRight size={18} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="mkt-split__image">
                <img
                  src={MARKETING_IMAGES.home.dashboard}
                  alt="Client investment dashboard"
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
        <div className="mkt-container">
          <div className="mkt-grid-3">
            {[
              { icon: <BarChart3 size={22} />, title: 'Transparent reporting', desc: 'Track balances, plan status, and sector activity in one secure portal.' },
              { icon: <Shield size={22} />, title: 'Documented governance', desc: 'Registration materials, risk disclosures, and plan terms published for review.' },
              { icon: <Lock size={22} />, title: `${COMPANY.jurisdiction} foundation`, desc: `Operating from ${COMPANY.jurisdiction} with professional client services.` },
            ].map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.06}>
                <article className="mkt-card">
                  <div className="mkt-card__icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center">
              <span className="mkt-eyebrow">Plans</span>
              <h2 className="mkt-title">Published investment plans</h2>
              <p className="mkt-lead" style={{ margin: '0 auto' }}>
                Structured access to our sector programmes. Terms are disclosed before activation. Read our{' '}
                <Link to="/risk-disclosure" style={{ color: 'var(--mkt-accent)' }}>
                  Risk Disclosure
                </Link>
                .
              </p>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary-color" />
            </div>
          ) : plans.length > 0 ? (
            <div className="mkt-grid-3" style={{ marginTop: '2.5rem' }}>
              {plans.map((plan, i) => (
                <ScrollReveal key={plan.id} delay={i * 0.05}>
                  <PlanCard plan={plan} featured={i === 1} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="mkt-card mkt-card--flat text-center py-12 text-secondary">
              Plans are not published at this time. Please contact client services.
            </div>
          )}

          <div className="text-center" style={{ marginTop: '2.5rem' }}>
            <Link to="/plans" className="mkt-btn mkt-btn--outline">
              Compare all plans <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center">
              <span className="mkt-eyebrow">Client voices</span>
              <h2 className="mkt-title">What our clients value</h2>
              <p className="mkt-lead" style={{ margin: '0 auto' }}>
                Client perspectives on our platform. Published plan returns are guaranteed on schedule.
              </p>
            </div>
          </ScrollReveal>
          <div className="mkt-grid-3" style={{ marginTop: '2.5rem' }}>
            {HOME_TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={t.author} delay={i * 0.06}>
                <article className="mkt-testimonial">
                  <p className="mkt-testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mkt-testimonial__author">
                    <div className="mkt-testimonial__avatar">
                      <Users size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <p style={{ fontWeight: 700 }}>{t.author}</p>
                      <p className="text-secondary text-xs mt-1">{t.role}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link to="/testimonials" className="mkt-btn mkt-btn--outline">
              More client perspectives <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <ComplianceDocuments className="mkt-section mkt-section--alt" />

      <FaqSection
        items={HOME_FAQ}
        lead="Straight answers about how we operate—before you open an account."
      />

      <CtaBand
        title="Start with clarity, not guesswork"
        description="Speak with our team about plans across crypto mining, agriculture, real estate, oil & gas, and gold."
        primaryLabel="Contact client services"
        primaryTo="/contact"
        secondaryLabel="View all plans"
        secondaryTo="/plans"
      />
    </div>
  );
};

export default Marketing;
