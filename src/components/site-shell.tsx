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

const frameClass = "mx-auto w-full max-w-2xl px-4 group-has-data-wide/shell:max-w-6xl md:px-6";

/**
 * The last thing on every page: what the app is not, who offers it and the legal texts. On the
 * home page it ends with the name of the app in very large letters, cut by the edge.
 */
function SiteFooter() {
  return (
    <footer className="-mt-px overflow-clip bg-deep on-deep">
      <div className={`${frameClass} pt-10 pb-8`}>
        <div className="grid gap-x-12 gap-y-6 group-has-data-wide/shell:lg:grid-cols-[1fr_auto_1fr]">
          <p className="max-w-[46ch] text-pretty">
            Este app não faz diagnóstico, não prescreve e não substitui o profissional que acompanha
            você.
          </p>
          <nav
            aria-label="Informações legais"
            className="flex flex-wrap gap-x-6 group-has-data-wide/shell:lg:-mt-2.5"
          >
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="max-w-[60ch] text-sm text-pretty text-deep-text">
            {APP.name} é oferecido por{" "}
            <Filled>
              {`${operator("name")}, ${operator("taxId")}. ${operator("address")}. Contato: ${operator("contactEmail")}.`}
            </Filled>
          </p>
        </div>
        <p
          aria-hidden="true"
          className="mt-10 -mb-[calc(2rem+0.12em)] hidden font-display text-[min(15.2vw,11.5rem)] leading-[0.95] font-medium tracking-[-0.06em] whitespace-nowrap text-primary select-none group-has-data-wide/shell:block"
        >
          {APP.name}
        </p>
      </div>
    </footer>
  );
}

/** Shared frame: skip link, brand, always-visible emergency link and footer. */
export function SiteShell({ children, nav }: { children: ReactNode; nav?: ReactNode }) {
  return (
    <div className="group/shell flex min-h-dvh flex-col overflow-x-clip pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] max-md:has-data-bottom-bar:pb-[calc(4.75rem+env(safe-area-inset-bottom))]">
      <a
        href="#conteudo"
        className="sr-only z-10 rounded-lg bg-surface px-4 py-3 font-semibold text-primary [--focus:var(--color-accent)] focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-[5] bg-deep pt-[env(safe-area-inset-top)] on-deep">
        <div className={`${frameClass} flex flex-wrap items-center justify-between gap-x-2 py-2.5`}>
          <Link
            href={ROUTES.home}
            className="inline-flex min-h-11 items-center gap-2 font-display text-lg font-semibold tracking-tight"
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
        className={`${frameClass} grow py-6 outline-none group-has-data-wide/shell:pb-0 md:py-8`}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
