// Static site configuration for ZHENGBA (neutral English copy; catalog data loaded at runtime)

export const TOPS = [
  { slug: 'faucets', label: 'Faucets & Hardware' },
  { slug: 'piping', label: 'Piping Systems' },
  { slug: 'showers', label: 'Showers' },
  { slug: 'shower-rooms', label: 'Shower Enclosures' },
  { slug: 'accessories', label: 'Bathroom Accessories' },
  { slug: 'ceramics', label: 'Ceramic Sanitaryware' },
];

export const LAYERS = [
  { no: '01', title: 'Control & Supply', slugs: ['faucets', 'piping'] },
  { no: '02', title: 'Comfort & Experience', slugs: ['showers', 'shower-rooms'] },
  { no: '03', title: 'Hygiene & Fixtures', slugs: ['ceramics', 'accessories'] },
];

export const NAV = [
  { to: '/about', label: 'About', drop: [
    { to: '/about', label: 'Company Profile' },
    { to: '/quality', label: 'Quality & R&D' },
    { to: '/showroom', label: 'Global Showroom' },
  ] },
  { to: '/products', label: 'Products', mega: true },
  { to: '/cases', label: 'Projects' },
  { to: '/news', label: 'News' },
  { to: '/contact', label: 'Contact' },
];

export const STATS = [
  { b: '175', s: 'countries and regions served' },
  { b: '50+', s: 'countries and regions with local brand operators' },
  { b: '600+', s: 'overseas brand stores and brand zones' },
  { b: '5,811', s: 'active SKUs across the range' },
  { b: '52,000 m²', s: 'total floor area across two production bases' },
];

export const CERTS = ['cUPC', 'CE', 'WRAS', 'WaterMark', 'SASO'];

export const QNUMS = [
  { b: '16 bar', s: 'Pipe pressure test limit' },
  { b: '500,000 cycles', s: 'Faucet cartridge on-off endurance' },
  { b: '17.1%', s: 'Of the R&D budget invested in patented new products' },
  { b: '60%+', s: 'Of active products developed in-house' },
];

export const PER_PAGE = 24;

export const CAT_BLURB = {
  faucets: 'Faucets, angle valves, ball valves, check and gate valves, hoses, shattafs, floor drains and basin wastes — the hardware that controls and delivers water through the bathroom.',
  piping: 'Water supply and distribution piping systems for residential and project use.',
  showers: 'Shower columns, hand showers and concealed shower sets for the wet zone of the bathroom.',
  'shower-rooms': 'Complete shower enclosure systems for bathroom projects.',
  accessories: 'Bathroom hardware accessories and vanity cabinets that finish the space.',
  ceramics: 'Toilets, ceramic basins and bidets — the fixtures that define the hygiene zone.',
};
