// Static site configuration for ZHENGBA (facts from the official 2026 catalogue)

export const TOPS = [
  { slug: 'faucets', label: 'Faucets & Hardware' },
  { slug: 'showers', label: 'Showers' },
  { slug: 'accessories', label: 'Bathroom Accessories' },
];

export const LAYERS = [
  { no: '01', title: 'Control & Supply', slugs: ['faucets'] },
  { no: '02', title: 'Comfort & Experience', slugs: ['showers'] },
  { no: '03', title: 'Hygiene & Fixtures', slugs: ['accessories'] },
];

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About', drop: [
    { to: '/about', label: 'Company Profile' },
    { to: '/quality', label: 'Quality & R&D' },
    { to: '/showroom', label: 'Global Showroom' },
    { to: '/about#exhibitions', label: 'Exhibitions' },
  ] },
  { to: '/products', label: 'Products', mega: true },
  { to: '/cases', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const STATS = [
  { b: '2012', s: 'founded in Wenzhou, Zhejiang' },
  { b: '50,000 m²', s: 'two production bases (Wenzhou + Guizhou)' },
  { b: '500+', s: 'full-time employees' },
  { b: '200+', s: 'patents, participating in national standards' },
  { b: '20', s: 'self-managed offices across China' },
];

export const CERTS = ['200+ Patents', 'National Standards', 'Original Design', 'Space Aluminium', 'Closed-Loop Industry Chain'];

export const QNUMS = [
  { b: '200+', s: 'Patents held, incl. design & utility patents' },
  { b: '1/3', s: 'Weight of steel — space aluminium is lightweight yet strong' },
  { b: '50M+', s: 'RMB invested in production infrastructure' },
  { b: '100%', s: 'Of orders run through the three-stage quality system' },
];

export const PER_PAGE = 24;

export const CAT_BLURB = {
  faucets: 'Basin faucets, kitchen faucets, bathtub mixers, valves, hoses, shattafs, floor drains and basin wastes — the hardware that controls and delivers water through the bathroom.',
  showers: 'Shower columns, hand showers and concealed shower sets — space aluminium shower systems for the wet zone.',
  accessories: 'Bathroom hardware accessories and vanity cabinets that finish the space.',
};
