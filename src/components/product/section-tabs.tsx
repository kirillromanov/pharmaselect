"use client";

import { useEffect, useState } from "react";

export type SectionTab = {
  id: string;
  label: string;
};

type SectionTabsProps = {
  label: string;
  items: readonly SectionTab[];
};

export function SectionTabs({ label, items }: SectionTabsProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const itemKey = items.map((item) => item.id).join("|");

  useEffect(() => {
    const elements = items.flatMap((item) => {
      const element = document.getElementById(item.id);
      return element ? [element] : [];
    });

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;

        if (id) {
          setActive(id);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [itemKey, items]);

  return (
    <nav
      aria-label={label}
      className="sticky top-20 z-30 border-y border-line bg-cloud/95 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-page gap-2 overflow-x-auto px-6 py-3">
        {items.map((item) => {
          const current = item.id === active;

          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                onClick={() => setActive(item.id)}
                className={
                  current
                    ? "inline-flex rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white no-underline"
                    : "inline-flex rounded-full px-4 py-2 text-sm font-semibold text-navy no-underline transition-colors hover:bg-mint"
                }
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
