"use client";

import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { ROUTES } from "@/config/app";
import { COOKIE_CATEGORIES, COOKIE_POLICY, COOKIES } from "@/content/legal/cookies";
import {
  categoriesInUse,
  isAllowed,
  makeChoice,
  readChoice,
  type CookieChoice,
  type OptionalCategory,
} from "@/lib/cookie-choice";
import { buttonClass } from "./button-link";

const STORAGE_KEY = "escolha-de-cookies";
const CHANGED = "cookie-choice-changed";
const IN_USE = categoriesInUse(COOKIES);

const read = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked. Then nothing optional ever runs.
    return null;
  }
};

const subscribe = (notify: () => void) => {
  window.addEventListener(CHANGED, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(CHANGED, notify);
    window.removeEventListener("storage", notify);
  };
};

/** "loading" on the server, where the choice is not known: nothing optional is sent. */
function useCookieChoice(): CookieChoice | null | "loading" {
  const stored = useSyncExternalStore(subscribe, read, () => "loading");
  return stored === "loading" ? stored : readChoice(stored, COOKIE_POLICY.version);
}

function save(allowed: readonly OptionalCategory[]) {
  const before = readChoice(read(), COOKIE_POLICY.version);
  const choice = makeChoice(COOKIE_POLICY.version, allowed);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGED));
  // A script that already ran cannot be taken back, so withdrawing opens the page again without it.
  if (IN_USE.some((category) => isAllowed(category, before) && !choice[category]))
    window.location.reload();
}

/** The only place where a script that is not essential may be rendered. */
export function OptionalCookies({
  category,
  children,
}: {
  category: OptionalCategory;
  children: ReactNode;
}) {
  const choice = useCookieChoice();
  return choice !== "loading" && isAllowed(category, choice) ? children : null;
}

/** One checkbox for each optional category, off until the person turns it on. */
function ChoiceForm({ current }: { current: CookieChoice | null }) {
  return (
    <form
      action={(data) => save(IN_USE.filter((category) => data.get(category) === "on"))}
      className="flex flex-col items-start gap-3"
    >
      {IN_USE.map((category) => (
        <label key={category} className="flex min-h-11 cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name={category}
            defaultChecked={isAllowed(category, current)}
            className="mt-0.5 size-5 shrink-0 accent-primary"
          />
          <span>
            <strong>{COOKIE_CATEGORIES[category].title}.</strong> {COOKIE_CATEGORIES[category].text}
          </span>
        </label>
      ))}
      <button type="submit" className={buttonClass("primary")}>
        Salvar escolha
      </button>
    </form>
  );
}

/**
 * Asks before anything that is not essential runs. With only essential items there is nothing
 * to choose, and asking would suggest tracking that does not exist, so nothing is shown.
 */
export function CookieBanner() {
  const choice = useCookieChoice();
  const path = usePathname();
  const [customizing, setCustomizing] = useState(false);
  // The policy page has the same choices, and nothing may cover the emergency page.
  const isElsewhere = path !== ROUTES.emergency && path !== ROUTES.cookies;
  if (IN_USE.length === 0 || choice !== null || !isElsewhere) return null;

  return (
    <section
      aria-labelledby="aviso-de-cookies"
      className="border-b border-border bg-surface px-4 py-5 md:px-6"
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-3">
        <h2 id="aviso-de-cookies" className="text-section font-semibold">
          Você escolhe os cookies
        </h2>
        <p className="max-w-[60ch] text-pretty">
          Os essenciais mantêm o app funcionando. Os outros só ligam se você aceitar.{" "}
          <a href={ROUTES.cookies} className="text-primary underline underline-offset-4">
            Ler a Política de cookies
          </a>
        </p>
        {customizing ? (
          <ChoiceForm current={null} />
        ) : (
          // Same weight for accepting and refusing.
          <div className="grid gap-2 sm:grid-cols-3">
            <button type="button" onClick={() => save(IN_USE)} className={buttonClass("secondary")}>
              Aceitar todos
            </button>
            <button type="button" onClick={() => save([])} className={buttonClass("secondary")}>
              Rejeitar não essenciais
            </button>
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className={buttonClass("secondary")}
            >
              Personalizar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/** The same choice, always open to change, in the cookie policy. */
export function CookiePreferences() {
  const choice = useCookieChoice();
  if (IN_USE.length === 0)
    return (
      <p className="max-w-[60ch] text-pretty">
        O app só usa itens essenciais, então hoje não há nada para ligar ou desligar.
      </p>
    );
  if (choice === "loading") return null;
  return (
    <>
      <p role="status">
        {choice
          ? `Sua escolha foi salva em ${new Date(choice.decidedAt).toLocaleDateString("pt-BR")}. Você pode mudar quando quiser.`
          : "Você ainda não escolheu, então os não essenciais estão desligados."}
      </p>
      <ChoiceForm key={choice?.decidedAt} current={choice} />
    </>
  );
}
