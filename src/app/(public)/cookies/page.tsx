import { Cookie } from "lucide-react";
import type { Metadata } from "next";
import { CookiePreferences } from "@/components/cookie-consent";
import { LegalDocument } from "@/components/legal-document";
import {
  COOKIE_CATEGORIES,
  COOKIE_POLICY,
  COOKIES,
  type CookieCategory,
} from "@/content/legal/cookies";

export const metadata: Metadata = { title: COOKIE_POLICY.title };

const CATEGORIES = Object.keys(COOKIE_CATEGORIES) as CookieCategory[];

export default function CookiesPage() {
  return (
    <LegalDocument text={COOKIE_POLICY} icon={Cookie}>
      <section aria-labelledby="preferencias" className="flex flex-col gap-4">
        <h2 id="preferencias" tabIndex={-1} className="scroll-mt-20 text-section font-semibold">
          Suas preferências
        </h2>
        <CookiePreferences />
        {CATEGORIES.map((category) => {
          const items = COOKIES.filter((item) => item.category === category);
          const { title, text } = COOKIE_CATEGORIES[category];
          return (
            <section key={category} className="card p-5">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
                {title}
                <span className="rounded-md bg-primary-soft px-2 py-0.5 text-sm font-medium text-primary">
                  {items.length === 0
                    ? "Nenhum em uso"
                    : category === "essential"
                      ? "Sempre ligados"
                      : "Só com a sua escolha"}
                </span>
              </h3>
              <p className="mt-2 max-w-[60ch] text-pretty">{text}</p>
              {items.length > 0 && (
                <ul className="mt-4 flex flex-col divide-y divide-border">
                  {items.map(({ name, provider, purpose, duration }) => (
                    <li key={name} className="flex flex-col gap-1 py-3 last:pb-0">
                      <p className="font-semibold wrap-anywhere">{name}</p>
                      <p className="text-pretty">{purpose}</p>
                      <p className="text-sm text-pretty text-muted">
                        De: {provider}. Dura: {duration.charAt(0).toLowerCase() + duration.slice(1)}
                        .
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </section>
    </LegalDocument>
  );
}
