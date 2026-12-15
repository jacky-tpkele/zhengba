import Link from 'next/link';
import SectionHead from '../common/SectionHead';

export default function AboutTeaser({ image }) {
  return (
    <section className="fr-sec" data-component="about-teaser">
      <div className="fr-w fr-about">
        <div className="fr-about-pic">
          <img
            src={image || '/assets/images/placeholder.svg'}
            alt="ZHENGBA basin faucets in brushed champagne bronze and matte black, staged with finish swatches, a technical drawing and a caliper"
            width="1402"
            height="1121"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="fr-about-txt">
          <SectionHead kicker="About ZHENGBA" title="One of China&apos;s leaders in space aluminium sanitary ware" />
          <p>
            Founded in 2012 and headquartered in Wenzhou, ZHENGBA is committed to R&amp;D, original design, professional
            production and sales of high-end aluminium sanitary ware — more than 50 million yuan invested, 500+ employees and
            50,000 m² across two production bases.
          </p>
          <p>
            From basin faucets and kitchen faucets to shower systems and hardware pendants, our space aluminium collections ship
            to Russia, Southeast Asia, Africa, the Middle East and South America.
          </p>
          <Link className="fr-link" href="/about">
            About ZHENGBA →
          </Link>
        </div>
      </div>
    </section>
  );
}
