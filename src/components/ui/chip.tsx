import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const chipVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold leading-5 text-navy",
  {
    variants: {
      tone: {
        area: "border-line bg-mint",
        atc: "border-teal bg-white",
      },
    },
    defaultVariants: {
      tone: "area",
    },
  },
);

function Chip({
  className,
  tone,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof chipVariants>) {
  return (
    <span
      data-slot="chip"
      className={cn(chipVariants({ tone, className }))}
      {...props}
    />
  );
}

export { Chip, chipVariants };
