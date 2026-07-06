import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { MarketingHero } from '../components/marketing/PageHero';
import { PartnersGrid } from '../components/PartnersGrid';
import CtaBand, { ScrollReveal } from '../components/marketing/CtaBand';
import { COMPANY, MARKETING_IMAGES } from '../content/company';
import { TRADING_PARTNERS } from '../content/partners';

const Partners = () => {
  const forexPartners = TRADING_PARTNERS.filter(p => 
    p.type === 'Forex Broker' || p.type === 'Brokerage' || p.type === 'Crypto Exchange' || p.type === 'Trading Platform'
  );

  return (
    <div className="mkt-page">
      <MarketingHero
        eyebrow="Strategic relationships"
        breadcrumb="Partners"
        title="Trusted trading partners powering your investments"
        subtitle={`${COMPANY.legalName} integrates with industry-leading trading platforms and brokers to provide seamless access to global markets. Our partnerships ensure liquidity, transparency, and institutional-grade execution.`}
        image={MARKETING_IMAGES.services.hero}
        imageAlt="Global trading network"
      />

      <section className="mkt-section" style={{ paddingTop: '3rem' }}>
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '48rem' }}>
              <span className="mkt-eyebrow">Partnership network</span>
              <h2 className="mkt-title">Integrated with global trading infrastructure</h2>
              <p className="mkt-lead" style={{ margin: '0 auto' }}>
                We partner with established brokers, exchanges, and trading platforms to deliver reliable liquidity, 
                transparent pricing, and secure execution for our clients across all sectors.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <PartnersGrid />

      <section className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '48rem' }}>
              <span className="mkt-eyebrow">Why these partners</span>
              <h2 className="mkt-title">Institutional standards for client protection</h2>
            </div>
          </ScrollReveal>
          <div className="mkt-grid-3" style={{ marginTop: '2.5rem' }}>
            {[
              {
                title: 'Regulatory compliance',
                desc: 'All partners maintain strict regulatory oversight and licensing standards in their jurisdictions.',
              },
              {
                title: 'Transparent pricing',
                desc: 'Published spreads, commissions, and fees—no hidden costs or surprise charges.',
              },
              {
                title: 'Robust infrastructure',
                desc: 'Enterprise-grade systems, security protocols, and 24/7 operational reliability.',
              },
              {
                title: 'Liquidity access',
                desc: 'Direct access to global markets with institutional-level execution capabilities.',
              },
              {
                title: 'Client support',
                desc: 'Professional support teams available during trading hours and beyond.',
              },
              {
                title: 'Risk management',
                desc: 'Advanced tools for position monitoring, stop-loss orders, and risk controls.',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.05}>
                <article className="mkt-card mkt-glass">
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
          <ScrollReveal>
            <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '48rem' }}>
              <span className="mkt-eyebrow">Integration process</span>
              <h2 className="mkt-title">Seamless platform connectivity</h2>
              <p className="mkt-lead" style={{ margin: '0 auto' }}>
                Our platform integrates directly with partner broker APIs, providing real-time data, 
                automated order execution, and consolidated reporting through your client dashboard.
              </p>
            </div>
          </ScrollReveal>
          <div className="mkt-grid-2" style={{ marginTop: '2.5rem' }}>
            {[
              {
                step: '1',
                title: 'Account linking',
                desc: 'Connect your trading account through secure OAuth authentication—no passwords shared.',
              },
              {
                step: '2',
                title: 'Real-time synchronization',
                desc: 'Balances, positions, and transactions sync automatically to your dashboard.',
              },
              {
                step: '3',
                title: 'Order routing',
                desc: 'Execute trades directly through our platform with partner liquidity.',
              },
              {
                step: '4',
                title: 'Consolidated reporting',
                desc: 'All trading activity, fees, and statements available in one place.',
              },
            ].map((item) => (
              <ScrollReveal key={item.title} delay={0.05}>
                <article className="mkt-card" style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '50%',
                    backgroundColor: 'var(--mkt-accent)',
                    color: 'white',
                    flexShrink: 0,
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                  }}>
                    {item.step}
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p style={{ marginTop: '0.75rem' }}>{item.desc}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <div className="mkt-split">
            <ScrollReveal>
              <div>
                <span className="mkt-eyebrow">Partner opportunities</span>
                <h2 className="mkt-title">Interested in integrating with ElitevestBull?</h2>
                <p className="mkt-lead">
                  We're always open to partnerships with quality trading platforms, brokers, and financial service providers 
                  that align with our commitment to transparency, compliance, and institutional-grade service.
                </p>
                <Link to="/contact" className="mkt-btn mkt-btn--primary" style={{ marginTop: '2rem' }}>
                  Discuss a partnership <ChevronRight size={18} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="mkt-split__image">
                <img
                  src={MARKETING_IMAGES.about.office}
                  alt="Partnership meeting"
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
            <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '48rem' }}>
              <span className="mkt-eyebrow">Frequently asked</span>
              <h2 className="mkt-title">Partner questions</h2>
            </div>
          </ScrollReveal>
          <div className="mkt-grid-2" style={{ marginTop: '2.5rem' }}>
            {[
              {
                q: 'Are my funds secure with these brokers?',
                a: 'Yes. All our partners maintain segregated client accounts, regulatory compliance, and insurance protections where applicable. We verify compliance annually.',
              },
              {
                q: 'What are typical trading fees?',
                a: 'Fees vary by partner and account type. Published fee schedules are available on each partner\'s website. We do not mark up partner fees.',
              },
              {
                q: 'Can I trade on multiple platforms?',
                a: 'Yes. Your ElitevestBull account can be linked to multiple brokers. Consolidated reporting shows all activity in your dashboard.',
              },
              {
                q: 'What if I want to move funds between brokers?',
                a: 'You can initiate transfers through standard withdrawal and deposit processes. Our support team can guide you through multi-broker account management.',
              },
              {
                q: 'Are there any restrictions on which partners I can use?',
                a: 'We recommend partners based on your account tier, location, and investment goals. Your client services team can discuss options.',
              },
              {
                q: 'How are disputes with brokers handled?',
                a: 'Partner disputes are handled directly with the broker per their standard procedures. We mediate where appropriate and escalate to regulatory authorities if needed.',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.q} delay={i * 0.05}>
                <article className="mkt-card mkt-card--flat">
                  <h3 style={{ fontSize: '1rem' }}>{item.q}</h3>
                  <p style={{ marginTop: '0.75rem', fontSize: '0.95rem' }}>{item.a}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to connect?"
        description="Link your trading account and start accessing global markets through our integrated platform."
        primaryLabel="Open account"
        primaryTo="/register"
        secondaryLabel="Contact support"
        secondaryTo="/contact"
      />
    </div>
  );
};

export default Partners;
