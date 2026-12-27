"use client";

import {
  BookOpen,
  CalendarDays,
  CircleUserRound,
  History,
  Plus,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ROUTES } from "@/config/app";

type Item = { href: string; label: string; icon: LucideIcon; isCurrent: (path: string) => boolean };

const startsWith = (href: string) => (path: string) => path.startsWith(href);

const ITEMS: Item[] = [
  {
    href: ROUTES.dashboard,
    label: "Hoje",
    icon: CalendarDays,
    isCurrent: (path) => path === ROUTES.dashboard,
  },
  {
    href: ROUTES.injections,
    label: "Histórico",
    icon: History,
    isCurrent: (path) => path.startsWith(ROUTES.injections) && path !== ROUTES.newInjection,
  },
  {
    href: ROUTES.newInjection,
    label: "Registrar",
    icon: Plus,
    isCurrent: startsWith(ROUTES.newInjection),
  },
  { href: ROUTES.guide, label: "Bula", icon: BookOpen, isCurrent: startsWith(ROUTES.guide) },
  {
    href: ROUTES.account,
    label: "Conta",
    icon: CircleUserRound,
    isCurrent: (path) =>
      [ROUTES.account, ROUTES.treatment, ROUTES.myData, ROUTES.security].some((href) =>
        path.startsWith(href),
      ),
  },
];

const WITHOUT_NAV: string[] = [ROUTES.onboarding, ROUTES.tour];

/** Fixed at the bottom on phones, below the header on larger screens. Hidden during the presentation and until there is consent. */
export function RecordsNav() {
  const path = usePathname();
  // The mark moves on the tap, before the next page arrives, so the person knows it worked.
  const [tap, setTap] = useState<{ path: string; index: number } | null>(null);
  if (tap && tap.path !== path) setTap(null);
  if (!path.startsWith(ROUTES.dashboard) || WITHOUT_NAV.includes(path)) return null;
  const marked = tap?.index ?? ITEMS.findIndex(({ isCurrent }) => isCurrent(path));

  return (
    <nav
      aria-label="Seus registros"
      data-bottom-bar
      className="fixed inset-x-0 bottom-0 z-[5] border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:static md:border-t-0 md:bg-deep md:on-deep"
    >
      <div className="relative mx-auto max-w-2xl px-1 md:px-5">
        {marked >= 0 && (
          <div aria-hidden="true" className="absolute inset-x-1 top-2.5 md:inset-x-5 md:top-1.5">
            <div
              style={{ translate: `${marked * 100}%` }}
              className="flex w-1/5 justify-center transition-[translate] duration-300 ease-out md:px-1"
            >
              <div className="h-8 w-[min(3.25rem,88%)] rounded-xl bg-primary-soft md:h-11 md:w-full md:bg-deep-panel" />
            </div>
          </div>
        )}
        <ul className="relative grid grid-cols-5">
          {ITEMS.map(({ href, label, icon: Icon, isCurrent }, index) => {
            const isAction = href === ROUTES.newInjection;
            return (
              <li key={href}>
                <Link
                  href={href}
                  onNavigate={() => setTap({ path, index })}
                  aria-current={isCurrent(path) ? "page" : undefined}
                  data-marked={index === marked || undefined}
                  className="group flex min-h-18 min-w-0 flex-col items-center justify-center gap-1 font-display text-[min(0.875rem,4.2vw)] text-muted -outline-offset-3 transition-colors duration-150 hover:text-foreground data-marked:font-semibold data-marked:text-foreground md:min-h-14 md:flex-row md:gap-2 md:text-base md:text-deep-text md:hover:text-surface md:data-marked:text-surface"
                >
                  <span
                    className={`inline-flex h-8 w-[min(3.25rem,88%)] items-center justify-center rounded-xl transition-[background-color,scale] duration-150 group-active:scale-90 md:w-auto ${
                      isAction
                        ? "bg-primary text-surface group-hover:bg-primary-hover md:bg-accent md:px-1.5 md:text-foreground md:group-hover:bg-accent-hover"
                        : ""
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={isAction ? 2.25 : 1.75}
                      className="size-6 shrink-0 md:size-5"
                    />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
