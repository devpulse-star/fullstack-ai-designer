interface SakuraBlossomProps {
  size?: number;
  filled?: boolean;
  className?: string;
}

/**
 * Reusable 5-petal cherry blossom SVG.
 * Used for cursor trail and rating "stars".
 */
const SakuraBlossom = ({ size = 14, filled = true, className }: SakuraBlossomProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id={`sakura-grad-${filled ? "f" : "e"}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="hsl(345, 80%, 96%)" />
        <stop offset="60%" stopColor="hsl(345, 70%, 82%)" />
        <stop offset="100%" stopColor="hsl(345, 55%, 70%)" />
      </radialGradient>
    </defs>
    <g transform="translate(12 12)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          d="M0,-2 C2.4,-9 5.5,-9.5 4.2,-3.5 C7.8,-3.5 7.8,1 3.5,1.2 C5,5 0,5.5 0,2 C0,5.5 -5,5 -3.5,1.2 C-7.8,1 -7.8,-3.5 -4.2,-3.5 C-5.5,-9.5 -2.4,-9 0,-2 Z"
          transform={`rotate(${angle})`}
          fill={filled ? `url(#sakura-grad-${filled ? "f" : "e"})` : "hsla(345, 30%, 75%, 0.18)"}
          stroke={filled ? "hsl(345, 60%, 65%)" : "hsla(345, 30%, 70%, 0.4)"}
          strokeWidth="0.4"
          strokeLinejoin="round"
          // Each petal is one of 5 small teardrops; we draw a single petal then rotate
          d-original=""
        />
      ))}
      {/* Simpler approach: 5 ellipse petals */}
    </g>
    {/* Override: cleaner 5-petal flower built from ellipses */}
    <g transform="translate(12 12)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={`p-${angle}`}
          cx="0"
          cy="-5.5"
          rx="3.2"
          ry="4.8"
          transform={`rotate(${angle})`}
          fill={filled ? `url(#sakura-grad-${filled ? "f" : "e"})` : "hsla(345, 30%, 80%, 0.2)"}
          stroke={filled ? "hsl(345, 55%, 68%)" : "hsla(345, 30%, 70%, 0.45)"}
          strokeWidth="0.5"
        />
      ))}
      <circle r="1.4" fill={filled ? "hsl(48, 95%, 65%)" : "hsla(345, 30%, 70%, 0.3)"} />
    </g>
  </svg>
);

export default SakuraBlossom;
