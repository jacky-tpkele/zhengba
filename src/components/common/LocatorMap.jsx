/**
 * Headquarters locator — Contact page right column.
 *
 * Designed (not a third-party tile embed) so the map sits inside the warm
 * bronze / ivory / graphite system instead of fighting it with cool-blue
 * road tiles. Real positioning is one click away through Tencent Maps' own
 * URI API (compliant provider, no key shipped in the front end).
 *
 * The artwork is an abstract street diagram of the Binhai / Xinghai area —
 * it deliberately contains no administrative borders or territory features.
 */
const LAT = 27.833843;
const LNG = 120.804738;
const ADDRESS = 'No. 515 Binhai 15th Road, Xinghai Street, Longwan District, Wenzhou, Zhejiang, China';

// Tencent Maps official URI API — GCJ-02 coordinates, no key required.
const MAPS_URL =
  'https://apis.map.qq.com/uri/v1/marker?marker=' +
  `coord:${LAT},${LNG};title:${encodeURIComponent('ZHENGBA Headquarters')};` +
  `addr:${encodeURIComponent('No. 515 Binhai 15th Road, Longwan District, Wenzhou')}` +
  '&referer=zhengba';

export default function LocatorMap() {
  return (
    <div className="fr-loc" data-component="contact-locator">
      <div className="fr-loc-canvas">
        <svg
          className="fr-loc-svg"
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Stylised street diagram locating the ZHENGBA headquarters on Binhai 15th Road, Longwan District, Wenzhou"
        >
          <defs>
            <pattern id="locGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="#7E6038" strokeOpacity="0.075" strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="640" height="400" fill="#F7F2EA" />
          <rect width="640" height="400" fill="url(#locGrid)" />

          {/* city blocks */}
          <g fill="#B08D63" opacity="0.11">
            <rect x="34" y="32" width="132" height="76" rx="5" />
            <rect x="184" y="32" width="104" height="76" rx="5" />
            <rect x="356" y="32" width="118" height="76" rx="5" />
            <rect x="492" y="32" width="116" height="76" rx="5" />
            <rect x="34" y="238" width="132" height="76" rx="5" />
            <rect x="184" y="238" width="104" height="76" rx="5" />
            <rect x="356" y="238" width="118" height="76" rx="5" />
            <rect x="492" y="238" width="116" height="76" rx="5" />
            <rect x="34" y="332" width="132" height="52" rx="5" />
            <rect x="356" y="332" width="118" height="52" rx="5" />
            <rect x="492" y="332" width="116" height="52" rx="5" />
          </g>
          {/* planted / open ground */}
          <g fill="#D6BD99" opacity="0.20">
            <rect x="184" y="332" width="104" height="52" rx="5" />
            <rect x="528" y="128" width="80" height="52" rx="5" />
          </g>

          {/* road casings */}
          <g fill="none" stroke="#E6DED2" strokeWidth="30" strokeLinecap="round">
            <path d="M-20 200H660" />
            <path d="M320 -20V420" />
            <path d="M-20 340L660 60" />
          </g>
          {/* road surfaces */}
          <g fill="none" stroke="#FFFCF7" strokeWidth="24" strokeLinecap="round">
            <path d="M-20 200H660" />
            <path d="M320 -20V420" />
            <path d="M-20 340L660 60" />
          </g>
          {/* lane dashes */}
          <g fill="none" stroke="#B08D63" strokeWidth="1.4" strokeDasharray="9 11" opacity="0.42">
            <path d="M-20 200H660" />
            <path d="M320 -20V420" />
          </g>
          {/* side streets */}
          <g fill="none" stroke="#FFFCF7" strokeWidth="9" opacity="0.92" strokeLinecap="round">
            <path d="M-20 120H660" />
            <path d="M-20 300H660" />
            <path d="M120 -20V420" />
            <path d="M510 -20V420" />
          </g>

          {/* street labels */}
          <g className="fr-loc-street">
            <text x="42" y="190">BINHAI 15TH ROAD</text>
            <text x="430" y="172">XINGHAI STREET</text>
            <text x="42" y="112">LONGWAN DISTRICT</text>
            <text x="352" y="292">BINHAI INDUSTRIAL PARK</text>
          </g>
        </svg>

        {/* warm bronze veil — same recipe as the site's tinted photography */}
        <span className="fr-loc-veil" aria-hidden="true" />

        <span className="fr-loc-corner fr-loc-corner-tl" aria-hidden="true" />
        <span className="fr-loc-corner fr-loc-corner-tr" aria-hidden="true" />
        <span className="fr-loc-corner fr-loc-corner-bl" aria-hidden="true" />
        <span className="fr-loc-corner fr-loc-corner-br" aria-hidden="true" />

        <span className="fr-loc-stamp">WENZHOU · ZHEJIANG · CN</span>
        <span className="fr-loc-coord">27.834° N&nbsp;&nbsp;120.805° E</span>

        <div className="fr-loc-pin" aria-hidden="true">
          <span className="fr-loc-pulse" />
          <span className="fr-loc-pulse fr-loc-pulse-2" />
          <svg width="34" height="44" viewBox="0 0 34 44">
            <path
              d="M17 42S31 26 31 16A14 14 0 1 0 3 16C3 26 17 42 17 42Z"
              fill="#7E6038"
              stroke="#FFFCF7"
              strokeWidth="2.5"
            />
            <circle cx="17" cy="16" r="5.5" fill="#FFFCF7" />
          </svg>
        </div>
      </div>

      <div className="fr-loc-foot">
        <div className="fr-loc-addr">
          <span className="fr-loc-kicker">Headquarters locator</span>
          <p>{ADDRESS}</p>
          <small>Approximate position · Longwan, Wenzhou</small>
        </div>
        <a
          className="fr-loc-cta"
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the ZHENGBA headquarters in Tencent Maps"
        >
          Open in Tencent Maps
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}
