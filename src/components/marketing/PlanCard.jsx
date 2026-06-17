import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { formatPlanRange } from '../../utils/planFormat';

const PlanCard = ({ plan, showCta = true, compact = false, featured = false }) => (
  <article className={`mkt-plan-card${featured ? ' mkt-plan-card--featured' : ''}`}>
    <div className="mkt-plan-card__head">
      <p className="mkt-plan-card__tier">{plan.plan_type} plan</p>
      <h3 className="mkt-plan-card__name">{plan.name}</h3>
      <p className="mkt-plan-card__rate">
        {plan.daily_return_percent}%
        <span> / day (guaranteed)</span>
      </p>
    </div>
    <div className="mkt-plan-card__body">
      <div className="mkt-plan-card__row">
        <span className="text-secondary">Balance range</span>
        <span className="font-semibold">{formatPlanRange(plan)}</span>
      </div>
      <div className="mkt-plan-card__row">
        <span className="text-secondary">Term</span>
        <span className="font-semibold">{plan.duration_days} days</span>
      </div>
      <div className="mkt-plan-card__row">
        <span className="text-secondary">Welcome bonus</span>
        <span className="font-semibold" style={{ color: 'var(--success-color)' }}>
          {Number(plan.welcome_bonus_amount) > 0
            ? `$${Number(plan.welcome_bonus_amount).toLocaleString()}`
            : '—'}
        </span>
      </div>
      <div className="mkt-plan-card__row">
        <span className="text-secondary">Projected term return</span>
        <span className="font-semibold">+{plan.total_return_percent}%</span>
      </div>
    </div>
    {showCta && (
      <div className="mkt-plan-card__foot">
        <Link to="/register" className="mkt-btn mkt-btn--primary w-full" style={{ width: '100%' }}>
          Begin onboarding <ChevronRight size={18} />
        </Link>
      </div>
    )}
    {compact && (
      <p className="text-xs text-secondary px-8 pb-6 text-center">
        Qualification is determined by your account balance at activation.
      </p>
    )}
  </article>
);

export default PlanCard;
