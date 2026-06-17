import clsx from 'clsx';

const variants = {
  primary: 'ui-btn--primary',
  accent: 'ui-btn--accent',
  outline: 'ui-btn--outline',
  ghost: 'ui-btn--ghost',
  danger: 'ui-btn--danger',
  success: 'ui-btn--success',
};

const sizes = {
  sm: 'ui-btn--sm',
  md: 'ui-btn--md',
  lg: 'ui-btn--lg',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  loading = false,
  disabled,
  fullWidth,
  type = 'button',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      type={Component === 'button' ? type : undefined}
      className={clsx(
        'ui-btn',
        variants[variant],
        sizes[size],
        fullWidth && 'ui-btn--full',
        loading && 'ui-btn--loading',
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <span className="ui-btn__spinner" aria-hidden /> : null}
      <span className={loading ? 'ui-btn__text--hidden' : undefined}>{children}</span>
    </Component>
  );
}

export default Button;
