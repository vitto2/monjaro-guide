import Link from "next/link";
import type { ReactNode } from "react";
import { APP, ROUTES } from "@/config/app";
import { EmergencyLink } from "./emergency-link";

const FOOTER_LINKS = [
  { href: ROUTES.privacy, label: "Privacidade" },
  { href: ROUTES.terms, label: "Termos de uso" },
];

/** Shared frame: skip link, brand, always-visible emergency link and footer. */
export function SiteShell({ children, nav }: { children: ReactNode; nav?: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] max-md:has-data-bottom-bar:pb-[calc(3.75rem+env(safe-area-inset-bottom))]">
      <a
        href="#conteudo"
        className="sr-only z-10 rounded-lg bg-surface px-4 py-3 font-semibold text-primary focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-[5] border-b border-border bg-background pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-x-2 px-4 py-2 md:px-6">
          <Link
            href={ROUTES.home}
            className="inline-flex min-h-11 items-center font-bold text-primary"
          >
            {APP.name}
          </Link>
          <EmergencyLink />
        </div>
      </header>
      {nav}
      <main
        id="conteudo"
        tabIndex={-1}
        className="mx-auto w-full max-w-2xl grow px-4 py-8 outline-none md:px-6 md:py-12"
      >
        {children}
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-2xl px-4 py-6 text-sm text-muted md:px-6">
          <p>
            Este app não faz diagnóstico, não prescreve e não substitui o profissional que acompanha
            você.
          </p>
          <nav aria-label="Informações legais" className="mt-2 flex flex-wrap gap-x-6">
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
