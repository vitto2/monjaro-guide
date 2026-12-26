"use client";

import { BookOpen, CalendarDays, CircleUserRound, Syringe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/config/app";

const ITEMS = [
  { href: ROUTES.dashboard, label: "Semana", icon: CalendarDays },
  { href: ROUTES.injections, label: "Aplicações", icon: Syringe },
  { href: ROUTES.guide, label: "Bula", icon: BookOpen },
  { href: ROUTES.account, label: "Conta", icon: CircleUserRound },
] as const;

/** Fixed at the bottom on phones, below the header on larger screens. Hidden until there is consent. */
export function RecordsNav() {
  const path = usePathname();
  if (!path.startsWith(ROUTES.dashboard) || path === ROUTES.onboarding) return null;

  const isCurrent = (href: string) =>
    href === ROUTES.dashboard ? path === href : path.startsWith(href);

  return (
    <nav
      aria-label="Seus registros"
      data-bottom-bar
      className="fixed inset-x-0 bottom-0 z-[5] border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:static md:border-t-0 md:border-b"
    >
      <ul className="mx-auto grid max-w-2xl grid-cols-4">
        {ITEMS.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(href) ? "page" : undefined}
              className="flex min-h-14 flex-col items-center justify-center gap-0.5 border-t-3 border-transparent text-sm text-muted transition-colors duration-150 hover:text-primary aria-[current=page]:border-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary md:flex-row md:gap-2 md:text-base"
            >
              <Icon aria-hidden="true" className="size-5 shrink-0" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
