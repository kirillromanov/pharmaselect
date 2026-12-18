import { BrandMark } from "@/components/brand-mark";
import { PrimaryLinks } from "@/components/primary-links";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { contactNav, primaryNav } from "@/lib/routes";

type SiteHeaderFallbackProps = {
  homeLabel: string;
  wordmark: string;
  primaryLabel: string;
  contactLabel: string;
  labels: Record<(typeof primaryNav)[number]["key"], string>;
};

export function SiteHeaderFallback({
  homeLabel,
  wordmark,
  primaryLabel,
  contactLabel,
  labels,
}: SiteHeaderFallbackProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-20 max-w-page items-center gap-6 px-6">
        <Link href="/" className="flex items-center gap-3" aria-label={homeLabel}>
          <BrandMark className="size-9" />
          <span className="text-[1.05rem] font-semibold tracking-[0.14em] text-navy">
            {wordmark}
          </span>
        </Link>
        <nav aria-label={primaryLabel} className="ml-auto hidden xl:block">
          <PrimaryLinks
            labels={labels}
            currentPath={null}
            className="flex items-center gap-6"
          />
        </nav>
        <div className="ml-auto xl:ml-0">
          <Button asChild>
            <Link href={contactNav.href}>{contactLabel}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
