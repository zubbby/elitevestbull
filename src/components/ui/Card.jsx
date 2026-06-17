import clsx from 'clsx';

export function Card({ children, className, hover, padding, ...props }) {
  return (
    <div
      className={clsx('ui-card', hover && 'ui-card--hover', className)}
      style={padding ? { padding } : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

export function GlassCard({ children, className, hover, padLg, ...props }) {
  return (
    <div
      className={clsx(
        'ui-glass-card',
        padLg && 'ui-glass-card--pad-lg',
        hover && 'ui-glass-card--hover',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
