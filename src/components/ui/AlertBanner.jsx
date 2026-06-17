import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertCircle,
  info: Info,
};

export function AlertBanner({ variant = 'info', children }) {
  const Icon = icons[variant] || Info;
  return (
    <div className={`ui-alert ui-alert--${variant}`} role="alert">
      <Icon size={18} style={{ flexShrink: 0, marginTop: 1 }} />
      <span>{children}</span>
    </div>
  );
}

export default AlertBanner;
