import { palette } from "@/lib/tokens";

type BrandMarkProps = {
  className?: string;
  variant?: "light" | "dark";
};

export function BrandMark({ className, variant = "light" }: BrandMarkProps) {
  const tile = variant === "dark" ? palette.aqua : palette.teal;
  const left = variant === "dark" ? palette.navy : palette.aqua;
  const right = palette.mint;

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="10" fill={tile} />
      <circle cx="13" cy="16" r="6" fill={left} />
      <circle cx="20" cy="16" r="6" fill={right} />
    </svg>
  );
}
