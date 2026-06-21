import { Link } from 'react-router-dom';
import { MARKETING_IMAGES } from '../../content/company';

export function MarketingHero({
  title,
  subtitle,
  eyebrow,
  breadcrumb,
  image,
  imageAlt = '',
  children,
}) {
  return (
    <header className="mkt-image-hero">
      <div
        className="mkt-image-hero__bg"
        style={{ backgroundImage: `url(${image})` }}
        role="img"
        aria-label={imageAlt || title}
      />
      <div className="mkt-image-hero__overlay" aria-hidden="true" />
      <div className="mkt-image-hero__content">
        <div className="mkt-container">
          {breadcrumb ? (
            <p className="mkt-image-hero__breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true"> / </span>
              {breadcrumb}
            </p>
          ) : null}
          {eyebrow ? (
            <div className="mkt-badge" style={{ marginBottom: '1.25rem' }}>
              <span className="mkt-badge__dot" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
          ) : null}
          <h1 className="mkt-image-hero__title">{title}</h1>
          {subtitle ? <p className="mkt-image-hero__subtitle">{subtitle}</p> : null}
          {children ? <div className="mkt-image-hero__actions">{children}</div> : null}
        </div>
      </div>
    </header>
  );
}

export default function PageHero({ title, subtitle, eyebrow, breadcrumb, image }) {
  return (
    <MarketingHero
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      breadcrumb={breadcrumb}
      image={image || MARKETING_IMAGES.about.hero}
      imageAlt={title}
    />
  );
}
