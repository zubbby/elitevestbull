export function Spinner({ fullPage, className }) {
  if (fullPage) {
    return (
      <div className={`ui-spinner--fullpage ${className || ''}`} role="status" aria-label="Loading">
        <div className="ui-spinner" />
      </div>
    );
  }
  return <div className={`ui-spinner ${className || ''}`} role="status" aria-label="Loading" />;
}

export default Spinner;
