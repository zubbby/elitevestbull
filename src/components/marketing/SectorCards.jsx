import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Icon } from '@iconify/react';
import { INVESTMENT_SECTORS } from '../../content/company';

const SectorCards = ({ showLink = true, variant = 'bento' }) => (
  <div className={variant === 'compact' ? 'mkt-sector-grid' : 'mkt-sector-bento'}>
    {INVESTMENT_SECTORS.map((sector, index) => (
      <article
        key={sector.key}
        className={`mkt-sector-card${index === 0 ? ' mkt-sector-card--hero' : ''}`}
        style={{ '--sector-accent': sector.accent }}
      >
        <div className="mkt-sector-card__media">
          {sector.video ? (
            <video
              src={sector.video}
              alt={sector.title}
              autoPlay
              loop
              muted
              width={900}
              height={520}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <img src={sector.image} alt={sector.title} loading="lazy" width={900} height={520} />
          )}
          <div className="mkt-sector-card__overlay" aria-hidden="true" />
          <div className="mkt-sector-card__icon-ring">
            <Icon icon={sector.icon} width={index === 0 ? 36 : 28} height={index === 0 ? 36 : 28} />
          </div>
        </div>
        <div className="mkt-sector-card__body">
          <p className="mkt-sector-card__tag">{sector.title}</p>
          <p className="mkt-sector-card__summary">{sector.summary}</p>
          {showLink ? (
            <Link to="/services" className="mkt-sector-card__link">
              Explore sector <ChevronRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </article>
    ))}
  </div>
);

export default SectorCards;
