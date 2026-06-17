/** Site-wide SEO defaults and per-route metadata (public marketing pages). */

export const SITE_URL = 'https://www.evalrexportfolio.com';
export const SITE_NAME = 'Evalrex Portfolio';
export const SITE_LOCALE = 'en_NZ';

export const DEFAULT_TITLE =
  'Evalrex Portfolio | Crypto Mining, Agriculture & Real Estate Investment — New Zealand';

export const DEFAULT_DESCRIPTION =
  'Evalrex Portfolio is a New Zealand–based investment platform for structured participation in crypto mining, agriculture, real estate, oil & gas, and gold. Published plan terms, secure client portal, and professional support.';

export const DEFAULT_KEYWORDS = [
  'Evalrex Portfolio',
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
    title: 'Investment Plans | Evalrex Portfolio',
    description:
      'Compare structured investment plans across crypto mining, agriculture, real estate, oil & gas, and gold with clear terms and transparent reporting.',
  },
  '/about': {
    title: 'About Us | Evalrex Portfolio — New Zealand',
    description:
      'Learn about Evalrex Portfolio: New Zealand governance, five-sector focus including oil & gas and gold, and how we serve clients.',
  },
  '/services': {
    title: 'Services | Evalrex Portfolio',
    description:
      'Client onboarding, portfolio reporting, deposits and withdrawals, and support for investments in crypto mining, agriculture, and real estate development.',
  },
  '/security': {
    title: 'Security & Compliance | Evalrex Portfolio',
    description:
      'How Evalrex Portfolio protects client accounts, documents corporate registration, and supports transparent compliance practices in New Zealand.',
  },
  '/contact': {
    title: 'Contact | Evalrex Portfolio',
    description:
      'Contact Evalrex Portfolio in Auckland, New Zealand. Phone, email, and office hours for client and general enquiries.',
  },
  '/testimonials': {
    title: 'Clients & Testimonials | Evalrex Portfolio',
    description:
      'Client perspectives, case studies, and service standards from Evalrex Portfolio. Transparent terms, professional support, and secure platform access.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Evalrex Portfolio',
    description:
      'How Evalrex Portfolio collects, uses, and protects personal information under New Zealand privacy law.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | Evalrex Portfolio',
    description:
      'Terms governing use of the Evalrex Portfolio website and client platform.',
  },
  '/risk-disclosure': {
    title: 'Risk Disclosure | Evalrex Portfolio',
    description:
      'Important risks associated with investing through Evalrex Portfolio. Read before allocating capital.',
  },
  '/login': {
    title: 'Client Login | Evalrex Portfolio',
    description: 'Sign in to your Evalrex Portfolio client account.',
    noindex: true,
  },
  '/register': {
    title: 'Open Account | Evalrex Portfolio',
    description: 'Register for an Evalrex Portfolio client account.',
    noindex: true,
  },
  '/verify-email': {
    title: 'Verify Email | Evalrex Portfolio',
    description: 'Confirm your email address for your Evalrex Portfolio account.',
    noindex: true,
  },
  '/forgot-password': {
    title: 'Forgot Password | Evalrex Portfolio',
    description: 'Request a password reset link for your Evalrex Portfolio account.',
    noindex: true,
  },
  '/reset-password': {
    title: 'Reset Password | Evalrex Portfolio',
    description: 'Set a new password for your Evalrex Portfolio account.',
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
