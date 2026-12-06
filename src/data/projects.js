/**
 * Projects page — single source of truth for content, references and SEO copy.
 *
 * VERIFICATION POLICY (do not relax without evidence):
 * Every item in REFERENCES and OEM is an illustrative source reference, not a
 * completed or delivered project claim. Locations, years, installations and
 * commercial terms still need to be checked against delivery records and client
 * permission. Keep `status: 'reference_illustration'` until then; only a
 * verified case may become `status: 'completed_project'`.
 *
 * Product links are only set when the model resolves to a real catalogue SKU
 * in public/data/products.json. Never invent a /products/:slug URL.
 *
 * This module is imported statically (not fetched) so the copy ships inside
 * the JS bundle: one less request, and search-engine renderers see the content
 * immediately on a client-rendered site.
 */

export const SITE_IMG = '/assets/images/site/';
export const FACTORY_IMG = '/assets/images/factory/';
export const PRODUCT_IMG = '/assets/images/products/';

export const SEO = {
  title: 'Global Bathroom Projects & OEM/ODM Solutions | ZHENGBA',
  desc: 'Explore ZHENGBA shower, faucet and bathroom accessory solutions for hospitality, residential and distribution projects — with specification, OEM/ODM and manufacturing support.',
  image: SITE_IMG + 'global-showroom-panorama.webp',
};

/* Sticky in-page navigation. Anchors are real section ids. */
export const SECTIONS = [
  { id: 'references', label: 'References' },
  { id: 'oem', label: 'OEM / ODM' },
  { id: 'support', label: 'Engineering' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'faq', label: 'FAQ' },
];

export const FILTERS = [
  { id: 'all', label: 'All references' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'residential', label: 'Residential' },
  { id: 'programs', label: 'Product programs' },
];

/* What a project buyer can get here — a fast orientation strip under the hero. */
export const QUICK = [
  { no: '01', t: 'Specify a building', d: 'Send a BoQ or room schedule; get a matched model, finish and packing list.', to: '#support' },
  { no: '02', t: 'Build your own brand', d: 'Finishes, laser branding, retail boxes and multilingual manuals.', to: '#oem' },
  { no: '03', t: 'See the range live', d: 'Every reference links to a real catalogue product where a SKU exists.', to: '#references' },
  { no: '04', t: 'Audit the quality', d: 'Ten checkpoints, an in-house lab and unit-by-unit water testing.', to: '#manufacturing' },
];

/**
 * Six source references from the project kit. `image` is a client-supplied
 * 16:10 bathroom scene VISUALISATION used as an ILLUSTRATION only — never
 * described as site photography or a completed installation. All six are
 * 1586x992, matching .fr-pr-fig's 16/10 box so object-fit:cover does not crop.
 * `thumb` is the actual catalogue product image.
 */
export const REFERENCES = [
  {
    id: 'fiji-suva',
    segment: 'hospitality',
    region: 'Oceania',
    place: 'Suva, Fiji',
    type: 'Beach resort',
    year: 2024,
    model: 'ZB4326',
    product: 'Piano-key shower set',
    slug: 'zb4326',
    focus: 'Coastal exposure and corrosion-resistance requirements.',
    image: SITE_IMG + 'case-fiji-resort.webp',
    alt: 'Illustrative bathroom scene for a Fiji coastal resort — arched cream plaster, patterned floor tile and a rainfall shower',
  },
  {
    id: 'spain-madrid',
    segment: 'hospitality',
    region: 'Europe',
    place: 'Madrid, Spain',
    type: 'Boutique hotel renovation',
    year: 2023,
    model: 'ZB4320',
    product: '4-way shower set',
    slug: 'zb4320',
    focus: 'Surface-mounted installation for retrofit projects.',
    image: SITE_IMG + 'case-madrid-hotel.webp',
    alt: 'Illustrative bathroom scene for a Madrid boutique hotel renovation — timber ceiling beams, patterned floor tile and a glass shower enclosure',
  },
  {
    id: 'saudi-riyadh',
    segment: 'residential',
    region: 'Middle East',
    place: 'Riyadh, Saudi Arabia',
    type: 'Luxury apartments',
    year: 2024,
    model: 'ZB4271',
    product: 'LED digital display shower',
    slug: 'zb4271',
    focus: 'Localised markings and heat-resistance requirements.',
    image: SITE_IMG + 'case-riyadh-apartments.webp',
    alt: 'Illustrative bathroom scene for Riyadh luxury apartments — skyline windows, warm stone and a digital display shower system',
  },
  {
    id: 'thailand-bangkok',
    segment: 'hospitality',
    region: 'Asia-Pacific',
    place: 'Bangkok, Thailand',
    type: 'Sukhumvit hotel',
    year: null,
    model: 'ZB4239',
    product: 'Piano-key waterfall shower set',
    slug: 'zb4239',
    focus: 'Tropical climate requirements and a waterfall shower experience.',
    image: SITE_IMG + 'case-bangkok-hotel.webp',
    alt: 'Illustrative bathroom scene for a Bangkok Sukhumvit hotel — teak slats, green wall tiling and tropical planting beside a rainfall shower',
  },
  {
    id: 'italy-milan',
    segment: 'residential',
    region: 'Europe',
    place: 'Milan, Italy',
    type: 'Historic apartment renovation',
    year: null,
    model: 'ZB3025',
    product: 'Piano-key simple shower set',
    slug: 'zb3025',
    focus: 'Surface-mounted renovation and a minimalist aesthetic.',
    image: SITE_IMG + 'case-milan-apartment.webp',
    alt: 'Illustrative bathroom scene for a Milan historic apartment renovation — ornate cornices, marble vanity and a glass shower with a chrome shower set',
  },
  {
    id: 'germany-hamburg',
    segment: 'programs',
    region: 'Europe',
    place: 'Hamburg, Germany',
    type: 'Eco tap series',
    year: null,
    model: 'ZB6071',
    product: 'Basin & kitchen faucet series',
    slug: 'zb6071',
    focus: 'Material selection and water-saving aerator requirements.',
    image: SITE_IMG + 'case-germany-eco-tap.webp',
    alt: 'Illustrative close-up of a gunmetal basin faucet with running water — scene visualisation for a water-saving tap program',
  },
];

export const DISCLAIMER =
  'Reference illustration — the bathroom scenes are illustrative visualisations, not photographs of completed installations. Locations, years, product installations and client permission are pending verification; a case is only published as a completed project once the evidence is on file.';

/* OEM / ODM: capability chips first, then channel examples. */
export const OEM_CHIPS = [
  'Laser branding',
  'Custom packaging',
  'Multilingual manuals',
  'Spare parts & shipment planning',
];

export const OEM_EXAMPLES = [
  {
    id: 'oem-uk',
    market: 'United Kingdom',
    channel: 'E-commerce',
    service: 'FBA labelling and order preparation',
    model: 'LED temperature display shower (SKU to be confirmed)',
    slug: null,
  },
  {
    id: 'oem-de',
    market: 'Germany',
    channel: 'Wholesale',
    service: 'Laser branding and German-language manuals',
    model: 'Model 3019 — product category to be confirmed',
    slug: null,
  },
  {
    id: 'oem-vn',
    market: 'Vietnam',
    channel: 'E-commerce',
    service: 'Lightweight packaging and dropshipping preparation',
    model: 'ZB-W8 shower panel',
    slug: 'zbw8',
  },
  {
    id: 'oem-br-ae',
    market: 'Brazil & UAE',
    channel: 'Retail',
    service: 'Localised packaging, Portuguese manuals, mixed LCL planning',
    model: 'Bathroom accessories range',
    slug: null,
  },
];

export const SUPPORT = {
  services: [
    'Model selection and dimensional review',
    'Finish and branding coordination',
    'Custom boxes and multilingual manuals',
    'Spare-parts and shipment planning',
  ],
  steps: [
    { no: '01', t: 'Send the brief', d: 'A room schedule, BoQ, model list, drawings or finish preferences — whatever you already have.' },
    { no: '02', t: 'Specification review', d: 'We match models, finishes and documentation against the rooms, then flag dimensional or code questions.' },
    { no: '03', t: 'Customisation', d: 'Branding, packaging, manuals and a spare-parts plan are agreed before the order is released.' },
    { no: '04', t: 'Delivery planning', d: 'Batch, packing list and shipment plan are built against the order, not against a habit.' },
  ],
  image: FACTORY_IMG + '05-parts-inspection.webp',
  imageAlt: 'ZHENGBA parts inspection — critical components gauged against sealed samples before assembly',
};

export const MANUFACTURING = {
  points: [
    { b: '10', t: 'Quality checkpoints', d: 'From certified raw aluminium to the container seal, published in full on our Quality & R&D page.' },
    { b: 'In-house', t: 'Materials & test lab', d: 'Space aluminium stock, CNC machining and ageing chambers under one closed loop.' },
    { b: 'Unit by unit', t: 'Water testing', d: 'Every shower column and set is leak- and function-tested at working pressure.' },
  ],
  image: FACTORY_IMG + '03-cnc-machining.webp',
  imageAlt: 'CNC machining centre producing valve bodies and shower components at the ZHENGBA factory',
};

/* Answers are deliberately non-promissory. Commercial terms are confirmed by
   the sales desk, never published as blanket site-wide claims. */
export const FAQ = [
  {
    q: 'Can you quote from a BoQ or room schedule?',
    a: 'Yes. A room schedule or BoQ is the fastest starting point. Our project desk returns a matched specification — model, finish, certification file and packing per unit — with lead-time indications for the full package. Final commercial terms are confirmed by the sales desk.',
  },
  {
    q: 'Do you support OEM and ODM programs?',
    a: 'We coordinate finishes, laser branding, custom retail boxes, multilingual manuals and spare-parts planning. MOQ, tooling, labelling and lead times are agreed per program; we do not publish blanket terms on this site.',
  },
  {
    q: 'Can I open the actual product behind a reference?',
    a: 'Where a referenced model resolves to a live catalogue SKU, the card links straight to that product page. Where no match exists, we only offer an inquiry link — we do not guess product URLs.',
  },
  {
    q: 'Are these completed project photographs?',
    a: 'No. The references are illustrative examples compiled from source material, and the bathroom scenes are visualisations rather than site photography. Locations, years and installations are pending verification, and nothing is described as a completed project until the evidence and client permission are on file.',
  },
  {
    q: 'What certifications and test reports are available?',
    a: 'Test reports and patent documentation are prepared alongside export orders when distributors need them for tenders and code approval. Certification scope is SKU-specific — see the Quality & R&D page and request the documents for your exact models.',
  },
  {
    q: 'Can I see the range before specifying?',
    a: 'Yes. The Wenzhou showroom stages the complete catalogue with working water and light, by appointment. Visiting distributors normally leave with a market assortment plan.',
  },
  {
    q: 'Do you accept mixed containers or trial orders?',
    a: 'Packing and shipment planning can be discussed per order. Minimum quantities, LCL consolidation and e-commerce preparation are commercial terms confirmed by the sales desk rather than published as site-wide commitments.',
  },
];
