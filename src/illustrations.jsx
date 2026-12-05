/* Flat geometric SVG art for the Positivus rebuild.
   The Figma design uses simple line illustrations; these are original
   redraws in the same style — a megaphone, small service motifs, and
   starbursts. No raster images, no people. */

/** Positivus logo mark: four-point star. */
export function LogoMark({ className = "w-9 h-9" }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 1 L21.5 14.5 L35 18 L21.5 21.5 L18 35 L14.5 21.5 L1 18 L14.5 14.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Hero illustration: megaphone with sound arcs and orbiting icon bubbles. */
export function HeroArt({ className = "" }) {
  return (
    <svg viewBox="0 0 600 515" className={className} role="img" aria-label="Megaphone illustration">
      {/* sound rings */}
      <ellipse cx="330" cy="255" rx="215" ry="105" fill="none" stroke="#191A23" strokeWidth="2.5" transform="rotate(-32 330 255)" opacity="0.55" />
      <ellipse cx="330" cy="255" rx="255" ry="125" fill="none" stroke="#191A23" strokeWidth="2" transform="rotate(-32 330 255)" opacity="0.3" />
      <ellipse cx="330" cy="255" rx="175" ry="82" fill="none" stroke="#191A23" strokeWidth="2" transform="rotate(-32 330 255)" opacity="0.45" />

      {/* megaphone body */}
      <g transform="rotate(-32 300 260)">
        {/* cone */}
        <path d="M210 210 L430 130 L430 340 L210 260 Z" fill="#B9FF66" stroke="#191A23" strokeWidth="4" strokeLinejoin="round" />
        {/* mouth rim */}
        <ellipse cx="430" cy="235" rx="26" ry="105" fill="#fff" stroke="#191A23" strokeWidth="4" />
        <ellipse cx="430" cy="235" rx="12" ry="72" fill="#B9FF66" stroke="#191A23" strokeWidth="3" />
        {/* back cap */}
        <rect x="178" y="218" width="42" height="44" rx="10" fill="#191A23" />
        {/* handle */}
        <path d="M255 262 L235 350 Q232 368 250 368 L278 368 Q294 368 292 350 L285 262 Z" fill="#191A23" />
      </g>

      {/* orbiting icon bubbles */}
      <g stroke="#191A23" strokeWidth="3">
        <circle cx="492" cy="118" r="26" fill="#191A23" />
        <circle cx="152" cy="98" r="24" fill="#fff" />
        <circle cx="512" cy="330" r="24" fill="#B9FF66" />
        <circle cx="96" cy="330" r="22" fill="#191A23" />
        <circle cx="410" cy="52" r="20" fill="#fff" />
      </g>
      {/* heart */}
      <path d="M492 108 c-6-8 -20-6 -20 4 c0 8 10 14 20 20 c10-6 20-12 20-20 c0-10 -14-12 -20-4z" fill="#B9FF66" />
      {/* share */}
      <g stroke="#191A23" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <circle cx="144" cy="98" r="3" fill="#191A23" stroke="none" />
        <circle cx="160" cy="89" r="3" fill="#191A23" stroke="none" />
        <circle cx="160" cy="107" r="3" fill="#191A23" stroke="none" />
        <path d="M147 96 L157 91 M147 100 L157 105" strokeWidth="2.5" />
      </g>
      {/* play */}
      <path d="M506 322 L506 338 L522 330 Z" fill="#191A23" />
      {/* location pin */}
      <path d="M96 320 c-7 0 -12 5 -12 11 c0 8 12 19 12 19 s12-11 12-19 c0-6 -5-11 -12-11z" fill="#B9FF66" />
      <circle cx="96" cy="331" r="4" fill="#191A23" />
      {/* small star */}
      <path d="M410 40 l5 12 12 5 -12 5 -5 12 -5-12 -12-5 12-5z" fill="#B9FF66" stroke="#191A23" strokeWidth="2.5" />

      {/* stars and dots */}
      <path d="M70 180 l6 16 16 6 -16 6 -6 16 -6-16 -16-6 16-6z" fill="#191A23" />
      <path d="M540 210 l5 13 13 5 -13 5 -5 13 -5-13 -13-5 13-5z" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
      <path d="M300 470 l5 13 13 5 -13 5 -5 13 -5-13 -13-5 13-5z" fill="#191A23" />
      <circle cx="210" cy="60" r="7" fill="#B9FF66" stroke="#191A23" strokeWidth="2.5" />
      <circle cx="470" cy="430" r="6" fill="#191A23" />
      <circle cx="120" cy="440" r="5" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
    </svg>
  );
}

/** CTA starburst: black spiky star with green four-point stars. */
export function CtaArt({ className = "" }) {
  const spikes = 14;
  const pts = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 150 : 62;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${200 + r * Math.cos(a)},${170 + r * Math.sin(a)}`);
  }
  return (
    <svg viewBox="0 0 400 340" className={className} role="img" aria-label="Starburst illustration">
      <polygon points={pts.join(" ")} fill="#191A23" />
      <circle cx="200" cy="170" r="34" fill="#B9FF66" />
      <circle cx="200" cy="170" r="16" fill="#191A23" />
      <path d="M330 60 l7 19 19 7 -19 7 -7 19 -7-19 -19-7 19-7z" fill="#B9FF66" stroke="#191A23" strokeWidth="3" />
      <path d="M70 250 l6 16 16 6 -16 6 -6 16 -6-16 -16-6 16-6z" fill="#B9FF66" stroke="#191A23" strokeWidth="3" />
      <path d="M330 260 l5 13 13 5 -13 5 -5 13 -5-13 -13-5 13-5z" fill="#191A23" />
      <circle cx="60" cy="80" r="7" fill="#191A23" />
      <circle cx="360" cy="180" r="6" fill="#B9FF66" stroke="#191A23" strokeWidth="2.5" />
    </svg>
  );
}

/** Contact panel decoration: rings and stars, sits on the right edge. */
export function ContactArt({ className = "" }) {
  return (
    <svg viewBox="0 0 500 650" className={className} aria-hidden="true">
      <circle cx="330" cy="330" r="200" fill="none" stroke="#191A23" strokeWidth="2" opacity="0.25" />
      <circle cx="330" cy="330" r="150" fill="none" stroke="#191A23" strokeWidth="2" opacity="0.4" />
      <circle cx="330" cy="330" r="100" fill="none" stroke="#191A23" strokeWidth="2" opacity="0.55" />
      <path d="M330 130 l14 40 40 14 -40 14 -14 40 -14-40 -40-14 40-14z" fill="#B9FF66" stroke="#191A23" strokeWidth="3" />
      <path d="M140 420 l8 22 22 8 -22 8 -8 22 -8-22 -22-8 22-8z" fill="#191A23" />
      <path d="M430 480 l6 16 16 6 -16 6 -6 16 -6-16 -16-6 16-6z" fill="#B9FF66" stroke="#191A23" strokeWidth="2.5" />
      <circle cx="200" cy="180" r="8" fill="#191A23" />
      <circle cx="450" cy="300" r="6" fill="#B9FF66" stroke="#191A23" strokeWidth="2" />
    </svg>
  );
}

/** Small flat line motifs for the six service cards. */
export function ServiceIcon({ kind, className = "", light = false }) {
  const ink = light ? "#fff" : "#191A23";
  const s = { fill: "none", stroke: ink, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
  const common = { viewBox: "0 0 210 170", className, "aria-hidden": true };
  switch (kind) {
    case "seo":
      return (
        <svg {...common}>
          <g {...s}>
            <path d="M30 140 H180" />
            <path d="M45 140 V105 M75 140 V80 M105 140 V95 M135 140 V65" />
            <path d="M45 105 L75 80 L105 95 L135 65" stroke="#191A23" />
            <circle cx="160" cy="55" r="26" fill="#B9FF66" />
            <path d="M179 74 L196 91" strokeWidth="5" />
          </g>
        </svg>
      );
    case "ppc":
      return (
        <svg {...common}>
          <g {...s}>
            <rect x="25" y="30" width="150" height="105" rx="12" fill="#fff" />
            <path d="M25 55 H175" />
            <circle cx="42" cy="42" r="4" fill="#B9FF66" stroke="none" />
            <circle cx="58" cy="42" r="4" fill="#191A23" stroke="none" />
            <path d="M60 85 L100 85 M60 105 L130 105" />
            <circle cx="150" cy="100" r="22" fill="#B9FF66" />
            <path d="M143 88 L158 100 L150 102 L154 112 L149 114 L145 104 L138 110 Z" fill="#191A23" stroke="none" />
          </g>
        </svg>
      );
    case "social":
      return (
        <svg {...common}>
          <g {...s}>
            <rect x="55" y="45" width="100" height="80" rx="10" fill="#fff" />
            <path d="M75 80 h40 M75 98 h25" />
            <circle cx="40" cy="60" r="14" fill="#B9FF66" />
            <circle cx="170" cy="55" r="14" fill="#B9FF66" />
            <circle cx="40" cy="125" r="14" fill="#fff" />
            <circle cx="170" cy="125" r="14" fill="#fff" />
            <path d="M52 66 L58 72 M158 62 L160 70 M52 118 L60 108 M158 118 L155 108" opacity="0" />
            <path d="M53 68 L62 78 M157 68 L152 78 M53 118 L63 108 M157 118 L148 108" strokeWidth="2" />
            <path d="M92 78 l14 7 -14 7z" fill="#191A23" stroke="none" />
          </g>
        </svg>
      );
    case "email":
      return (
        <svg {...common}>
          <g {...s}>
            <rect x="35" y="45" width="140" height="90" rx="10" fill="#fff" />
            <path d="M40 55 L105 100 L170 55" />
            <path d="M40 130 L85 90 M170 130 L125 90" />
            <circle cx="150" cy="115" r="20" fill="#B9FF66" />
            <text x="150" y="122" textAnchor="middle" fontSize="20" fontWeight="700" fill="#191A23" stroke="none" fontFamily="Space Grotesk, sans-serif">@</text>
          </g>
        </svg>
      );
    case "content":
      return (
        <svg {...common}>
          <g {...s}>
            <rect x="45" y="30" width="110" height="120" rx="8" fill="#fff" transform="rotate(-6 100 90)" />
            <rect x="60" y="40" width="110" height="120" rx="8" fill="#B9FF66" transform="rotate(4 115 100)" />
            <path d="M80 75 h70 M80 95 h70 M80 115 h45" transform="rotate(4 115 100)" />
            <circle cx="150" cy="55" r="12" fill="#191A23" stroke="none" />
          </g>
        </svg>
      );
    case "analytics":
      return (
        <svg {...common}>
          <g {...s}>
            <path d="M30 140 H180" />
            <path d="M55 140 V110 M85 140 V85 M115 140 V100 M145 140 V60" />
            <path d="M45 95 L80 70 L115 82 L160 45" />
            <path d="M160 45 l-14 2 M160 45 l-2 14" />
            <circle cx="160" cy="45" r="6" fill="#B9FF66" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}
