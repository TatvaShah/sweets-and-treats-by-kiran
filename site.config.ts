import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Sweets and Treats by Kiran",
  tagline: "Custom birthday, anniversary and themed cakes in Brampton and Mississauga, pickup only.",
  category: "Custom cakes",
  schemaType: "Bakery",
  area: "Brampton, ON",
  siteUrl: "https://sweets-and-treats-by-kiran-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#b07a6a" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Cakes in Brampton",
    headline: "Custom birthday and anniversary cakes",
    subhead: "Sweets and Treats by Kiran makes custom cakes for birthdays, anniversaries and themed celebrations, serving Brampton and Mississauga. Pickup only. DM to order.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/sweetsandtreatsby_kiran" },
    images: [
      { src: "/images/post-6.jpg", alt: "A pink buttercream birthday cake with balloon spheres and a gold Happy Birthday topper by Sweets and Treats by Kiran", width: 1376, height: 1824 },
      { src: "/images/post-4.jpg", alt: "A blush ombre anniversary cake with golden rings on top by Sweets and Treats by Kiran", width: 1376, height: 1824 },
      { src: "/images/post-2.jpg", alt: "An ivory and gold textured buttercream cake with tall candles by Sweets and Treats by Kiran", width: 1376, height: 1824 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Birthdays, anniversaries and themed cakes",
    "Brampton and Mississauga",
    "Pickup only",
    "DM to order",
  ],

  about: {
    title: "Welcome to Sweets and Treats by Kiran",
    body: [
      "Sweets and Treats by Kiran makes custom cakes made to order in Brampton for birthdays, anniversaries and themed celebrations. Recent cakes include an ivory cake with candles, a number 6 cake, a blush anniversary cake with golden rings, and a police themed cake.",
      "The bio lists Brampton and Mississauga and pickup only. DM to order.",
    ],
    image: { src: "/images/post-6.jpg", alt: "A pink buttercream birthday cake with balloon spheres and a gold Happy Birthday topper by Sweets and Treats by Kiran", width: 1376, height: 1824 },
  },

  menu: {
    label: "Menu",
    title: "Custom cakes",
    variant: "list",
    showPrices: false,
    priceNote: "DM for current pricing. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Custom birthday cakes", description: "Including a pink balloon cake, a peach milestone cake and an ivory and gold cake." },
          { name: "Anniversary cakes", description: "A blush ombre cake with golden rings was shown." },
          { name: "Themed cakes", description: "A number 6 cake and a police themed cake have been shown." },
        ],
      },
    ],
    footnote: "DM to order. Pickup only.",
  },

  gallery: {
    title: "Recent cakes",
    items: [
      { src: "/images/post-6.jpg", width: 1376, height: 1824, alt: "A pink buttercream birthday cake with balloon spheres and a gold Happy Birthday topper by Sweets and Treats by Kiran", caption: "A pink birthday cake", href: "https://www.instagram.com/p/Dggizs_Dpui/" },
      { src: "/images/post-4.jpg", width: 1376, height: 1824, alt: "A blush ombre anniversary cake with golden rings on top by Sweets and Treats by Kiran", caption: "An anniversary cake", href: "https://www.instagram.com/p/DggjZ0DDgG0/" },
      { src: "/images/post-2.jpg", width: 1376, height: 1824, alt: "An ivory and gold textured buttercream cake with tall candles by Sweets and Treats by Kiran", caption: "An ivory and gold cake", href: "https://www.instagram.com/p/DggkBC1iYB3/" },
      { src: "/images/post-8.jpg", width: 1376, height: 1824, alt: "A soft peach cake with piped flowers for a 21st birthday by Sweets and Treats by Kiran", caption: "A peach milestone cake", href: "https://www.instagram.com/p/DggiXgdjick/" },
      { src: "/images/post-3.jpg", width: 1184, height: 2096, alt: "A number 6 cake in blue buttercream by Sweets and Treats by Kiran", caption: "A number cake", href: "https://www.instagram.com/p/DggjdbKjnFn/" },
      { src: "/images/post-9.jpg", width: 1376, height: 1824, alt: "A police themed birthday cake with a cap, badge and cruiser by Sweets and Treats by Kiran", caption: "A police themed cake", href: "https://www.instagram.com/p/DggiR6cjvF3/" },
      { src: "/images/post-1.jpg", width: 1376, height: 1824, alt: "An ivory cake with little red hearts and red piped writing by Sweets and Treats by Kiran", caption: "A heart cake", href: "https://www.instagram.com/p/Dggngp1ia5r/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sweetsandtreatsby_kiran",
    embeds: ["https://www.instagram.com/p/Dggizs_Dpui/", "https://www.instagram.com/p/DggjZ0DDgG0/", "https://www.instagram.com/p/DggkBC1iYB3/"],
  },

  order: {
    label: "How to order",
    title: "Order a cake",
    intro: "DM to order. Serving Brampton and Mississauga. Pickup only.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Sweets and Treats by Kiran! I would like to order a cake.\nDate needed:\nOccasion and theme:\nSize and flavour:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/sweetsandtreatsby_kiran" },
    ],
    note: "Brampton and Mississauga. Pickup only.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM on Instagram to order." },
    { q: "Do you deliver?", a: "No. The bio says pickup only." },
    { q: "What cakes do you make?", a: "Custom cakes for birthdays, anniversaries and themed celebrations." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sweetsandtreatsby_kiran/" },
    ],
  },

  seo: {
    title: "Sweets and Treats by Kiran | Custom cakes in Brampton",
    description: "Custom birthday, anniversary and themed cakes in Brampton and Mississauga. Pickup only. DM to order.",
    keywords: ["Sweets and Treats by Kiran", "Brampton custom cakes", "Mississauga cakes", "anniversary cake Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
