import SectionHead from './SectionHead';
import { InquiryLink } from './Inquiry';

/**
 * Exhibition photography lives at /assets/images/site/exhibition-01..03.webp.
 * A warm bronze veil (see .fr-ex-media.is-photo in styles.css) pulls the cool
 * showroom whites into the site palette. Empty `image` keeps the placeholder.
 */
const CARDS = [
  {
    no: '01',
    title: 'The booth',
    text: 'The full range staged as a working display: faucet walls, shower systems and accessories, with water and light running so a visitor can judge a finish properly.',
    image: '/assets/images/site/exhibition-01.webp',
  },
  {
    no: '02',
    title: 'New models on show',
    text: 'Original designs from the Shui Kou studio — digital-display showers, LED concepts and new finish directions — shown before they reach the catalogue.',
    image: '/assets/images/site/exhibition-02.webp',
  },
  {
    no: '03',
    title: 'Distributor meetings',
    text: 'Range selection, market assortment and certification files discussed across the table, with the products in front of you rather than in a PDF.',
    image: '/assets/images/site/exhibition-03.webp',
  },
];

const SLOTS = [
  { no: '01', label: 'Most recent exhibition' },
  { no: '02', label: 'Previous exhibition' },
  { no: '03', label: 'Earlier exhibition' },
];

/**
 * About-page exhibitions section. Photography and per-event facts are supplied
 * by the client later, so the three archive rows are explicit fill-in slots.
 */
export default function ExhibitionsBand() {
  return (
    <section className="fr-sec fr-warm fr-ex" id="exhibitions" data-component="about-exhibitions">
      <div className="fr-w">
        <SectionHead
          kicker="Exhibitions"
          title="Meet us where the industry meets"
          lead="We take the range out of the Wenzhou showroom and onto the fair floor. If you are planning a visit, tell us which models and which market you want to discuss and we will have the samples and the files ready."
        />
        <div className="fr-ex-grid">
          {CARDS.map((c) => (
            <div className="fr-ex-card" key={c.no}>
              <div className={'fr-ex-media' + (c.image ? ' is-photo' : '')}>
                {c.image ? (
                  <img src={c.image} alt={c.title + ' — ZHENGBA exhibition stand'} loading="lazy" />
                ) : (
                  <span className="fr-ex-ph">Exhibition photo<span>To be supplied</span></span>
                )}
              </div>
              <div className="fr-ex-card-b">
                <small>{c.no} · On the stand</small>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="fr-ex-archive">
          <div className="fr-ex-archive-h">
            <span className="fr-shead-en">Exhibition archive</span>
            <h3>Three slots, ready for the record</h3>
            <p>Each slot takes one event: name, city, dates, booth number and a photograph. Send the details and this becomes a dated timeline of where we have shown the range.</p>
          </div>
          <div className="fr-ex-slots">
            {SLOTS.map((s) => (
              <div className="fr-ex-slot" key={s.no}>
                <span className="fr-ex-slot-n">{s.no}</span>
                <div>
                  <b>{s.label}</b>
                  <dl>
                    <div><dt>Name / city</dt><dd>—</dd></div>
                    <div><dt>Dates / booth</dt><dd>—</dd></div>
                    <div><dt>Photo</dt><dd>—</dd></div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fr-ex-cta">
          <p>Planning to attend the same fair? Book a slot with our export desk in advance.</p>
          <InquiryLink className="fr-btn fr-btn-p" to="/contact?ref=Exhibition%20meeting&purpose=Showroom%20visit">
            Book a meeting <span aria-hidden="true">→</span>
          </InquiryLink>
        </div>
      </div>
    </section>
  );
}
