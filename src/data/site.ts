export const siteConfig = {
  brandName: 'Syenah Equipment and Rental Services',
  logo: {
    full: '/images/brand/syenah-logo.png',
    mark: '/icons/syenah-mark-512.png',
    social: '/images/brand/syenah-og.jpg',
  },
  description: 'Material-handling equipment, rental and service enquiries for business operations.',
  contact: {
    email: 'syenahinfo@gmail.com',
    mobileNumber: '+91 96043 52335', // Confirmed company mobile; keep in international format for tel/WhatsApp links.
    address: 'SR.No 144B/4, Flat No. 1, Ground Floor, Dande Building, Kalyani Garden, Near Kalyani School, Manjari BK, Haveli, Pune 412307, Maharashtra, India',
    gstin: '27EBWPD0707E1ZQ',
    serviceLocations: ['Service coverage locations to be confirmed'],
    businessHours: 'Business hours to be confirmed',
  },
  socialLinks: [] as Array<{ label: string; href: string }>,
  seo: {
    defaultTitle: 'Material Handling Equipment & Rental',
    defaultDescription:
      'Explore material-handling equipment, rental, services and applications from Syenah. Sample technical information requires verification.',
    publicBaseUrl: '', // Configure only after the production domain is approved.
    indexingAllowed: false, // Enable only after technical content, legal copy, and launch details are approved.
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
