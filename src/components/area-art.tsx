import type { SVGProps } from "react";
import type { TherapeuticAreaSlug } from "@/lib/areas";
import { palette } from "@/lib/tokens";

type ArtProps = SVGProps<SVGSVGElement>;

const artClass = "h-full w-full";

function OphthalmologyArt(props: ArtProps) {
  return (
    <svg viewBox="0 0 640 240" aria-hidden="true" focusable="false" {...props}>
      <rect width="640" height="240" fill={palette.navy} />
      <circle cx="156" cy="120" r="74" fill="none" stroke={palette.aqua} strokeWidth="16" />
      <circle cx="248" cy="86" r="46" fill={palette.teal} />
      <circle cx="430" cy="148" r="62" fill="none" stroke={palette.mint} strokeWidth="14" />
      <circle cx="498" cy="78" r="22" fill={palette.aqua} />
      <path
        d="M48 188 H300"
        fill="none"
        stroke={palette.aqua}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RheumatologyArt(props: ArtProps) {
  return (
    <svg viewBox="0 0 640 240" aria-hidden="true" focusable="false" {...props}>
      <rect width="640" height="240" fill={palette.navy} />
      <rect x="72" y="46" width="496" height="22" rx="11" fill={palette.teal} />
      <rect x="72" y="108" width="420" height="22" rx="11" fill={palette.aqua} />
      <rect x="148" y="170" width="420" height="22" rx="11" fill={palette.mint} />
      <rect x="168" y="28" width="22" height="184" rx="11" fill={palette.aqua} />
      <rect x="392" y="28" width="22" height="184" rx="11" fill={palette.teal} />
      <circle cx="179" cy="119" r="9" fill={palette.mint} />
      <circle cx="403" cy="57" r="9" fill={palette.cloud} />
      <circle cx="403" cy="181" r="9" fill={palette.aqua} />
    </svg>
  );
}

function NeurologyArt(props: ArtProps) {
  return (
    <svg viewBox="0 0 640 240" aria-hidden="true" focusable="false" {...props}>
      <rect width="640" height="240" fill={palette.navy} />
      <path
        d="M36 64 C 140 64, 180 112, 300 112 S 470 64, 604 64"
        fill="none"
        stroke={palette.aqua}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M36 120 C 150 120, 210 168, 330 168 S 490 112, 604 120"
        fill="none"
        stroke={palette.teal}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M36 176 C 130 176, 200 142, 320 142 S 500 188, 604 176"
        fill="none"
        stroke={palette.mint}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <circle cx="300" cy="112" r="8" fill={palette.aqua} />
      <circle cx="330" cy="168" r="8" fill={palette.cloud} />
      <circle cx="320" cy="142" r="8" fill={palette.mint} />
    </svg>
  );
}

function OphthalmologyIcon(props: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...props}>
      <circle cx="16" cy="24" r="10" fill="none" stroke={palette.teal} strokeWidth="3" />
      <circle cx="28" cy="18" r="7" fill={palette.aqua} />
      <circle cx="34" cy="32" r="8" fill="none" stroke={palette.navy} strokeWidth="3" />
    </svg>
  );
}

function RheumatologyIcon(props: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...props}>
      <rect x="6" y="10" width="36" height="5" rx="2.5" fill={palette.teal} />
      <rect x="6" y="22" width="28" height="5" rx="2.5" fill={palette.aqua} />
      <rect x="14" y="34" width="28" height="5" rx="2.5" fill={palette.navy} />
      <rect x="14" y="8" width="5" height="32" rx="2.5" fill={palette.navy} />
      <rect x="30" y="8" width="5" height="32" rx="2.5" fill={palette.teal} />
    </svg>
  );
}

function NeurologyIcon(props: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M4 14 C 12 14, 16 22, 24 22 S 36 14, 44 14"
        fill="none"
        stroke={palette.teal}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M4 24 C 14 24, 18 32, 26 32 S 38 22, 44 24"
        fill="none"
        stroke={palette.aqua}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M4 34 C 12 34, 18 28, 26 28 S 38 36, 44 34"
        fill="none"
        stroke={palette.navy}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const illustrations = {
  ophthalmology: OphthalmologyArt,
  rheumatology: RheumatologyArt,
  neurology: NeurologyArt,
} as const;

const icons = {
  ophthalmology: OphthalmologyIcon,
  rheumatology: RheumatologyIcon,
  neurology: NeurologyIcon,
} as const;

export function AreaIllustration({
  area,
  className,
}: {
  area: TherapeuticAreaSlug;
  className?: string;
}) {
  const Art = illustrations[area];

  return <Art className={className ?? artClass} />;
}

export function AreaIcon({
  area,
  className,
}: {
  area: TherapeuticAreaSlug;
  className?: string;
}) {
  const Icon = icons[area];

  return <Icon className={className ?? "size-12"} />;
}
