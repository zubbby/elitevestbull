import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui';
import { AnimatedNumber } from '../AnimatedNumber';
import { fmt, fmtPercent } from '../../lib/format';
import { fadeUp } from '../../lib/motion';

export function BalanceHero({ balance, changePercent, canWithdraw = true }) {
  const changeLabel =
    changePercent != null && !Number.isNaN(changePercent)
      ? `${fmtPercent(changePercent)} today`
      : '— today';

  return (
    <motion.section className="dash-hero" {...fadeUp}>
      <p className="text-label" style={{ marginBottom: '0.5rem' }}>Account balance</p>
      <p className="dash-hero-balance">
        <AnimatedNumber
          value={balance}
          format={(v) => `${fmt(v)} USD`}
        />
      </p>
      <p
        style={{
          marginTop: '0.5rem',
          fontSize: '0.9rem',
          color:
            changePercent > 0
              ? 'var(--success-color)'
              : changePercent < 0
                ? 'var(--danger-color)'
                : 'var(--text-secondary)',
          fontWeight: 500,
        }}
      >
        {changeLabel}
      </p>
      <div className="dash-hero-actions">
        <Button as={Link} to="/deposit" variant="success" size="lg">
          <ArrowDownLeft size={18} /> + Deposit
        </Button>
        {canWithdraw ? (
          <Button as={Link} to="/withdrawal" variant="outline" size="lg">
            <ArrowUpRight size={18} /> Withdraw
          </Button>
        ) : (
          <Button variant="outline" size="lg" disabled title="Unavailable while an investment is active">
            <ArrowUpRight size={18} /> Withdraw
          </Button>
        )}
      </div>
    </motion.section>
  );
}

export default BalanceHero;
