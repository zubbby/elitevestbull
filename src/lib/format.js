/** Round user-entered money to 2 decimals (avoids 499.98-style float drift). */
export function roundMoneyInput(val) {
  const n = parseFloat(String(val).replace(/[^0-9.-]/g, ''));
  if (Number.isNaN(n)) return '';
  return (Math.round(n * 100) / 100).toFixed(2);
}

export const fmt = (val) =>
  `$${parseFloat(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const fmtMoney = fmt;

export const PUBLIC_SITE_ORIGIN = 'https://evalrexportfolio.com';

export function buildReferralRegisterUrl(referralCode) {
  const base = PUBLIC_SITE_ORIGIN + '/register';
  const code = (referralCode || '').trim();
  if (!code) return base;
  return base + '?ref=' + encodeURIComponent(code);
}

export const fmtDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const fmtPercent = (val, digits = 2) => {
  const n = parseFloat(val);
  if (Number.isNaN(n)) return '—';
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(digits)}%`;
};

export const isToday = (dateStr) => {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
};
