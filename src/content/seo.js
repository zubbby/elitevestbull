/** Site-wide SEO defaults and per-route metadata (public marketing pages). */

export const SITE_URL = 'https://www.ElitevestBull.com';
export const SITE_NAME = 'ElitevestBull';
export const SITE_LOCALE = 'en_NZ';

export const DEFAULT_TITLE =
  'ElitevestBull | Crypto Mining, Agriculture & Real Estate Investment — New Zealand';

export const DEFAULT_DESCRIPTION =
  'ElitevestBull is a New Zealand–based investment platform for structured participation in crypto mining, agriculture, real estate, oil & gas, and gold. Published plan terms, secure client portal, and professional support.';

export const DEFAULT_KEYWORDS = [
  'ElitevestBull',
  'New Zealand investment',
  'crypto mining investment',
  'agricultural extension investment',
  'real estate development investment',
  'oil and gas investment',
  'gold investment platform',
  'structured investment plans',
  'NZ investment platform',
].join(', ');

export const OG_IMAGE = `${SITE_URL}/logo.png`;

/** Routes that should not be indexed (client dashboard, auth). */
export const NOINDEX_PATHS = [
  '/dashboard',
  '/analytics',
  '/deposit',
  '/withdrawal',
  '/affiliate',
  '/login',
  '/register',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
];

export const ROUTE_SEO = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/plans': {
    title: 'Investment Plans | ElitevestBull',
    description:
      'Compare structured investment plans across crypto mining, agriculture, real estate, oil & gas, and gold with clear terms and transparent reporting.',
  },
  '/about': {
    title: 'About Us | ElitevestBull — New Zealand',
    description:
      'Learn about ElitevestBull: New Zealand governance, five-sector focus including oil & gas and gold, and how we serve clients.',
  },
  '/services': {
    title: 'Services | ElitevestBull',
    description:
      'Client onboarding, portfolio reporting, deposits and withdrawals, and support for investments in crypto mining, agriculture, and real estate development.',
  },
  '/security': {
    title: 'Security & Compliance | ElitevestBull',
    description:
      'How ElitevestBull protects client accounts, documents corporate registration, and supports transparent compliance practices in New Zealand.',
  },
  '/contact': {
    title: 'Contact | ElitevestBull',
    description:
      'Contact ElitevestBull in Auckland, New Zealand. Phone, email, and office hours for client and general enquiries.',
  },
  '/testimonials': {
    title: 'Clients & Testimonials | ElitevestBull',
    description:
      'Client perspectives, case studies, and service standards from ElitevestBull. Transparent terms, professional support, and secure platform access.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | ElitevestBull',
    description:
      'How ElitevestBull collects, uses, and protects personal information under New Zealand privacy law.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | ElitevestBull',
    description:
      'Terms governing use of the ElitevestBull website and client platform.',
  },
  '/risk-disclosure': {
    title: 'Risk Disclosure | ElitevestBull',
    description:
      'Important risks associated with investing through ElitevestBull. Read before allocating capital.',
  },
  '/login': {
    title: 'Client Login | ElitevestBull',
    description: 'Sign in to your ElitevestBull client account.',
    noindex: true,
  },
  '/register': {
    title: 'Open Account | ElitevestBull',
    description: 'Register for an ElitevestBull client account.',
    noindex: true,
  },
  '/verify-email': {
    title: 'Verify Email | ElitevestBull',
    description: 'Confirm your email address for your ElitevestBull account.',
    noindex: true,
  },
  '/forgot-password': {
    title: 'Forgot Password | ElitevestBull',
    description: 'Request a password reset link for your ElitevestBull account.',
    noindex: true,
  },
  '/reset-password': {
    title: 'Reset Password | ElitevestBull',
    description: 'Set a new password for your ElitevestBull account.',
    noindex: true,
  },
};

export function getSeoForPath(pathname) {
  const base = pathname.replace(/\/$/, '') || '/';
  const entry = ROUTE_SEO[base];
  const noindex =
    entry?.noindex ||
    NOINDEX_PATHS.some((p) => base === p || base.startsWith(`${p}/`));

  return {
    title: entry?.title || DEFAULT_TITLE,
    description: entry?.description || DEFAULT_DESCRIPTION,
    canonical: `${SITE_URL}${base === '/' ? '' : base}`,
    noindex,
  };
}

