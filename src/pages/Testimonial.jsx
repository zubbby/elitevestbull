import { Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MarketingHero } from '../components/marketing/PageHero';
import CtaBand, { ScrollReveal, StatsBand } from '../components/marketing/CtaBand';
import { COMPANY } from '../content/company';
import {
  CLIENT_TESTIMONIALS,
  CLIENT_STATS,
  CLIENT_CASE_STUDIES,
} from '../content/company';
import { MARKETING_IMAGES } from '../content/company';

const PARTNER_LABELS = [
  'Institutional clients',
  'Private investors',
  'Business owners',
  'International clients',
  'Self-directed investors',
  'Professional advisors',
];

const Testimonials = () => (
  <div className="mkt-page">
    <MarketingHero
      eyebrow="Client voices"
      breadcrumb="Clients"
      title="Trusted by investors who value clarity"
      subtitle={`Professional perspectives from clients of ${COMPANY.legalName}. Structured plans with guaranteed published returns.`}
      image={MARKETING_IMAGES.clients.hero}
      imageAlt="Business partnership and client meeting"
    />

    <section className="mkt-section">
      <div className="mkt-container">
        <StatsBand stats={CLIENT_STATS} />
      </div>
    </section>

    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container">
        <div className="mkt-split">
          <ScrollReveal>
            <div>
              <span className="mkt-eyebrow">Service standards</span>
              <h2 className="mkt-title">Relationships built on clarity</h2>
              <p className="mkt-lead">
                Clients cite transparent terms, accessible documentation, and professional support.
                Plan terms and guaranteed benefits are published on our Plans page.
              </p>
              <p className="text-secondary text-sm" style={{ marginTop: '1rem' }}>
                Testimonials reflect individual experiences. Read our{' '}
                <Link to="/risk-disclosure" style={{ color: 'var(--mkt-accent)' }}>
                  Risk Disclosure
                </Link>
                .
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mkt-split__image">
              <img
                src={MARKETING_IMAGES.clients.partnership}
                alt="Client partnership discussion"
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
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Case studies</span>
            <h2 className="mkt-title">How clients use the platform</h2>
            <p className="mkt-lead" style={{ margin: '0 auto' }}>
              Illustrative scenarios—names and details anonymised for privacy.
            </p>
          </div>
        </ScrollReveal>
        <div className="mkt-grid-3" style={{ marginTop: '2.5rem' }}>
          {CLIENT_CASE_STUDIES.map((study, i) => (
            <ScrollReveal key={study.title} delay={i * 0.06}>
              <article className="mkt-card mkt-case-study">
                <p className="mkt-case-study__tag">{study.sector}</p>
                <h3>{study.title}</h3>
                <p style={{ marginTop: '0.75rem' }}>{study.summary}</p>
                <p className="mkt-case-study__outcome">{study.outcome}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Reviews</span>
            <h2 className="mkt-title">What clients say</h2>
          </div>
        </ScrollReveal>
        <div className="mkt-grid-3" style={{ marginTop: '2.5rem' }}>
          {CLIENT_TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.author} delay={i * 0.05}>
              <article className="mkt-testimonial mkt-testimonial--premium">
                <Quote size={20} style={{ color: 'var(--mkt-gold)', marginBottom: '1rem', opacity: 0.85 }} aria-hidden="true" />
                <p className="mkt-testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="mkt-testimonial__author">
                  <div className="mkt-testimonial__avatar">{t.author.charAt(0)}</div>
                  <div>
                    <p style={{ fontWeight: 700 }}>{t.author}</p>
                    <p className="text-secondary text-xs uppercase tracking-widest mt-1">{t.role}</p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Global reach</span>
            <h2 className="mkt-title">Clients across markets</h2>
          </div>
        </ScrollReveal>
        <div className="mkt-logo-cloud" style={{ marginTop: '2rem' }}>
          {PARTNER_LABELS.map((label) => (
            <span key={label} className="mkt-logo-cloud__item">{label}</span>
          ))}
        </div>
        <div className="mkt-split" style={{ marginTop: '3.5rem' }}>
          <ScrollReveal delay={0.1}>
            <div className="mkt-split__image">
              <img
                src={MARKETING_IMAGES.clients.global}
                alt="Global finance"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <CtaBand
      title="Experience our platform"
      description="Open an account to access published tiers and professional client services."
      primaryLabel="Open account"
      primaryTo="/register"
      secondaryLabel="Contact us"
      secondaryTo="/contact"
    />
  </div>
);

export default Testimonials;
