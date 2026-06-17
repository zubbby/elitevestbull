/**
 * Verifiable company details only. Replace bracketed placeholders with
 * information from your New Zealand registration and compliance records.
 */

export const SECTOR_COUNT = 5;

export const INVESTMENT_SECTORS = [
  {
    key: 'crypto-mining',
    title: 'Crypto Mining',
    icon: 'mdi:bitcoin',
    accent: '#2563eb',
    summary:
      'Participation in digital-asset mining operations with structured capital allocation, operational oversight, and transparent reporting.',
    image:
      'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'agricultural-extension',
    title: 'Agricultural Extension',
    icon: 'mdi:sprout',
    accent: '#059669',
    summary:
      'Investment in agricultural productivity programmes—extension services, supply chains, and rural development initiatives with measurable outcomes.',
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'real-estate-development',
    title: 'Real Estate Development',
    icon: 'mdi:office-building',
    accent: '#7c3aed',
    summary:
      'Capital directed toward real estate development projects, from planning through delivery, with disciplined governance and documented terms.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'oil-and-gas',
    title: 'Oil & Gas',
    icon: 'mdi:oil',
    accent: '#c2410c',
    summary:
      'Exposure to energy infrastructure and hydrocarbon programmes through structured capital deployment, operational oversight, and sector-specific reporting.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'gold',
    title: 'Gold',
    icon: 'mdi:gold',
    accent: '#b8954a',
    summary:
      'Participation in precious-metals programmes—from production assets to vault-grade allocation strategies—with documented terms and transparent client reporting.',
    image:
      'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=900&q=80',
  },
];

export const COMPANY = {
  legalName: 'Evalrex Portfolio',
  tradingName: 'Evalrex Portfolio',
  jurisdiction: 'New Zealand',
  jurisdictionLong:
    'Evalrex Portfolio operates from New Zealand and serves clients in accordance with applicable New Zealand law.',
  focusStatement:
    'Evalrex Portfolio facilitates client investment across crypto mining, agricultural extension, real estate development, oil & gas, and gold.',
  sectorNames:
    'Crypto Mining · Agricultural Extension · Real Estate · Oil & Gas · Gold',
  heroEyebrow:
    'New Zealand · crypto · agriculture · real estate · oil & gas · gold',

  registeredOffice: '12 Val Street\nPonsonby\nAuckland 1011\nNew Zealand',
  postalAddress: '12 Val Street\nPonsonby\nAuckland 1011\nNew Zealand',
  addressDisplay: '12 Val Street, Ponsonby, Auckland 1011, New Zealand',

  phone: '+64217354964',
  phoneDisplay: '+64 21 735 4964',

  email: {
    general: 'info@evalrexportfolio.com',
    support: 'support@evalrexportfolio.com',
    privacy: 'privacy@evalrexportfolio.com',
    legal: 'legal@evalrexportfolio.com',
  },

  businessHours: 'Monday–Friday, 9:00am–5:00pm (NZST/NZDT)',
  supportNote: 'Client support is available during New Zealand business hours unless otherwise advised.',

  documents: {
    certificateOfRegistration: '/documents/certificate-of-registration.pdf',
    certificatePreview: '/documents/certificate-of-registration-preview.jpg',
    complianceVerification: '/documents/compliance-verification.pdf',
    compliancePreview: '/documents/compliance-verification-preview.jpg',
  },
};

export const LEGAL_FOOTER = {
  copyright: (year) =>
    `© ${year} ${COMPANY.legalName}. All rights reserved. Incorporated in New Zealand.`,
  shortDisclaimer:
    'Published plan terms and guaranteed daily returns are applied per your active programme. Professional client services during New Zealand business hours.',
};

function imgUrl(id, w) {
  return (
    'https://images.unsplash.com/photo-' +
    id +
    '?auto=format&fit=crop&w=' +
    w +
    '&q=80'
  );
}

export const MARKETING_IMAGES = {
  home: {
    hero: [
      imgUrl('1611974789855-9c2a0a7236a3', 1920),
      imgUrl('1551288049-bebda4e38f71', 1920),
      imgUrl('1486406146926-c627a92ad1ab', 1920),
    ],
    dashboard: imgUrl('1551288049-bebda4e38f71', 1200),
    team: imgUrl('1521737711867-e3b97375f902', 1200),
    analytics: imgUrl('1460925895917-afdab827c52f', 1200),
  },
  plans: {
    hero: imgUrl('1611974789855-9c2a0a7236a3', 1920),
    growth: imgUrl('1579621970563-ebec7560ff3e', 1200),
  },
  about: {
    hero: imgUrl('1497366216548-37526070297c', 1920),
    team: imgUrl('1522071820081-009f0129c71c', 1200),
    office: imgUrl('1497366754035-f200968a6e72', 1200),
  },
  services: {
    hero: imgUrl('1454165804608-c3d57bc86b40', 1920),
    consulting: imgUrl('1556761175-b413da4baf72', 1200),
    analytics: imgUrl('1551288049-bebda4e38f71', 1200),
    wealth: imgUrl('1579621970790-7955bb2a8f7b', 1200),
    oil: imgUrl('1473341304170-971dccb5ac1e', 1200),
    gold: imgUrl('1518546305927-5a555bb7020d', 1200),
  },
  security: {
    hero: imgUrl('1550751827-4bd374c3f58b', 1920),
    encryption: imgUrl('1563986768609-322da13575f3', 1200),
    infrastructure: imgUrl('1451187583697-1c02d1c02f0d', 1200),
  },
  clients: {
    hero: imgUrl('1521737711867-e3b97375f902', 1920),
    partnership: imgUrl('1600880292203-757bb62b4baf', 1200),
    global: imgUrl('1600880292203-757bb62b4baf', 1200),
  },
  contact: {
    hero: imgUrl('1423666639041-f56000c27d9b', 1920),
    support: imgUrl('1551836022-d5d88e9218df', 1200),
  },
};

export const TRUST_BADGES = [
  'New Zealand registered',
  'Guaranteed daily returns',
  'Secure client portal',
  'TLS encrypted',
];

export const PLATFORM_STATS = [
  { label: 'Investment sectors', value: String(SECTOR_COUNT) },
  { label: 'Jurisdiction', value: COMPANY.jurisdiction },
  { label: 'Client portal', value: '24/7 access' },
];

export const HOME_HERO_SLIDES = [
  {
    id: 1,
    title: 'Invest your money with high returns. Transparent reporting.',
    subtitle:
      COMPANY.legalName +
      ' connects client capital to vetted programmes across five core sectors—including oil & gas and gold—with published plan terms and a secure dashboard you can review anytime.',
    ctaPrimary: 'Open client account',
    ctaSecondary: 'Explore plans',
  },
  {
    id: 2,
    title: 'Institutional discipline for modern investors',
    subtitle:
      'From onboarding through plan activation, every step is documented. Monitor balances, distributions, and activity history in one place—without opaque promises or hidden fees.',
    ctaPrimary: 'View services',
    ctaSecondary: 'About our firm',
  },
  {
    id: 3,
    title: 'Built in ' + COMPANY.jurisdiction + '. Accountable by design.',
    subtitle:
      'Registered operations, published compliance materials, and client services during ' +
      COMPANY.businessHours +
      '. Your capital deserves clarity—not marketing noise.',
    ctaPrimary: 'Contact client services',
    ctaSecondary: 'Security & compliance',
  },
];

export const WHY_CHOOSE = [
  {
    title: 'Published plan terms',
    desc: 'Balance ranges, lock-in periods, and guaranteed published returns are disclosed before you activate—so expectations are set upfront.',
  },
  {
    title: 'Sector diversification',
    desc: 'Allocate across crypto mining, agriculture, real estate, oil & gas, and gold through structured programmes—not ad-hoc trades.',
  },
  {
    title: 'Verifiable governance',
    desc: 'Registration documents, risk disclosures, and compliance materials available for due diligence before you commit.',
  },
  {
    title: 'Professional client services',
    desc: 'Dedicated support during New Zealand business hours for onboarding, documentation, and account questions.',
  },
];

export const HOME_TESTIMONIALS = [
  {
    quote:
      'What stood out was the documentation—registration materials and risk disclosures were available before I funded my account.',
    author: 'James M.',
    role: 'Private investor · Auckland',
  },
  {
    quote:
      'The dashboard is straightforward. I can see balances, plan status, and transaction history without chasing support for basic updates.',
    author: 'Sarah L.',
    role: 'Business owner · Wellington',
  },
  {
    quote:
      'Support answered specific questions about plan terms during NZ business hours. No vague promises—just clear information.',
    author: 'David K.',
    role: 'Self-directed investor · Sydney',
  },
];

export const HOME_FAQ = [
  {
    q: 'What sectors does Evalrex Portfolio invest in?',
    a:
      COMPANY.legalName +
      ' facilitates client participation across crypto mining, agricultural extension, real estate, oil & gas, and gold. Each sector has structured plans with published terms.',
  },
  {
    q: 'Are returns guaranteed?',
    a: 'Yes. Published daily and term returns on your assigned plan are guaranteed and credited to your balance on schedule while your investment is active.',
  },
  {
    q: 'How do I qualify for a plan?',
    a: 'Plans are assigned based on your account balance at activation. Fund your account within a published balance range, then activate participation through Dashboard → Investments.',
  },
  {
    q: 'Where is the company registered?',
    a:
      COMPANY.legalName +
      ' operates from ' +
      COMPANY.jurisdiction +
      '. Our registered office is at ' +
      COMPANY.addressDisplay +
      '.',
  },
];

export const PLANS_FAQ = [
  {
    q: 'What does the daily return rate mean?',
    a: 'It is your guaranteed published rate. Each 24-hour cycle from activation, that percentage is applied to your investment amount and credited to your balance.',
  },
  {
    q: 'Can I change plans mid-term?',
    a: 'Plans have defined lock-in periods. Review published terms or contact client services for questions about your specific activation.',
  },
  {
    q: 'What happens at term end?',
    a: 'Principal returns to your account balance per published platform rules, subject to any disclosed fees or adjustments in the plan terms.',
  },
];

export const SERVICES_LIST = [
  {
    key: 'investment-management',
    title: 'Investment management',
    summary:
      'Structured participation in sector programmes with balance-based plan qualification and documented activation workflows.',
    benefits: ['Published tier terms', 'Dashboard visibility', 'Sector-aligned allocation'],
  },
  {
    key: 'portfolio-strategy',
    title: 'Portfolio strategy',
    summary:
      'Guidance on diversifying across our five core sectors based on your balance, risk tolerance, and published plan options.',
    benefits: ['Multi-sector access', 'Clear qualification rules', 'Term-based structure'],
  },
  {
    key: 'financial-planning',
    title: 'Financial planning support',
    summary:
      'Client services help you understand plan mechanics, lock-in periods, and documentation before you allocate capital.',
    benefits: ['NZ business-hours support', 'Plain-language explanations', 'Onboarding assistance'],
  },
  {
    key: 'asset-management',
    title: 'Asset management',
    summary:
      'Ongoing oversight of allocated capital within sector programmes, with activity recorded in your client portal.',
    benefits: ['Transaction history', 'Distribution tracking', 'Account overview'],
  },
  {
    key: 'market-analytics',
    title: 'Market analytics',
    summary:
      'Dashboard tools to review balances, plan status, and historical activity—supporting informed decisions without speculative noise.',
    benefits: ['Real-time balances', 'Plan status', 'Export-ready history'],
  },
  {
    key: 'wealth-growth',
    title: 'Wealth growth programmes',
    summary:
      'Long-term oriented plans across vetted sectors, designed for clients who value structure over short-term speculation.',
    benefits: ['Defined terms', 'Welcome bonuses where published', 'Transparent projections'],
  },
  {
    key: 'risk-management',
    title: 'Risk management',
    summary:
      'Published risk disclosures, verification workflows, and internal review processes for deposits, withdrawals, and account changes.',
    benefits: ['Risk Disclosure access', 'Identity verification', 'Operational oversight'],
  },
  {
    key: 'oil-gas-programmes',
    title: 'Oil & gas programmes',
    icon: 'mdi:oil',
    summary:
      'Structured participation in energy sector programmes with balance-based qualification, operational reporting, and documented lock-in terms.',
    benefits: ['Energy sector access', 'Published terms', 'Portal reporting'],
  },
  {
    key: 'gold-programmes',
    title: 'Gold & precious metals',
    icon: 'mdi:gold',
    summary:
      'Allocation to precious-metals programmes with transparent projections, secure client reporting, and clear risk disclosure before activation.',
    benefits: ['Precious metals exposure', 'Documented governance', 'Dashboard tracking'],
  },
];

export const ABOUT_VALUES = [
  { title: 'Transparency', desc: 'Terms, documents, and platform rules published for client review—not buried in fine print.' },
  { title: 'Discipline', desc: 'Structured plans and documented processes reduce ad-hoc decision-making.' },
  { title: 'Accountability', desc: 'New Zealand registration, verifiable corporate materials, and responsive client services.' },
  { title: 'Long-term alignment', desc: 'Relationships built on clarity and reporting quality, not hype.' },
];

export const ABOUT_MILESTONES = [
  { year: 'Foundation', title: 'New Zealand incorporation', desc: 'Established with registered office in Auckland and sector-focused mandate.' },
  { year: 'Platform', title: 'Client portal launch', desc: 'Secure dashboard for balances, plans, deposits, withdrawals, and activity history.' },
  { year: 'Sectors', title: 'Five-sector model', desc: 'Structured programmes across crypto mining, agriculture, real estate, oil & gas, and gold.' },
  { year: 'Today', title: 'Ongoing compliance', desc: 'Published registration, risk, and privacy materials with continuous platform improvements.' },
];

export const ABOUT_TEAM = [
  { name: 'Leadership', role: 'Executive oversight', desc: 'Strategic direction, governance, and client alignment across all sectors.' },
  { name: 'Research', role: 'Sector analysis', desc: 'Due diligence on mining, agricultural, and real estate opportunities before programme inclusion.' },
  { name: 'Operations', role: 'Platform & treasury', desc: 'Deposit and withdrawal workflows, plan activation, and system reliability.' },
  { name: 'Client services', role: 'Investor relations', desc: 'Onboarding, documentation requests, and support during NZ business hours.' },
];

export const SECURITY_LAYERS = [
  { title: 'Transport security', desc: 'TLS encryption for all data in transit between your browser and our servers.' },
  { title: 'Credential protection', desc: 'Passwords hashed with industry-standard algorithms; sessions managed with secure cookies.' },
  { title: 'Account verification', desc: 'Identity checks per published policies before full platform access is granted.' },
  { title: 'Operational controls', desc: 'Deposits, withdrawals, and sensitive changes subject to internal review.' },
  { title: 'Infrastructure monitoring', desc: 'Hosted environment with patching, logging, and incident response procedures.' },
  { title: 'Privacy by design', desc: 'Published Privacy Policy aligned with New Zealand privacy expectations.' },
];

export const CLIENT_STATS = [
  { label: 'Core sectors', value: String(SECTOR_COUNT) },
  { label: 'Support hours', value: 'NZ business days' },
  { label: 'Portal access', value: 'Always on' },
];

export const CLIENT_CASE_STUDIES = [
  {
    title: 'Structured onboarding',
    sector: 'Multi-sector',
    summary:
      'A private investor reviewed registration documents and risk disclosures before funding. Plan activation followed published balance qualification rules.',
    outcome: 'Clear expectations from day one',
  },
  {
    title: 'Dashboard-driven monitoring',
    sector: 'Crypto mining',
    summary:
      'A business owner tracks plan status and distributions through the client portal, reducing reliance on email updates for routine activity.',
    outcome: 'Self-service visibility',
  },
  {
    title: 'Documentation for due diligence',
    sector: 'Real estate development',
    summary:
      'An international client requested compliance materials through client services and received published corporate records for review.',
    outcome: 'Transparent due diligence',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'The onboarding process was clear. I appreciated having registration documents and risk disclosures available before committing capital.',
    author: 'James M.',
    role: 'Private investor',
  },
  {
    quote:
      'The dashboard gives a straightforward view of balances and activity. Support responses during NZ hours have been professional.',
    author: 'Sarah L.',
    role: 'Business owner',
  },
  {
    quote:
      'Published plan terms set appropriate expectations. I review activity regularly rather than relying on promotional claims.',
    author: 'David K.',
    role: 'Self-directed investor',
  },
  {
    quote:
      'Compliance section and legal pages read like a serious financial business—not a fly-by-night operation.',
    author: 'Michael R.',
    role: 'Consultant',
  },
  {
    quote:
      'International client here—documentation requests were handled promptly with specific answers, not generic templates.',
    author: 'Elena V.',
    role: 'International client',
  },
  {
    quote:
      'I allocate within published tiers and use the portal for disciplined monitoring. No surprises on lock-in terms.',
    author: 'Robert T.',
    role: 'Retired professional',
  },
];

export const CONTACT_FAQ = [
  {
    q: 'How quickly will I receive a response?',
    a:
      'We respond to enquiries during ' +
      COMPANY.businessHours +
      '. Urgent account issues should be raised through your secure dashboard where available.',
  },
  {
    q: 'What should I not include in the contact form?',
    a: 'Never send passwords, payment card numbers, or private keys. Use the secure portal for account-specific actions.',
  },
  {
    q: 'Can I request compliance documents?',
    a: 'Yes. Select "Registration & compliance" as your topic, or visit our Security page for published materials.',
  },
];
