/**
 * Configurable product destinations for NEURO Code (HS AI Solutions).
 * Update these constants when pointing to live production subdomains.
 */
export interface ProductLinkConfig {
  label: string;
  url: string;
  isConfigured: boolean;
  description: string;
}

export const NEURO_URLS = {
  appUrl:
    'https://github.com/25it038-beep/neurobackend-/releases/download/NeuroCode/NEURO-Setup-2.5.1.exe',
  downloadUrl:
    'https://github.com/25it038-beep/neurobackend-/releases/download/NeuroCode/NEURO-Setup-2.5.1.exe',
  companyUrl: 'https://hs-ai-solutions.pntr.dev/',
  docsUrl: 'https://hs-ai-solutions.pntr.dev/',
  contactUrl: 'https://hs-ai-solutions.pntr.dev/',
  privacyUrl: '',
} as const;

export const NEURO_RELEASE = {
  version: '2.5.1',
  fileName: 'NEURO-Setup-2.5.1.exe',
  platform: 'Windows installer',
} as const;

export const NEURO_CONFIG = {
  productName: 'NEURO Code',
  companyName: 'HS AI Solutions',
  tagline: 'Your AI Engineer. Your Virtual Machine. Your Next Big Idea.',
  footerMotto: 'Intelligence That Powers Possibility.',
  contactEmail: 'contact@hsaisolutions.com',
  links: {
    app: {
      label: 'Launch NEURO Code',
      url: NEURO_URLS.downloadUrl,
      isConfigured: Boolean(NEURO_URLS.downloadUrl),
      description: 'Download NEURO Code 2.5.1 for Windows (NEURO-Setup-2.5.1.exe).',
    },
    company: {
      label: 'HS AI Solutions',
      url: NEURO_URLS.companyUrl,
      isConfigured: Boolean(NEURO_URLS.companyUrl),
      description: 'Visit the official HS AI Solutions website.',
    },
    docs: {
      label: 'Documentation',
      url: NEURO_URLS.docsUrl,
      isConfigured: Boolean(NEURO_URLS.docsUrl),
      description: 'Visit HS AI Solutions for product guides, updates, and technical details.',
    },
    contact: {
      label: 'Contact',
      url: NEURO_URLS.contactUrl,
      isConfigured: Boolean(NEURO_URLS.contactUrl),
      description: 'Reach the HS AI Solutions team for access, support, and inquiries.',
    },
    privacy: {
      label: 'Privacy Policy',
      url: NEURO_URLS.privacyUrl,
      isConfigured: Boolean(NEURO_URLS.privacyUrl),
      description: 'Review workspace isolation, data handling, and artifact ownership policies.',
    },
  } satisfies Record<string, ProductLinkConfig>,
} as const;

export type ModalKind = 'launch' | 'docs' | 'contact' | 'privacy' | null;
