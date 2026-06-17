import clsx from 'clsx';

export function Field({ label, hint, error, children, className, htmlFor }) {
  return (
    <div className={clsx('ui-field', className)}>
      {label ? (
        <label className="ui-field__label" htmlFor={htmlFor} style={typeof label !== 'string' ? { display: 'block' } : undefined}>
          {label}
        </label>
      ) : null}
      {children}
      {error ? <p className="ui-field__error" role="alert">{error}</p> : null}
      {hint && !error ? <p className="ui-field__hint">{hint}</p> : null}
    </div>
  );
}

export function Input({ className, ...props }) {
  return <input className={clsx('ui-input', className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return <textarea className={clsx('ui-textarea', className)} {...props} />;
}

export function Select({ className, children, ...props }) {
  return (
    <select className={clsx('ui-select', className)} {...props}>
      {children}
    </select>
  );
}

export default Field;
