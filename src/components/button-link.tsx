import type { ReactNode } from "react";

const VARIANTS = {
  primary: "bg-primary text-surface hover:bg-primary-hover active:bg-primary-hover",
  secondary:
    "border-2 border-primary bg-surface text-primary hover:bg-primary-soft active:bg-primary-soft",
  danger:
    "border-2 border-emergency bg-surface text-emergency hover:bg-emergency hover:text-surface active:bg-emergency active:text-surface",
} as const;

export const buttonClass = (variant: keyof typeof VARIANTS) =>
  `inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-display text-lg leading-tight font-semibold transition-colors duration-150 cursor-pointer disabled:cursor-wait disabled:opacity-70 ${VARIANTS[variant]}`;

/**
 * A plain anchor on purpose. Moving from a public page to an account page needs a full page
 * load, because each group has its own security policy and the public one blocks Clerk.
 */
export function ButtonLink({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
}) {
  return (
    <a href={href} className={buttonClass(variant)}>
      {children}
    </a>
  );
}
