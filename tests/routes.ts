// Explicit route list (tests can't import content modules that import images).
// Kept in sync by the sitemap test, which fails if a sitemap URL is missing here.
export const routes = [
  '/',
  '/services',
  '/organic-spray-tanning',
  '/lashes',
  '/facials',
  '/botox-fillers',
  '/waxing',
  '/nails',
  '/hair-braiding',
  '/teeth-whitening',
  '/organic-spray-tanning/prep-and-aftercare',
  '/artists',
  '/artists/samantha-camel',
  '/artists/jennifer-wiseman',
  '/artists/jazzmine-villegas',
  '/artists/alanna-williams',
  '/artists/shaneece',
  '/book',
  '/visit',
  '/about',
  '/policies',
  '/journal',
  '/journal/spray-tan-vs-tanning-beds',
  '/privacy',
  '/accessibility',
];

export const serviceSlugs = ['organic-spray-tanning', 'lashes', 'facials', 'botox-fillers', 'waxing', 'nails', 'hair-braiding', 'teeth-whitening'];

export const bookingTargets = [
  { slug: 'samantha-camel', firstName: 'Samantha', host: 'samanthacamel.glossgenius.com' },
  { slug: 'jennifer-wiseman', firstName: 'Jennifer', host: 'jenniferwiseman1.glossgenius.com' },
  { slug: 'jazzmine-villegas', firstName: 'Jazzmine', host: 'backbarhq.com', utm: false },
  { slug: 'alanna-williams', firstName: 'Alanna', host: 'kkjaesthetics.glossgenius.com' },
  { slug: 'shaneece', firstName: 'Shaneece', host: 'beauty-by-nini-105860.square.site' },
];
