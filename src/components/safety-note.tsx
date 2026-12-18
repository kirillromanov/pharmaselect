import type { ReactNode } from "react";

type SafetyNoteProps = {
  title: string;
  children: ReactNode;
};

export function SafetyNote({ title, children }: SafetyNoteProps) {
  return (
    <aside
      role="note"
      className="rounded-card border border-line bg-safety px-5 py-5 text-navy sm:px-6"
    >
      <p className="inline-flex rounded-full bg-amber px-3 py-1 text-sm font-semibold text-navy">
        {title}
      </p>
      <div className="mt-4 text-body">{children}</div>
    </aside>
  );
}
