// A small original illustration for the 404 page — an old test-pattern TV,
// drawn flat rather than isometric so it stays crisp and hand-tunable as
// plain SVG paths/shapes, in Ravan Studio's own palette (brand gold,
// near-black, warm cream) rather than a generic stock-illustration look.
export default function NotFoundIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      xmlns="http://www.w3.org/2000/svg"
      className="notfound-illustration"
      role="img"
      aria-label="An old television showing a colour-bar test pattern and the number 404"
    >
      <defs>
        <linearGradient id="nf-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4AF00" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F4AF00" stopOpacity="0" />
        </linearGradient>
        <clipPath id="nf-screen-clip">
          <rect x="102" y="98" width="244" height="168" rx="10" />
        </clipPath>
      </defs>

      {/* ambient glow behind the set */}
      <ellipse cx="240" cy="200" rx="190" ry="170" fill="url(#nf-glow)" />

      {/* floating decoration */}
      <g className="notfound-illustration__float-a">
        <circle cx="64" cy="96" r="6" fill="#F4AF00" />
        <path d="M410 88 l0 16 M402 96 l16 0" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="notfound-illustration__float-b">
        <circle cx="424" cy="230" r="5" fill="#1E1E1E" opacity="0.25" />
        <path d="M46 260 l0 14 M39 267 l14 0" stroke="#F4AF00" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* shadow */}
      <ellipse cx="240" cy="372" rx="120" ry="14" fill="#1E1E1E" opacity="0.08" />

      {/* antenna */}
      <path d="M196 66 L150 18" stroke="#1E1E1E" strokeWidth="5" strokeLinecap="round" />
      <path d="M284 66 L330 18" stroke="#1E1E1E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="150" cy="18" r="6" fill="#1E1E1E" />
      <circle cx="330" cy="18" r="6" fill="#1E1E1E" />

      {/* TV body */}
      <rect x="70" y="64" width="360" height="264" rx="26" fill="#F6EFDE" stroke="#1E1E1E" strokeWidth="5" />
      <rect x="70" y="64" width="360" height="264" rx="26" fill="none" stroke="#1E1E1E" strokeWidth="5" />

      {/* screen bezel */}
      <rect x="98" y="94" width="252" height="176" rx="14" fill="#1E1E1E" />
      <g clipPath="url(#nf-screen-clip)">
        {/* colour bars */}
        {["#F4AF00", "#2FBF9F", "#E4572E", "#5B5F97", "#EDE3C7", "#1E1E1E"].map((color, i) => (
          <rect key={color} x={102 + i * (244 / 6)} y="98" width={244 / 6 + 1} height="168" fill={color} />
        ))}
        {/* static/noise band along the bottom, a classic "signal lost" tell */}
        <rect x="102" y="238" width="244" height="28" fill="#1E1E1E" opacity="0.85" />
        {Array.from({ length: 40 }).map((_, i) => (
          <rect
            key={i}
            x={102 + i * 6.1}
            y={238 + ((i * 7) % 20)}
            width="3"
            height={4 + ((i * 5) % 6)}
            fill="#F6EFDE"
            opacity={0.5 + ((i % 3) * 0.15)}
          />
        ))}
        {/* 404 */}
        <text
          x="224"
          y="200"
          textAnchor="middle"
          fontFamily="var(--at-ff-heading, 'DM Sans', sans-serif)"
          fontSize="56"
          fontWeight="700"
          fill="#1E1E1E"
          stroke="#F6EFDE"
          strokeWidth="6"
          paintOrder="stroke"
        >
          404
        </text>
      </g>
      <rect x="98" y="94" width="252" height="176" rx="14" fill="none" stroke="#1E1E1E" strokeWidth="5" />

      {/* right-hand control panel */}
      <line x1="366" y1="94" x2="366" y2="270" stroke="#1E1E1E" strokeWidth="3" opacity="0.35" />
      <circle cx="398" cy="130" r="20" fill="#F4AF00" stroke="#1E1E1E" strokeWidth="4" />
      <circle cx="398" cy="130" r="5" fill="#1E1E1E" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="382" y={172 + i * 12} width="32" height="5" rx="2.5" fill="#1E1E1E" opacity="0.55" />
      ))}

      {/* feet */}
      <rect x="112" y="322" width="18" height="20" rx="4" fill="#1E1E1E" />
      <rect x="350" y="322" width="18" height="20" rx="4" fill="#1E1E1E" />
    </svg>
  );
}
