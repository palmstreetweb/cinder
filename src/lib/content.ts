import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface HeroContent {
  kicker: string;
  headline: string;
  ctaText: string;
  ctaHref: string;
  image: ImageRef;
}

export interface AboutContent {
  heading: string;
  body: string;
  ctaText: string;
  ctaHref: string;
  image: ImageRef;
}

export interface GalleryItem {
  title: string;
  description: string;
  image: ImageRef;
  link: string;
}

export interface GalleryContent {
  heading: string;
  items: GalleryItem[];
}

export interface CtaContent {
  heading: string;
  body: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: ImageRef;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  heading: string;
  items: FaqItem[];
}

export interface FooterContent {
  copyright: string;
  links: NavLink[];
}

export interface SeoMetadata {
  title: string;
  description: string;
  ogImage: string;
}

export interface SiteContent {
  nav: {
    links: NavLink[];
    cta: NavLink;
  };
  hero: HeroContent;
  about: AboutContent;
  gallery: GalleryContent;
  cta: CtaContent;
  faq: FaqContent;
  footer: FooterContent;
  metadata: SeoMetadata;
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Story", href: "#about" },
      { name: "The Hearth", href: "#menu" },
      { name: "Details", href: "#details" },
    ],
    cta: { name: "Reserve Table", href: "#reserve" }
  },

  hero: {
    kicker: "CINDER HEARTH & BAR",
    headline: "Primal gastronomy forged by smoke, timber, and time",
    ctaText: "Reserve a Table",
    ctaHref: "#reserve",
    image: {
      src: "/images/hero.jpg",
      alt: "Close up of a blazing wood-fired brick oven and burning oak logs."
    }
  },

  about: {
    heading: "A culinary return to the element of fire",
    body: "Led by Chef Elena Vance, Cinder is an exploration of open-hearth cooking. We cook exclusively over glowing embers and active wood flames, pairing wild-foraged coastal ingredients with ancient preservation techniques. Our daily-rotating tasting menu celebrates local organic growers, slow fermentation, and the raw, untamed essence of smoke.",
    ctaText: "Our Story",
    ctaHref: "#about",
    image: {
      src: "/images/about.jpg",
      alt: "Portrait of Chef Elena Vance standing confidently in a rustic kitchen next to wood logs."
    }
  },

  gallery: {
    heading: "From the Embers",
    items: [
      {
        title: "Wood-Fired Gastronomy",
        description: "Every plate passes through the flame. Searing heat, gentle smoking, and charcoal roasting define our seasonal dishes.",
        image: {
          src: "/images/gallery-01.jpg",
          alt: "A beautifully plated wood-fired dish served on a rustic stone plate."
        },
        link: "#menu"
      },
      {
        title: "Ferments & Elixirs",
        description: "Slow-fermented garums, house vinegars, and hand-foraged botanical drinks, crafted to pair with charred smoke notes.",
        image: {
          src: "/images/gallery-02.jpg",
          alt: "A botanical craft cocktail infused with smoke in a low-lit setting."
        },
        link: "#menu"
      },
      {
        title: "The Hearth Table",
        description: "Gather around the open flame. An intimate, low-lit counter dining experience facing the central oak-fired hearth.",
        image: {
          src: "/images/gallery-03.jpg",
          alt: "An intimate, candle-lit dining table showing rustic wood tables and glasses."
        },
        link: "#menu"
      }
    ]
  },

  cta: {
    heading: "Join us around the fire",
    body: "Experience Chef Elena Vance's wood-fired menu. Dinner is served Wednesday through Sunday. Reservations open 30 days in advance.",
    ctaText: "Book Your Seat",
    ctaHref: "#reserve",
    backgroundImage: {
      src: "/images/cta.jpg",
      alt: "Macro shot of glowing hot orange charcoal and ashes in a wood fire."
    }
  },

  faq: {
    heading: "Details & Curiosities",
    items: [
      {
        question: "Do you offer vegetarian or vegan options?",
        answer: "Yes. Our open fire isn't just for meats. We specialize in charcoal-roasting whole vegetables, slow-smoking tubers, and preparing plant-based ferments that capture the full profile of the hearth."
      },
      {
        question: "What is your reservation policy?",
        answer: "Reservations are released on the first of every month at 9:00 AM PST for the following month. We accommodate parties of up to six guests online. For larger private gatherings, please contact us via email."
      },
      {
        question: "Can you accommodate severe food allergies?",
        answer: "Due to the integrated nature of our open hearth and seasonal tasting menu, please list any severe allergies at the time of booking. We require at least 48 hours' notice to safely customize your menu."
      }
    ]
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name}. All rights reserved.`,
    links: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" }
    ]
  },

  metadata: {
    title: `${business.name} — ${business.tagline}`,
    description: "Experience premium, open-hearth dining at Cinder. Curated tasting menus cooked entirely over live oak wood embers, wild ferments, and craft botanical pairings.",
    ogImage: "/images/hero.jpg"
  }
};
