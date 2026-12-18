import { Handshake, Landmark, Stethoscope, UserRound, ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { homeRoles, type HomeRoleKey } from "@/lib/home";

const roleIcons: Record<HomeRoleKey, typeof Stethoscope> = {
  professionals: Stethoscope,
  patients: UserRound,
  authorities: Landmark,
  partners: Handshake,
};

export async function RoleSelector() {
  const t = await getTranslations("home.roles");

  return (
    <section aria-labelledby="home-roles-title" className="mx-auto max-w-page px-6 pb-16 sm:pb-24">
      <div className="max-w-2xl">
        <h2
          id="home-roles-title"
          className="text-balance text-[2rem] font-bold leading-headline text-navy sm:text-[2.5rem]"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-body text-navy">{t("intro")}</p>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {homeRoles.map((role) => {
          const Icon = roleIcons[role.key];

          return (
            <li key={role.key}>
              <Link
                href={role.href}
                className="home-card flex h-full flex-col rounded-card border border-line bg-white p-6 no-underline"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-mint text-navy">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold leading-snug text-navy">
                  {t(`${role.key}.title`)}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-navy">
                  {t(`${role.key}.body`)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-teal">
                  {t(`${role.key}.link`)}
                  <ArrowRight aria-hidden="true" className="home-arrow size-4" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
