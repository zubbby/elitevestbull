import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { COMPANY } from '../../content/company';

const HomeHero = () => (
  <section className="mkt-hero mkt-home-hero">
    <div className="mkt-container mkt-hero__inner">
      <div>
        <span className="mkt-eyebrow" style={{ color: 'var(--mkt-gold)' }}>
          {COMPANY.jurisdiction} · {COMPANY.sectorNames}
        </span>
        <h1 className="mkt-hero__title">
          Invest your crypto with higher returns
        </h1>
        <p className="mkt-hero__subtitle">
          {COMPANY.focusStatement} Access published plans, transparent reporting, and professional
          client service from {COMPANY.jurisdiction}.
        </p>
        <div className="mkt-hero__actions">
          <Link
            to="/register"
            className="mkt-btn mkt-btn--primary"
            style={{ background: '#fff', color: 'var(--mkt-navy)' }}
          >
            Open a client account <ChevronRight size={18} />
          </Link>
          <Link to="/plans" className="mkt-btn mkt-btn--outline-light">
            View plans
          </Link>
        </div>
      </div>
      <div className="mkt-hero__image-wrap">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
          alt="Real estate and development"
        />
      </div>
    </div>
  </section>
);

export default HomeHero;
