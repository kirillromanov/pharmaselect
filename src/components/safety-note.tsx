import type { ReactNode } from "react";
import { cn } from "cn";

type SafetyNoteProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function SafetyNote({ title, children, className }: SafetyNoteProps) {
  return (
    <aside
      role="note"
      className={cn(
        "w-full rounded-card border border-line bg-safety px-6 py-6 text-navy",
        className,
      )}
    >
      <p className="inline-flex rounded-full bg-amber px-3 py-1 text-sm font-semibold text-navy">
        {title}
      </p>
      <div className="mt-4 text-body">{children}</div>
    </aside>
  );
}
