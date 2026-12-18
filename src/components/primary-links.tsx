import { Link } from "@/i18n/navigation";
import { isCurrentPath, primaryNav } from "@/lib/routes";
import { cn } from "cn";

type PrimaryLinksProps = {
  labels: Record<(typeof primaryNav)[number]["key"], string>;
  currentPath: string | null;
  className?: string;
  linkClassName?: string;
};

export function PrimaryLinks({
  labels,
  currentPath,
  className,
  linkClassName,
}: PrimaryLinksProps) {
  return (
    <ul className={className}>
      {primaryNav.map((item) => {
        const current =
          currentPath !== null && isCurrentPath(currentPath, item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn("nav-link", linkClassName)}
            >
              {labels[item.key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
