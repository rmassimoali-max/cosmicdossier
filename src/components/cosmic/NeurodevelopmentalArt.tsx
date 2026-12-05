import { useId } from "react";
import type { NeurodevelopmentalSlug } from "@/lib/neurodevelopmental";

const motifs: Record<NeurodevelopmentalSlug, { color: string; path: string }> = {
  adhd: {
    color: "#d5b58b",
    path: "M20 100 Q60 20 100 100 T180 100 M20 125 Q60 45 100 125 T180 125",
  },
  "autism-spectrum-disorder": {
    color: "#c4a5e8",
    path: "M100 20 L175 65 L150 155 L50 155 L25 65 Z M100 50 L145 80 L130 130 L70 130 L55 80 Z",
  },
  "tic-disorders-and-tourette-syndrome": {
    color: "#e8a48a",
    path: "M20 100 H65 L80 45 L105 155 L125 75 L140 100 H180",
  },
  "specific-learning-disorders": {
    color: "#e2c27e",
    path: "M25 145 Q65 145 90 100 T175 55 M25 155 Q80 155 115 110 T175 85",
  },
  "communication-and-motor-disorders": {
    color: "#a9c6ed",
    path: "M90 30 A70 70 0 0 0 90 170 M110 30 A70 70 0 0 1 110 170 M100 45 V155",
  },
  "audhd-co-occurring-autism-and-adhd": {
    color: "#9bd4c6",
    path: "M30 100 A35 35 0 1 0 100 100 A35 35 0 1 0 170 100 M65 65 Q100 20 135 65",
  },
  "masking-and-neurodivergent-burnout": {
    color: "#efc18c",
    path: "M100 100 L100 25 M100 100 L175 100 M100 100 L100 175 M100 100 L25 100 M90 35 L100 25 L110 35 M165 90 L175 100 L165 110 M90 165 L100 175 L110 165 M35 90 L25 100 L35 110",
  },
  "sensory-processing-and-executive-functioning": {
    color: "#d6a5cb",
    path: "M25 100 L75 50 L95 85 M105 115 L125 150 L175 100 L125 50 M75 150 L25 100",
  },
};

export function NeurodevelopmentalArt({
  slug,
  className,
}: {
  slug: NeurodevelopmentalSlug;
  className?: string;
}) {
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
