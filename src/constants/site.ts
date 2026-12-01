/** Static brand content shared across features. Edit copy here, not in components. */
export const SITE = {
  ownerFirstName: 'Valentine',
  ownerLastName: 'Starry',
  fullName: 'Valentine Starry',
  /** Full name used on the About and Testimonials headers. */
  fullNameLong: 'Valentine Starry Grace',
  headline: 'Junior UX Researcher | Human-centred Design | Qualitative Research | Design Thinking',
  monogram: 'Val',
  /** Shown on the splash screen. */
  roles: ['Brand Strategist', 'Brand Designer', 'UX Researcher'],
  /** Shown in the footer. */
  specialties: ['UI/UX Researcher', 'Brand Designer', 'Brand Researcher'],
  bio: 'I help startups and series A—D teams to establish a strong connection between their product and customers as a',
  contact: {
    email: 'valentinestarry@gmail.com',
    location: 'Nagercoil, TN',
    locationLong: 'Nagercoil, Tamil Nadu, IN',
    phoneDisplay: '+91 7598 761 438',
    phoneHref: '+917598761438',
    /** IANA zone for the live local-time readout on the contact page. */
    timeZone: 'Asia/Kolkata',
    timeZoneLabel: 'IST · GMT+5:30',
  },
  /** Leave a value empty until the link exists — the UI shows it as "coming soon". */
  social: {
    linkedin: '',
    instagram: '',
    resume: '',
  },
} as const
