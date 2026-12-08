export const siteConfig = {
  brandName: 'MaterialWorks', // Replaceable development placeholder — not a confirmed legal or trading name.
  logoLabel: 'MW', // Temporary typographic logo placeholder; replace with approved artwork.
  tagline: 'Material handling, considered.',
  description:
    'A working placeholder for a B2B material-handling equipment and services business. All company details require approval.',
  contact: {
    email: '', // Set only to an approved business inbox.
    phone: '', // Set only to an approved business number.
    address: '', // Set only to a verified business address.
    serviceLocations: ['Service locations to be confirmed'],
    businessHours: 'Business hours to be confirmed',
  },
  socialLinks: [] as Array<{ label: string; href: string }>,
  seo: {
    defaultTitle: 'MaterialWorks — Material Handling, Considered',
    defaultDescription:
      'Explore an illustrative catalogue of material-handling equipment and service categories. Company details and technical data are placeholders pending approval.',
    publicBaseUrl: '', // Configure only after the production domain is approved.
    indexingAllowed: false, // Enable only after placeholder content is replaced and launch is approved.
  },
  legalLinks: [
    { label: 'Privacy policy', href: '/privacy-policy' },
    { label: 'Terms of use', href: '/terms' },
  ],
  theme: {
    graphite: '#151B22',
    deepGraphite: '#0D1218',
    signalOrange: '#F28C28',
    warmAlloy: '#F3F1EB',
    pureWhite: '#FFFFFF',
    steelBlue: '#647786',
    mutedGrey: '#D8DDE0',
    successGreen: '#287A57',
    errorRed: '#B93838',
  },
} as const;
