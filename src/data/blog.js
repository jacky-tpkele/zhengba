/**
 * ZHENGBA Blog — content layer.
 *
 * Four categories, one fully written article in each. To publish an image,
 * save it as /public/assets/images/blog/<post-slug>.webp and set `image` to
 * "/assets/images/blog/<post-slug>.webp". An empty `image` renders a 16:9
 * placeholder.
 *
 * Body blocks: p | h2 | h3 | ul | ol | quote | note | table | links
 */

export const BLOG_CATEGORIES = [
  {
    slug: "technical-selection",
    label: "Technical selection",
    title: "Technical selection",
    desc: "Material, finish and specification notes for buyers building a range.",
    lead: "How to read a specification sheet, compare body materials and choose the finish that survives your market. Written for distributors and project buyers who have to defend a product choice.",
  },
  {
    slug: "company-news",
    label: "Company news",
    title: "Company news",
    desc: "Notes from the two production bases, the design studio and the showroom.",
    lead: "What is happening inside ZHENGBA: the closed loop, the people behind it, and the way the range is developed. No press-release filler, just how the operation works.",
  },
  {
    slug: "faq",
    label: "FAQ",
    title: "FAQ",
    desc: "Commercial terms, samples, packing and ordering questions, answered plainly.",
    lead: "The questions that arrive before the first container: lead time, payment, packing, samples, colour changes and documentation. Short answers, with the detail that matters.",
  },
  {
    slug: "application-scenarios",
    label: "Application scenarios",
    title: "Application scenarios",
    desc: "Product selection by project type: hotels, apartments, retail and OEM programs.",
    lead: "A bathroom is a system, not a list of parts. These guides show how to assemble a container around a real project: zone by zone, tier by tier, with the checks that prevent a costly re-order.",
  },
];

export const POSTS = [
  {
    slug: "space-aluminium-or-brass-specifying-a-faucet-body",
    cat: "technical-selection",
    title: "Space aluminium or brass: how to specify a faucet body for your market",
    excerpt: "Both materials earn a place in a bathroom range. The right choice depends on freight, climate, finish expectations and the price tier you are building.",
    date: "2026-12-06",
    displayDate: "06 Dec 2026",
    readTime: "7 min read",
    author: "ZHENGBA technical team",
    image: "/assets/images/blog/space-aluminium-or-brass-specifying-a-faucet-body.webp",
    tags: ["Material", "Faucets", "Specification"],
    blocks: [
      { t: "p", v: "The material of a faucet body is decided long before anyone looks at the finish. It sets the weight of the carton, the way the surface ages in a wet room, the shapes a designer can draw, and the price tier the product can sit in. ZHENGBA builds in space aluminium as a core material and also supplies brass-bodied models. This note is about choosing between them deliberately, rather than by habit." },
      { t: "h2", id: "start-with-the-material", v: "Start with the material, not the finish" },
      { t: "p", v: "A chrome-look finish can be produced on several substrates, but the substrate decides what happens under that finish after two winters. Anodized aluminium takes colour into the surface itself; the oxide layer is grown from the metal, not sprayed on top. That is why the no-peeling and no-fading claim is a material claim first and a coating claim second." },
      { t: "p", v: "Brass remains a strong choice where mass is part of the perceived value, where a particular machining geometry is required, or where a market simply expects a heavy body in the hand. Both routes can be correct inside one catalogue — the mistake is letting the finish description stand in for the specification." },
      { t: "h2", id: "weight-is-logistics", v: "Weight is a logistics decision" },
      { t: "p", v: "Aluminium is roughly one third the density of steel and substantially lighter than brass. For a distributor, that difference is not cosmetic: it changes freight per piece, the load a shelf can carry, the effort of an installer working overhead, and the number of units that fit economically into a container. On a mixed bathroom order, the saving compounds across faucets, shower columns and accessories." },
      { t: "note", v: "When you compare quotations, ask for carton gross weight and units per carton alongside the unit price. A cheaper heavy body can lose its advantage at the freight line." },
      { t: "h2", id: "corrosion-is-surface", v: "Corrosion is a surface decision" },
      { t: "p", v: "Bathrooms are aggressive environments: chlorinated water, humidity cycling, cleaning agents, and in cold markets, freeze-thaw conditions. Anodized aluminium is naturally corrosion resistant and is tested in our own chambers with salt-spray, damp-heat, freeze and scratch cycles. Brass bodies rely on their plating system, which is why plating thickness and adhesion belong in the purchase specification." },
      { t: "p", v: "Ask which test the finish passed, how long the exposure was, and whether the report travels with the order. Test documentation is prepared alongside export orders whenever a distributor needs it for a tender or a code approval." },
      { t: "h2", id: "comparison", v: "A practical comparison" },
      { t: "table", head: ["Criterion", "Space aluminium", "Brass"], rows: [
        ["Body weight", "Light — lower freight per piece", "Heavy — solid feel in hand"],
        ["Surface route", "Anodized, colour integrated into the surface", "Plated finish over machined body"],
        ["Corrosion behaviour", "Naturally resistant; no peeling or fading", "Depends on plating thickness and adhesion"],
        ["Design freedom", "Extrusion allows slim profiles and integrated LED concepts", "Excellent for complex cast and turned geometries"],
        ["Typical tier", "Design-led and volume ranges", "Classic and premium heavyweight ranges"],
      ] },
      { t: "h2", id: "sampling", v: "Sample before you commit a container" },
      { t: "p", v: "A specification sheet cannot tell you how a handle feels or how a finish reads under a hotel bathroom light. Order samples in the finishes you actually intend to sell, install one in a working wet area for a few weeks, and clean it with the products your market uses. Then build the assortment: one hero model per price tier, two finishes that cover most demand, and a small number of statement pieces." },
      { t: "links", v: [
        { to: "/products/category/faucets", label: "Browse the faucet range" },
        { to: "/quality", label: "See the ten quality checkpoints" },
        { to: "/blog/category/application-scenarios", label: "Read the application guides" },
      ] },
    ],
  },
  {
    slug: "one-loop-two-bases-how-the-closed-loop-runs",
    cat: "company-news",
    title: "One loop, two bases: how the Wenzhou and Guizhou plants run as a single line",
    excerpt: "An inside note on the industrial loop behind the catalogue — from our own aluminium raw-material floor to a shrink-wrapped pallet, and why that changes what we can promise.",
    date: "2026-11-28",
    displayDate: "28 Nov 2026",
    readTime: "6 min read",
    author: "ZHENGBA editorial",
    image: "/assets/images/blog/one-loop-two-bases-how-the-closed-loop-runs.webp",
    tags: ["Manufacturing", "Company", "Quality"],
    blocks: [
      { t: "p", v: "Most quality systems begin at incoming inspection. Ours begins earlier, at the metal. ZHENGBA was founded in Wenzhou in 2012 on a single conviction: space aluminium is the right material for high-end bathroom hardware. Holding that conviction has meant building the chain around it, not just the assembly line at the end of it." },
      { t: "h2", id: "two-bases", v: "Two bases, one loop" },
      { t: "p", v: "The Wenzhou factory covers more than 20,000 m² with over 500 full-time employees. The Guizhou industrial park adds 30,000 m² and, crucially, our own raw-material factory. Together with more than 50 million RMB invested in production infrastructure, that gives us a closed loop from aluminium ingot to finished product." },
      { t: "p", v: "Closed does not mean isolated. It means a heat number can be followed from the raw material floor through cutting, machining, polishing, inspection, assembly, testing and packing — and traced back again if a market ever asks a question about a batch." },
      { t: "h2", id: "ten-gates", v: "Ten gates, in order" },
      { t: "ol", v: [
        "Raw aluminium verified lot by lot for alloy, temper and gauge before a profile is released.",
        "Billet and extruded profile cut to length on guarded CNC centres, each bar keeping its heat number.",
        "Valve bodies, cartridges and brackets turned, milled and drilled in a single fixturing pass.",
        "Staged buffing brings the surface to a mirror base before anodizing.",
        "Every critical component gauged against sealed samples — a gate built to reject.",
        "Cells assemble to a set rhythm with in-process patrol checks riding the line.",
        "In-house chambers run salt-spray, humidity, freeze and cartridge-endurance cycles.",
        "Each shower column and set is leak- and function-tested with water, individually.",
        "Final units boxed to the order BOM, barcodes re-scanned, cartons drop-rated.",
        "Finished goods staged in a mapped FIFO warehouse, pallet tied to PO, batch and inspection record.",
      ] },
      { t: "quote", v: "Nobody sees the inside of a ZHENGBA valve. That is exactly why we build it as if the whole world were watching." },
      { t: "h2", id: "design", v: "Design sits inside the loop" },
      { t: "p", v: "A dedicated design team in Shui Kou works full-time on original products. More than 200 patents and participation in drafting national standards follow that work, and integrated digital-display showers, LED atmosphere control and deluxe button panels all started on the drawing board. Because the material floor and the test lab are ours, a new profile can be drawn, extruded, machined and aged in chambers without leaving the group." },
      { t: "h2", id: "people", v: "The people who hold the tolerances" },
      { t: "p", v: "Scale means little without the hands behind it. Zhengba College runs customised training in craftsmanship, quality discipline and brand management, and 20 self-managed offices keep service close to customers across China. Export orders to Russia, Southeast Asia, Africa, the Middle East and South America are supported by the same documentation set: patent files, standards conformity files and test reports prepared alongside the order." },
      { t: "links", v: [
        { to: "/quality", label: "Follow all ten checkpoints" },
        { to: "/about", label: "Read the company profile" },
        { to: "/showroom", label: "Arrange a showroom visit" },
      ] },
    ],
  },
  {
    slug: "questions-buyers-ask-before-the-first-container",
    cat: "faq",
    title: "Questions buyers ask before the first container",
    excerpt: "Lead time, payment, packing, samples, colour changes and documentation — the practical answers that usually decide whether a first order moves forward.",
    date: "2026-11-18",
    displayDate: "18 Nov 2026",
    readTime: "8 min read",
    author: "ZHENGBA export desk",
    image: "/assets/images/blog/questions-buyers-ask-before-the-first-container.webp",
    tags: ["Ordering", "Commercial terms", "Samples"],
    blocks: [
      { t: "p", v: "These are the questions that arrive most often from distributors, project buyers and brand operators before a first order. Where a term is fixed by an individual quotation, we say so rather than publishing a number that will not hold." },
      { t: "h2", id: "ordering", v: "Ordering and commercial terms" },
      { t: "h3", v: "What is the standard lead time?" },
      { t: "p", v: "Production starts on receipt of deposit and the standard lead time is 30 days. Containers ship on the agreed schedule; any variation for a large project or a custom finish is stated in the proforma invoice before you confirm." },
      { t: "h3", v: "How does payment work?" },
      { t: "p", v: "30 / 70: a 30% deposit confirms the order and the 70% balance is settled before delivery. The same terms apply to repeat orders unless a separate agreement is in place." },
      { t: "h3", v: "Is there a minimum order quantity?" },
      { t: "p", v: "MOQ is confirmed in your quotation because it depends on the model, the finish and whether the order is a mixed container or a single SKU. Tell us your market and estimated volume in the inquiry and we will build the assortment around it." },
      { t: "h2", id: "product", v: "Product, finish and samples" },
      { t: "h3", v: "Can I change the colour?" },
      { t: "p", v: "Yes. Quotations are based on the gun-grey finish; colour changes from 300 sets carry no surcharge. Available finishes vary by model and are listed on each product page." },
      { t: "h3", v: "Can I order samples first?" },
      { t: "p", v: "Yes. Sample terms are negotiable and are quoted with the sample list. We recommend sampling in the finishes you plan to sell and installing one in a working wet area before committing a container." },
      { t: "h3", v: "Do you support OEM and ODM programs?" },
      { t: "p", v: "Yes. Original design, patented structures and a dedicated design studio sit behind OEM and ODM work. Range selection, packaging and display standards are agreed with the operator before the first container." },
      { t: "h2", id: "shipping", v: "Packing, delivery and documents" },
      { t: "h3", v: "How is the goods packed?" },
      { t: "p", v: "Standard export-grade cartons with inner protection per model. Final units are boxed to the order BOM, barcodes are re-scanned and cartons are drop-rated for transit, so the packing list you receive matches what the line produced." },
      { t: "h3", v: "Which documents come with an export order?" },
      { t: "p", v: "Patent files, standards conformity files and test reports are prepared alongside orders whenever distributors need them for tenders or code approval. Tell us which market the goods are entering so the right set is assembled." },
      { t: "h3", v: "Can I visit before ordering?" },
      { t: "p", v: "The Wenzhou showroom stages the full range with working water and light, open by appointment. Most visiting distributors leave with a market assortment plan: the models that fit their price tiers, the finishes their market prefers and the certification files their code requires." },
      { t: "note", v: "Answers here describe standard practice. The proforma invoice and the order documents are the binding source for any individual shipment." },
      { t: "links", v: [
        { to: "/contact", label: "Send an inquiry" },
        { to: "/showroom", label: "Arrange a showroom visit" },
        { to: "/cases", label: "See OEM and project support" },
      ] },
    ],
  },
  {
    slug: "specifying-a-hotel-bathroom-one-container-three-zones",
    cat: "application-scenarios",
    title: "Specifying a hotel bathroom: one container, three zones",
    excerpt: "A practical method for building a project assortment — control and supply, comfort and experience, hygiene and fixtures — with the checks that prevent a costly re-order.",
    date: "2026-11-06",
    displayDate: "06 Nov 2026",
    readTime: "7 min read",
    author: "ZHENGBA project desk",
    image: "/assets/images/blog/specifying-a-hotel-bathroom-one-container-three-zones.webp",
    tags: ["Hospitality", "Projects", "Assortment"],
    blocks: [
      { t: "p", v: "A hotel bathroom is specified room by room, but it is bought container by container. The two views rarely line up on their own: the designer sees a basin mixer and a rain shower, while the buyer sees carton counts, spare parts and a delivery date. The method below starts from the room and ends at the packing list." },
      { t: "h2", id: "three-zones", v: "Work in three zones" },
      { t: "p", v: "ZHENGBA structures the range in three layers. Control and supply covers the hardware that delivers water: basin and kitchen faucets, mixers, valves, hoses, floor drains and wastes. Comfort and experience covers shower columns, hand showers and concealed sets. Hygiene and fixtures covers accessories and vanity cabinets that finish the space." },
      { t: "table", head: ["Zone", "What goes in", "Check before ordering"], rows: [
        ["01 · Control & supply", "Faucets, valves, hoses, drains, wastes", "Thread standard, inlet size, pressure range, spare cartridge ratio"],
        ["02 · Comfort & experience", "Shower columns, hand showers, concealed sets", "Wall rough-in depth, diverter type, water pressure at the top floor"],
        ["03 · Hygiene & fixtures", "Accessories, cabinets, shattafs", "Fixing method, finish match across zones, replacement availability"],
      ] },
      { t: "h2", id: "tiers", v: "Build tiers, not a flat list" },
      { t: "p", v: "A 200-room property rarely uses one specification throughout. Standard rooms, suites and public areas usually need three tiers. Pick a hero model for each tier, keep the same finish family across the floor, and hold one statement piece for the suite bathrooms. This keeps the visual language consistent while giving the operator a defensible cost spread." },
      { t: "p", v: "Finish continuity matters more than variety. A gun-grey programme across all three zones reads as one design decision; three different metallic finishes in one bathroom reads as three separate purchases." },
      { t: "h2", id: "checks", v: "The checks that prevent a re-order" },
      { t: "ul", v: [
        "Confirm the local thread and inlet standard before the proforma, not after arrival.",
        "Match the shower rough-in to the wall build-up on the drawings; concealed sets are unforgiving.",
        "Ask for water pressure at the highest floor, not at the pump room.",
        "Order spare cartridges, hoses and aerators as a percentage of installed units.",
        "Agree the carton marking and room-number packing scheme if the site installs floor by floor.",
        "Sample the finish under the actual bathroom lighting, then clean it with the site cleaning agent.",
      ] },
      { t: "quote", v: "From the piping inside the walls to the fixtures you can see: one supplier, one set of documents, one point of contact." },
      { t: "h2", id: "one-container", v: "Why one container changes the project" },
      { t: "p", v: "When the three zones come from one manufacturer, the assortment arrives as a single plan: one set of documents, one point of contact and one set of certification files. It also means the finishes are approved against each other, the spare parts belong to the same family, and a shortage in one zone can be caught before the container is sealed." },
      { t: "note", v: "Project visuals on the Projects page are illustrative visualisations, not site photography. Use them to discuss zoning and finish direction, then confirm the final schedule against the specification sheet." },
      { t: "links", v: [
        { to: "/cases", label: "See project support and BoQ workflow" },
        { to: "/products", label: "Browse all categories" },
        { to: "/blog/category/technical-selection", label: "Read the material guide" },
      ] },
    ],
  },
];

export const categoryBySlug = (slug) => BLOG_CATEGORIES.find((c) => c.slug === slug) || null;
export const postBySlug = (slug) => POSTS.find((p) => p.slug === slug) || null;
export const postsByCategory = (slug) => POSTS.filter((p) => p.cat === slug);
export const relatedPosts = (post, limit = 3) =>
  POSTS.filter((p) => p.slug !== post.slug).slice(0, limit);

/** Simple image slot: empty string means the UI draws a 16:9 placeholder. */
export const blogImage = (post) => post.image || "";
