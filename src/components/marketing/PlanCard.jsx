import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatPlanRange } from '../../utils/planFormat';

const PlanCard = ({ plan, showCta = true, compact = false, featured = false }) => (
  <article className={`mkt-plan-card${featured ? ' mkt-plan-card--featured' : ''}`}>
    {featured && (
      <div className="mkt-plan-card__ribbon">Most popular</div>
    )}
    <div className="mkt-plan-card__head">
      <p className="mkt-plan-card__tier">{plan.plan_type} plan</p>
      <h3 className="mkt-plan-card__name">{plan.name}</h3>
      <p className="mkt-plan-card__highlight">{formatPlanRange(plan)}</p>
    </div>
    <div className="mkt-plan-card__body">
      <ul className="mkt-plan-card__features">
        <li>
          <span>
            <strong>Balance range:</strong> {formatPlanRange(plan)}
          </span>
        </li>
        <li>
          <span>
            <strong>Lock-in term:</strong> {plan.duration_days} days
          </span>
        </li>
        <li>
          <span>
            <strong>Welcome bonus:</strong>{' '}
            {Number(plan.welcome_bonus_amount) > 0
              ? `$${Number(plan.welcome_bonus_amount).toLocaleString()}`
              : 'Not applicable'}
          </span>
        </li>
        <li>
          <span>
            <strong>Guaranteed benefits:</strong> Published daily credits on schedule
          </span>
        </li>
        <li>
          <span>
            <strong>Principal return:</strong> At term end per published rules
          </span>
        </li>
      </ul>
    </div>
    {showCta && (
      <div className="mkt-plan-card__foot">
        <Link to="/register" className="mkt-btn mkt-btn--primary w-full" style={{ width: '100%' }}>
          Begin onboarding <ArrowRight size={18} />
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
