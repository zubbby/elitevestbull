import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { MarketingHero } from '../components/marketing/PageHero';
import SectorCards from '../components/marketing/SectorCards';
import { PartnersGrid } from '../components/PartnersGrid';
import CtaBand, { ScrollReveal, MktIcon, SectorIconRail } from '../components/marketing/CtaBand';
import { COMPANY, SERVICES_LIST, MARKETING_IMAGES } from '../content/company';

const SERVICE_ICONIFY = {
  'investment-management': 'mdi:briefcase-outline',
  'portfolio-strategy': 'mdi:chart-pie',
  'financial-planning': 'mdi:calculator-variant-outline',
  'asset-management': 'mdi:chart-line',
  'market-analytics': 'mdi:poll',
  'wealth-growth': 'mdi:sprout-outline',
  'risk-management': 'mdi:shield-alert-outline',
  'oil-gas-programmes': 'mdi:oil',
  'private-equity-programmes': 'mdi:chart-line',
};

const SERVICE_IMAGES = [
  MARKETING_IMAGES.services.investment,      // 0: investment-management
  MARKETING_IMAGES.services.portfolio,       // 1: portfolio-strategy
  MARKETING_IMAGES.services.planning,        // 2: financial-planning
  MARKETING_IMAGES.services.asset,           // 3: asset-management
  MARKETING_IMAGES.services.analytics,       // 4: market-analytics
  MARKETING_IMAGES.services.wealth,          // 5: wealth-growth
  MARKETING_IMAGES.services.risk,            // 6: risk-management
  MARKETING_IMAGES.services.oil,             // 7: oil-gas-programmes
  MARKETING_IMAGES.services.privateEquity,   // 8: private-equity-programmes
];

const Services = () => (
  <div className="mkt-page">
    <MarketingHero
      eyebrow="What we offer"
      breadcrumb="Services"
      title="Investment services for every stage of your journey"
      subtitle={`${COMPANY.focusStatement} From onboarding to ongoing reporting, ${COMPANY.legalName} provides the structure and support sophisticated investors expect.`}
      image={MARKETING_IMAGES.services.hero}
      imageAlt="Financial consulting and strategy"
    />

    <section className="mkt-section" style={{ paddingTop: '2.5rem', paddingBottom: '2rem' }}>
      <div className="mkt-container">
        <SectorIconRail />
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '42rem' }}>
            <span className="mkt-eyebrow">Core sectors</span>
            <h2 className="mkt-title">Where we invest on your behalf</h2>
            <p className="mkt-lead" style={{ margin: '0 auto' }}>
              Five curated sectors—including oil & gas and private equity—each backed by structured programmes, transparent risk management,
              and rigorous compliance standards.
            </p>
          </div>
        </ScrollReveal>
        <div style={{ marginTop: '2.5rem' }}>
          <SectorCards showLink={false} />
        </div>
      </div>
    </section>

    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header">
            <span className="mkt-eyebrow">Full-service platform</span>
            <h2 className="mkt-title">{SERVICES_LIST.length} pillars of client support</h2>
            <p className="mkt-lead">
              Comprehensive services designed to support allocation, monitoring, and risk awareness
              across your relationship with {COMPANY.legalName}.
            </p>
          </div>
        </ScrollReveal>

        {SERVICES_LIST.map((service, index) => {
          const iconName = service.icon || SERVICE_ICONIFY[service.key] || 'mdi:briefcase-outline';
          const reverse = index % 2 === 1;
          return (
            <ScrollReveal key={service.key} delay={0.05}>
              <article className={`mkt-service-row${reverse ? ' mkt-service-row--reverse' : ''}`}>
                <div className="mkt-service-row__body">
                  <div className="mkt-card__icon">
                    <MktIcon icon={iconName} size={24} />
                  </div>
                  <h3 className="mkt-title" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>
                    {service.title}
                  </h3>
                  <p className="mkt-lead" style={{ marginTop: '0.75rem' }}>{service.summary}</p>
                  <ul className="mkt-service-row__benefits">
                    {service.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="mkt-service-row__media">
                  <img
                    src={SERVICE_IMAGES[index]}
                    alt={service.title}
                    loading="lazy"
                    width={900}
                    height={560}
                  />
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-split">
          <ScrollReveal>
            <div className="mkt-glass" style={{ padding: '2.5rem' }}>
              <span className="mkt-eyebrow">Platform services</span>
              <h2 className="mkt-title">Everything in one place</h2>
              <ul className="mkt-numbered-list" style={{ listStyle: 'disc' }}>
                <li>Published plans with balance-based qualification and clear lock-in terms</li>
                <li>Secure client dashboard for balances, distributions, and transaction history</li>
                <li>Corporate registration and compliance documentation for due diligence</li>
                <li>Client services during {COMPANY.businessHours}</li>
              </ul>
              <Link to="/plans" className="mkt-btn mkt-btn--primary" style={{ marginTop: '2rem' }}>
                View plans <ChevronRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mkt-split__image">
              <img
                src={MARKETING_IMAGES.services.analytics}
                alt="Investment analytics platform"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <PartnersGrid />

    <CtaBand
      title="Ready to participate?"
      description="Open an account to access plans linked to forex trading, agriculture, real estate, oil & gas, and private equity."
      primaryLabel="Get started"
      primaryTo="/register"
      secondaryLabel="Contact us"
      secondaryTo="/contact"
    />
  </div>
);

export default Services;
