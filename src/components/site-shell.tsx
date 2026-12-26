import Link from "next/link";
import type { ReactNode } from "react";
import { APP, ROUTES } from "@/config/app";
import { operator } from "@/config/operator";
import { CookieBanner } from "./cookie-consent";
import { EmergencyLink } from "./emergency-link";
import { BrandMark } from "./illustrations";
import { Filled } from "./legal-document";

const FOOTER_LINKS = [
  { href: ROUTES.privacy, label: "Privacidade" },
  { href: ROUTES.terms, label: "Termos de uso" },
  { href: ROUTES.cookies, label: "Cookies" },
];

/** Shared frame: skip link, brand, always-visible emergency link and footer. */
export function SiteShell({ children, nav }: { children: ReactNode; nav?: ReactNode }) {
  return (
    <div className="group/shell flex min-h-dvh flex-col pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] max-md:has-data-bottom-bar:pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <a
        href="#conteudo"
        className="sr-only z-10 rounded-lg bg-surface px-4 py-3 font-semibold text-primary focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-[5] bg-surface pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-x-2 px-4 py-2 group-has-data-wide/shell:max-w-5xl md:px-6">
          <Link
            href={ROUTES.home}
            className="inline-flex min-h-11 items-center gap-2 font-display text-lg font-semibold text-foreground"
          >
            <BrandMark className="size-6" />
            {APP.name}
          </Link>
          <EmergencyLink />
        </div>
      </header>
      <CookieBanner />
      {nav}
      <main
        id="conteudo"
        tabIndex={-1}
        className="mx-auto w-full max-w-2xl grow px-4 py-6 outline-none group-has-data-wide/shell:max-w-5xl md:px-6 md:py-8"
      >
        {children}
      </main>
      <footer className="mt-6 border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-2xl px-4 py-6 text-sm text-muted group-has-data-wide/shell:max-w-5xl md:px-6">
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
          <p className="mt-2 text-pretty">
            {APP.name} é oferecido por{" "}
            <Filled>
              {`${operator("name")}, ${operator("taxId")}. ${operator("address")}. Contato: ${operator("contactEmail")}.`}
            </Filled>
          </p>
        </div>
      </footer>
    </div>
  );
}
