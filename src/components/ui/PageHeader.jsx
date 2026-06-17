import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function PageHeader({ title, backTo, backLabel = 'BACK', actions }) {
  return (
    <header className="dash-page-header">
      <h1 className="dash-page-header__title">{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {actions}
        {backTo ? (
          <Link
            to={backTo}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={16} />
            {backLabel}
          </Link>
        ) : null}
      </div>
    </header>
  );
}

export default PageHeader;
