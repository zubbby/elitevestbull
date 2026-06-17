import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../lib/motion';

export function StatCard({ title, value, change, positive, icon, accentColor = '#3b82f6', index = 0 }) {
  return (
    <motion.div
      className="ui-stat-card"
      initial={fadeUp.initial}
      animate={fadeUp.animate}
      transition={stagger(index)}
    >
      <div className="ui-stat-card__accent" style={{ background: accentColor }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <p className="text-label">{title}</p>
        {icon ? (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `${accentColor}14`,
              color: accentColor,
            }}
          >
            {icon}
          </div>
        ) : null}
      </div>
      <p className="ui-stat-card__value">{value}</p>
      {change ? (
        <p
          style={{
            marginTop: '0.5rem',
            fontSize: '0.78rem',
            fontWeight: 500,
            color:
              positive === true
                ? 'var(--success-color)'
                : positive === false
                  ? 'var(--danger-color)'
                  : 'var(--text-secondary)',
          }}
        >
          {positive === true && '↑ '}
          {change}
        </p>
      ) : null}
    </motion.div>
  );
}

export default StatCard;
