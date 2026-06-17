import { Link } from 'react-router-dom';
import { Target, Users, Globe2, Activity, Lock, ChevronRight, Eye } from 'lucide-react';
import { MarketingHero } from '../components/marketing/PageHero';
import SectorCards from '../components/marketing/SectorCards';
import ComplianceDocuments from '../components/ComplianceDocuments';
import CtaBand, { ScrollReveal, StatsBand, SectorIconRail } from '../components/marketing/CtaBand';
import { COMPANY } from '../content/company';
import { ABOUT_VALUES, ABOUT_MILESTONES, ABOUT_TEAM, PLATFORM_STATS } from '../content/company';
import { MARKETING_IMAGES } from '../content/company';

const VALUE_ICONS = [Eye, Target, Lock, Activity];

const About = () => (
  <div className="mkt-page">
    <MarketingHero
      eyebrow="Our firm"
      breadcrumb="About"
      title={`Building trust through transparency`}
      subtitle={`${COMPANY.legalName} is a ${COMPANY.jurisdiction}–based platform for structured investment across ${COMPANY.sectorNames}. We combine sector expertise with documented governance and a client portal designed for clarity.`}
      image={MARKETING_IMAGES.about.hero}
      imageAlt="Modern corporate office"
    />

    <section className="mkt-section" style={{ paddingTop: '2.5rem', paddingBottom: '2rem' }}>
      <div className="mkt-container">
        <SectorIconRail />
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-split">
          <ScrollReveal>
            <div>
              <span className="mkt-eyebrow">Our story</span>
              <h2 className="mkt-title">Investing where growth is tangible</h2>
              <p className="mkt-lead">
                {COMPANY.focusStatement} We deliver structured investment plans backed by research,
                transparent reporting, and accountable client service—prioritising long-term alignment
                over short-term speculation.
              </p>
              <p className="text-secondary" style={{ lineHeight: 1.7, marginTop: '1rem' }}>
                Our team spans research, operations, and client-facing roles. Decisions emphasise
                fundamental analysis, risk discipline, and alignment with client objectives.
              </p>
              <Link to="/contact" className="mkt-btn mkt-btn--primary" style={{ marginTop: '2rem' }}>
                Contact our team <ChevronRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mkt-split__image">
              <img
                src={MARKETING_IMAGES.about.team}
                alt="Team collaboration"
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
        <StatsBand stats={PLATFORM_STATS} />
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Mission & vision</span>
            <h2 className="mkt-title">Purpose-built for modern investors</h2>
          </div>
        </ScrollReveal>
        <div className="mkt-grid-2" style={{ marginTop: '2rem' }}>
          <ScrollReveal>
            <article className="mkt-card mkt-glass">
              <h3>Mission</h3>
              <p style={{ marginTop: '0.75rem' }}>
                To provide structured, transparent access to vetted sector programmes—so clients can
                allocate capital with confidence in the process, not just the promise.
              </p>
            </article>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <article className="mkt-card mkt-glass">
              <h3>Vision</h3>
              <p style={{ marginTop: '0.75rem' }}>
                A platform where institutional-grade discipline meets client-first design—setting a
                higher standard for disclosure, reporting, and service in alternative sectors.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section className="mkt-section mkt-section--alt">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center" style={{ maxWidth: '42rem' }}>
            <span className="mkt-eyebrow">Values</span>
            <h2 className="mkt-title">What guides every decision</h2>
          </div>
        </ScrollReveal>
        <div className="mkt-grid-2" style={{ marginTop: '2.5rem' }}>
          {ABOUT_VALUES.map((val, i) => {
            const Icon = VALUE_ICONS[i] || Target;
            return (
              <ScrollReveal key={val.title} delay={i * 0.05}>
                <article className="mkt-card mkt-card--flat" style={{ display: 'flex', gap: '1.25rem' }}>
                  <div className="mkt-card__icon" style={{ marginBottom: 0, flexShrink: 0 }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3>{val.title}</h3>
                    <p>{val.desc}</p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <ScrollReveal>
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Investment focus</span>
            <h2 className="mkt-title">Our five core sectors</h2>
            <p className="mkt-lead" style={{ margin: '0 auto' }}>{COMPANY.sectorNames}</p>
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
          <div className="mkt-section-header mkt-section-header--center">
            <span className="mkt-eyebrow">Leadership</span>
            <h2 className="mkt-title">A team built for accountability</h2>
            <p className="mkt-lead" style={{ margin: '0 auto' }}>
              Cross-functional expertise across governance, research, operations, and client service.
            </p>
          </div>
        </ScrollReveal>
        <div className="mkt-grid-2" style={{ marginTop: '2.5rem' }}>
          {ABOUT_TEAM.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.05}>
              <article className="mkt-card">
                <p className="mkt-plan-card__tier">{member.name}</p>
                <h3>{member.role}</h3>
                <p style={{ marginTop: '0.75rem' }}>{member.desc}</p>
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
            <span className="mkt-eyebrow">Milestones</span>
            <h2 className="mkt-title">Our journey</h2>
          </div>
        </ScrollReveal>
        <div className="mkt-timeline" style={{ marginTop: '2.5rem' }}>
          {ABOUT_MILESTONES.map((m, i) => (
            <ScrollReveal key={m.title} delay={i * 0.05}>
              <article className="mkt-timeline__item">
                <p className="mkt-timeline__year">{m.year}</p>
                <h3>{m.title}</h3>
                <p style={{ marginTop: '0.5rem', fontSize: '0.92rem' }}>{m.desc}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="mkt-section mkt-section--navy">
      <div className="mkt-container">
        <div className="mkt-split">
          <ScrollReveal>
            <div>
              <span className="mkt-eyebrow">Global presence</span>
              <h2 className="mkt-title">Headquartered in New Zealand, serving clients worldwide</h2>
              <p className="mkt-lead">
                {COMPANY.jurisdictionLong} Our registered office in Auckland anchors operations,
                while the client portal provides secure access from anywhere.
              </p>
              <p className="mkt-lead" style={{ marginTop: '1rem' }}>
                <Globe2 size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
                {COMPANY.addressDisplay}
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mkt-split__image" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <img
                src={MARKETING_IMAGES.about.office}
                alt="Corporate workspace"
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
            <span className="mkt-eyebrow">Process</span>
            <h2 className="mkt-title">How we work</h2>
          </div>
        </ScrollReveal>
        <div className="mkt-grid-2" style={{ marginTop: '2.5rem' }}>
          {[
            { icon: <Target size={22} />, title: 'Disciplined decision-making', desc: 'Documented criteria reduce speculation and ensure consistency across market cycles.' },
            { icon: <Activity size={22} />, title: 'Fundamental analysis', desc: 'Risk, liquidity, and structural factors assessed before plan activation.' },
            { icon: <Users size={22} />, title: 'Team-based governance', desc: 'Shared accountability across research, operations, and client-facing teams.' },
            { icon: <Lock size={22} />, title: 'Transparency & service', desc: 'Clear terms and access to registration and compliance materials.' },
          ].map((val, i) => (
            <ScrollReveal key={val.title} delay={i * 0.05}>
              <article className="mkt-card mkt-card--flat" style={{ display: 'flex', gap: '1.25rem' }}>
                <div className="mkt-card__icon" style={{ marginBottom: 0, flexShrink: 0 }}>{val.icon}</div>
                <div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <ComplianceDocuments showIntro={false} className="mkt-section mkt-section--alt" />

    <CtaBand
      title="Discuss your requirements"
      description="Our client services team is available during New Zealand business hours."
      primaryLabel="Get in touch"
      primaryTo="/contact"
      secondaryLabel="View services"
      secondaryTo="/services"
    />
  </div>
);

export default About;
