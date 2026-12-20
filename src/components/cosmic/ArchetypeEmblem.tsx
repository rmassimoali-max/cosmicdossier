import type { ReactNode } from "react";
import type { ArchetypeId } from "@/lib/archetypes";

type ArchetypeEmblemProps = {
  archetype: ArchetypeId;
  variant: "sigil" | "medallion";
  className?: string;
};

const sigils: Record<ArchetypeId, ReactNode> = {
  strategist: (
    <>
      <path d="M28 60 L60 35 L92 60 Z M34 64 H86 M38 67 V85 M82 67 V85 M29 86 H91 M34 92 H86" />
      <circle cx="60" cy="48" r="4" />
      <path d="M58 52 L45 81 M62 52 L75 81 M50 71 H70 M60 38 V32" />
    </>
  ),
  empath: (
    <>
      <path d="M60 28 C35 22 24 48 39 64 C47 73 60 73 70 64 C49 65 43 43 60 28 Z" />
      <path d="M60 28 C85 22 96 48 81 64 C73 73 60 73 50 64 C71 65 77 43 60 28 Z" />
      <path d="M28 77 Q60 92 92 77 M39 87 Q60 98 81 87 M50 96 Q60 100 70 96" />
      <circle cx="60" cy="53" r="2" fill="#C8A45D" />
    </>
  ),
  firestarter: (
    <>
      <path d="M60 26 L98 92 H22 Z M34 86 H86" />
      <path d="M60 78 L45 67 L58 40 L64 57 L73 51 L77 68 Z M60 78 L60 60 L68 69 Z" />
      <path d="M60 17 V23 M45 32 L41 27 M75 32 L79 27" />
      <circle cx="60" cy="34" r="1.5" fill="#C8A45D" />
    </>
  ),
  warden: (
    <>
      <path d="M60 28 L86 38 V63 Q86 85 60 96 Q34 85 34 63 V38 Z M40 42 L60 34 L80 42 V63 Q80 79 60 89 Q40 79 40 63 Z" />
      <path d="M60 34 V89 M43 54 H77 M60 44 L64 53 L73 57 L64 61 L60 70 L56 61 L47 57 L56 53 Z" />
      <circle cx="60" cy="76" r="2" fill="#C8A45D" />
    </>
  ),
  maverick: (
    <>
      <path d="M75 23 L38 64 H59 L46 97 L83 52 H62 Z" />
      <path d="M75 23 L60 53 M46 97 L63 67 M25 43 L36 38 M84 81 L94 75 M26 81 L35 77 M89 33 L97 28" />
      <circle cx="32" cy="26" r="2" fill="#C8A45D" />
      <circle cx="88" cy="94" r="2" fill="#C8A45D" />
    </>
  ),
  observer: (
    <>
      <path d="M60 14 L106 60 L60 106 L14 60 Z" strokeOpacity="0.75" />
      <path d="M24 60 Q60 30 96 60 Q60 90 24 60 Z" />
      <circle cx="60" cy="60" r="13" />
      <circle cx="60" cy="60" r="3.5" fill="#C8A45D" />
    </>
  ),
  harmonizer: (
    <>
      <circle cx="46" cy="60" r="27" />
      <circle cx="74" cy="60" r="27" />
      <path d="M17 60 H103 M60 37 V83" strokeOpacity="0.65" />
      <path d="M60 48 L66 60 L60 72 L54 60 Z" />
      <circle cx="60" cy="60" r="2" fill="#C8A45D" />
    </>
  ),
  visionary: (
    <>
      <path d="M60 18 L66 49 L87 33 L71 54 L102 60 L71 66 L87 87 L66 71 L60 102 L54 71 L33 87 L49 66 L18 60 L49 54 L33 33 L54 49 Z" />
      <path d="M60 18 V102 M18 60 H102" strokeOpacity="0.65" />
      <circle cx="60" cy="60" r="7" />
      <circle cx="60" cy="60" r="2" fill="#C8A45D" />
    </>
  ),
};

const medallions: Record<ArchetypeId, ReactNode> = {
  strategist: (
    <>
      <path d="M58 94 L100 65 L142 94 Z M63 98 H137 M65 123 H135 M60 127 H140" />
      <path d="M70 102 V120 M76 102 V120 M124 102 V120 M130 102 V120 M66 102 H80 M120 102 H134" />
      <circle cx="100" cy="80" r="4" />
      <path d="M98 84 L84 119 M102 84 L116 119 M89 108 H111 M100 94 V130 L95 135 L100 144 L105 135 L100 130" />
      <path
        d="M72 90 L100 71 L128 90 M67 125 H133 M86 116 L90 106 M110 106 L114 116"
        strokeWidth="0.65"
      />
    </>
  ),
  empath: (
    <>
      <path d="M100 66 C68 54 53 91 78 107 C86 112 94 110 100 105 C77 105 75 77 100 66 Z M100 66 C132 54 147 91 122 107 C114 112 106 110 100 105 C123 105 125 77 100 66 Z" />
      <path d="M78 109 Q100 130 122 109 M100 118 V131 M88 136 H112" />
      <path
        d="M65 119 Q81 128 100 119 Q119 128 135 119 M61 128 Q80 137 100 128 Q120 137 139 128 M72 137 Q86 144 100 137 Q114 144 128 137"
        strokeWidth="0.75"
      />
      <path d="M100 77 L104 88 L100 94 L96 88 Z M69 109 L72 115 L69 118 L66 115 Z M131 109 L134 115 L131 118 L128 115 Z" />
    </>
  ),
  firestarter: (
    <>
      <path d="M100 62 L140 134 H60 Z M68 130 H132" />
      <path d="M100 124 C76 117 78 104 91 88 L88 105 Q105 94 100 74 Q119 89 117 104 L124 96 Q135 116 100 124 Z" />
      <path d="M100 124 Q87 112 100 100 Q101 111 110 109 Q112 119 100 124 Z" />
      <path
        d="M100 70 V56 M91 69 L86 61 M109 69 L114 61 M76 95 L68 89 M124 95 L132 89"
        strokeWidth="0.75"
      />
      <circle cx="79" cy="79" r="1.5" fill="#C8A45D" />
      <circle cx="121" cy="79" r="1.5" fill="#C8A45D" />
      <path d="M82 133 H118 M91 138 H109" strokeWidth="0.65" />
    </>
  ),
  warden: (
    <>
      <path d="M100 63 L127 76 V104 Q127 128 100 141 Q73 128 73 104 V76 Z M100 69 L121 80 V103 Q121 122 100 135 Q79 122 79 103 V80 Z" />
      <path d="M87 117 V91 H91 V84 H97 V91 H103 V84 H109 V91 H113 V117 Z M84 117 H116 M91 97 H109 M91 102 H109" />
      <path d="M100 103 L104 110 L100 113 L96 110 Z M100 113 V121" />
      <path
        d="M72 131 Q56 115 65 87 M128 131 Q144 115 135 87 M65 96 Q56 90 57 83 Q64 87 65 96 Z M65 108 Q55 104 54 96 Q63 99 65 108 Z M69 121 Q58 118 57 111 Q66 112 69 121 Z M135 96 Q144 90 143 83 Q136 87 135 96 Z M135 108 Q145 104 146 96 Q137 99 135 108 Z M131 121 Q142 118 143 111 Q134 112 131 121 Z"
        strokeWidth="0.7"
      />
    </>
  ),
  maverick: (
    <>
      <path d="M110 65 A38 38 0 0 0 65 108 M90 135 A38 38 0 0 0 135 92" strokeWidth="1" />
      <path d="M114 62 L76 104 H98 L87 141 L127 94 H105 Z" />
      <path d="M114 62 L98 95 M87 141 L105 108" strokeWidth="0.65" />
      <path
        d="M60 96 Q53 87 65 84 Q68 74 79 78 M121 125 Q135 131 141 120 Q150 121 149 110 M58 73 L71 69 M129 71 L143 62 M57 129 L70 122 M133 134 L145 126"
        strokeWidth="0.75"
      />
      <path d="M74 67 L78 63 M120 139 L125 143 M59 112 H66 M137 88 H144" />
    </>
  ),
  observer: (
    <>
      <path d="M100 58 L142 100 L100 142 L58 100 Z" strokeOpacity="0.65" />
      <path d="M56 100 Q100 66 144 100 Q100 134 56 100 Z" />
      <circle cx="100" cy="100" r="15" />
      <circle cx="100" cy="100" r="11" strokeWidth="0.65" strokeDasharray="1 2" />
      <circle cx="100" cy="100" r="5" fill="#C8A45D" />
      <path
        d="M100 58 V73 M100 127 V142 M60 100 H68 M132 100 H140 M78 78 L84 84 M122 78 L116 84 M78 122 L84 116 M122 122 L116 116"
        strokeWidth="0.75"
      />
      <path d="M100 76 L102 80 L100 84 L98 80 Z M100 116 L102 120 L100 124 L98 120 Z" />
    </>
  ),
  harmonizer: (
    <>
      <path d="M100 62 L104 71 L113 75 L104 79 L100 88 L96 79 L87 75 L96 71 Z M100 88 V134 M82 140 H118 M90 134 H110" />
      <circle cx="87" cy="104" r="25" strokeWidth="0.9" />
      <circle cx="113" cy="104" r="25" strokeWidth="0.9" />
      <path d="M64 91 H136 M76 91 L64 115 H88 Z M124 91 L112 115 H136 Z M64 115 Q76 130 88 115 M112 115 Q124 130 136 115" />
      <path d="M70 111 H82 M118 111 H130 M100 94 V124" strokeWidth="0.65" />
    </>
  ),
  visionary: (
    <>
      <path d="M100 58 L106 89 L128 72 L111 94 L142 100 L111 106 L128 128 L106 111 L100 142 L94 111 L72 128 L89 106 L58 100 L89 94 L72 72 L94 89 Z" />
      <circle cx="100" cy="100" r="25" strokeWidth="0.75" />
      <path
        d="M100 58 V142 M58 100 H142 M72 72 L128 128 M128 72 L72 128"
        strokeWidth="0.6"
        strokeOpacity="0.65"
      />
      <circle cx="100" cy="100" r="6" />
      <circle cx="100" cy="100" r="2" fill="#C8A45D" />
      <path
        d="M64 141 L78 129 L90 141 M110 141 L122 129 L136 141 M58 145 H142"
        strokeWidth="0.75"
      />
      <circle cx="81" cy="64" r="1.25" fill="#C8A45D" />
      <circle cx="119" cy="64" r="1.25" fill="#C8A45D" />
    </>
  ),
};

function SigilFrame({ fractured }: { fractured: boolean }) {
  return (
    <>
      {fractured ? (
        <path
          d="M24 31 A46 46 0 0 1 73 16 M94 29 A46 46 0 0 1 98 86 M79 102 A46 46 0 0 1 45 103 M25 90 A46 46 0 0 1 15 50"
          strokeOpacity="0.45"
        />
      ) : (
        <circle cx="60" cy="60" r="46" strokeOpacity="0.45" />
      )}
      <path d="M60 6 V22 M60 98 V114 M6 60 H18 M102 60 H114" />
      <circle cx="60" cy="14" r="1.7" fill="#C8A45D" />
      <circle cx="60" cy="106" r="1.7" fill="#C8A45D" />
    </>
  );
}

function MedallionFrame() {
  return (
    <>
      <path d="M20 220 L20 95 A80 80 0 0 1 180 95 L180 220 Z" strokeWidth="1.75" />
      <path
        d="M27 213 L27 95 A73 73 0 0 1 173 95 L173 213 Z"
        strokeWidth="0.85"
        strokeOpacity="0.6"
      />
      <g strokeWidth="0.75" strokeOpacity="0.55">
        <path d="M100 32 V52 M65 42 L75 58 M135 42 L125 58 M42 66 L58 76 M158 66 L142 76 M42 134 L58 124 M158 134 L142 124" />
        <path
          d="M80 36 L86 54 M120 36 L114 54 M47 53 L61 67 M153 53 L139 67 M50 147 L67 135 M150 147 L133 135"
          strokeOpacity="0.75"
        />
      </g>
      <circle cx="100" cy="100" r="48" strokeWidth="1.25" />
      <circle cx="100" cy="100" r="42" strokeWidth="0.75" strokeDasharray="2 3" />
      <path
        d="M46 92 A10 10 0 1 0 46 108 A7 7 0 1 1 46 92 Z M154 92 A10 10 0 1 1 154 108 A7 7 0 1 0 154 92 Z"
        strokeWidth="1"
      />
      <path d="M20 185 H180 M40 198 H160 M55 205 H145" strokeWidth="0.85" strokeOpacity="0.6" />
      <path
        d="M100 158 L103 165 H110 L104 169 L106 176 L100 172 L94 176 L96 169 L90 165 H97 Z"
        strokeWidth="0.9"
      />
      <circle cx="65" cy="167" r="1.5" fill="#C8A45D" />
      <circle cx="135" cy="167" r="1.5" fill="#C8A45D" />
      <path
        d="M37 190 L42 194 L37 198 L32 194 Z M163 190 L168 194 L163 198 L158 194 Z"
        strokeWidth="0.65"
        strokeOpacity="0.7"
      />
    </>
  );
}

export function ArchetypeEmblem({ archetype, variant, className }: ArchetypeEmblemProps) {
  const sigil = variant === "sigil";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={sigil ? "0 0 120 120" : "0 0 200 240"}
      fill="none"
      stroke="#C8A45D"
      strokeWidth={sigil ? 1.5 : 1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      data-archetype-emblem={archetype}
      data-emblem-variant={variant}
    >
      {sigil ? (
        <>
          <SigilFrame fractured={archetype === "maverick"} />
          {sigils[archetype]}
        </>
      ) : (
        <>
          <MedallionFrame />
          {medallions[archetype]}
        </>
      )}
    </svg>
  );
}
