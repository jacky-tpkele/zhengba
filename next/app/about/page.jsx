import PageHero from '../../components/common/PageHero';
import SectionHead from '../../components/common/SectionHead';
import CtaBand from '../../components/common/CtaBand';
import ExhibitionsBand from '../../components/common/ExhibitionsBand';
import { STATS } from '../../data/site';
import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'About ZHENGBA — Wenzhou Manufacturer Since 2012',
  description:
    'Company profile: two production bases, 50,000 m2, 500+ employees, 200+ patents and the space aluminium closed loop.',
  path: '/about',
});

const CHAPS = [
  ['I', '2012 · A materials bet', 'ZHENGBA is founded in Wenzhou on one conviction: space aluminium — lightweight, strong, corrosion-resistant — is the future material for bathroom hardware.'],
  ['II', 'The closed loop', 'Investment passes 50 million RMB. The Guizhou industrial park (30,000 m²) hosts our own raw-material factory — aluminium ingot to finished product, one industrial loop.'],
  ['III', 'Design as a discipline', 'A dedicated designer team in Shui Kou drives original design; 200+ patents and participation in national standards follow the work, not the marketing.'],
  ['IV', 'Near the customer', '20 self-managed offices across China keep service local; exports build brand trust across Russia, Southeast Asia, Africa, the Middle East and South America.'],
];

const ADV = [
  ['Lightweight', 'Density of aluminium is about one-third that of steel — lighter installations, easier logistics, lower freight per piece.'],
  ['Strong', 'Good tensile strength with alloy treatment; parts keep shape and thread integrity through years of daily cycles.'],
  ['Corrosion resistant', 'Anodizing process makes the surface durable: anti-freezing, anti-scratching, no peeling, no fading.'],
  ['Design freedom', 'Extrusion and machining freedom enables minimalist lines and integrated digital / LED shower concepts.'],
  ['Sustainable', 'Aluminium is fully recyclable — the material route aligns with long-term bathroom product stewardship.'],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About ZHENGBA"
        title="One of China's leaders in space aluminium sanitary ware."
        lead="Founded 2012 · Wenzhou, Zhejiang. R&D, original design, professional production and sales of high-end aluminium sanitary ware — one closed industrial loop from raw aluminium to finished product."
        img="/assets/images/site/factory-a-v3.webp"
        crumb="About"
      />
      <section className="fr-sec" data-component="about-story">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Company profile" title="Built on a material conviction" />
            <p>
              ZHENGBA (Wenzhou Zhengba Sanitary Ware Co., Ltd.) is a comprehensive sanitary ware enterprise committed to R&amp;D,
              original design, professional production and sales of high-end space aluminium sanitary. Headquartered in Wenzhou
              with more than 50 million RMB invested, we are recognised among China&apos;s leading aluminium sanitary ware
              producers.
            </p>
            <p>
              The Wenzhou factory covers 20,000+ m² with 500+ full-time employees; the Guizhou industrial park adds 30,000 m² and
              our own raw-material factory. A professional design team in Shui Kou keeps the catalogue moving, and 20
              self-managed offices serve customers across China.
            </p>
            <p>
              Basin faucets, kitchen faucets, bathtub faucets, shower systems and hardware pendants — well received in Russia,
              Southeast Asia, Africa, the Middle East and South America.
            </p>
          </div>
          <div className="fr-photo fr-photo-tinted">
            <img
              src="/assets/images/site/office-reception.webp"
              alt="ZHENGBA headquarters reception — Wenzhou, Zhejiang"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="about-numbers">
        <div className="fr-w">
          <div className="fr-stats-in">
            {STATS.map((s) => (
              <div key={s.s}>
                <b>{s.b}</b>
                <span>{s.s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="about-chapters">
        <div className="fr-w">
          <SectionHead kicker="Our story" title="One closed loop, four chapters" center />
          <div className="fr-chaps">
            {CHAPS.map(([n, h, p]) => (
              <div className="fr-chap" key={n}>
                <b>{n}</b>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="about-material">
        <div className="fr-w">
          <SectionHead
            kicker="Space aluminium"
            title="Why our products are aluminium-first"
            lead="The material choice is the brand: everything downstream — weight, finish, freight, design freedom — follows from it."
            center
          />
          <div className="fr-certgrid">
            {ADV.map(([b, s]) => (
              <div className="fr-cert" key={b}>
                <b>{b}</b>
                <small>{s}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="about-people">
        <div className="fr-w fr-split">
          <div className="fr-photo fr-photo-tinted">
            <img src="/assets/images/site/team-2025.webp" alt="ZHENGBA team at the 2025 annual gathering" loading="lazy" />
          </div>
          <div>
            <SectionHead kicker="People" title="Zhengba College" />
            <p>
              Manufacturing scale means nothing without the hands behind it. Our in-house Zhengba College runs customised training
              for craftsmanship, quality discipline and brand management — the academy model behind consistent export quality.
            </p>
          </div>
        </div>
      </section>
      <ExhibitionsBand />
      <CtaBand />
    </>
  );
}
