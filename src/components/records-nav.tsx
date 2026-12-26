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
    isCurrent: (path) => path.startsWith(ROUTES.account) || path.startsWith(ROUTES.treatment),
  },
];

/** Fixed at the bottom on phones, below the header on larger screens. Hidden until there is consent. */
export function RecordsNav() {
  const path = usePathname();
  if (!path.startsWith(ROUTES.dashboard) || path === ROUTES.onboarding) return null;

  return (
    <nav
      aria-label="Seus registros"
      data-bottom-bar
      className="fixed inset-x-0 bottom-0 z-[5] border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:static md:border-t-0 md:pt-2"
    >
      <ul className="mx-auto grid max-w-2xl grid-cols-5 px-1 md:px-6">
        {ITEMS.map(({ href, label, icon: Icon, isCurrent }) => {
          const isAction = href === ROUTES.newInjection;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrent(path) ? "page" : undefined}
                className="group relative flex min-h-17 min-w-0 flex-col items-center justify-center gap-1 font-display text-[min(0.875rem,4.2vw)] text-muted transition-colors duration-150 before:absolute before:inset-x-3 before:top-0 before:h-0.5 hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-primary aria-[current=page]:before:bg-primary"
              >
                <span
                  className={`inline-flex h-8 w-[min(3rem,88%)] items-center justify-center rounded-lg transition-colors duration-150 ${
                    isAction
                      ? "bg-primary text-surface group-hover:bg-primary-hover"
                      : "group-hover:bg-primary-soft"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={isAction ? 2.25 : 1.75}
                    className="size-6 shrink-0"
                  />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
