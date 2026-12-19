import { useId } from "react";
import type { TraumaSlug } from "@/lib/trauma";

const motifs: Record<TraumaSlug, { color: string; path: string }> = {
  "post-traumatic-stress-disorder": {
    color: "#d5b58b",
    path: "M20 100 Q60 20 100 100 T180 100 M20 125 Q60 45 100 125 T180 125",
  },
  "complex-ptsd": {
    color: "#c4a5e8",
    path: "M100 20 L175 65 L150 155 L50 155 L25 65 Z M100 50 L145 80 L130 130 L70 130 L55 80 Z",
  },
  "acute-stress-disorder": {
    color: "#e8a48a",
    path: "M20 100 H65 L80 45 L105 155 L125 75 L140 100 H180",
  },
  "adjustment-disorders": {
    color: "#e2c27e",
    path: "M25 145 Q65 145 90 100 T175 55 M25 155 Q80 155 115 110 T175 85",
  },
  "dissociation-and-dissociative-responses": {
    color: "#a9c6ed",
    path: "M90 30 A70 70 0 0 0 90 170 M110 30 A70 70 0 0 1 110 170 M100 45 V155",
  },
  "dissociative-identity-disorder": {
    color: "#c3b3e8",
    path: "M35 100 Q65 35 100 100 T165 100 M35 100 Q65 165 100 100 T165 100 M100 62 V138",
  },
  "depersonalization-derealization-disorder": {
    color: "#a9c6ed",
    path: "M45 40 H155 V160 H45 Z M65 60 H135 V140 H65 Z M80 100 Q100 78 120 100 Q100 122 80 100",
  },
  "attachment-trauma": {
    color: "#9bd4c6",
    path: "M30 100 A35 35 0 1 0 100 100 A35 35 0 1 0 170 100 M65 65 Q100 20 135 65",
  },
  "nervous-system-and-trauma-responses": {
    color: "#efc18c",
    path: "M100 100 L100 25 M100 100 L175 100 M100 100 L100 175 M100 100 L25 100 M90 35 L100 25 L110 35 M165 90 L175 100 L165 110 M90 165 L100 175 L110 165 M35 90 L25 100 L35 110",
  },
  "betrayal-and-relational-trauma": {
    color: "#d6a5cb",
    path: "M25 100 L75 50 L95 85 M105 115 L125 150 L175 100 L125 50 M75 150 L25 100",
  },
};

export function TraumaArt({ slug, className }: { slug: TraumaSlug; className?: string }) {
  const id = useId();
  const { color, path } = motifs[slug];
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
          <stop stopColor={color} stopOpacity=".24" />
          <stop offset="100%" stopColor="#101522" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="#101522" />
      <rect width="200" height="200" fill={`url(#${id})`} />
      <g fill={color} opacity=".35">
        {Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            cx={((i * 47 + 13) % 193) + 3}
            cy={((i * 73 + 21) % 193) + 3}
            r={i % 5 === 0 ? 1.3 : 0.65}
          />
        ))}
      </g>
      <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="100" cy="100" r="82" opacity=".2" />
        <path d={path} />
      </g>
    </svg>
  );
}
