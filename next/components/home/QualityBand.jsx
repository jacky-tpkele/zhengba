import Link from 'next/link';
import SectionHead from '../common/SectionHead';
import { CERTS, QNUMS } from '../../data/site';

export default function QualityBand() {
  return (
    <section className="fr-sec fr-q" data-component="quality-band">
      <div className="fr-w fr-q-in">
        <div>
          <SectionHead
            kicker="Quality & R&D"
            title="Quality is our floor and our confidence"
            lead="Incoming material inspection, in-process patrols and final inspection: a three-stage quality system benchmarked to international sanitary ware testing standards."
            light
          />
          <div className="fr-certs">
            {CERTS.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <Link className="fr-btn fr-btn-p" href="/quality">
            Quality &amp; R&amp;D
          </Link>
        </div>
        <div className="fr-q-nums" data-component="quality-stats">
          {QNUMS.map((n) => (
            <div key={n.s}>
              <b>{n.b}</b>
              <span>{n.s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
