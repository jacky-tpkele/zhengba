import { Timer, Banknote, Package, Palette } from 'lucide-react';

const TERMS = [
  { Icon: Timer, k: 'Lead time', v: '30 days', d: 'Production starts on receipt of deposit; containers ship on schedule.' },
  { Icon: Banknote, k: 'Payment', v: '30 / 70', d: '30% deposit confirms the order, 70% balance before delivery.' },
  { Icon: Package, k: 'Packing', v: 'Export carton', d: 'Standard export-grade cartons with inner protection per model.' },
  {
    Icon: Palette,
    k: 'Color change',
    v: 'Free from 300 sets',
    d: 'Quotations are based on the gun-grey finish; color changes at 300+ sets carry no surcharge.',
  },
];

export default function TermsBand() {
  return (
    <section className="fr-terms" data-component="commercial-terms">
      <div className="fr-w">
        <div className="fr-terms-head">
          <span className="fr-shead-en">Commercial Terms</span>
          <h2>How we do business.</h2>
          <p>The standard terms behind every ZHENGBA quotation — agreed before the proforma, unchanged at the container.</p>
        </div>
        <div className="fr-terms-grid">
          {TERMS.map(({ Icon, k, v, d }) => (
            <div className="fr-terms-item" key={k}>
              <span className="fr-terms-ico">
                <Icon size={22} aria-hidden="true" />
              </span>
              <b>{k}</b>
              <strong>{v}</strong>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
