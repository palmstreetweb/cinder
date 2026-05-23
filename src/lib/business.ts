// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
}

export const business: BusinessDetails = {
  name: "CINDER",
  tagline: "Primal fire, wood-fired hearth, and slow fermentation.",
  email: "hearth@cinder.palmstreetweb.design",
  phone: "(555) 347-3262",
  address: "842 Ash Lane, San Francisco, CA 94107",
  url: "https://cinder.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/cinder.hearth" },
    { name: "LinkedIn", href: "https://linkedin.com/company/cinder-hearth" },
    { name: "X", href: "https://x.com/cinder_hearth" },
  ]
};
