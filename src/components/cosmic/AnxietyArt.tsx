import { useId, type ReactNode } from "react";

const palettes: Record<string, [string, string, string]> = {
  "generalized-anxiety-disorder": ["#10152c", "#7764b8", "#b6a3e8"],
  "panic-disorder": ["#251019", "#b85a45", "#f0b57a"],
  "social-anxiety-disorder": ["#171326", "#865d9e", "#d8b5df"],
  agoraphobia: ["#081c27", "#357d91", "#9dd0d5"],
  "specific-phobias": ["#201809", "#ad8138", "#e7c778"],
  "separation-anxiety-disorder": ["#101c23", "#498d83", "#d0c68c"],
  "selective-mutism": ["#101525", "#536a9f", "#a8b9df"],
  "substance-medication-induced-anxiety": ["#211323", "#a75e89", "#d6a5cb"],
  "anxiety-due-to-medical-condition": ["#0b2020", "#3d9b94", "#a4ded2"],
  "obsessive-compulsive-disorder": ["#191629", "#7868aa", "#c5b9eb"],
  "post-traumatic-stress-disorder": ["#14202c", "#526f9c", "#d5b58b"],
};

export function AnxietyArt({ slug, className }: { slug: string; className?: string }) {
  const id = useId();
  const [bg, mid, light] = palettes[slug] ?? palettes["generalized-anxiety-disorder"]!;
  const motifs: Record<string, ReactNode> = {
    "generalized-anxiety-disorder": (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx="100"
            cy="100"
            rx={24 + i * 13}
            ry={14 + i * 7}
            transform={`rotate(${i * 28} 100 100)`}
          />
        ))}
      </>
    ),
    "panic-disorder": (
      <>
        {[18, 34, 53, 76].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} />
        ))}
        <path d="M28 100 H75 L88 70 L103 130 L116 100 H172" />
      </>
    ),
    "social-anxiety-disorder": (
      <>
        <path d="M25 50 L100 115 L175 50 M25 150 L100 85 L175 150" />
        <circle cx="100" cy="100" r="25" />
        {[35, 165].map((x) => (
          <circle key={x} cx={x} cy="100" r="12" />
        ))}
      </>
    ),
    agoraphobia: (
      <>
        {[24, 42, 62].map((r) => (
          <rect key={r} x={100 - r} y={100 - r} width={2 * r} height={2 * r} rx="12" />
        ))}
        <path d="M100 100 L175 175" />
      </>
    ),
    "specific-phobias": (
      <>
        <circle cx="100" cy="100" r="65" />
        <path d="M100 35 L165 100 L100 165 L35 100 Z" />
        <circle cx="100" cy="100" r="12" />
      </>
    ),
    "separation-anxiety-disorder": (
      <>
        <circle cx="62" cy="100" r="31" />
        <circle cx="138" cy="100" r="31" />
        <path strokeDasharray="4 5" d="M62 100 Q100 55 138 100" />
      </>
    ),
    "selective-mutism": (
      <>
        <path d="M25 100 Q45 55 65 100 T105 100 M125 100 H175" />
        <circle cx="115" cy="100" r="5" />
        {[20, 35].map((r) => (
          <circle key={r} cx="115" cy="100" r={r} opacity=".35" />
        ))}
      </>
    ),
    "substance-medication-induced-anxiety": (
      <>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={48 + i * 34} cy={i % 2 ? 120 : 80} r="18" />
        ))}
        <path d="M48 80 L82 120 L116 80 L150 120" />
      </>
    ),
    "anxiety-due-to-medical-condition": (
      <>
        <circle cx="100" cy="100" r="64" />
        <path d="M25 100 H62 L76 75 L91 125 L108 60 L125 100 H175" />
      </>
    ),
    "obsessive-compulsive-disorder": (
      <>
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx="100"
            cy="100"
            rx="65"
            ry="28"
            transform={`rotate(${i * 45} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="9" />
      </>
    ),
    "post-traumatic-stress-disorder": (
      <>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M30 ${65 + i * 35} Q65 ${15 + i * 35} 100 ${65 + i * 35} T170 ${65 + i * 35}`}
          />
        ))}
        <circle cx="100" cy="100" r="55" opacity=".35" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id}>
          <stop stopColor={mid} stopOpacity=".55" />
          <stop offset="100%" stopColor={bg} />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={bg} />
      <rect width="200" height="200" fill={`url(#${id})`} />
      <g fill={light} opacity=".35">
        {Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            cx={((i * 47 + 13) % 193) + 3}
            cy={((i * 73 + 21) % 193) + 3}
            r={i % 5 === 0 ? 1.3 : 0.65}
          />
        ))}
      </g>
      <g
        fill="none"
        stroke={light}
        strokeWidth="1.4"
        opacity=".8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {motifs[slug]}
      </g>
    </svg>
  );
}
